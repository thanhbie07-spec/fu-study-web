/**
 * FU Study V5.5 — Automated Exam Importer (Text / MD / CSV / JSON / Image / ZIP / PDF)
 * Zero external dependencies: uses standard Web APIs (DecompressionStream, TextDecoder)
 * available in both modern browsers and Node.js 20+.
 */

import {
  normalizeOptionAnswerText,
  normalizeQuestionFingerprint,
  validateIncomingQuestion
} from './questionBank.js';

const MAX_IMAGE_DATA_URL_LEN = 2 * 1024 * 1024; // ~1.5 MB raw image
const MAX_ZIP_FILES = 250;
const MAX_ZIP_UNCOMPRESSED_BYTES = 25 * 1024 * 1024;

const LETTER_TO_INDEX = { A: 0, B: 1, C: 2, D: 3, E: 4, F: 5 };

export function isSafeImageDataUrl(value) {
  if (typeof value !== 'string') return false;
  if (value.length === 0 || value.length > MAX_IMAGE_DATA_URL_LEN) return false;
  return /^data:image\/(?:png|jpeg|jpg|webp|gif|svg\+xml);base64,[A-Za-z0-9+/=\s]+$/i.test(value);
}

export function uint8ToBase64(bytes) {
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(bytes).toString('base64');
  }
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function toUint8Array(input) {
  if (input instanceof Uint8Array) return input;
  if (input instanceof ArrayBuffer) return new Uint8Array(input);
  if (ArrayBuffer.isView(input)) return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
  throw new Error('Dữ liệu đầu vào phải là ArrayBuffer hoặc Uint8Array.');
}

async function decompressBytes(bytes, format) {
  if (typeof DecompressionStream !== 'function') {
    throw new Error('Trình duyệt không hỗ trợ DecompressionStream để giải nén tệp.');
  }
  const ds = new DecompressionStream(format);
  const stream = new Blob([bytes]).stream().pipeThrough(ds);
  const outBuf = await new Response(stream).arrayBuffer();
  return new Uint8Array(outBuf);
}

function stripHtmlTags(raw = '') {
  return String(raw)
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(?:p|div|li|tr|h[1-6])>/gi, '\n')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"');
}

function extractSlotNumberFromName(filename = '') {
  const base = String(filename).split(/[\\/]/).pop() || '';
  const m = base.match(/(?:q|cau|question|bai|ex|img|p)?[_\s-]*0*(\d{1,4})/i);
  return m ? Number(m[1]) : null;
}

function guessMimeFromName(filename = '') {
  const ext = String(filename).split('.').pop()?.toLowerCase() || '';
  if (ext === 'png') return 'image/png';
  if (ext === 'jpg' || ext === 'jpeg') return 'image/jpeg';
  if (ext === 'webp') return 'image/webp';
  if (ext === 'gif') return 'image/gif';
  if (ext === 'svg') return 'image/svg+xml';
  return 'application/octet-stream';
}

export function inferTopicFromText(text, candidateTopics = [], fallbackTopic = 'Tổng hợp') {
  const list = (candidateTopics || []).filter(Boolean);
  if (list.length === 0) return fallbackTopic;
  const hay = String(text || '').toLowerCase();
  let bestTopic = fallbackTopic || list[0];
  let bestScore = 0;

  for (const topic of list) {
    const tokens = String(topic)
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .split(/\s+/)
      .filter(t => t.length >= 3);
    let score = 0;
    for (const tok of tokens) {
      if (hay.includes(tok)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestTopic = topic;
    }
  }
  return bestTopic;
}

export function parseAnswerKeyMap(rawText = '') {
  const text = String(rawText || '').trim();
  if (!text) return {};
  const map = {};

  // JSON object like {"1":"A","2":1}
  if (text.startsWith('{') && text.endsWith('}')) {
    try {
      const obj = JSON.parse(text);
      for (const [k, v] of Object.entries(obj)) {
        const slot = Number(k);
        if (!Number.isInteger(slot) || slot <= 0) continue;
        if (typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < 6) {
          map[slot] = v;
        } else if (typeof v === 'string') {
          const upper = v.trim().toUpperCase();
          if (upper in LETTER_TO_INDEX) map[slot] = LETTER_TO_INDEX[upper];
        }
      }
      if (Object.keys(map).length > 0) return map;
    } catch {
      // fall through to regex parser
    }
  }

  // Markdown table rows: | 1 | C |
  const tableRe = /\|\s*(?:câu|question|q)?\s*0*(\d{1,4})\s*\|\s*([A-F])\s*\|/gi;
  let m;
  while ((m = tableRe.exec(text)) !== null) {
    map[Number(m[1])] = LETTER_TO_INDEX[m[2].toUpperCase()];
  }

  // General pairs: "1.A", "1-B", "1: C", "Câu 1: D", "1A 2C"
  const pairRe = /(?:^|[\s,;|\n])(?:câu|question|q)?\s*0*(\d{1,4})\s*[.):\-–\s]?\s*([A-F])(?=$|[\s,;|\n.])/gi;
  while ((m = pairRe.exec(text)) !== null) {
    const slot = Number(m[1]);
    const letter = m[2].toUpperCase();
    if (slot > 0 && slot <= 9999 && letter in LETTER_TO_INDEX && !(slot in map)) {
      map[slot] = LETTER_TO_INDEX[letter];
    }
  }
  return map;
}

