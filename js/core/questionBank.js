/**
 * FU Study V4.1 — Centralized Question Bank, Deduplication, Ingestion,
 * Filtering, Validation & Uniform Random Sampling.
 *
 * Pure leaf module: MUST NOT import subjectCatalog.js, engine.js, or examBuilder.js
 * to avoid circular ESM dependencies.
 */

export const CANONICAL_DIAGRAM_GROUPS = {
  pt3_d02_q021_scc: 'canon_scc_6v_A',
  fe_su26_q39_scc: 'canon_scc_6v_A',
  pt3_d01_q03_dijkstra: 'canon_dijkstra_6v_ABEZ',
  fe_fa26_q42_dijk: 'canon_dijkstra_6v_ABEZ',
  pt3_d02_q051_tree: 'canon_tree_13v_e',
  fe_su26_q43_tree: 'canon_tree_13v_e',
  pt3_d02_q107_trees: 'canon_3graphs_trees',
  fe_su26_q44_trees: 'canon_3graphs_trees',
  pt3_d01_q04_tree: 'canon_tree_19v_as',
  fe_su26_q48_tree: 'canon_tree_19v_as'
};

export const CH10_TOPIC_UNIFY_MAP = {
  '10.1–10.2 Terminology & Special Graphs': '10.2 Graph Terminology and Special Types of Graphs',
  '10.3 Representations & Isomorphism': '10.3 Representing Graphs and Graph Isomorphism',
  '10.5 Euler & Hamilton Paths': '10.5 Euler and Hamilton Paths'
};

export const MAD101_EXCLUDED_SLOTS = [
  {
    scope: 'PT3',
    sourceSet: 'PT3 Đề 01',
    slotNumber: 2,
    status: 'INVALID_SOURCE',
    reason: 'Ảnh câu 2 trùng câu 1'
  },
  {
    scope: 'PT3',
    sourceSet: 'PT3 Đề 01',
    slotNumber: 7,
    status: 'INVALID_SOURCE',
    reason: 'Liên kết ảnh câu 7 bị lỗi, thiếu đề và hình'
  },
  {
    scope: 'FE',
    sourceSet: 'FE FA26 521063',
    slotNumber: 17,
    status: 'INVALID_SOURCE',
    reason: 'Ảnh bị cắt từ phương án B, thiếu khóa đáp án'
  },
  {
    scope: 'FE',
    sourceSet: 'FE SU26 B5',
    slotNumber: 7,
    status: 'AMBIGUOUS',
    reason: 'Chưa rõ hai sinh viên có bắt buộc khác nhau'
  },
  {
    scope: 'FE',
    sourceSet: 'FE SU26 B5',
    slotNumber: 47,
    status: 'AMBIGUOUS',
    reason: 'Cách hiểu biểu thức trung tố có hoặc không có ngoặc chưa thống nhất'
  }
];

