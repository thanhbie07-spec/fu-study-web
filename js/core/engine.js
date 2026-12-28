import {
  ALL_QUESTIONS_BY_ID,
  BANK_ID,
  BANK_VERSION,
  QUESTIONS_BY_ID
} from '../data/questions.js';
import {
  dedupeValidQuestionIds,
  getQuestionById,
  normalizeQuestionId,
  questionIdKey
} from './questionId.js';
import { gradedSample, resolveDifficulty } from './gradedBank.js';
import { getFlashcardStats } from './srs.js';
import { DEFAULT_MAD101_BUNDLE, getDefaultExamConfig } from './subjectCatalog.js';

const ENGINE_DIFF_RANK = { easy: 0, medium: 1, hard: 2 };

export const ERROR_CAUSE_OPTIONS = [
  { key: 'chua_hieu', label: 'Chưa hiểu' },
  { key: 'tinh_nham', label: 'Tính nhầm' },
  { key: 'doc_nham', label: 'Đọc nhầm' },
  { key: 'thieu_thoi_gian', label: 'Thiếu thời gian' }
];
export const VALID_ERROR_CAUSES = new Set(ERROR_CAUSE_OPTIONS.map(o => o.key));

export function getLocalDateIso(nowMs = Date.now()) {
  const d = new Date(nowMs);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function createEmptyProgress(bundle = DEFAULT_MAD101_BUNDLE) {
  return {
    schemaVersion: 2,
    subjectId: bundle.subjectId,
    moduleId: bundle.moduleId,
    bankId: bundle.bankId,
    bankVersion: bundle.bankVersion,
    learnedLessons: {},
    mistakeBook: {},
    starred: {},
    examLatest: {},
    practiceLatest: {},
    examHistory: [],
    practiceSessions: [],
    attemptErrorCauses: {},
    flashcards: {},
    savedCustomExams: [],
    examTemplates: [],
    studyPlan: {
      examDate: null,
      targetScore: 8.0,
      dailyMinutes: 45,
      dailyQuestions: 15,
      lastAdjustedAt: null
    },
    dailyChecklist: {},
    activityLog: {},
    recentDraws: [],
    preferences: {
      theme: 'light',
      sidebarCollapsed: false
    },
    subjectsMeta: {
      [bundle.subjectId]: { code: bundle.subjectCode, name: bundle.subjectName }
    }
  };
}

export function shuffleArray(items, rng = Math.random) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function createAttemptId(prefix = 'att', nowMs = Date.now(), rng = Math.random) {
  const rand = Math.floor(rng() * 1e6)
    .toString(36)
    .padStart(4, '0');
  return `${prefix}_${nowMs}_${rand}`;
}

export function resolveSessionQuestion(session, qId, bundle = null) {
  if (!session || !Array.isArray(session.questionIds) || qId === null || qId === undefined) {
    return { ok: false, reason: 'outside_session', id: null, key: null, question: null };
  }
  const targetStr = String(qId).trim();
  const matchedId = session.questionIds.find(id => String(id) === targetStr);
  if (matchedId === undefined) {
    return { ok: false, reason: 'outside_session', id: null, key: null, question: null };
  }
  const key = String(matchedId);

  const snap = session.questionSnapshots?.[key] || session.questionSnapshots?.[matchedId];
  if (snap && Array.isArray(snap.options) && snap.options.length > 0) {
    return { ok: true, source: 'snapshot', id: matchedId, key, question: snap };
  }

  if (bundle) {
    const scopeMatches = !session.scopeKey || session.scopeKey === bundle.scopeKey;
    const bankMatches = !session.bankId || session.bankId === bundle.bankId;
    const verMatches = session.bankVersion === undefined || session.bankVersion === bundle.bankVersion;
    if (!scopeMatches || !bankMatches || !verMatches) {
      return { ok: false, reason: 'version_mismatch_no_snapshot', id: matchedId, key, question: null };
    }
    const fallbackQ =
      bundle.resolvedQuestionsById?.[key] ||
      bundle.allQuestionsById?.[key] ||
      bundle.allQuestionsIncludingArchivedById?.[key] ||
      null;
    if (!fallbackQ) {
      return { ok: false, reason: 'question_not_found', id: matchedId, key, question: null };
    }
    return { ok: true, source: 'bundle_verified', id: matchedId, key, question: fallbackQ };
  }

  return { ok: false, reason: 'question_not_found', id: matchedId, key, question: null };
}

export function cloneQuestionSnapshot(q) {
  if (!q) return null;
  return {
    id: q.id,
    chapter: q.chapter,
    topic: q.topic,
    question: q.question,
    options: Array.isArray(q.options) ? [...q.options] : [],
    answer: q.answer,
    explanation: q.explanation,
    diagramId: q.diagramId || null,
    difficulty: q.difficulty || 'unclassified',
    lockOptionOrder: Boolean(q.lockOptionOrder),
    ...(q.rosenRef ? { rosenRef: q.rosenRef } : {}),
    ...(q.stableId ? { stableId: q.stableId } : {}),
    ...(q.examCode ? { examCode: q.examCode } : {}),
    ...(q.origin ? { origin: q.origin } : {}),
    ...(q.originLabel ? { originLabel: q.originLabel } : {}),
    ...(q.sourceAnswer !== undefined ? { sourceAnswer: q.sourceAnswer } : {}),
    ...(q.verifiedAnswer !== undefined ? { verifiedAnswer: q.verifiedAnswer } : {}),
    ...(q.verificationStatus ? { verificationStatus: q.verificationStatus } : {}),
    ...(q.answerDiscrepancy ? { answerDiscrepancy: q.answerDiscrepancy } : {}),
    ...(q.sourceImage ? { sourceImage: q.sourceImage } : {}),
    ...(q.imageDataUrl ? { imageDataUrl: q.imageDataUrl } : {}),
    ...(q.cropImage ? { cropImage: q.cropImage } : {}),
    ...(q.sourceKey ? { sourceKey: q.sourceKey } : {}),
    ...(Number.isInteger(q.sourceSlotNumber) ? { sourceSlotNumber: q.sourceSlotNumber } : {}),
    ...(Array.isArray(q.optionMap) ? { optionMap: [...q.optionMap] } : {}),
    ...(q.originalAnswer !== undefined ? { originalAnswer: q.originalAnswer } : {}),
    ...(q.optionsShuffled !== undefined ? { optionsShuffled: Boolean(q.optionsShuffled) } : {})
  };
}

export function checkExamConfigAvailability(modeKey, bundle = DEFAULT_MAD101_BUNDLE) {
  const cfg = bundle?.examConfigMap?.[modeKey];
  if (!cfg) {
    return { ok: false, error: `Unknown exam mode: ${modeKey}` };
  }

  const rawPool = bundle.coreQuestions.length > 0 ? bundle.coreQuestions : bundle.allQuestions;
  const pool = rawPool.filter(q => q && !q.archived);
  if (pool.length === 0) {
    return { ok: false, error: `Không có câu hỏi đang hoạt động cho đề thi: ${cfg.title || modeKey}` };
  }

  const requestedTotal = Number(cfg.questionCount);
  if (Number.isInteger(requestedTotal) && requestedTotal > 0 && requestedTotal > pool.length) {
    return {
      ok: false,
      error: `Đề "${cfg.title || modeKey}" yêu cầu ${requestedTotal} câu nhưng học phần chỉ có ${pool.length} câu đang hoạt động.`
    };
  }

  if (typeof cfg.selection?.total === 'number' && Number.isInteger(requestedTotal) && cfg.selection.total !== requestedTotal) {
    return {
      ok: false,
      error: `Cấu hình đề "${cfg.title || modeKey}" mâu thuẫn giữa selection.total (${cfg.selection.total}) và questionCount (${requestedTotal}).`
    };
  }

  if (typeof cfg.selection?.ch10 === 'number' || typeof cfg.selection?.ch11 === 'number') {
    const ch10Need = cfg.selection.ch10 || 0;
    const ch11Need = cfg.selection.ch11 || 0;
    if (Number.isInteger(requestedTotal) && ch10Need + ch11Need !== requestedTotal) {
      return {
        ok: false,
        error: `Cấu hình đề "${cfg.title || modeKey}" có tổng câu theo chương (${ch10Need + ch11Need}) khác questionCount (${requestedTotal}).`
      };
    }
    const ch10Avail = pool.filter(q => q.chapter === 10).length;
    const ch11Avail = pool.filter(q => q.chapter === 11).length;
    if (ch10Need > ch10Avail || ch11Need > ch11Avail) {
      return {
        ok: false,
        error: `Không đủ câu hỏi theo chương cho đề "${cfg.title || modeKey}".`
      };
    }
  }

  const targetCount = Number.isInteger(requestedTotal) && requestedTotal > 0
    ? Math.min(pool.length, requestedTotal)
    : Math.min(pool.length, cfg.selection?.total || pool.length);

  return { ok: true, cfg, pool, targetCount };
}

export function generateExamSession(
  modeKey,
  { nowMs = Date.now(), rng = Math.random, bundle = DEFAULT_MAD101_BUNDLE, progress = null, progressive = null } = {}
) {
  const avail = checkExamConfigAvailability(modeKey, bundle);
  if (!avail.ok) throw new Error(avail.error);

  const { cfg, pool, targetCount } = avail;
  const isOrdered = Boolean(cfg.selection?.ordered) || cfg.selection?.shuffle === false;
  const useProgressive = progressive !== null
    ? Boolean(progressive) && !isOrdered
    : bundle.subjectId === 'MAD101' && !isOrdered;
  let selected = [];

  if (cfg.selection?.ordered) {
    selected = pool.slice(0, targetCount);
  } else if (
    typeof cfg.selection?.ch10 === 'number' ||
    typeof cfg.selection?.ch11 === 'number'
  ) {
    const ch10Bank = pool.filter(q => q.chapter === 10);
    const ch11Bank = pool.filter(q => q.chapter === 11);
    const s10 = cfg.selection.ch10 > 0
      ? useProgressive
        ? gradedSample(shuffleArray(ch10Bank, rng), cfg.selection.ch10, progress, false)
        : shuffleArray(ch10Bank, rng).slice(0, cfg.selection.ch10)
      : [];
    const s11 = cfg.selection.ch11 > 0
      ? useProgressive
        ? gradedSample(shuffleArray(ch11Bank, rng), cfg.selection.ch11, progress, false)
        : shuffleArray(ch11Bank, rng).slice(0, cfg.selection.ch11)
      : [];
    selected = useProgressive
      ? [...s10, ...s11].sort((a, b) => ENGINE_DIFF_RANK[resolveDifficulty(a)] - ENGINE_DIFF_RANK[resolveDifficulty(b)])
      : cfg.selection.shuffle
        ? shuffleArray([...s10, ...s11], rng)
        : [...s10, ...s11];
  } else if (useProgressive) {
    selected = gradedSample(shuffleArray(pool, rng), targetCount, progress, false);
  } else {
    selected = (cfg.selection?.shuffle !== false ? shuffleArray(pool, rng) : [...pool]).slice(0, targetCount);
  }

  if (selected.length === 0) {
    throw new Error(`No questions available for exam mode: ${modeKey}`);
  }

  const durationSeconds = cfg.durationSeconds ? cfg.durationSeconds : cfg.minutes * 60;
  return {
    schemaVersion: 1,
    subjectId: bundle.subjectId,
    moduleId: bundle.moduleId,
    scopeKey: bundle.scopeKey,
    bankId: bundle.bankId,
    bankVersion: bundle.bankVersion,
    kind: 'exam',
    attemptId: createAttemptId('exam', nowMs, rng),
    modeKey: cfg.key,
    title: `${cfg.title} (${selected.length} câu)`,
    shortBadge: cfg.shortBadge || `${selected.length} câu`,
    questionIds: selected.map(q => q.id),
    questionSnapshots: Object.fromEntries(selected.map(q => [String(q.id), cloneQuestionSnapshot(q)])),
    currentIndex: 0,
    answers: {},
    flags: {},
    durationSeconds,
    startedAt: nowMs,
    expiresAt: nowMs + durationSeconds * 1000
  };
}

export function generatePracticeSession({
  topics = [],
  chapters = [],
  originFilter = 'all',
  count = 10,
  questionIds = null,
  title = 'Luyện tập theo chủ đề',
  source = 'custom',
  useExpandedBank = true,
  progress = null,
  progressive = null,
  shuffle = true,
  nowMs = Date.now(),
  rng = Math.random,
  bundle = DEFAULT_MAD101_BUNDLE
} = {}) {
  const bankPool = useExpandedBank ? bundle.allQuestions : bundle.coreQuestions;
  let pool = [];
  if (Array.isArray(questionIds)) {
    const idLookup = bundle.resolvedQuestionsById || bundle.allQuestionsById;
    const validIds = dedupeValidQuestionIds(questionIds, idLookup);
    pool = validIds.map(id => getQuestionById(id, idLookup)).filter(Boolean);
  } else {
    const chapterSet = new Set((chapters || []).map(Number));
    const topicSet = new Set(topics || []);
    pool = bankPool.filter(q => {
      if (originFilter === 'official' && q.origin !== 'official') return false;
      if (originFilter === 'self_authored' && q.origin !== 'self_authored') return false;
      if (chapterSet.size > 0 && !chapterSet.has(q.chapter)) return false;
      if (topicSet.size > 0 && !topicSet.has(q.topic)) return false;
      return true;
    });
  }

  const availableCount = pool.length;
  if (availableCount === 0) {
    return {
      error: 'Không có câu hỏi hợp lệ để tạo phiên luyện tập.',
      requestedCount: 0,
      availableCount: 0,
      session: null
    };
  }
  const requestedCount = Math.max(1, Number(count) || availableCount);
  const actualCount = Math.min(availableCount, requestedCount);

  let shortBadge = 'Luyện tập';
  if (source === 'mistake_review') {
    shortBadge = 'Ôn câu sai';
  } else if (Array.isArray(topics) && topics.length === 1) {
    const meta = bundle.topicMetaMap[topics[0]];
    shortBadge = meta ? `Luyện ${meta.code}` : 'Luyện tập';
  } else if (Array.isArray(topics) && topics.length > 1) {
    shortBadge = `Luyện ${topics.length} CĐ`;
  }

  const useProgressivePrac = shuffle !== false && (
    progressive !== null ? Boolean(progressive) : bundle.subjectId === 'MAD101'
  );
  const selected =
    Array.isArray(questionIds) && questionIds.length > 0
      ? pool.slice(0, actualCount)
      : shuffle === false
        ? pool.slice(0, actualCount)
        : useProgressivePrac
          ? gradedSample(shuffleArray(pool, rng), actualCount, progress, false)
          : shuffleArray(pool, rng).slice(0, actualCount);

  return {
    requestedCount,
    availableCount,
    session: {
      schemaVersion: 1,
      subjectId: bundle.subjectId,
      moduleId: bundle.moduleId,
      scopeKey: bundle.scopeKey,
      bankId: bundle.bankId,
      bankVersion: bundle.bankVersion,
      kind: 'practice',
      source,
      attemptId: createAttemptId('prac', nowMs, rng),
      topics: [...topics],
      title,
      shortBadge,
      questionIds: selected.map(q => q.id),
      questionSnapshots: Object.fromEntries(selected.map(q => [String(q.id), cloneQuestionSnapshot(q)])),
      currentIndex: 0,
      answers: {},
      checked: {},
      startedAt: nowMs
    }
  };
}

export function computeRemainingSeconds(session, nowMs = Date.now()) {
  if (!session || typeof session.expiresAt !== 'number') return 0;
  return Math.max(0, Math.ceil((session.expiresAt - nowMs) / 1000));
}

export function isSessionExpired(session, nowMs = Date.now()) {
  if (!session || typeof session.expiresAt !== 'number') return false;
  return nowMs >= session.expiresAt;
}

export function gradeExamSession(
  session,
  questionsById = QUESTIONS_BY_ID,
  { nowMs = Date.now(), reason = 'manual' } = {}
) {
  const totalQuestions = session.questionIds.length;
  let correctCount = 0;
  let wrongCount = 0;
  let blankCount = 0;
  let flaggedCount = 0;

  const chapterBreakdown = {};
  const topicBreakdown = {};
  const matrixBreakdown = {};

  const details = session.questionIds.map(qId => {
    const q = session.questionSnapshots?.[String(qId)] || questionsById[String(qId)] || questionsById[qId];
    const optLen = Array.isArray(q?.options) ? q.options.length : 0;
    const rawAns = session.answers ? session.answers[qId] ?? session.answers[String(qId)] : undefined;
    const hasAnswer = Number.isInteger(rawAns) && rawAns >= 0 && (optLen === 0 || rawAns < optLen);
    const userAnswer = hasAnswer ? rawAns : null;
    const isFlagged = Boolean(session.flags && (session.flags[qId] || session.flags[String(qId)]));
    if (isFlagged) flaggedCount++;

    let status = 'blank';
    if (hasAnswer && q) {
      status = userAnswer === q.answer ? 'correct' : 'wrong';
    }

    if (status === 'correct') correctCount++;
    else if (status === 'wrong') wrongCount++;
    else blankCount++;

    if (q) {
      if (!chapterBreakdown[q.chapter]) {
        chapterBreakdown[q.chapter] = { correct: 0, total: 0 };
      }
      chapterBreakdown[q.chapter].total++;
      if (status === 'correct') chapterBreakdown[q.chapter].correct++;

      if (!topicBreakdown[q.topic]) {
        topicBreakdown[q.topic] = { correct: 0, wrong: 0, blank: 0, total: 0 };
      }
      topicBreakdown[q.topic].total++;
      topicBreakdown[q.topic][status]++;
    }

    const matrixGroup = session.matrixGroupByQId?.[String(qId)];
    if (matrixGroup) {
      if (!matrixBreakdown[matrixGroup]) {
        matrixBreakdown[matrixGroup] = { correct: 0, wrong: 0, blank: 0, total: 0 };
      }
      matrixBreakdown[matrixGroup].total++;
      matrixBreakdown[matrixGroup][status]++;
    }

    return {
      questionId: qId,
      userAnswer,
      correctAnswer: q ? q.answer : null,
      status,
      isCorrect: status === 'correct',
      flagged: isFlagged,
      questionSnapshot: q ? cloneQuestionSnapshot(q) : null
    };
  });

  const score10 = totalQuestions > 0 ? Number(((correctCount / totalQuestions) * 10).toFixed(2)) : 0;
  const effectiveNow = reason === 'timeout' ? Math.min(nowMs, session.expiresAt) : nowMs;
  const elapsedSec = Math.max(0, Math.round((effectiveNow - session.startedAt) / 1000));
  const spentSeconds = Math.min(session.durationSeconds, elapsedSec);

  return {
    schemaVersion: 1,
    subjectId: session.subjectId || 'MAD101',
    moduleId: session.moduleId || 'PT3',
    scopeKey: session.scopeKey || 'MAD101::PT3',
    bankId: session.bankId || BANK_ID,
    bankVersion: session.bankVersion || BANK_VERSION,
    contentVersion: session.bankVersion || BANK_VERSION,
    attemptId: session.attemptId,
    modeKey: session.modeKey,
    title: session.title,
    submittedAt: nowMs,
    reason,
    totalQuestions,
    correctCount,
    wrongCount,
    blankCount,
    flaggedCount,
    score10,
    spentSeconds,
    chapterBreakdown,
    topicBreakdown,
    matrixBreakdown: Object.keys(matrixBreakdown).length > 0 ? matrixBreakdown : null,
    templateId: session.templateId || null,
    templateName: session.templateName || null,
    templateVersion: session.templateVersion || null,
    variantCode: session.variantCode || null,
    samplingMode: session.samplingMode || null,
    pt3SetKey: session.pt3SetKey || null,
    pendingSlots: Array.isArray(session.pendingSlots) ? session.pendingSlots : null,
    sourceTotal: session.sourceTotal || null,
    bankConfig: session.bankConfig ? { ...session.bankConfig } : null,
    questionIds: [...session.questionIds],
    details
  };
}

function upsertMistakeBook(
  mistakeBook,
  questionId,
  topic,
  userAnswer,
  isCorrect,
  timestampMs,
  questionsById = ALL_QUESTIONS_BY_ID
) {
  const normId = normalizeQuestionId(questionId, questionsById);
  if (normId === null) return mistakeBook;
  const key = String(normId);
  const next = { ...mistakeBook };
  const existing = next[key];

  if (isCorrect) {
    if (existing) {
      next[key] = {
        ...existing,
        questionId: normId,
        status: 'fixed',
        lastAttemptAt: timestampMs,
        lastUserAnswer: userAnswer
      };
    }
  } else {
    next[key] = {
      questionId: normId,
      topic,
      wrongCount: (existing ? existing.wrongCount : 0) + 1,
      status: 'needs_review',
      lastAttemptAt: timestampMs,
      lastUserAnswer: userAnswer !== undefined ? userAnswer : null
    };
  }
  return next;
}

export function applyExamResultToProgress(progress, examRecord, bundle = DEFAULT_MAD101_BUNDLE) {
  if (progress.examHistory.some(item => item.attemptId === examRecord.attemptId)) {
    return { progress, duplicate: true };
  }

  let nextMistakes = { ...progress.mistakeBook };
  const nextExamLatest = { ...progress.examLatest };
  const qLookup = bundle.resolvedQuestionsById || bundle.allQuestionsById;

  for (const item of examRecord.details) {
    const normId = normalizeQuestionId(item.questionId, qLookup);
    if (normId === null) continue;
    const key = String(normId);
    const q = getQuestionById(normId, qLookup);
    const topic = q ? q.topic : '';
    nextExamLatest[key] = {
      isCorrect: item.isCorrect,
      status: item.status,
      topic,
      updatedAt: examRecord.submittedAt
    };
    const originalUserAns =
      item.questionSnapshot?.optionMap && Number.isInteger(item.userAnswer)
        ? (item.questionSnapshot.optionMap[item.userAnswer] ?? item.userAnswer)
        : item.userAnswer;
    nextMistakes = upsertMistakeBook(
      nextMistakes,
      normId,
      topic,
      originalUserAns,
      item.isCorrect,
      examRecord.submittedAt,
      qLookup
    );
  }

  return {
    duplicate: false,
    progress: {
      ...progress,
      examLatest: nextExamLatest,
      mistakeBook: nextMistakes,
      examHistory: [examRecord, ...progress.examHistory]
    }
  };
}

export function recordPracticeCheck(
  progress,
  session,
  questionId,
  userAnswer,
  question = null,
  nowMs = Date.now(),
  bundle = DEFAULT_MAD101_BUNDLE
) {
  if (!session || session.kind !== 'practice') {
    return { progress, session, alreadyChecked: false, errorReason: 'invalid_session' };
  }
  const resolved = resolveSessionQuestion(session, questionId, bundle);
  if (!resolved.ok && !question) {
    return { progress, session, alreadyChecked: false, errorReason: resolved.reason };
  }
  const key = resolved.ok ? resolved.key : String(questionId);
  const normId = resolved.ok ? resolved.id : questionId;
  const resolvedQuestion = resolved.source === 'snapshot' ? resolved.question : (question || resolved.question);
  if (!resolvedQuestion || !Array.isArray(resolvedQuestion.options)) {
    return { progress, session, alreadyChecked: false, errorReason: 'question_not_found' };
  }
  if (!Number.isInteger(userAnswer) || userAnswer < 0 || userAnswer >= resolvedQuestion.options.length) {
    return { progress, session, alreadyChecked: false, errorReason: 'invalid_option_index' };
  }
  if (session.checked && session.checked[key]) {
    return { progress, session, alreadyChecked: true };
  }

  const isCorrect = userAnswer === resolvedQuestion.answer;
  const nextSession = {
    ...session,
    answers: { ...session.answers, [key]: userAnswer },
    checked: {
      ...(session.checked || {}),
      [key]: {
        userAnswer,
        isCorrect,
        checkedAt: nowMs
      }
    }
  };

  const qLookup = bundle?.resolvedQuestionsById || bundle?.allQuestionsById;
  const isActiveInBundle = Boolean(qLookup?.[key]);
  if (!isActiveInBundle) {
    return {
      alreadyChecked: false,
      session: nextSession,
      progress
    };
  }

  const nextPracticeLatest = {
    ...progress.practiceLatest,
    [key]: {
      isCorrect,
      topic: resolvedQuestion.topic,
      updatedAt: nowMs
    }
  };

  const originalUserAns =
    resolvedQuestion.optionMap && Number.isInteger(userAnswer)
      ? (resolvedQuestion.optionMap[userAnswer] ?? userAnswer)
      : userAnswer;

  const nextMistakes = upsertMistakeBook(
    progress.mistakeBook,
    normId,
    resolvedQuestion.topic,
    originalUserAns,
    isCorrect,
    nowMs,
    qLookup
  );

  return {
    alreadyChecked: false,
    session: nextSession,
    progress: {
      ...progress,
      practiceLatest: nextPracticeLatest,
      mistakeBook: nextMistakes
    }
  };
}

export function toggleLessonLearned(progress, topic, nowMs = Date.now()) {
  const nextLearned = { ...progress.learnedLessons };
  if (nextLearned[topic]) {
    delete nextLearned[topic];
  } else {
    nextLearned[topic] = { learnedAt: nowMs };
  }
  return { ...progress, learnedLessons: nextLearned };
}

export function toggleStarred(progress, questionId, questionsById = ALL_QUESTIONS_BY_ID) {
  const key = questionIdKey(questionId, questionsById);
  if (key === null) return progress;
  const starred = { ...progress.starred };
  const starTimes = { ...progress.starTimes };
  const removed = { ...progress.tombstones?.starred };
  const stamp = Math.max(Date.now(), (Number(starTimes[key]) || 0) + 1, (Number(removed[key]) || 0) + 1);
  if (starred[key]) {
    delete starred[key];
    removed[key] = stamp;
  } else {
    starred[key] = true;
    starTimes[key] = stamp;
  }
  return { ...progress, starred, starTimes, tombstones: { ...progress.tombstones, starred: removed } };
}

export function getNextRecommendedAction(progress, activeSession, nowMs = Date.now()) {
  if (activeSession && !isSessionExpired(activeSession, nowMs)) {
    return {
      type: 'resume',
      kind: activeSession.kind,
      title: activeSession.title,
      currentNumber: (activeSession.currentIndex || 0) + 1,
      totalCount: activeSession.questionIds.length
    };
  }

  const needsReviewEntries = Object.values(progress.mistakeBook || {})
    .filter(m => m && m.status === 'needs_review' && normalizeQuestionId(m.questionId) !== null)
    .sort((a, b) => b.wrongCount - a.wrongCount || a.lastAttemptAt - b.lastAttemptAt);

  if (needsReviewEntries.length > 0) {
    const batch = needsReviewEntries.slice(0, 5);
    return {
      type: 'review_mistakes',
      totalNeedsReview: needsReviewEntries.length,
      batchSize: batch.length,
      questionIds: dedupeValidQuestionIds(batch.map(m => m.questionId))
    };
  }

  const nextTopic = DEFAULT_MAD101_BUNDLE.topicOrder.find(t => !(progress.learnedLessons && progress.learnedLessons[t]));
  if (nextTopic) {
    return {
      type: 'learn_topic',
      topic: nextTopic
    };
  }

  return {
    type: 'mock_exam',
    modeKey: 'standard'
  };
}

export function computeScoreTrend(examHistory = []) {
  if (!Array.isArray(examHistory) || examHistory.length < 2) return null;
  const latest = Number(examHistory[0]?.score10);
  const previous = Number(examHistory[1]?.score10);
  if (!Number.isFinite(latest) || !Number.isFinite(previous)) return null;
  const delta = Number((latest - previous).toFixed(2));
  const direction = delta > 0.05 ? 'up' : delta < -0.05 ? 'down' : 'stable';
  return { latest, previous, delta, direction };
}

export function getHomeRecommendation(
  progress,
  activeSession,
  allCards = [],
  nowMs = Date.now(),
  expiredNotice = null,
  bundle = DEFAULT_MAD101_BUNDLE
) {
  if (expiredNotice && expiredNotice.examRecord) {
    return {
      type: 'expired_result',
      title: expiredNotice.examRecord.title,
      score10: expiredNotice.examRecord.score10,
      subjectCode: expiredNotice.subjectCode || null,
      moduleCode: expiredNotice.moduleCode || null,
      examRecord: expiredNotice.examRecord
    };
  }

  if (activeSession) {
    if (activeSession.kind === 'exam' && isSessionExpired(activeSession, nowMs)) {
      return {
        type: 'expired_active_exam',
        title: activeSession.title
      };
    }
    return {
      type: 'resume',
      kind: activeSession.kind,
      title: activeSession.title,
      currentNumber: (activeSession.currentIndex || 0) + 1,
      totalCount: activeSession.questionIds.length,
      answeredCount: Object.keys(activeSession.answers || {}).length,
      remainingSeconds: activeSession.kind === 'exam' ? computeRemainingSeconds(activeSession, nowMs) : null
    };
  }

  if (allCards && allCards.length > 0) {
    const fcStats = getFlashcardStats(progress.flashcards || {}, allCards, nowMs);
    if (fcStats.due > 0) {
      return {
        type: 'flashcards_due',
        dueCount: fcStats.due
      };
    }
  }

  const qLookup = bundle.resolvedQuestionsById || bundle.allQuestionsById;
  const needsReviewEntries = Object.values(progress.mistakeBook || {})
    .filter(m => m && m.status === 'needs_review' && normalizeQuestionId(m.questionId, qLookup) !== null)
    .sort((a, b) => b.wrongCount - a.wrongCount || a.lastAttemptAt - b.lastAttemptAt);

  if (needsReviewEntries.length > 0) {
    const batch = needsReviewEntries.slice(0, 5);
    return {
      type: 'review_mistakes',
      totalNeedsReview: needsReviewEntries.length,
      batchSize: batch.length,
      questionIds: dedupeValidQuestionIds(batch.map(m => m.questionId), qLookup)
    };
  }

  const isNewUser =
    Object.keys(progress.learnedLessons || {}).length === 0 &&
    Object.keys(progress.examLatest || {}).length === 0 &&
    Object.keys(progress.practiceLatest || {}).length === 0;

  const lessonTopics = bundle.lessons.map(l => l.topic);
  const nextTopic = lessonTopics.find(t => !(progress.learnedLessons && progress.learnedLessons[t]));
  if (nextTopic) {
    return {
      type: 'learn_topic',
      topic: nextTopic,
      isNewUser
    };
  }

  const defaultExamCfg = getDefaultExamConfig(bundle);
  if (defaultExamCfg) {
    return {
      type: 'mock_exam',
      modeKey: defaultExamCfg.key
    };
  }

  return {
    type: 'practice_all'
  };
}

function buildTopicLatestStats(latestMap, bundle = DEFAULT_MAD101_BUNDLE) {
  const byTopic = {};
  for (const topic of bundle.topicOrder) {
    byTopic[topic] = { correct: 0, attempted: 0, totalInBank: 0 };
  }
  for (const q of bundle.allQuestions) {
    if (byTopic[q.topic]) byTopic[q.topic].totalInBank++;
  }
  const qLookup = bundle.resolvedQuestionsById || bundle.allQuestionsById;
  for (const [idStr, entry] of Object.entries(latestMap || {})) {
    const q = qLookup[String(idStr)];
    if (!q || !byTopic[q.topic]) continue;
    byTopic[q.topic].attempted++;
    if (entry.isCorrect) byTopic[q.topic].correct++;
  }
  return byTopic;
}

export function computeProgressStats(progress, bundle = DEFAULT_MAD101_BUNDLE) {
  const uniqueTried = new Set([
    ...Object.keys(progress.examLatest || {}),
    ...Object.keys(progress.practiceLatest || {})
  ]);

  const lessonTopics = bundle.lessons.length > 0 ? bundle.lessons.map(l => l.topic) : [];
  const learnedCount = lessonTopics.filter(t => Boolean(progress.learnedLessons && progress.learnedLessons[t])).length;

  const mistakes = Object.values(progress.mistakeBook || {});
  const needsReviewCount = mistakes.filter(m => m.status === 'needs_review').length;
  const fixedCount = mistakes.filter(m => m.status === 'fixed').length;
  const starredCount = Object.keys(progress.starred || {}).filter(k => progress.starred[k]).length;

  const examHistory = progress.examHistory || [];
  const latestExam = examHistory.length > 0 ? examHistory[0] : null;
  const avgExamScore =
    examHistory.length > 0
      ? Number((examHistory.reduce((s, e) => s + e.score10, 0) / examHistory.length).toFixed(2))
      : null;
  const bestExamScore =
    examHistory.length > 0 ? Number(Math.max(...examHistory.map(e => e.score10)).toFixed(2)) : null;

  return {
    totalQuestionsInBank: (bundle.bankQuestions || bundle.allQuestions).length,
    coreQuestionsCount: bundle.coreQuestions.length,
    uniqueAttemptedCount: uniqueTried.size,
    learnedCount,
    totalLessons: lessonTopics.length,
    needsReviewCount,
    fixedCount,
    starredCount,
    examCount: examHistory.length,
    latestExamScore: latestExam ? latestExam.score10 : null,
    avgExamScore,
    bestExamScore,
    examTopicStats: buildTopicLatestStats(progress.examLatest, bundle),
    practiceTopicStats: buildTopicLatestStats(progress.practiceLatest, bundle)
  };
}

export function normalizeLegacyFuflexRecord(raw, questionsById = QUESTIONS_BY_ID) {
  const detailsRaw = Array.isArray(raw?.details) ? raw.details : [];
  const topicBreakdown = {};
  let correctCount = 0;
  let wrongCount = 0;
  let blankCount = 0;

  const details = detailsRaw.map(d => {
    const q = questionsById[d?.questionId];
    const hasAnswer = d?.userAnswer !== null && d?.userAnswer !== undefined;
    const isCorrect = Boolean(d?.isCorrect);
    const status = isCorrect ? 'correct' : hasAnswer ? 'wrong' : 'blank';

    if (status === 'correct') correctCount++;
    else if (status === 'wrong') wrongCount++;
    else blankCount++;

    if (q) {
      if (!topicBreakdown[q.topic]) {
        topicBreakdown[q.topic] = { correct: 0, wrong: 0, blank: 0, total: 0 };
      }
      topicBreakdown[q.topic].total++;
      topicBreakdown[q.topic][status]++;
    }

    return {
      questionId: d?.questionId,
      userAnswer: hasAnswer ? d.userAnswer : null,
      correctAnswer: q ? q.answer : null,
      status,
      isCorrect,
      flagged: false
    };
  });

  const timestampLabel =
    typeof raw?.timestamp === 'string' && raw.timestamp.trim() ? raw.timestamp.trim() : null;
  const timeSpentLabel =
    typeof raw?.timeSpentFormatted === 'string' && raw.timeSpentFormatted.trim()
      ? raw.timeSpentFormatted.trim()
      : null;

  return {
    title: typeof raw?.modeTitle === 'string' && raw.modeTitle.trim() ? raw.modeTitle.trim() : 'Bài thi FUFLEX cũ',
    submittedAt: null,
    timestampLabel,
    spentSeconds: null,
    timeSpentLabel,
    score10: Number.isFinite(Number(raw?.score10)) ? Number(raw.score10) : 0,
    correctCount: Number.isFinite(Number(raw?.correctCount)) ? Number(raw.correctCount) : correctCount,
    wrongCount,
    blankCount,
    hasFlags: false,
    flaggedCount: null,
    totalQuestions: Number.isFinite(Number(raw?.totalQuestions)) ? Number(raw.totalQuestions) : details.length,
    topicBreakdown,
    details
  };
}

export function filterCustomQuestions(allQuestions, filters = {}, progress = {}) {
  const {
    chapters = [],
    topics = [],
    poolMode = 'all', // 'all' (79) | 'core' (45)
    originFilter = 'all', // 'all' | 'official' | 'self_authored'
    onlyUnseen = false,
    onlyWrong = false,
    onlyStarred = false
  } = filters;

  const chapterSet = new Set(chapters.map(Number));
  const topicSet = new Set(topics);
  const triedSet = new Set([
    ...Object.keys(progress.examLatest || {}),
    ...Object.keys(progress.practiceLatest || {})
  ]);

  return allQuestions.filter(q => {
    if (poolMode === 'core' && !q.isCoreBank) return false;
    if (originFilter === 'official' && q.origin !== 'official') return false;
    if (originFilter === 'self_authored' && q.origin !== 'self_authored') return false;
    if (chapterSet.size > 0 && !chapterSet.has(q.chapter)) return false;
    if (topicSet.size > 0 && !topicSet.has(q.topic)) return false;

    const idKey = String(q.id);
    if (onlyUnseen && triedSet.has(idKey)) return false;
    if (onlyWrong) {
      const m = progress.mistakeBook?.[q.id] || progress.mistakeBook?.[idKey];
      if (!m || m.status !== 'needs_review') return false;
    }
    if (onlyStarred && !(progress.starred?.[q.id] || progress.starred?.[idKey])) return false;

    return true;
  });
}

export function generateCustomExamSession(
  config,
  progress,
  { nowMs = Date.now(), rng = Math.random, bundle = DEFAULT_MAD101_BUNDLE } = {}
) {
  const filtered = filterCustomQuestions(bundle.allQuestions, config, progress);
  const availableCount = filtered.length;
  if (availableCount === 0) {
    return { error: 'Không có câu hỏi nào khớp với bộ lọc đã chọn.', availableCount: 0, session: null };
  }

  const requestedCount = Math.max(1, Number(config.questionCount) || availableCount);
  const actualCount = Math.min(availableCount, requestedCount);
  const useProgressiveCustom = config.shuffle !== false && (
    config.progressive !== undefined ? Boolean(config.progressive) : bundle.subjectId === 'MAD101'
  );
  const selected = config.shuffle === false
    ? filtered.slice(0, actualCount)
    : useProgressiveCustom
      ? gradedSample(shuffleArray(filtered, rng), actualCount, progress, false)
      : shuffleArray(filtered, rng).slice(0, actualCount);

  const minutes = Math.max(1, Number(config.minutes) || 20);
  const durationSeconds = minutes * 60;
  const name = typeof config.name === 'string' && config.name.trim() ? config.name.trim() : `Đề tùy chỉnh (${actualCount} câu)`;

  return {
    availableCount,
    actualCount,
    session: {
      schemaVersion: 2,
      subjectId: bundle.subjectId,
      moduleId: bundle.moduleId,
      scopeKey: bundle.scopeKey,
      bankId: bundle.bankId,
      bankVersion: bundle.bankVersion,
      kind: 'exam',
      attemptId: createAttemptId('custom', nowMs, rng),
      modeKey: 'custom',
      title: `${name} (${actualCount} câu)`,
      shortBadge: `Tùy chỉnh ${actualCount}c`,
      questionIds: selected.map(q => q.id),
      questionSnapshots: Object.fromEntries(selected.map(q => [String(q.id), cloneQuestionSnapshot(q)])),
      currentIndex: 0,
      answers: {},
      flags: {},
      durationSeconds,
      startedAt: nowMs,
      expiresAt: nowMs + durationSeconds * 1000
    }
  };
}

export function logDailyActivity(progress, dateIso, deltas = {}) {
  const log = { ...(progress.activityLog || {}) };
  const prev = log[dateIso] || {
    questionsPracticed: 0,
    examsSubmitted: 0,
    flashcardsReviewed: 0,
    lessonsLearned: 0
  };

  log[dateIso] = {
    questionsPracticed: prev.questionsPracticed + (deltas.questionsPracticed || 0),
    examsSubmitted: prev.examsSubmitted + (deltas.examsSubmitted || 0),
    flashcardsReviewed: prev.flashcardsReviewed + (deltas.flashcardsReviewed || 0),
    lessonsLearned: prev.lessonsLearned + (deltas.lessonsLearned || 0)
  };

  return { ...progress, activityLog: log };
}

/**
 * Lưu nguyên nhân sai/bỏ trống do người dùng tự chọn theo từng lượt thi & mã câu.
 * Tuyệt đối không phỏng đoán nguyên nhân.
 */
export function setAttemptErrorCause(progress, attemptId, questionId, cause, nowMs = Date.now()) {
  if (!progress || !attemptId || questionId === null || questionId === undefined) return progress;
  const attKey = String(attemptId).trim();
  const qKey = String(questionId).trim();
  if (!attKey || !qKey) return progress;

  const cleanCause = cause === null || cause === undefined || cause === '' ? null : String(cause).trim();
  if (cleanCause !== null && !VALID_ERROR_CAUSES.has(cleanCause)) return progress;

  const allCauses = progress.attemptErrorCauses && typeof progress.attemptErrorCauses === 'object'
    ? progress.attemptErrorCauses
    : {};
  const attMap = allCauses[attKey] && typeof allCauses[attKey] === 'object' ? { ...allCauses[attKey] } : {};
  const prevEntry = attMap[qKey];
  attMap[qKey] = {
    cause: cleanCause,
    updatedAt: Math.max(Number(nowMs) || Date.now(), (Number(prevEntry?.updatedAt) || 0) + 1)
  };
  return {
    ...progress,
    attemptErrorCauses: {
      ...allCauses,
      [attKey]: attMap
    }
  };
}

/**
 * Tổng hợp nguyên nhân sai/bỏ trống của một lượt thi từ dữ liệu người dùng tự gắn nhãn.
 */
export function summarizeAttemptErrorCauses(examRecord, progress, activeLookup = null) {
  const details = Array.isArray(examRecord?.details) ? examRecord.details : [];
  const wrongOrBlank = details.filter(d => d && !d.isCorrect);
  const attKey = examRecord?.attemptId ? String(examRecord.attemptId) : '';
  const attMap = (attKey && progress?.attemptErrorCauses?.[attKey]) || {};

  const buckets = new Map();
  for (const opt of ERROR_CAUSE_OPTIONS) {
    buckets.set(opt.key, {
      key: opt.key,
      label: opt.label,
      count: 0,
      questionIds: [],
      activeQuestionIds: []
    });
  }

  const untaggedQuestionIds = [];
  const activeUntaggedQuestionIds = [];
  let taggedCount = 0;

  for (const d of wrongOrBlank) {
    const qId = d.questionId;
    const cause = attMap[String(qId)]?.cause || null;
    const isActive = activeLookup ? Boolean(activeLookup[String(qId)]) : true;
    if (cause && buckets.has(cause)) {
      const b = buckets.get(cause);
      b.count += 1;
      b.questionIds.push(qId);
      if (isActive) b.activeQuestionIds.push(qId);
      taggedCount += 1;
    } else {
      untaggedQuestionIds.push(qId);
      if (isActive) activeUntaggedQuestionIds.push(qId);
    }
  }

  const groups = [...buckets.values()].filter(g => g.count > 0);
  return {
    totalWrongOrBlank: wrongOrBlank.length,
    taggedCount,
    untaggedCount: untaggedQuestionIds.length,
    groups,
    untaggedQuestionIds,
    activeUntaggedQuestionIds
  };
}