function parseCsvRow(line, sep) {
  const cells = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === sep && !inQuotes) {
      cells.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  cells.push(cur.trim());
  return cells;
}

function tryParseCsvQuestions(rawText, { fallbackTopic = 'Tổng hợp', candidateTopics = [], sourceLabel = 'csv' } = {}) {
  const lines = String(rawText || '').split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  if (lines.length < 2) return null;
  const sep = lines[0].includes('\t') ? '\t' : ',';
  const header = parseCsvRow(lines[0], sep).map(h => h.toLowerCase().replace(/\s+/g, ''));
  const hasQuestionCol = header.some(h => h === 'question' || h === 'stem' || h === 'cauhoi' || h === 'noidung');
  const hasOptCol = header.some(h => h === 'optiona' || h === 'a' || h === 'opta');
  if (!hasQuestionCol || !hasOptCol) return null;

  const colIdx = (...names) => header.findIndex(h => names.includes(h));
  const iQ = colIdx('question', 'stem', 'cauhoi', 'noidung');
  const iA = colIdx('optiona', 'a', 'opta');
  const iB = colIdx('optionb', 'b', 'optb');
  const iC = colIdx('optionc', 'c', 'optc');
  const iD = colIdx('optiond', 'd', 'optd');
  const iE = colIdx('optione', 'e', 'opte');
  const iF = colIdx('optionf', 'f', 'optf');
  const iAns = colIdx('answer', 'dapan', 'correct', 'key');
  const iExp = colIdx('explanation', 'loigiai', 'giaithich');
  const iTopic = colIdx('topic', 'chude');
  const iDiff = colIdx('difficulty', 'dokho');

  const items = [];
  for (let r = 1; r < lines.length; r += 1) {
    const row = parseCsvRow(lines[r], sep);
    const stem = row[iQ] || '';
    const options = [iA, iB, iC, iD, iE, iF]
      .filter(idx => idx >= 0)
      .map(idx => row[idx] || '')
      .filter(v => v.length > 0);
    const rawAns = iAns >= 0 ? String(row[iAns] || '').trim() : '';
    let answer = null;
    if (rawAns.toUpperCase() in LETTER_TO_INDEX) answer = LETTER_TO_INDEX[rawAns.toUpperCase()];
    else if (/^\d+$/.test(rawAns)) answer = Number(rawAns);

    const diffRaw = iDiff >= 0 ? String(row[iDiff] || '').trim().toLowerCase() : '';
    const difficulty = ['easy', 'medium', 'hard'].includes(diffRaw) ? diffRaw : 'medium';
    const topic = (iTopic >= 0 && row[iTopic]) ? row[iTopic] : inferTopicFromText(stem, candidateTopics, fallbackTopic);
    items.push({
      id: `imp_${r}`,
      slotNumber: r,
      chapter: 1,
      topic,
      question: stem,
      options,
      answer,
      explanation: (iExp >= 0 ? row[iExp] : '') || '',
      difficulty,
      sourceRef: sourceLabel
    });
  }
  return items;
}

function tryParseJsonQuestions(rawText, { fallbackTopic = 'Tổng hợp', sourceLabel = 'json' } = {}) {
  const trimmed = String(rawText || '').trim();
  if (!trimmed.startsWith('{') && !trimmed.startsWith('[')) return null;
  try {
    const parsed = JSON.parse(trimmed);
    let list = [];
    if (Array.isArray(parsed)) {
      list = parsed;
    } else if (Array.isArray(parsed?.questions)) {
      list = parsed.questions;
    } else if (Array.isArray(parsed?.modules)) {
      for (const mod of parsed.modules) {
        if (Array.isArray(mod?.questions)) list.push(...mod.questions);
      }
    } else {
      return null;
    }
    return list.map((q, idx) => ({
      id: q?.id ?? `json_${idx + 1}`,
      slotNumber: Number.isInteger(q?.slotNumber) ? q.slotNumber : idx + 1,
      chapter: Number(q?.chapter) || 1,
      topic: q?.topic || fallbackTopic,
      question: String(q?.question ?? q?.stem ?? ''),
      options: Array.isArray(q?.options) ? q.options.map(String) : [],
      answer: Number.isInteger(q?.answer) ? q.answer : null,
      explanation: String(q?.explanation || ''),
      difficulty: ['easy', 'medium', 'hard'].includes(q?.difficulty) ? q.difficulty : 'medium',
      ...(isSafeImageDataUrl(q?.imageDataUrl) ? { imageDataUrl: q.imageDataUrl } : {}),
      sourceRef: q?.sourceRef || sourceLabel
    }));
  } catch {
    return null;
  }
}