export function normalizeTextForFingerprint(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    // Strip known presentation tags only. Comparisons such as x < 3 or x > 5 are data.
    .replace(/<\/?(?:span|div|p|br|table|tbody|thead|tr|td|th|strong|em|code|pre|ul|li)(?:\s+[\w:-]+=(?:"[^"]*"|'[^']*'))*\s*\/?>/gi, ' ')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\$/g, '')
    .replace(/[−–—]/g, '-')
    .replace(/×/g, '*')
    .replace(/↑/g, '^')
    .replace(/\\le\b/g, '<=')
    .replace(/\\ge\b/g, '>=')
    .replace(/\\neq\b/g, '!=')
    .replace(/\s+/g, ' ')
    .trim();
}

export function computeDiagramSignature(diagramId, getDiagramSvg = null) {
  if (!diagramId) return 'no_diagram';
  if (CANONICAL_DIAGRAM_GROUPS[diagramId]) {
    return `canon:${CANONICAL_DIAGRAM_GROUPS[diagramId]}`;
  }
  if (typeof getDiagramSvg === 'function') {
    const svg = getDiagramSvg(diagramId);
    if (typeof svg === 'string' && svg.trim()) {
      const circles = (svg.match(/<circle\b/gi) || []).length;
      const lines = (svg.match(/<line\b/gi) || []).length;
      const paths = (svg.match(/<path\b/gi) || []).length;
      const polygons = (svg.match(/<polygon\b/gi) || []).length;
      const arrows = (svg.match(/marker-end=/gi) || []).length;
      const texts = [...svg.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/gi)]
        .map(m => normalizeTextForFingerprint(m[1]))
        .filter(Boolean)
        .sort()
        .join('|');
      const coords = [...svg.matchAll(/<(?:line|path|circle)\b[^>]*>/gi)]
        .map(m => m[0].replace(/\s+/g, ' ').trim())
        .join(';');
      let coordHash = 0;
      for (let i = 0; i < coords.length; i += 1) {
        coordHash = ((coordHash << 5) - coordHash + coords.charCodeAt(i)) | 0;
      }
      return `svg:c${circles}_l${lines}_p${paths}_g${polygons}_a${arrows}_t[${texts}]_h${coordHash >>> 0}`;
    }
  }
  return `id:${diagramId}`;
}

export function normalizeQuestionFingerprint(q, getDiagramSvg = null) {
  const stem = normalizeTextForFingerprint(q?.question || '');
  const code = normalizeTextForFingerprint(q?.code || q?.matrixHtml || '');
  const diagram = computeDiagramSignature(q?.diagramId, getDiagramSvg);
  const options = Array.isArray(q?.options)
    ? q.options.map(o => normalizeTextForFingerprint(o)).sort()
    : [];
  return JSON.stringify({ stem, code, diagram, options });
}

export function normalizeOptionAnswerText(q) {
  if (!q || !Array.isArray(q.options)) return '';
  if (Array.isArray(q.answer)) {
    return q.answer
      .map(idx => normalizeTextForFingerprint(q.options[idx] ?? ''))
      .sort()
      .join('||');
  }
  return normalizeTextForFingerprint(q.options[q.answer] ?? '');
}

export function validateIncomingQuestion(q) {
  if (!q || typeof q !== 'object') {
    return { ok: false, reason: 'invalid_object' };
  }
  if (!(Number.isSafeInteger(q.id) || (typeof q.id === 'string' && q.id.trim()))) {
    return { ok: false, reason: 'invalid_id' };
  }
  if (typeof q.question !== 'string' || !q.question.trim()) {
    return { ok: false, reason: 'empty_question' };
  }
  if (!Array.isArray(q.options) || q.options.length < 2) {
    return { ok: false, reason: 'insufficient_options' };
  }
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) {
    return { ok: false, reason: 'invalid_answer_index' };
  }
  if (q.isScorable === false) {
    return { ok: false, reason: 'non_scorable' };
  }
  const st = String(q.status || '').toLowerCase();
  if (st && ['pending', 'invalid_source', 'ambiguous', 'needs_review'].includes(st)) {
    return { ok: false, reason: `status_${st}` };
  }
  const vst = String(q.verificationStatus || '').toUpperCase();
  if (vst && ['INVALID_SOURCE', 'AMBIGUOUS', 'NEEDS_REVIEW'].includes(vst)) {
    return { ok: false, reason: `verification_${vst}` };
  }
  return { ok: true };
}

function cloneQuestionForBank(q, sourceLabel, scope) {
  const sources = Array.isArray(q.sources) ? [...q.sources] : [];
  if (sourceLabel && !sources.includes(sourceLabel)) sources.push(sourceLabel);
  const legacyIds = Array.isArray(q.legacyIds) ? [...q.legacyIds] : [];
  const bankScopes = Array.isArray(q.bankScopes) ? [...q.bankScopes] : [];
  if (scope && !bankScopes.includes(scope)) bankScopes.push(scope);
  return {
    ...q,
    sources,
    legacyIds,
    bankScopes
  };
}

