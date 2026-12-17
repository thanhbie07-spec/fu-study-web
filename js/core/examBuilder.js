import { cloneQuestionSnapshot, createAttemptId, filterCustomQuestions, shuffleArray } from './engine.js';
import { DEFAULT_MAD101_BUNDLE } from './subjectCatalog.js';

export const DIFFICULTY_LEVELS = ['easy', 'medium', 'hard', 'unclassified'];
export const DIFFICULTY_LABELS = {
  easy: 'Dễ',
  medium: 'Trung bình',
  hard: 'Khó',
  unclassified: 'Chưa phân loại'
};

export function getQuestionDifficulty(q) {
  const d = q?.difficulty;
  return d === 'easy' || d === 'medium' || d === 'hard' ? d : 'unclassified';
}

export function isOptionShuffleLocked(q) {
  if (!q) return false;
  if (q.lockOptionOrder === true || q.shuffleOptions === false) return true;
  const opts = Array.isArray(q.options) ? q.options : [];
  const posPattern = /\b(all of the above|none of the above|both [a-f] and [a-f]|tất cả các (đáp án|phương án)|cả [a-f] và [a-f]|không có (đáp án|phương án) nào)\b/i;
  const plain = value => String(value ?? '').normalize('NFC')
    .replace(/<[^>]*>|&nbsp;|&#160;/gi, ' ').replace(/\s+/g, ' ');
  const reference = /(?:^|[^\p{L}\p{N}_])(?:câu|đáp án|lựa chọn|phương án|option|choice|answer)\s+\(?[A-F](?![\p{L}\p{N}_])/iu;
  return opts.some(o => posPattern.test(plain(o))) ||
    [q.question, q.explanation, ...opts].some(value => reference.test(plain(value)));
}

export function createSeededRng(seed = 123456789) {
  let a = Number(seed) >>> 0 || 1;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildShuffledQuestionSnapshot(q, { shuffleOptions = false, rng = Math.random } = {}) {
  const base = cloneQuestionSnapshot(q);
  const n = base.options.length;
  const locked = !shuffleOptions || isOptionShuffleLocked(q) || n <= 1;
  const optionOrder = locked
    ? Array.from({ length: n }, (_, i) => i)
    : shuffleArray(Array.from({ length: n }, (_, i) => i), rng);

  const mappedOptions = optionOrder.map(i => base.options[i]);
  const mappedAnswer = optionOrder.indexOf(base.answer);

  return {
    ...base,
    options: mappedOptions,
    answer: mappedAnswer >= 0 ? mappedAnswer : base.answer,
    originalAnswer: base.answer,
    optionMap: optionOrder,
    optionsShuffled: optionOrder.some((o, idx) => o !== idx)
  };
}

export function getEligibleQuestions(bundle = DEFAULT_MAD101_BUNDLE, filters = {}, progress = {}) {
  const base = filterCustomQuestions(bundle.allQuestions || [], {
    chapters: filters.chapters || [],
    topics: filters.topics || [],
    poolMode: filters.poolMode || 'all',
    onlyUnseen: Boolean(filters.onlyUnseen),
    onlyWrong: Boolean(filters.onlyWrong),
    onlyStarred: Boolean(filters.onlyStarred)
  }, progress);

  const diffSet = Array.isArray(filters.difficulties) && filters.difficulties.length > 0
    ? new Set(filters.difficulties)
    : null;
  const search = String(filters.search || '').trim().toLowerCase();

  return base.filter(q => {
    if (diffSet && !diffSet.has(getQuestionDifficulty(q))) return false;
    if (search) {
      const matchId = String(q.id).toLowerCase().includes(search);
      const matchText = String(q.question || '').toLowerCase().includes(search);
      if (!matchId && !matchText) return false;
    }
    return true;
  });
}

export function evaluateFixedTemplate(template, bundle = DEFAULT_MAD101_BUNDLE) {
  const ids = Array.isArray(template?.selectedQuestionIds) ? template.selectedQuestionIds : [];
  const seen = new Set();
  const validQuestions = [];
  const missingIds = [];

  for (const id of ids) {
    const key = String(id);
    if (seen.has(key)) continue;
    seen.add(key);
    const q = bundle.allQuestionsById?.[key];
    if (q && !q.archived) validQuestions.push(q);
    else missingIds.push(id);
  }

  const errors = [];
  if (ids.length === 0) errors.push('Chưa chọn câu hỏi nào cho đề cố định.');
  if (missingIds.length > 0) errors.push(`Có ${missingIds.length} câu hỏi không còn trong ngân hàng hoạt động: ${missingIds.join(', ')}.`);

  return {
    ok: errors.length === 0 && validQuestions.length > 0,
    mode: 'fixed',
    totalRequested: ids.length,
    totalAvailable: validQuestions.length,
    totalDeficit: missingIds.length,
    missingIds,
    selectedQuestions: validQuestions,
    errors
  };
}

export function evaluateMatrixTemplate(template, bundle = DEFAULT_MAD101_BUNDLE, progress = {}, { rng = Math.random } = {}) {
  const rows = Array.isArray(template?.matrixRows) ? template.matrixRows : [];
  const eligiblePool = getEligibleQuestions(bundle, template?.filters || {}, progress);
  const errors = [];

  if (rows.length === 0) {
    return {
      ok: false,
      mode: 'matrix',
      totalRequested: 0,
      totalMatched: 0,
      totalDeficit: 0,
      rowStatuses: [],
      selectedQuestions: [],
      matrixGroupByQId: {},
      errors: ['Ma trận chưa có hàng tiêu chí nào.']
    };
  }

  const rowStatuses = [];
  const slots = [];
  let totalRequested = 0;

  for (let rIdx = 0; rIdx < rows.length; rIdx++) {
    const row = rows[rIdx];
    const req = Math.max(0, Number(row.count) || 0);
    const label = row.label || (row.topic ? row.topic : row.chapter !== 'all' && row.chapter !== undefined ? `Chương ${row.chapter}` : `Nhóm ${rIdx + 1}`);
    const rowCandidates = eligiblePool.filter(q => {
      if (row.chapter !== undefined && row.chapter !== 'all' && row.chapter !== '' && Number(row.chapter) !== q.chapter) return false;
      if (row.topic && row.topic !== 'all' && row.topic !== q.topic) return false;
      if (row.difficulty && row.difficulty !== 'all' && row.difficulty !== getQuestionDifficulty(q)) return false;
      return true;
    });

    const avail = rowCandidates.length;
    const deficit = Math.max(0, req - avail);
    rowStatuses.push({
      id: row.id || `row_${rIdx}`,
      label,
      requested: req,
      available: avail,
      deficit
    });
    totalRequested += req;
    if (deficit > 0) {
      errors.push(`Hàng "${label}": yêu cầu ${req} câu nhưng chỉ có ${avail} câu khả dụng (thiếu ${deficit} câu).`);
    }

    const shuffledCands = shuffleArray(rowCandidates, rng);
    for (let k = 0; k < req; k++) {
      slots.push({ slotIdx: slots.length, rowLabel: label, candidates: shuffledCands });
    }
  }

  if (totalRequested === 0) {
    errors.push('Tổng số câu yêu cầu trong ma trận phải >= 1.');
  }

  // Exact bipartite matching (DFS augmenting path) so overlapping rows never duplicate a question
  const matchQToSlot = new Map();
  const matchedSlotToQ = new Map();

  function dfs(slotIdx, visitedQ) {
    const slot = slots[slotIdx];
    for (const q of slot.candidates) {
      const qKey = String(q.id);
      if (visitedQ.has(qKey)) continue;
      visitedQ.add(qKey);
      if (!matchQToSlot.has(qKey) || dfs(matchQToSlot.get(qKey), visitedQ)) {
        matchQToSlot.set(qKey, slotIdx);
        matchedSlotToQ.set(slotIdx, q);
        return true;
      }
    }
    return false;
  }

  let matchedCount = 0;
  for (let i = 0; i < slots.length; i++) {
    if (dfs(i, new Set())) matchedCount++;
  }

  const totalDeficit = Math.max(0, totalRequested - matchedCount);
  if (totalDeficit > 0 && errors.length === 0) {
    errors.push(`Các hàng trong ma trận có vùng giao nhau nên chỉ ghép được ${matchedCount}/${totalRequested} câu không trùng lặp (thiếu ${totalDeficit} câu).`);
  }

  const selectedQuestions = [];
  const matrixGroupByQId = {};
  if (totalDeficit === 0 && errors.length === 0) {
    for (let i = 0; i < slots.length; i++) {
      const q = matchedSlotToQ.get(i);
      if (q) {
        selectedQuestions.push(q);
        matrixGroupByQId[String(q.id)] = slots[i].rowLabel;
      }
    }
  }

  return {
    ok: errors.length === 0 && totalDeficit === 0 && selectedQuestions.length === totalRequested && totalRequested > 0,
    mode: 'matrix',
    totalRequested,
    totalMatched: matchedCount,
    totalDeficit,
    rowStatuses,
    selectedQuestions,
    matrixGroupByQId,
    errors
  };
}

export function generateExamVariants(
  template,
  bundle = DEFAULT_MAD101_BUNDLE,
  progress = {},
  {
    variantCount = template?.variantCount || 1,
    variantCodes = null,
    baseSeed = Date.now()
  } = {}
) {
  const errors = [];
  const minutes = Number(template?.minutes || 0);
  if (!String(template?.name || '').trim()) errors.push('Tên đề thi không được để trống.');
  if (!Number.isFinite(minutes) || minutes < 1) errors.push('Thời gian làm bài phải >= 1 phút.');

  const count = Math.max(1, Math.min(10, Number(variantCount) || 1));
  const codes = Array.isArray(variantCodes) && variantCodes.length >= count
    ? variantCodes.slice(0, count)
    : Array.from({ length: count }, (_, i) => String.fromCharCode(65 + i));

  const rng = createSeededRng(baseSeed);
  const evaluation =
    template?.mode === 'fixed'
      ? evaluateFixedTemplate(template, bundle)
      : evaluateMatrixTemplate(template, bundle, progress, { rng });

  if (!evaluation.ok) {
    return {
      ok: false,
      errors: [...errors, ...evaluation.errors],
      evaluation,
      variants: []
    };
  }
  if (errors.length > 0) {
    return { ok: false, errors, evaluation, variants: [] };
  }

  const baseQuestions = evaluation.selectedQuestions;
  const matrixGroupByQId = evaluation.matrixGroupByQId || {};
  const variants = [];

  for (let vIdx = 0; vIdx < codes.length; vIdx++) {
    const code = codes[vIdx];
    const vRng = createSeededRng(baseSeed + (vIdx + 1) * 7919);
    let orderedQuestions = template.shuffleQuestions ? shuffleArray(baseQuestions, vRng) : [...baseQuestions];

    if (template.shuffleQuestions && orderedQuestions.length > 1 && vIdx > 0) {
      const prevIds = variants[vIdx - 1].questionIds.map(String).join(',');
      if (orderedQuestions.map(q => String(q.id)).join(',') === prevIds) {
        orderedQuestions = [...orderedQuestions.slice(1), orderedQuestions[0]];
      }
    }

    const questionIds = orderedQuestions.map(q => q.id);
    const questionSnapshots = Object.fromEntries(
      orderedQuestions.map(q => [
        String(q.id),
        buildShuffledQuestionSnapshot(q, { shuffleOptions: Boolean(template.shuffleOptions), rng: vRng })
      ])
    );

    variants.push({
      code,
      version: template.version || 1,
      templateId: template.id || null,
      templateName: template.name,
      samplingMode: template.mode === 'fixed' ? 'fixed' : template.resamplePerAttempt ? 'resampled' : 'shared_set',
      questionIds,
      questionSnapshots,
      matrixGroupByQId,
      createdAt: Date.now()
    });
  }

  return {
    ok: true,
    errors: [],
    evaluation,
    variants
  };
}

export function createSessionFromBuilderVariant(
  variant,
  template,
  bundle = DEFAULT_MAD101_BUNDLE,
  { nowMs = Date.now(), rng = Math.random } = {}
) {
  const minutes = Math.max(1, Number(template?.minutes) || 30);
  const durationSeconds = minutes * 60;
  return {
    schemaVersion: 2,
    subjectId: bundle.subjectId,
    moduleId: bundle.moduleId,
    scopeKey: bundle.scopeKey,
    bankId: bundle.bankId,
    bankVersion: bundle.bankVersion,
    kind: 'exam',
    attemptId: createAttemptId('bld', nowMs, rng),
    modeKey: 'builder',
    templateId: template?.id || null,
    templateName: template?.name || variant.templateName || 'Đề nâng cao',
    templateVersion: template?.version || variant.version || 1,
    variantCode: variant.code || 'A',
    samplingMode: variant.samplingMode || 'shared_set',
    title: `${template?.name || variant.templateName} — Mã ${variant.code} (${variant.questionIds.length} câu)`,
    shortBadge: `Mã ${variant.code} • ${variant.questionIds.length}c`,
    questionIds: [...variant.questionIds],
    questionSnapshots: variant.questionSnapshots,
    matrixGroupByQId: variant.matrixGroupByQId || {},
    currentIndex: 0,
    answers: {},
    flags: {},
    durationSeconds,
    startedAt: nowMs,
    expiresAt: nowMs + durationSeconds * 1000
  };
}

export function validateSavedTemplateAgainstBundle(template, bundle = DEFAULT_MAD101_BUNDLE, progress = {}) {
  if (!template) return { ok: false, errors: ['Mẫu đề không tồn tại.'] };
  return template.mode === 'fixed'
    ? evaluateFixedTemplate(template, bundle)
    : evaluateMatrixTemplate(template, bundle, progress);
}

export function compareTemplateAttempts(examHistory = [], templateId) {
  if (!templateId || !Array.isArray(examHistory)) return [];
  const matching = examHistory
    .filter(e => e.templateId === templateId)
    .slice()
    .sort((a, b) => (a.submittedAt || 0) - (b.submittedAt || 0));

  return matching.map((e, i) => {
    const prev = i > 0 ? matching[i - 1] : null;
    const delta = prev ? Number((e.score10 - prev.score10).toFixed(2)) : null;
    return {
      attemptId: e.attemptId,
      submittedAt: e.submittedAt,
      variantCode: e.variantCode || 'A',
      templateVersion: e.templateVersion || 1,
      samplingMode: e.samplingMode || 'shared_set',
      correctCount: e.correctCount,
      totalQuestions: e.totalQuestions,
      score10: e.score10,
      spentSeconds: e.spentSeconds,
      delta
    };
  });
}

export function createDefaultBuilderDraft(bundle = DEFAULT_MAD101_BUNDLE) {
  const isMad = bundle?.subjectId === 'MAD101' && bundle?.moduleId === 'PT3';
  const totalAvail = bundle?.allQuestions?.length || 0;
  const matrixRows = isMad
    ? [
        { id: 'r_ch10', label: 'Chương 10: Graphs', chapter: 10, topic: 'all', difficulty: 'all', count: 8 },
        { id: 'r_ch11', label: 'Chương 11: Trees', chapter: 11, topic: 'all', difficulty: 'all', count: 7 }
      ]
    : [
        {
          id: 'r_all',
          label: bundle?.chapters?.[0]?.title || 'Tất cả câu hỏi',
          chapter: 'all',
          topic: 'all',
          difficulty: 'all',
          count: Math.min(5, Math.max(1, totalAvail))
        }
      ];

  return {
    id: null,
    name: isMad ? 'Đề thi thử PT3 theo ma trận' : `Đề ${bundle?.subjectCode || 'mới'} nâng cao`,
    version: 1,
    mode: 'matrix',
    minutes: isMad ? 30 : 15,
    variantCount: 3,
    shuffleQuestions: true,
    shuffleOptions: false,
    resamplePerAttempt: false,
    favorite: false,
    filters: {
      poolMode: 'all',
      chapters: [],
      topics: [],
      difficulties: [],
      onlyUnseen: false,
      onlyWrong: false,
      onlyStarred: false,
      search: ''
    },
    selectedQuestionIds: [],
    matrixRows,
    generatedVariants: [],
    activePreviewCode: 'A',
    previewShowAnswers: false,
    lastEvaluation: null
  };
}