function splitInlineOptions(line = '') {
  // Handle single-line options like "A. foo  B. bar  C. baz  D. qux"
  const re = /(?:^|\s{2,}|\t)(\*?\[?[A-F]\]?[.):]\s+)/g;
  const matches = [...line.matchAll(re)];
  if (matches.length < 2) return null;
  const out = [];
  for (let i = 0; i < matches.length; i += 1) {
    const start = matches[i].index;
    const end = i + 1 < matches.length ? matches[i + 1].index : line.length;
    out.push(line.slice(start, end).trim());
  }
  return out;
}

export function parseQuestionsFromText(rawText, options = {}) {
  const {
    fallbackTopic = 'Tổng hợp',
    candidateTopics = [],
    externalAnswerKey = {},
    sourceLabel = 'text'
  } = options;

  const trimmed = String(rawText || '').trim();
  if (!trimmed) return { items: [], answerKey: {}, warnings: ['Nội dung trống.'] };

  const jsonItems = tryParseJsonQuestions(trimmed, { fallbackTopic, sourceLabel });
  if (jsonItems) return { items: jsonItems, answerKey: {}, warnings: [] };

  const csvItems = tryParseCsvQuestions(trimmed, { fallbackTopic, candidateTopics, sourceLabel });
  if (csvItems) return { items: csvItems, answerKey: {}, warnings: [] };

  // Strip HTML tags if input looks like HTML
  const normalized = /<[a-z][\s\S]*>/i.test(trimmed) ? stripHtmlTags(trimmed) : trimmed;

  // Separate end-of-document answer key block if present
  let bodyText = normalized;
  let answerKeyText = '';
  const keyHeadingRe = /(?:^|\n)\s*(?:#{1,3}\s*)?(?:ĐÁP\s*ÁN|DAP\s*AN|ANSWER\s*KEY|BẢNG\s*ĐÁP\s*ÁN)\s*:?\s*\n([\s\S]+)$/i;
  const keyMatch = normalized.match(keyHeadingRe);
  if (keyMatch) {
    bodyText = normalized.slice(0, keyMatch.index).trim();
    answerKeyText = keyMatch[1].trim();
  }
  const mergedKey = { ...parseAnswerKeyMap(answerKeyText), ...(externalAnswerKey || {}) };

  const lines = bodyText.split(/\r?\n/);
  const expandedLines = [];
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    const splitOpts = splitInlineOptions(line);
    if (splitOpts) expandedLines.push(...splitOpts);
    else expandedLines.push(line);
  }

  const questionStartRe = /^(?:#{1,4}\s*)?(?:câu|question|q)\s*0*(\d{1,4})\s*[.):\-–]\s*(.*)$/i;
  const numericStartRe = /^0*(\d{1,4})\s*[.)]\s+(.*)$/;
  const optionRe = /^(\*)?\s*(?:\[([A-F])\]|([A-F])\s*[.):])\s*(.+)$/i;
  const inlineAnsRe = /^(?:đáp\s*án|dap\s*an|answer|ans|key)\s*[:\-–]\s*([A-F])(?:\b|$)/i;
  const expStartRe = /^(?:lời\s*giải|loi\s*giai|giải\s*thích|giai\s*thich|explanation|solution)\s*[:\-–]\s*(.*)$/i;

  const blocks = [];
  let current = null;
  let inExplanation = false;

  for (const line of expandedLines) {
    const qMatch = line.match(questionStartRe) || (!current ? line.match(numericStartRe) : (line.match(numericStartRe) && current.options.length >= 2 ? line.match(numericStartRe) : null));
    if (qMatch) {
      if (current) blocks.push(current);
      current = {
        slotNumber: Number(qMatch[1]),
        stemLines: qMatch[2] ? [qMatch[2].trim()] : [],
        options: [],
        answer: null,
        explanationLines: []
      };
      inExplanation = false;
      continue;
    }
    if (!current) continue;

    const expMatch = line.match(expStartRe);
    if (expMatch) {
      inExplanation = true;
      if (expMatch[1]) current.explanationLines.push(expMatch[1].trim());
      continue;
    }

    if (inExplanation) {
      current.explanationLines.push(line);
      continue;
    }

    const ansMatch = line.match(inlineAnsRe);
    if (ansMatch) {
      const idx = LETTER_TO_INDEX[ansMatch[1].toUpperCase()];
      if (idx !== undefined) current.answer = idx;
      continue;
    }

    const optMatch = line.match(optionRe);
    if (optMatch) {
      const isStarred = Boolean(optMatch[1]);
      const optText = optMatch[4].trim();
      const idx = current.options.length;
      if (idx < 6) {
        current.options.push(optText);
        if (isStarred) current.answer = idx;
      }
      continue;
    }

    if (current.options.length === 0) {
      current.stemLines.push(line);
    } else {
      current.options[current.options.length - 1] += ` ${line}`;
    }
  }
  if (current) blocks.push(current);

  const items = blocks.map((b, idx) => {
    const stem = b.stemLines.join(' ').trim();
    const slot = Number.isInteger(b.slotNumber) && b.slotNumber > 0 ? b.slotNumber : idx + 1;
    const resolvedAns = b.answer !== null ? b.answer : (slot in mergedKey ? mergedKey[slot] : null);
    const topic = inferTopicFromText(stem, candidateTopics, fallbackTopic);
    return {
      id: `imp_${slot}_${idx + 1}`,
      slotNumber: slot,
      chapter: 1,
      topic,
      question: stem,
      options: b.options,
      answer: resolvedAns,
      explanation: b.explanationLines.join(' ').trim(),
      difficulty: 'medium',
      sourceRef: sourceLabel
    };
  });

  const warnings = [];
  if (items.length === 0) {
    warnings.push('Không phát hiện được cấu trúc câu hỏi (ví dụ: "Câu 1: ...", "A. ...", "B. ...").');
  }
  return { items, answerKey: mergedKey, warnings };
}