export function ingestQuestionBatch(existingBank = [], incomingItems = [], options = {}) {
  const {
    scope = 'PT3',
    sourceLabel = 'batch',
    getDiagramSvg = null,
    preferIncoming = false
  } = options;

  const bank = [];
  const byId = Object.create(null);
  const aliasToCanonicalId = Object.create(null);
  const byFingerprint = new Map();

  for (const existing of existingBank) {
    const cloned = cloneQuestionForBank(existing, null, null);
    const fp = normalizeQuestionFingerprint(cloned, getDiagramSvg);
    const idx = bank.length;
    bank.push(cloned);
    byId[String(cloned.id)] = cloned;
    aliasToCanonicalId[String(cloned.id)] = cloned.id;
    for (const lid of cloned.legacyIds) {
      aliasToCanonicalId[String(lid)] = cloned.id;
    }
    if (!byFingerprint.has(fp)) {
      byFingerprint.set(fp, idx);
    }
  }

  const report = {
    added: 0,
    duplicates: [],
    conflicts: [],
    invalid: [],
    total: bank.length
  };

  for (const item of incomingItems || []) {
    const check = validateIncomingQuestion(item);
    if (!check.ok) {
      report.invalid.push({ id: item?.id ?? null, reason: check.reason });
      continue;
    }

    const itemSource = item.sourceRef || item.source || sourceLabel;
    const fp = normalizeQuestionFingerprint(item, getDiagramSvg);

    const knownId = aliasToCanonicalId[String(item.id)];
    if (knownId !== undefined && String(bank[byFingerprint.get(fp)]?.id) !== String(knownId)) {
      report.conflicts.push({ existingId: knownId, incomingId: item.id, source: itemSource, reason: 'id_conflict' });
      continue;
    }
    if (byFingerprint.has(fp)) {
      const existingIdx = byFingerprint.get(fp);
      const existing = bank[existingIdx];
      const existingAns = normalizeOptionAnswerText(existing);
      const incomingAns = normalizeOptionAnswerText(item);

      if (existingAns !== incomingAns) {
        report.conflicts.push({
          existingId: existing.id,
          incomingId: item.id,
          source: itemSource,
          existingAnswer: existing.options[existing.answer],
          incomingAnswer: item.options[item.answer],
          reason: 'answer_key_conflict'
        });
        continue;
      }

      const mergedSources = [...new Set([...(existing.sources || []), itemSource].filter(Boolean))];
      const mergedLegacyIds = [...new Set([...(existing.legacyIds || [])].map(String))];
      const mergedScopes = [...new Set([...(existing.bankScopes || []), scope].filter(Boolean))];

      if (preferIncoming) {
        if (String(existing.id) !== String(item.id) && !mergedLegacyIds.includes(String(existing.id))) {
          mergedLegacyIds.push(String(existing.id));
        }
        const replaced = {
          ...cloneQuestionForBank(item, itemSource, scope),
          sources: mergedSources,
          legacyIds: mergedLegacyIds,
          bankScopes: mergedScopes
        };
        bank[existingIdx] = replaced;
        delete byId[String(existing.id)];
        byId[String(replaced.id)] = replaced;
        aliasToCanonicalId[String(replaced.id)] = replaced.id;
        for (const lid of mergedLegacyIds) {
          aliasToCanonicalId[String(lid)] = replaced.id;
        }
      } else {
        if (String(item.id) !== String(existing.id) && !mergedLegacyIds.includes(String(item.id))) {
          mergedLegacyIds.push(String(item.id));
        }
        existing.sources = mergedSources;
        existing.legacyIds = mergedLegacyIds;
        existing.bankScopes = mergedScopes;
        for (const lid of mergedLegacyIds) {
          aliasToCanonicalId[String(lid)] = existing.id;
        }
      }

      report.duplicates.push({
        existingId: bank[existingIdx].id,
        incomingId: item.id,
        source: itemSource
      });
      continue;
    }

    const cloned = cloneQuestionForBank(item, itemSource, scope);
    const candidateId = String(cloned.id);
    const idx = bank.length;
    bank.push(cloned);
    byId[candidateId] = cloned;
    aliasToCanonicalId[candidateId] = cloned.id;
    byFingerprint.set(fp, idx);
    report.added += 1;
  }

  report.total = bank.length;
  return { bank, byId, aliasToCanonicalId, report };
}

