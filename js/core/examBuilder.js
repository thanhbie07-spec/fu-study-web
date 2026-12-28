import { cloneQuestionSnapshot, createAttemptId, filterCustomQuestions, shuffleArray } from './engine.js';
import { computeDifficultyQuotas, computeGradedPlan, getQuestionFamily, getRecentDrawIds, resolveDifficulty } from './gradedBank.js';
import { DEFAULT_MAD101_BUNDLE } from './subjectCatalog.js';

const MATRIX_DIFF_RANK = { easy: 0, medium: 1, hard: 2 };
// Repair local rounding conflicts without losing any row or reusing an ID.
// Residual paths alternate between tiers, assigned slots and eligible questions.
function balanceMatrixSlots(slots, assigned, target) {
  while (true) {
    const owners = new Map();
    const byTier = { easy: [], medium: [], hard: [] };
    for (const [slot, q] of assigned) {
      owners.set(String(q.id), slot);
      byTier[resolveDifficulty(q)].push(slot);
    }
    const queue = MATRIX_DIFF_LEVELS.filter(t => byTier[t].length > target[t]);
    const parent = new Map(queue.map(t => [t, null]));
    function visit(next, from) {
      if (parent.has(next)) return;
      parent.set(next, from);
      queue.push(next);
    }
    let end;
    for (let i = 0; i < queue.length; i++) {
      const node = queue[i];
      if (typeof node === 'string') {
        if (byTier[node].length < target[node]) {
          end = node;
          break;
        }
        for (const index of byTier[node]) visit(index, node);
      } else if (typeof node === 'number') {
        for (const q of slots[node].candidates) visit(q, node);
      } else {
        visit(owners.get(String(node.id)) ?? resolveDifficulty(node), node);
      }
    }
    if (!end) return;
    // Each successful path reduces total unmet quota by one.
    for (let node = end; node !== null; node = parent.get(node)) {
      if (typeof node === 'object') assigned.set(parent.get(node), node);
    }
  }
}

const MATRIX_DIFF_LEVELS = ['easy', 'medium', 'hard'];

export const DIFFICULTY_LEVELS = ['easy', 'medium', 'hard', 'unclassified'];
export const DIFFICULTY_LABELS = {
  easy: 'Dễ',
  medium: 'Trung bình',
  hard: 'Khó',
  unclassified: 'Chưa phân loại'
};