/**
 * Pure-JS ZIP Archive Extractor (supports Stored=0 & Deflate=8 via DecompressionStream).
 */
export async function extractFromZipBuffer(bufferOrUint8, options = {}) {
  const bytes = toUint8Array(bufferOrUint8);
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const decoder = new TextDecoder('utf-8');

  // Locate End of Central Directory (EOCD) signature 0x06054b50
  let eocdOffset = -1;
  const minOffset = Math.max(0, bytes.length - 65557);
  for (let i = bytes.length - 22; i >= minOffset; i -= 1) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset === -1) {
    throw new Error('Tệp ZIP không hợp lệ (không tìm thấy End of Central Directory).');
  }

  const totalEntries = view.getUint16(eocdOffset + 10, true);
  const cdOffset = view.getUint32(eocdOffset + 16, true);
  if (totalEntries > MAX_ZIP_FILES) {
    throw new Error(`Tệp ZIP chứa quá nhiều tệp (${totalEntries} > ${MAX_ZIP_FILES}).`);
  }

  let cursor = cdOffset;
  let totalUncompressed = 0;
  const entries = [];
  for (let i = 0; i < totalEntries; i += 1) {
    if (cursor + 46 > bytes.length || view.getUint32(cursor, true) !== 0x02014b50) break;
    const method = view.getUint16(cursor + 10, true);
    const compSize = view.getUint32(cursor + 20, true);
    const uncompSize = view.getUint32(cursor + 24, true);
    const nameLen = view.getUint16(cursor + 28, true);
    const extraLen = view.getUint16(cursor + 30, true);
    const commentLen = view.getUint16(cursor + 32, true);
    const localHeaderOffset = view.getUint32(cursor + 42, true);
    const name = decoder.decode(bytes.subarray(cursor + 46, cursor + 46 + nameLen));
    cursor += 46 + nameLen + extraLen + commentLen;

    if (name.endsWith('/') || name.includes('__MACOSX/')) continue;
    totalUncompressed += uncompSize;
    if (totalUncompressed > MAX_ZIP_UNCOMPRESSED_BYTES) {
      throw new Error('Dung lượng giải nén ZIP vượt quá giới hạn an toàn (25 MB).');
    }

    if (localHeaderOffset + 30 > bytes.length || view.getUint32(localHeaderOffset, true) !== 0x04034b50) {
      continue;
    }
    const localNameLen = view.getUint16(localHeaderOffset + 26, true);
    const localExtraLen = view.getUint16(localHeaderOffset + 28, true);
    const dataStart = localHeaderOffset + 30 + localNameLen + localExtraLen;
    const rawSlice = bytes.subarray(dataStart, dataStart + compSize);

    let data;
    if (method === 0) {
      data = rawSlice;
    } else if (method === 8) {
      data = await decompressBytes(rawSlice, 'deflate-raw');
    } else {
      continue;
    }
    entries.push({ name, data });
  }

  let answerKey = {};
  const textItems = [];
  const imageEntries = [];
  const warnings = [];

  // First pass: collect answer keys & images
  for (const entry of entries) {
    const lower = entry.name.toLowerCase();
    if (/\.(png|jpg|jpeg|webp|gif|svg)$/.test(lower)) {
      const mime = guessMimeFromName(lower);
      const dataUrl = `data:${mime};base64,${uint8ToBase64(entry.data)}`;
      if (isSafeImageDataUrl(dataUrl)) {
        imageEntries.push({
          name: entry.name,
          slotNumber: extractSlotNumberFromName(entry.name),
          imageDataUrl: dataUrl
        });
      }
    } else if (/(?:key|dap[_-]?an|answer).*\.(?:txt|md|json|csv)$/.test(lower)) {
      const txt = decoder.decode(entry.data);
      Object.assign(answerKey, parseAnswerKeyMap(txt));
    }
  }

  // Second pass: parse text, JSON, MD, CSV, HTML, and nested PDF files
  for (const entry of entries) {
    const lower = entry.name.toLowerCase();
    if (/(?:key|dap[_-]?an|answer).*\.(?:txt|md|json|csv)$/.test(lower)) continue;
    if (/\.(txt|md|json|csv|tsv|html|htm)$/.test(lower)) {
      const txt = decoder.decode(entry.data);
      const parsed = parseQuestionsFromText(txt, {
        ...options,
        externalAnswerKey: answerKey,
        sourceLabel: `zip:${entry.name}`
      });
      textItems.push(...parsed.items);
      warnings.push(...parsed.warnings.map(w => `[${entry.name}] ${w}`));
    } else if (lower.endsWith('.pdf')) {
      const pdfRes = await extractFromPdfBuffer(entry.data, {
        ...options,
        externalAnswerKey: answerKey,
        sourceLabel: `zip:${entry.name}`
      });
      textItems.push(...pdfRes.items);
      warnings.push(...pdfRes.warnings.map(w => `[${entry.name}] ${w}`));
    }
  }

  // Pair images with text items by slotNumber, or create image-backed draft questions
  if (textItems.length > 0 && imageEntries.length > 0) {
    const imgBySlot = new Map();
    for (const img of imageEntries) {
      if (img.slotNumber !== null && !imgBySlot.has(img.slotNumber)) {
        imgBySlot.set(img.slotNumber, img);
      }
    }
    for (const item of textItems) {
      if (!item.imageDataUrl && imgBySlot.has(item.slotNumber)) {
        item.imageDataUrl = imgBySlot.get(item.slotNumber).imageDataUrl;
      }
    }
  } else if (textItems.length === 0 && imageEntries.length > 0) {
    const imgItems = buildQuestionsFromImageFiles(imageEntries, {
      answerKeyMap: answerKey,
      fallbackTopic: options.fallbackTopic,
      candidateTopics: options.candidateTopics
    });
    textItems.push(...imgItems);
  }

  return {
    items: textItems,
    imageCount: imageEntries.length,
    fileCount: entries.length,
    answerKey,
    warnings
  };
}