export function buildUnifiedMad101Banks({
  pt3OldQuestions = [],
  pt3NewQuestions = [],
  feQuestions = [],
  getDiagramSvg = null
} = {}) {
  const pt3Step1 = ingestQuestionBatch([], pt3OldQuestions, {
    scope: 'PT3',
    sourceLabel: 'PT3 Ngân hàng lõi',
    getDiagramSvg
  });
  const pt3 = ingestQuestionBatch(pt3Step1.bank, pt3NewQuestions, {
    scope: 'PT3',
    sourceLabel: 'PT3 Đề tổng hợp',
    getDiagramSvg
  });

  const fe = ingestQuestionBatch([], feQuestions, {
    scope: 'FE',
    sourceLabel: 'MAD101 FE V4.0.1',
    getDiagramSvg
  });

  const allStep1 = ingestQuestionBatch([], fe.bank, {
    scope: 'ALL',
    sourceLabel: 'MAD101 FE V4.0.1',
    getDiagramSvg
  });
  const allRaw = ingestQuestionBatch(allStep1.bank, pt3.bank, {
    scope: 'ALL',
    sourceLabel: 'MAD101 PT3',
    getDiagramSvg,
    preferIncoming: false
  });

  // Unify Ch.10 topic names in MAD101::ALL so Ch.10 doesn't split into duplicate labels
  const unifiedAllBank = allRaw.bank.map(q => {
    const mappedTopic = CH10_TOPIC_UNIFY_MAP[q.topic] || q.topic;
    if (mappedTopic === q.topic) return q;
    return { ...q, rawTopic: q.topic, topic: mappedTopic };
  });
  const unifiedAllById = {};
  for (const q of unifiedAllBank) {
    unifiedAllById[String(q.id)] = q;
    for (const lid of q.legacyIds || []) {
      unifiedAllById[String(lid)] = q;
    }
  }

  return {
    pt3,
    fe,
    all: {
      bank: unifiedAllBank,
      byId: unifiedAllById,
      aliasToCanonicalId: allRaw.aliasToCanonicalId,
      report: allRaw.report
    },
    excludedSlots: MAD101_EXCLUDED_SLOTS
  };
}

import {
  computeGradedPlan,
  getQuestionFamily,
  getRecentDrawIds,
  gradedSample,
  resolveDifficulty
} from './gradedBank.js';

export { computeGradedPlan };

const BANK_INDEX_CACHE = new WeakMap();

export function createBankIndex(questions = []) {
  const byId = new Map();
  const byTopic = new Map();
  const byChapter = new Map();
  const byDifficulty = { easy: [], medium: [], hard: [] };
  const byFamily = new Map();
  const familyById = new Map();
  const orderById = new Map();
  const notebookQuestions = [];

  for (let i = 0; i < questions.length; i += 1) {
    const q = questions[i];
    if (!q) continue;
    const key = String(q.id);
    byId.set(key, q);
    orderById.set(key, i);

    const ch = Number(q.chapter);
    let chArr = byChapter.get(ch);
    if (!chArr) { chArr = []; byChapter.set(ch, chArr); }
    chArr.push(q);

    if (q.topic) {
      let tArr = byTopic.get(q.topic);
      if (!tArr) { tArr = []; byTopic.set(q.topic, tArr); }
      tArr.push(q);
    }

    const diff = resolveDifficulty(q);
    byDifficulty[diff].push(q);

    const fam = getQuestionFamily(q);
    familyById.set(key, fam);
    let fArr = byFamily.get(fam);
    if (!fArr) { fArr = []; byFamily.set(fam, fArr); }
    fArr.push(q);

    if (q.photo) notebookQuestions.push(q);
  }

  return { byId, byTopic, byChapter, byDifficulty, byFamily, familyById, orderById, notebookQuestions };
}

function getBankIndex(questions = []) {
  if (!Array.isArray(questions)) return createBankIndex([]);
  let idx = BANK_INDEX_CACHE.get(questions);
  if (!idx) {
    idx = createBankIndex(questions);
    BANK_INDEX_CACHE.set(questions, idx);
  }
  return idx;
}