export function getQuestionDifficulty(q) {
  return resolveDifficulty(q);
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
  const rowInfos = [];
  const slots = [];
  const unionById = new Map();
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
    for (const q of rowCandidates) {
      unionById.set(String(q.id), q);
    }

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

    rowInfos.push({
      row,
      req,
      label,
      rowCandidates,
      isFlexible: !row.difficulty || row.difficulty === 'all'
    });
  }

  if (totalRequested === 0) {
    errors.push('Tổng số câu yêu cầu trong ma trận phải >= 1.');
  }

  const useMatrixProgressive = Boolean(template?.progressive) && template?.shuffleQuestions !== false;
  const recent = useMatrixProgressive ? getRecentDrawIds(progress, 3) : null;
  const isSeen = q => Boolean(progress?.examLatest?.[String(q.id)] || progress?.practiceLatest?.[String(q.id)]);

  // Compute overall Largest Remainder 30/40/30 quotas when progressive is enabled (no 10-item rhythm).
  const rowAssignedQuotas = rowInfos.map(info => {
    if (!useMatrixProgressive || !info.isFlexible || info.req === 0) return null;
    return { easy: 0, medium: 0, hard: 0 };
  });

  if (useMatrixProgressive && errors.length === 0 && totalRequested > 0) {
    const overallPlan = computeGradedPlan([...unionById.values()], totalRequested);
    const flexTarget = { ...overallPlan.planned };

    // Subtract slots already pinned by explicit row.difficulty
    let flexSlots = 0;
    for (const info of rowInfos) {
      if (info.isFlexible) {
        flexSlots += info.req;
      } else if (MATRIX_DIFF_LEVELS.includes(info.row.difficulty)) {
        flexTarget[info.row.difficulty] -= info.req;
      }
    }

    // Clamp negative deficits (if pinned rows already exceed a tier) and re-balance via Largest Remainder
    const remQuota = [
      Math.max(0, flexTarget.easy),
      Math.max(0, flexTarget.medium),
      Math.max(0, flexTarget.hard)
    ];
    let qSum = remQuota[0] + remQuota[1] + remQuota[2];
    if (qSum !== flexSlots) {
      const fallback = computeDifficultyQuotas(flexSlots);
      remQuota[0] = fallback.easy;
      remQuota[1] = fallback.medium;
      remQuota[2] = fallback.hard;
    }

    // Compute per-row remaining capacity by difficulty for flexible rows
    const rowRemainingReq = rowInfos.map(info => (info.isFlexible ? info.req : 0));
    const rowCap = rowInfos.map(info => {
      const cap = { easy: 0, medium: 0, hard: 0 };
      if (!info.isFlexible) return cap;
      for (const q of info.rowCandidates) cap[resolveDifficulty(q)] += 1;
      return cap;
    });

    // Assign flexible tier targets proportionally across flexible rows honoring capacity & total target.
    const tierOrder = [1, 0, 2]; // medium, easy, hard (ties break to easier)
    const rowTierUsed = rowInfos.map(() => ({ easy: 0, medium: 0, hard: 0 }));
    for (const tIdx of tierOrder) {
      const level = MATRIX_DIFF_LEVELS[tIdx];
      let need = remQuota[tIdx];
      while (need > 0) {
        let bestRow = -1;
        let bestScore = Infinity;
        for (let r = 0; r < rowInfos.length; r++) {
          if (!rowInfos[r].isFlexible || rowRemainingReq[r] <= 0 || rowCap[r][level] <= 0) continue;
          const totalAvailForRow = rowCap[r].easy + rowCap[r].medium + rowCap[r].hard;
          // Lowest share of THIS tier already assigned to row (proportional distribution across rows!)
          const tierShare = rowTierUsed[r][level] / Math.max(1, rowInfos[r].req);
          const score = tierShare * 1000 + totalAvailForRow * 0.01 - rowRemainingReq[r] * 0.1;
          if (score < bestScore) {
            bestScore = score;
            bestRow = r;
          }
        }
        if (bestRow === -1) break;
        rowAssignedQuotas[bestRow][level] += 1;
        rowTierUsed[bestRow][level] += 1;
        rowCap[bestRow][level] -= 1;
        rowRemainingReq[bestRow] -= 1;
        need -= 1;
      }
    }

    // Fill any unallocated flexible slot from remaining capacity in that row
    for (let r = 0; r < rowInfos.length; r++) {
      if (!rowInfos[r].isFlexible) continue;
      while (rowRemainingReq[r] > 0) {
        const level = MATRIX_DIFF_LEVELS.find(lv => rowCap[r][lv] > 0);
        if (!level) break;
        rowAssignedQuotas[r][level] += 1;
        rowCap[r][level] -= 1;
        rowRemainingReq[r] -= 1;
      }
    }
  }

  for (let rIdx = 0; rIdx < rowInfos.length; rIdx++) {
    const info = rowInfos[rIdx];
    let shuffledCands = template?.shuffleQuestions === false
      ? [...info.rowCandidates]
      : shuffleArray(info.rowCandidates, rng);

    if (useMatrixProgressive) {
      const seenFam = new Map();
      const annotated = shuffledCands.map(q => {
        const fam = getQuestionFamily(q);
        const famRound = seenFam.get(fam) || 0;
        seenFam.set(fam, famRound + 1);
        const rec = recent.idPenalty.get(String(q.id)) || 0;
        return { q, famRound, seen: isSeen(q) ? 1 : 0, rec, diff: resolveDifficulty(q) };
      });
      annotated.sort((a, b) => (a.famRound - b.famRound) || (a.seen - b.seen) || (a.rec - b.rec));
      shuffledCands = annotated.map(a => a.q);
    }

    const rowQuota = rowAssignedQuotas[rIdx];
    const desiredDiffList = [];
    if (rowQuota) {
      for (const lv of MATRIX_DIFF_LEVELS) {
        for (let c = 0; c < rowQuota[lv]; c++) desiredDiffList.push(lv);
      }
    }

    for (let k = 0; k < info.req; k++) {
      const desiredDiff = desiredDiffList[k] || null;
      const strictCands = desiredDiff
        ? shuffledCands.filter(q => resolveDifficulty(q) === desiredDiff)
        : shuffledCands;
      slots.push({
        slotIdx: slots.length,
        rowLabel: info.label,
        desiredDiff,
        strictCandidates: strictCands,
        candidates: shuffledCands
      });
    }
  }

  // Exact bipartite matching (DFS augmenting path) so overlapping rows never duplicate a question.
  // Phase 1: respect assigned difficulty target per slot when progressive is enabled.
  // Phase 2: relax unmatched slots to any candidate in the row.
  // Phase 3: unconstrained safety net so feasible overlapping matrices never fail.
  function runMatching(useStrictFirst) {
    const matchQToSlot = new Map();
    const matchedSlotToQ = new Map();

    function dfs(slotIdx, visitedQ, allowRelax) {
      const slot = slots[slotIdx];
      const list = !allowRelax && slot.strictCandidates.length > 0 ? slot.strictCandidates : slot.candidates;
      for (const q of list) {
        const qKey = String(q.id);
        if (visitedQ.has(qKey)) continue;
        visitedQ.add(qKey);
        if (!matchQToSlot.has(qKey) || dfs(matchQToSlot.get(qKey), visitedQ, allowRelax)) {
          matchQToSlot.set(qKey, slotIdx);
          matchedSlotToQ.set(slotIdx, q);
          return true;
        }
      }
      return false;
    }

    let matched = 0;
    const slotOrder = slots
      .map((s, idx) => ({ idx, cands: s.strictCandidates.length || s.candidates.length, total: s.candidates.length }))
      .sort((a, b) => (a.cands - b.cands) || (a.total - b.total))
      .map(x => x.idx);
    if (useStrictFirst) {
      for (const i of slotOrder) {
        if (dfs(i, new Set(), false)) matched++;
      }
      if (matched < slots.length) {
        for (const i of slotOrder) {
          if (!matchedSlotToQ.has(i) && dfs(i, new Set(), true)) matched++;
        }
      }
    } else {
      for (let i = 0; i < slots.length; i++) {
        if (dfs(i, new Set(), true)) matched++;
      }
    }
    return { matchedCount: matched, matchedSlotToQ };
  }

  let matchRes = runMatching(useMatrixProgressive);
  if (useMatrixProgressive && matchRes.matchedCount < totalRequested && errors.length === 0) {
    matchRes = runMatching(false);
  }
  const { matchedCount, matchedSlotToQ } = matchRes;

  if (useMatrixProgressive && matchedCount === totalRequested && !errors.length) {
    const { planned } = computeGradedPlan([...unionById.values()], totalRequested);
    balanceMatrixSlots(slots, matchedSlotToQ, planned);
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
    if (template.mode === 'matrix' && template.progressive && template.shuffleQuestions) {
      const tiers = { easy: [], medium: [], hard: [] };
      for (const q of orderedQuestions) {
        tiers[resolveDifficulty(q)].push(q);
      }
      orderedQuestions = [
        ...shuffleArray(tiers.easy, vRng),
        ...shuffleArray(tiers.medium, vRng),
        ...shuffleArray(tiers.hard, vRng)
      ];
    }

    if (template.shuffleQuestions && orderedQuestions.length > 1 && vIdx > 0) {
      const prevIds = variants[vIdx - 1].questionIds.map(String).join(',');
      if (orderedQuestions.map(q => String(q.id)).join(',') === prevIds) {
        if (template.mode === 'matrix' && template.progressive) {
          const eCount = orderedQuestions.filter(q => MATRIX_DIFF_RANK[resolveDifficulty(q)] === 0).length;
          const mCount = orderedQuestions.filter(q => MATRIX_DIFF_RANK[resolveDifficulty(q)] === 1).length;
          const hCount = orderedQuestions.length - eCount - mCount;
          if (mCount > 1) {
            const mSlice = orderedQuestions.slice(eCount, eCount + mCount);
            orderedQuestions = [
              ...orderedQuestions.slice(0, eCount),
              ...mSlice.slice(1), mSlice[0],
              ...orderedQuestions.slice(eCount + mCount)
            ];
          } else if (eCount > 1) {
            orderedQuestions = [orderedQuestions[1], orderedQuestions[0], ...orderedQuestions.slice(2)];
          } else if (hCount > 1) {
            const start = eCount + mCount;
            orderedQuestions = [...orderedQuestions.slice(0, start), orderedQuestions[start + 1], orderedQuestions[start], ...orderedQuestions.slice(start + 2)];
          }
        } else {
          orderedQuestions = [...orderedQuestions.slice(1), orderedQuestions[0]];
        }
      }
    }

    const questionIds = orderedQuestions.map(q => q.id);
    const questionSnapshots = Object.fromEntries(
      orderedQuestions.map(q => [
        String(q.id),
        buildShuffledQuestionSnapshot(
          bundle.subjectId === 'MAD101' ? { ...q, difficulty: resolveDifficulty(q) } : q,
          { shuffleOptions: Boolean(template.shuffleOptions), rng: vRng }
        )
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
    progressive: Boolean(bundle?.subjectId === 'MAD101'),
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