function decodePdfLiteralString(str = '') {
  let out = '';
  for (let i = 0; i < str.length; i += 1) {
    const ch = str[i];
    if (ch === '\\' && i + 1 < str.length) {
      const next = str[++i];
      if (next === 'n') out += '\n';
      else if (next === 'r') out += '\r';
      else if (next === 't') out += '\t';
      else if (next === '(' || next === ')' || next === '\\') out += next;
      else if (/[0-7]/.test(next)) {
        let oct = next;
        if (i + 1 < str.length && /[0-7]/.test(str[i + 1])) oct += str[++i];
        if (i + 1 < str.length && /[0-7]/.test(str[i + 1])) oct += str[++i];
        out += String.fromCharCode(parseInt(oct, 8));
      } else {
        out += next;
      }
    } else {
      out += ch;
    }
  }
  return out;
}

function decodePdfHexString(hex = '', cmap = null) {
  const clean = hex.replace(/\s+/g, '');
  if (!clean) return '';
  if (cmap && cmap.size > 0) {
    let out = '';
    const step = 4;
    if (clean.length % step === 0) {
      for (let i = 0; i < clean.length; i += step) {
        const code = clean.slice(i, i + step).toUpperCase();
        out += cmap.get(code) ?? String.fromCharCode(parseInt(code, 16));
      }
      return out;
    }
  }
  // UTF-16BE BOM
  if (clean.toUpperCase().startsWith('FEFF')) {
    let out = '';
    for (let i = 4; i + 3 < clean.length; i += 4) {
      out += String.fromCharCode(parseInt(clean.slice(i, i + 4), 16));
    }
    return out;
  }
  let out = '';
  for (let i = 0; i + 1 < clean.length; i += 2) {
    out += String.fromCharCode(parseInt(clean.slice(i, i + 2), 16));
  }
  return out;
}

function parseToUnicodeCMap(text = '', targetMap = new Map()) {
  const bfcharRe = /<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g;
  const charSections = text.match(/beginbfchar[\s\S]*?endbfchar/g) || [];
  for (const sec of charSections) {
    let m;
    while ((m = bfcharRe.exec(sec)) !== null) {
      const src = m[1].toUpperCase().padStart(4, '0');
      const dstHex = m[2];
      let ch = '';
      for (let i = 0; i + 3 < dstHex.length; i += 4) {
        ch += String.fromCharCode(parseInt(dstHex.slice(i, i + 4), 16));
      }
      if (ch) targetMap.set(src, ch);
    }
  }
  const rangeSections = text.match(/beginbfrange[\s\S]*?endbfrange/g) || [];
  const bfrangeRe = /<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g;
  for (const sec of rangeSections) {
    let m;
    while ((m = bfrangeRe.exec(sec)) !== null) {
      const start = parseInt(m[1], 16);
      const end = parseInt(m[2], 16);
      const dstStart = parseInt(m[3], 16);
      for (let code = start; code <= end && code - start < 256; code += 1) {
        const key = code.toString(16).toUpperCase().padStart(4, '0');
        targetMap.set(key, String.fromCharCode(dstStart + (code - start)));
      }
    }
  }
  return targetMap;
}