export function filterBankQuestions(questions = [], filters = {}, progress = null) {
  const chaptersSet = new Set((filters.chapters || []).map(Number).filter(Number.isFinite));
  const topicsSet = new Set((filters.topics || []).filter(Boolean));
  const difficultiesSet = new Set(
    (filters.difficulties || []).filter(d => d === 'easy' || d === 'medium' || d === 'hard')
  );
  const originFilter = filters.originFilter || 'all';
  const onlyUnseen = Boolean(filters.onlyUnseen);
  const onlyWrong = Boolean(filters.onlyWrong);
  const onlyStarred = Boolean(filters.onlyStarred);
  const notebookOnly = Boolean(filters.notebookOnly);

  const qStats = progress?.questionStats || {};
  const mistakes = progress?.mistakeBook || {};
  const starred = progress?.starred || {};

  // Use narrowest indexed candidate list to avoid scanning full bank when possible.
  let source = questions;
  const needsOrderRestore = false;
  let sortByOrder = needsOrderRestore;

  if (questions.length > 0) {
    const idx = getBankIndex(questions);
    if (notebookOnly) {
      source = idx.notebookQuestions;
    } else if (onlyWrong) {
      source = [];
      for (const [k, m] of Object.entries(mistakes)) {
        if (m?.status === 'needs_review') {
          const q = idx.byId.get(String(k));
          if (q) source.push(q);
        }
      }
      sortByOrder = true;
    } else if (onlyStarred) {
      source = [];
      for (const [k, v] of Object.entries(starred)) {
        if (v) {
          const q = idx.byId.get(String(k));
          if (q) source.push(q);
        }
      }
      sortByOrder = true;
    } else if (topicsSet.size > 0) {
      source = [];
      for (const t of topicsSet) {
        const arr = idx.byTopic.get(t);
        if (arr) source.push(...arr);
      }
      sortByOrder = topicsSet.size > 1;
    } else if (chaptersSet.size > 0) {
      source = [];
      for (const ch of chaptersSet) {
        const arr = idx.byChapter.get(ch);
        if (arr) source.push(...arr);
      }
      sortByOrder = chaptersSet.size > 1;
    }

    if (sortByOrder && source.length > 1) {
      source.sort((a, b) => (idx.orderById.get(String(a.id)) ?? 0) - (idx.orderById.get(String(b.id)) ?? 0));
    }
  }

  return source.filter(q => {
    if (notebookOnly && !q.photo) return false;
    if (chaptersSet.size > 0 && !chaptersSet.has(Number(q.chapter))) return false;
    if (topicsSet.size > 0 && !topicsSet.has(q.topic)) return false;
    if (difficultiesSet.size > 0 && !difficultiesSet.has(resolveDifficulty(q))) return false;

    if (originFilter === 'official' && q.origin === 'self_authored') return false;
    if (originFilter === 'self_authored' && q.origin !== 'self_authored') return false;

    const key = String(q.id);
    if (onlyUnseen && (progress?.examLatest?.[key] || progress?.practiceLatest?.[key] || (qStats[key]?.attempts || 0) > 0)) return false;
    if (onlyWrong && mistakes[key]?.status !== 'needs_review') return false;
    if (onlyStarred && !starred[key]) return false;

    return true;
  });
}

export function parsePositiveIntStrict(raw) {
  const str = String(raw ?? '').trim();
  if (!/^\d+$/.test(str)) return null;
  const num = Number(str);
  if (!Number.isSafeInteger(num) || num < 1) return null;
  return num;
}

export function validateBankSessionRequest({
  countRaw,
  minutesRaw,
  unlimitedTime = false,
  mode = 'practice',
  availableCount = 0
} = {}) {
  if (availableCount === 0) {
    return {
      ok: false,
      code: 'NO_QUESTIONS',
      message: 'Không có câu hỏi nào khớp với bộ lọc hiện tại. Hãy nới lỏng hoặc xóa bộ lọc.'
    };
  }

  const count = parsePositiveIntStrict(countRaw);
  if (count === null) {
    return {
      ok: false,
      code: 'INVALID_COUNT',
      message: 'Số câu phải là số nguyên dương (từ 1 trở lên, không nhập số âm hoặc thập phân).'
    };
  }

  if (count > availableCount) {
    return {
      ok: false,
      code: 'EXCEEDS_AVAILABLE',
      count,
      availableCount,
      message: `Ngân hàng sau khi lọc chỉ có ${availableCount} câu (bạn đang nhập ${count} câu).`
    };
  }

  if (mode === 'exam') {
    if (unlimitedTime) {
      return {
        ok: false,
        code: 'EXAM_REQUIRES_TIME',
        message: 'Chế độ Thi thử bắt buộc có thời gian làm bài. Hãy bỏ chọn "Không giới hạn" và nhập số phút.'
      };
    }
    const minutes = parsePositiveIntStrict(minutesRaw);
    if (minutes === null || minutes > 600) {
      return {
        ok: false,
        code: 'INVALID_MINUTES',
        message: 'Thời gian thi thử phải là số phút nguyên dương (1–600 phút).'
      };
    }
    return { ok: true, count, minutes, unlimitedTime: false };
  }

  if (!unlimitedTime) {
    const minutes = parsePositiveIntStrict(minutesRaw);
    if (minutes === null || minutes > 600) {
      return {
        ok: false,
        code: 'INVALID_MINUTES',
        message: 'Thời gian luyện tập phải là số phút nguyên dương (1–600 phút), hoặc chọn "Không giới hạn".'
      };
    }
    return { ok: true, count, minutes, unlimitedTime: false };
  }

  return { ok: true, count, minutes: null, unlimitedTime: true };
}

export function sampleUniformQuestions(pool = [], count = 0, { shuffleQuestions = true, rng = Math.random } = {}) {
  const n = pool.length;
  if (n === 0 || count <= 0) return [];
  const k = Math.min(n, count);

  const indices = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }

  const pickedIndices = indices.slice(0, k);
  if (!shuffleQuestions) {
    pickedIndices.sort((a, b) => a - b);
  }
  return pickedIndices.map(i => pool[i]);
}

// Learn from the whole module, including questions hidden by the current filters.
export function reviewPriorities(pool, progress) {
  const stats = new Map();
  for (const q of pool) {
    if (!q.topic) continue;
    const exam = progress?.examLatest?.[q.id];
    const practice = progress?.practiceLatest?.[q.id];
    const latest = !exam || (practice && practice.updatedAt > exam.updatedAt) ? practice : exam;
    if (typeof latest?.isCorrect !== 'boolean') continue;
    const row = stats.get(q.topic) || { total: 0, correct: 0 };
    row.total++;
    if (latest.isCorrect) row.correct++;
    stats.set(q.topic, row);
  }
  function rank(q) {
    if (progress?.mistakeBook?.[q.id]?.status === 'needs_review') return -1;
    const row = stats.get(q.topic);
    return row && row.correct / row.total < 0.7 ? row.correct / row.total : 1;
  }
  return { rank, stats };
}

export function reviewSummary(bank, candidates, progress) {
  const { rank, stats } = reviewPriorities(bank, progress);
  const weak = new Set();
  let mistakes = 0;
  for (const q of candidates) {
    if (rank(q) === -1) mistakes++;
    const row = stats.get(q.topic);
    if (row && row.correct / row.total < 0.7) weak.add(q.topic);
  }
  const topics = [...weak].map(topic => ({ topic, ...stats.get(topic) }))
    .sort((a,b) => a.correct/a.total - b.correct/b.total);
  return { mistakes, topics };
}

const DIFF_SORT_RANK = { easy: 0, medium: 1, hard: 2 };