function extractTextFromPdfContentStream(content = '', cmap = null) {
  const btBlocks = content.match(/BT[\s\S]*?ET/g) || [];
  const lines = [];
  for (const block of btBlocks) {
    // Split on text line movement operators
    let lineBuf = '';
    const flush = () => {
      const t = lineBuf.replace(/\s+/g, ' ').trim();
      if (t) lines.push(t);
      lineBuf = '';
    };
    const tokenRe = /(\((?:\\.|[^\\)])*\)|<[0-9A-Fa-f\s]+>)\s*(Tj|'|")|\[((?:[^\]])*)\]\s*TJ|(T\*|\b(?:Td|TD|Tm)\b)/g;
    let m;
    while ((m = tokenRe.exec(block)) !== null) {
      if (m[1]) {
        const val = m[1].startsWith('(')
          ? decodePdfLiteralString(m[1].slice(1, -1))
          : decodePdfHexString(m[1].slice(1, -1), cmap);
        if (m[2] === "'" || m[2] === '"') flush();
        lineBuf += val;
      } else if (m[3] !== undefined) {
        const inner = m[3];
        const partRe = /\((?:\\.|[^\\)])*\)|<[0-9A-Fa-f\s]+>|(-?\d+(?:\.\d+)?)/g;
        let pm;
        while ((pm = partRe.exec(inner)) !== null) {
          if (pm[0].startsWith('(')) {
            lineBuf += decodePdfLiteralString(pm[0].slice(1, -1));
          } else if (pm[0].startsWith('<')) {
            lineBuf += decodePdfHexString(pm[0].slice(1, -1), cmap);
          } else if (Number(pm[1]) < -120) {
            lineBuf += ' ';
          }
        }
      } else if (m[4]) {
        flush();
      }
    }
    flush();
  }
  return lines.join('\n');
}

/**
 * Pure-JS PDF Question Extractor (supports uncompressed & /FlateDecode text streams + /ToUnicode CMap).
 */
export async function extractFromPdfBuffer(bufferOrUint8, options = {}) {
  const bytes = toUint8Array(bufferOrUint8);
  const latin1 = new TextDecoder('latin1').decode(bytes);
  if (!latin1.includes('%PDF-')) {
    throw new Error('Tệp không phải định dạng PDF hợp lệ (thiếu header %PDF-).');
  }

  const imageStreamCount = (latin1.match(/\/Subtype\s*\/Image/g) || []).length;
  const cmap = new Map();
  const decodedStreams = [];

  const streamRe = /<<([\s\S]*?)>>\s*stream\r?\n/g;
  let m;
  while ((m = streamRe.exec(latin1)) !== null) {
    const dict = m[1];
    const start = m.index + m[0].length;
    const endIdx = latin1.indexOf('endstream', start);
    if (endIdx === -1) break;
    let streamEnd = endIdx;
    if (latin1[streamEnd - 1] === '\n') streamEnd -= 1;
    if (latin1[streamEnd - 1] === '\r') streamEnd -= 1;

    if (/\/Subtype\s*\/Image/.test(dict)) continue;

    const rawSlice = bytes.subarray(start, streamEnd);
    let text = '';
    if (/\/FlateDecode/.test(dict)) {
      try {
        const inflated = await decompressBytes(rawSlice, 'deflate');
        text = new TextDecoder('latin1').decode(inflated);
      } catch {
        try {
          const inflated = await decompressBytes(rawSlice, 'deflate-raw');
          text = new TextDecoder('latin1').decode(inflated);
        } catch {
          continue;
        }
      }
    } else {
      text = new TextDecoder('latin1').decode(rawSlice);
    }

    if (text.includes('beginbfchar') || text.includes('beginbfrange')) {
      parseToUnicodeCMap(text, cmap);
    } else if (text.includes('BT') && text.includes('ET')) {
      decodedStreams.push(text);
    }
  }

  const extractedText = decodedStreams
    .map(s => extractTextFromPdfContentStream(s, cmap))
    .filter(Boolean)
    .join('\n');

  const isScannedPdf = extractedText.replace(/\s+/g, '').length < 30 && imageStreamCount > 0;
  if (isScannedPdf) {
    return {
      items: [],
      extractedText,
      isScannedPdf: true,
      imageStreamCount,
      warnings: [
        'PDF này là dạng ảnh scan (không có lớp văn bản). Chọn tệp PDF ở mục “Đọc ảnh hoặc PDF scan” để nhận diện chữ trên thiết bị.'
      ]
    };
  }

  const parsed = parseQuestionsFromText(extractedText, {
    ...options,
    sourceLabel: options.sourceLabel || 'pdf'
  });

  return {
    items: parsed.items,
    answerKey: parsed.answerKey,
    extractedText,
    isScannedPdf: false,
    imageStreamCount,
    warnings: parsed.warnings
  };
}

/**
 * Build editable MCQ draft items from uploaded image files + optional OCR text / answer key.
 */