function sampleForReview(pool, count, progress, shuffleQuestions, rng, filters, bank) {
  const rank = filters.prioritizeReview ? reviewPriorities(bank, progress).rank : () => 0;
  const idx = getBankIndex(bank);
  const recent = getRecentDrawIds(progress, 3, idx.familyById);
  const useProgressive = Boolean(filters.progressive) && shuffleQuestions;

  // Group candidates by priority tier:
  // -1 = mistakes (needs_review), [0, 0.7) = weak topics (ordered weakest first), 1 = rest
  const shuffled = sampleUniformQuestions(pool, pool.length, { rng });
  const tierMap = new Map();
  for (const q of shuffled) {
    const p = filters.prioritizeReview ? (rank(q) === -1 ? -1 : rank(q) < 1 ? 0 : 1) : 0;
    const topicAccuracy = rank(q);
    if (!tierMap.has(p)) tierMap.set(p, []);
    tierMap.get(p).push({ q, topicAccuracy });
  }

  const orderedTiers = [-1, 0, 1].filter(t => tierMap.has(t));
  const selected = [];
  const usedFamilies = new Map();
  const isSeen = idStr => Boolean(
    progress?.examLatest?.[idStr] ||
    progress?.practiceLatest?.[idStr] ||
    (progress?.questionStats?.[idStr]?.attempts || 0) > 0
  );

  for (const tier of orderedTiers) {
    const remainingSlots = count - selected.length;
    if (remainingSlots <= 0) break;
    const items = tierMap.get(tier);

    // For remaining (non-mistake, non-weak) tier with progressive ON, draw with 30/40/30 gradedSample
    if (tier === 1 && useProgressive && items.length > remainingSlots) {
      const graded = gradedSample(
        items.map(x => x.q),
        remainingSlots,
        progress,
        { balanceTopics: Boolean(filters.balanceTopics), familyById: idx.familyById }
      );
      for (const q of graded) {
        const fam = idx.familyById.get(String(q.id)) || getQuestionFamily(q);
        usedFamilies.set(fam, (usedFamilies.get(fam) || 0) + 1);
      }
      selected.push(...graded);
      continue;
    }

    // Pick within tier respecting topic balance, per-tier family diversity, unseen & recent 3 draws
    const seenTopic = new Map();
    const seenFamInTier = new Map();
    const scored = items.map(item => {
      const idStr = String(item.q.id);
      const fam = idx.familyById.get(idStr) || getQuestionFamily(item.q);
      const topicRound = filters.balanceTopics ? (seenTopic.get(item.q.topic) || 0) : 0;
      seenTopic.set(item.q.topic, topicRound + 1);
      const famRound = (usedFamilies.get(fam) || 0) + (seenFamInTier.get(fam) || 0);
      seenFamInTier.set(fam, (seenFamInTier.get(fam) || 0) + 1);
      const seenFlag = isSeen(idStr) ? 1 : 0;
      const recId = recent.idPenalty.get(idStr) || 0;
      const weakBoost = tier === 0 ? item.topicAccuracy : 0;
      return { q: item.q, fam, topicRound, famRound, seenFlag, recId, weakBoost };
    }).sort((a, b) =>
      (filters.balanceTopics ? (a.topicRound - b.topicRound) || (a.weakBoost - b.weakBoost) : (a.weakBoost - b.weakBoost)) ||
      (a.famRound - b.famRound) ||
      (a.seenFlag - b.seenFlag) ||
      (a.recId - b.recId)
    );

    const tierPicked = scored.slice(0, remainingSlots).map(x => {
      usedFamilies.set(x.fam, (usedFamilies.get(x.fam) || 0) + 1);
      return x.q;
    });

    if (useProgressive) {
      tierPicked.sort((a, b) => DIFF_SORT_RANK[resolveDifficulty(a)] - DIFF_SORT_RANK[resolveDifficulty(b)]);
    }
    selected.push(...tierPicked);
  }

  if (!shuffleQuestions) {
    const pickedSet = new Set(selected);
    return pool.filter(q => pickedSet.has(q));
  }
  return selected;
}

function defaultSnapshotBuilder(q, { shuffleOptions = true, rng = Math.random } = {}) {
  const opts = Array.isArray(q.options) ? [...q.options] : [];
  const locked = Boolean(q.isOptionShuffleLocked) || q.shuffleOptions === false;
  const shouldShuffle = Boolean(shuffleOptions) && !locked && opts.length > 1;

  const perm = opts.map((_, i) => i);
  if (shouldShuffle) {
    for (let i = perm.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1));
      [perm[i], perm[j]] = [perm[j], perm[i]];
    }
  }

  const newOptions = perm.map(origIdx => opts[origIdx]);
  const newAnswer = perm.indexOf(q.answer);
  return {
    ...q,
    options: newOptions,
    answer: newAnswer >= 0 ? newAnswer : q.answer,
    optionMap: perm,
    originalAnswer: q.answer
  };
}