export function buildQuestionsFromImageFiles(imageEntries = [], options = {}) {
  const {
    answerKeyText = '',
    answerKeyMap = null,
    ocrText = '',
    defaultOptionCount = 4,
    fallbackTopic = 'Tổng hợp',
    candidateTopics = []
  } = options;

  const keyMap = { ...(answerKeyMap || {}), ...parseAnswerKeyMap(answerKeyText) };
  const sorted = [...imageEntries].sort((a, b) => {
    const sa = a.slotNumber ?? extractSlotNumberFromName(a.name) ?? 9999;
    const sb = b.slotNumber ?? extractSlotNumberFromName(b.name) ?? 9999;
    if (sa !== sb) return sa - sb;
    return String(a.name || '').localeCompare(String(b.name || ''));
  });

  const ocrParsed = ocrText ? parseQuestionsFromText(ocrText, { fallbackTopic, candidateTopics, externalAnswerKey: keyMap, sourceLabel: 'image_ocr' }).items : [];
  const ocrBySlot = new Map(ocrParsed.map(it => [it.slotNumber, it]));

  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
  const optCount = Math.max(2, Math.min(6, Number(defaultOptionCount) || 4));

  return sorted.map((img, idx) => {
    const slot = img.slotNumber ?? extractSlotNumberFromName(img.name) ?? (idx + 1);
    const ocrMatch = ocrBySlot.get(slot);
    if (ocrMatch) {
      return {
        ...ocrMatch,
        imageDataUrl: img.imageDataUrl,
        sourceRef: `image:${img.name || slot}`
      };
    }
    const defaultOptions = letters.slice(0, optCount).map(l => `Phương án ${l} (xem hình)`);
    return {
      id: `img_${slot}_${idx + 1}`,
      slotNumber: slot,
      chapter: 1,
      topic: fallbackTopic,
      question: `Câu ${slot} (đọc nội dung từ hình ảnh đính kèm: ${img.name || `Q${slot}`})`,
      options: defaultOptions,
      answer: slot in keyMap ? keyMap[slot] : null,
      explanation: 'Câu hỏi nhập từ ảnh đề thi — hãy bổ sung lời giải chi tiết nếu cần.',
      difficulty: 'medium',
      imageDataUrl: img.imageDataUrl,
      sourceRef: `image:${img.name || slot}`
    };
  });
}

/**
 * Stage, deduplicate, and quarantine candidate questions before committing to the bank.
 */
export function stageAutoImportBatch(rawCandidates = [], existingQuestions = [], options = {}) {
  const existingFp = new Map();
  for (const eq of existingQuestions || []) {
    if (!eq) continue;
    existingFp.set(normalizeQuestionFingerprint(eq), eq);
  }

  const seenInBatch = new Map();
  const stagedItems = [];
  const summary = { total: 0, ready: 0, duplicate: 0, conflict: 0, quarantine: 0 };

  (rawCandidates || []).forEach((raw, idx) => {
    const stem = String(raw?.question || '').trim();
    const opts = Array.isArray(raw?.options) ? raw.options.map(o => String(o || '').trim()).filter(Boolean) : [];
    const item = {
      tempId: `stg_${idx + 1}`,
      id: raw?.id || `imp_${idx + 1}`,
      slotNumber: raw?.slotNumber ?? idx + 1,
      chapter: Number(raw?.chapter) || 1,
      topic: String(raw?.topic || options.fallbackTopic || 'Tổng hợp').trim() || 'Tổng hợp',
      question: stem,
      options: opts,
      answer: Number.isInteger(raw?.answer) ? raw.answer : null,
      explanation: String(raw?.explanation || '').trim(),
      difficulty: ['easy', 'medium', 'hard'].includes(raw?.difficulty) ? raw.difficulty : 'medium',
      ...(isSafeImageDataUrl(raw?.imageDataUrl) ? { imageDataUrl: raw.imageDataUrl } : {}),
      sourceRef: raw?.sourceRef || 'auto_import'
    };

    const reasons = [];
    if (!stem) reasons.push('Thiếu nội dung câu hỏi');
    if (opts.length < 2) reasons.push('Cần ít nhất 2 phương án trả lời');
    if (new Set(opts).size !== opts.length && opts.length >= 2) reasons.push('Có phương án bị trùng nội dung');
    if (!Number.isInteger(item.answer) || item.answer < 0 || item.answer >= opts.length) {
      reasons.push('Chưa có đáp án đúng hợp lệ');
    }
    if (raw?.imageDataUrl && !isSafeImageDataUrl(raw.imageDataUrl)) {
      reasons.push('Ảnh đính kèm không hợp lệ hoặc vượt dung lượng');
    }

    let status = 'ready';
    let selected = true;

    if (reasons.length > 0 || !validateIncomingQuestion(item).ok) {
      status = 'quarantine';
      selected = false;
    } else {
      const fp = normalizeQuestionFingerprint(item);
      const ansText = normalizeOptionAnswerText(item);
      const matchExisting = existingFp.get(fp) || seenInBatch.get(fp);
      if (matchExisting) {
        const matchAns = normalizeOptionAnswerText(matchExisting);
        if (matchAns !== ansText) {
          status = 'conflict';
          selected = false;
          reasons.push(`Xung đột đáp án với câu #${matchExisting.id}`);
        } else {
          status = 'duplicate';
          selected = false;
          reasons.push(`Trùng lặp với câu #${matchExisting.id}`);
        }
      } else {
        seenInBatch.set(fp, item);
      }
    }

    summary.total += 1;
    summary[status] += 1;
    stagedItems.push({ ...item, status, selected, reasons });
  });

  return { stagedItems, summary };
}