export function buildBankQuizSession({
  bankQuestions = [],
  config = {},
  progress = null,
  bundle = {},
  mode = 'practice',
  nowMs = Date.now(),
  rng = Math.random,
  fixedQuestionIds = null,
  snapshotBuilder = null
} = {}) {
  const makeSnapshot = typeof snapshotBuilder === 'function' ? snapshotBuilder : defaultSnapshotBuilder;
  const shuffleOptions = config.shuffleOptions !== false;
  const shuffleQuestions = config.shuffleQuestions !== false;

  let picked = [];
  let minutes = null;
  let unlimitedTime = Boolean(config.unlimitedTime);

  if (Array.isArray(fixedQuestionIds) && fixedQuestionIds.length > 0) {
    const lookup = bundle.bankQuestionsById || bundle.resolvedQuestionsById || bundle.allQuestionsById || {};
    for (const id of fixedQuestionIds) {
      const q = lookup[String(id)] || bankQuestions.find(item => String(item.id) === String(id));
      if (q) picked.push(q);
    }
    const timeVal = validateBankSessionRequest({
      countRaw: String(picked.length || 1),
      minutesRaw: config.minutesRaw ?? config.minutes ?? '20',
      unlimitedTime,
      mode,
      availableCount: Math.max(1, picked.length)
    });
    if (!timeVal.ok) {
      return { session: null, validation: timeVal, error: timeVal.message };
    }
    minutes = timeVal.minutes;
    unlimitedTime = timeVal.unlimitedTime;
  } else {
    const pool = filterBankQuestions(bankQuestions, config.filters || {}, progress);
    const val = validateBankSessionRequest({
      countRaw: config.countRaw ?? config.count ?? '15',
      minutesRaw: config.minutesRaw ?? config.minutes ?? '20',
      unlimitedTime,
      mode,
      availableCount: pool.length
    });
    if (!val.ok) {
      return { session: null, validation: val, error: val.message };
    }
    const bankIndex = getBankIndex(bankQuestions);
    picked = config.filters?.progressive && !config.filters.prioritizeReview && shuffleQuestions
      ? gradedSample(sampleUniformQuestions(pool, pool.length, { rng }), val.count, progress, {
          balanceTopics: Boolean(config.filters.balanceTopics),
          familyById: bankIndex.familyById
        })
      : config.filters?.prioritizeReview || config.filters?.balanceTopics
      ? sampleForReview(pool, val.count, progress, shuffleQuestions, rng, config.filters, bankQuestions)
      : sampleUniformQuestions(pool, val.count, { shuffleQuestions, rng });
    minutes = val.minutes;
    unlimitedTime = val.unlimitedTime;
  }

  const questionSnapshots = {};
  const questionIds = [];
  for (const q of picked) {
    const snap = makeSnapshot(q, { shuffleOptions, rng });
    questionIds.push(q.id);
    questionSnapshots[String(q.id)] = snap;
  }

  const scopeLabel =
    bundle.moduleId === 'ALL'
      ? 'Toàn bộ MAD101'
      : bundle.moduleCode || bundle.subjectCode || 'MAD101';
  const timePart = minutes ? `${minutes} phút` : 'Không giới hạn';
  const title = `Ngân hàng ${scopeLabel} · ${questionIds.length} câu · ${timePart}`;

  const hasTimer = mode === 'exam' || (!unlimitedTime && Number.isFinite(minutes) && minutes > 0);
  const durationSeconds = hasTimer ? minutes * 60 : null;
  const expiresAt = hasTimer ? nowMs + durationSeconds * 1000 : null;

  const session = {
    schemaVersion: 2,
    kind: mode === 'exam' ? 'exam' : 'practice',
    modeKey: mode === 'exam' ? 'bank_custom' : 'bank_practice',
    attemptId: `bank_${mode}_${nowMs}_${Math.floor(rng() * 1e6)}`,
    scopeKey: bundle.scopeKey || 'MAD101::PT3',
    bankId: bundle.bankId || 'mad101-pt3',
    bankVersion: bundle.bankVersion || 1,
    title,
    shortBadge: `${scopeLabel} · ${questionIds.length}c`,
    questionIds,
    questionSnapshots,
    currentIndex: 0,
    answers: {},
    startedAt: nowMs,
    ...(mode === 'exam' ? { flags: {} } : { checked: {} }),
    ...(hasTimer ? { durationSeconds, expiresAt } : {}),
    bankConfig: {
      scope: config.scope || bundle.moduleId || 'PT3',
      countRaw: String(questionIds.length),
      minutesRaw: minutes ? String(minutes) : String(config.minutesRaw || '20'),
      unlimitedTime,
      shuffleQuestions,
      shuffleOptions,
      filters: {
        chapters: [...(config.filters?.chapters || [])],
        topics: [...(config.filters?.topics || [])],
        onlyUnseen: Boolean(config.filters?.onlyUnseen),
        onlyWrong: Boolean(config.filters?.onlyWrong),
        progressive: Boolean(config.filters?.progressive),
        notebookOnly: Boolean(config.filters?.notebookOnly),
        balanceTopics: Boolean(config.filters?.balanceTopics),
        prioritizeReview: Boolean(config.filters?.prioritizeReview),
        onlyStarred: Boolean(config.filters?.onlyStarred),
        originFilter: config.filters?.originFilter || 'all'
      }
    }
  };

  return { session, validation: { ok: true, count: questionIds.length, minutes, unlimitedTime }, error: null };
}