/**
 * Re-evaluate a single edited staging item live in the UI.
 */
export function revalidateStagedItem(item) {
  const opts = (item.options || []).map(o => String(o || '').trim()).filter(Boolean);
  const reasons = [];
  if (!String(item.question || '').trim()) reasons.push('Thiếu nội dung câu hỏi');
  if (opts.length < 2) reasons.push('Cần ít nhất 2 phương án trả lời');
  if (new Set(opts).size !== opts.length && opts.length >= 2) reasons.push('Có phương án bị trùng nội dung');
  if (!Number.isInteger(item.answer) || item.answer < 0 || item.answer >= opts.length) {
    reasons.push('Chưa có đáp án đúng hợp lệ');
  }
  const ok = reasons.length === 0;
  return {
    ...item,
    options: opts,
    status: ok ? 'ready' : 'quarantine',
    selected: ok,
    reasons
  };
}

/**
 * Build a 100% schema-valid fu-study-subject-package from approved staged items.
 */
export function buildSubjectPackageFromStaged({
  stagedItems = [],
  subjectId,
  subjectCode,
  subjectName,
  moduleId = 'M1',
  moduleCode = 'M1',
  moduleName = 'Đề thi tự nhập (V5.5)',
  existingSubjectIds = []
} = {}) {
  const approved = stagedItems.filter(it => it.selected && it.status === 'ready');
  if (approved.length === 0) {
    throw new Error('Không có câu hỏi hợp lệ nào được chọn để nhập.');
  }

  let cleanSubId = String(subjectId || subjectCode || 'IMP').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '_');
  if (!cleanSubId) cleanSubId = 'IMP';
  const used = new Set(existingSubjectIds || []);
  if (used.has(cleanSubId)) {
    let n = 2;
    while (used.has(`${cleanSubId}_${n}`)) n += 1;
    cleanSubId = `${cleanSubId}_${n}`;
  }

  const topicNames = [...new Set(approved.map(q => String(q.topic || 'Tổng hợp').trim() || 'Tổng hợp'))];
  const topics = topicNames.map((t, i) => ({
    topic: t,
    chapter: 1,
    code: `T${i + 1}`,
    shortTitle: t.slice(0, 24)
  }));

  const questions = approved.map((q, idx) => ({
    id: `q_${idx + 1}`,
    chapter: 1,
    topic: q.topic || topicNames[0],
    question: q.question.trim(),
    options: q.options.map(o => o.trim()),
    answer: q.answer,
    explanation: (q.explanation || '').trim() || 'Câu hỏi được nhập tự động (FU Study V5.5).',
    difficulty: ['easy', 'medium', 'hard'].includes(q.difficulty) ? q.difficulty : 'medium',
    ...(isSafeImageDataUrl(q.imageDataUrl) ? { imageDataUrl: q.imageDataUrl } : {}),
    origin: 'self_authored',
    originLabel: 'Tự nhập (V5.5)'
  }));

  const examConfigs = [];
  if (questions.length >= 1) {
    const c = Math.min(15, questions.length);
    examConfigs.push({
      key: 'imported_standard',
      title: `Đề kiểm tra nhanh`,
      shortBadge: `${c} câu`,
      questionCount: c,
      minutes: Math.max(10, Math.round(c * 1.5)),
      isDefault: true,
      selection: { total: c, shuffle: true }
    });
  }

  return {
    schemaVersion: 1,
    format: 'fu-study-subject-package',
    subject: {
      id: cleanSubId,
      code: String(subjectCode || cleanSubId).trim(),
      name: String(subjectName || `Môn tự nhập ${cleanSubId}`).trim(),
      version: '1.0.0',
      description: `Môn học được tạo tự động bởi bộ nhập đề V5.5 (${questions.length} câu hỏi).`,
      isDemo: false,
      isCustom: true
    },
    modules: [
      {
        id: moduleId,
        code: moduleCode,
        name: moduleName,
        bankId: `${cleanSubId.toLowerCase()}-${moduleId.toLowerCase()}`,
        bankVersion: 1,
        hasAlgorithmLab: false,
        chapters: [{ id: 1, title: 'Phần 1: Tổng hợp' }],
        topics,
        lessons: [],
        questions,
        flashcards: [],
        examConfigs,
        versionHistory: []
      }
    ]
  };
}
