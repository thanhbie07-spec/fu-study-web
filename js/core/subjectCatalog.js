import { CURATION_REPORT } from '../data/curationReport.js';
import { getDiagramSvg as getMadDiagramSvg } from '../data/diagrams.js';
import { EXAM_CONFIGS as MAD_EXAM_CONFIGS, TEST_EXAM_CONFIG as MAD_TEST_EXAM_CONFIG } from '../data/examConfigs.js';
import { FLASHCARDS as MAD_FLASHCARDS } from '../data/flashcards.js';
import { LESSONS as MAD_LESSONS } from '../data/lessons.js';
import {
  ALL_QUESTIONS as MAD_ALL_QUESTIONS,
  BANK_ID as MAD_BANK_ID,
  BANK_VERSION as MAD_BANK_VERSION,
  QUESTION_BANK as MAD_CORE_QUESTIONS,
  TOPICS as MAD_TOPICS
} from '../data/questions.js';
import { PT3_EXAM_SETS, PT3_NEW_QUESTIONS } from '../data/pt3PracticeExams.js';
import { getFeDiagramSvg } from '../data/fe/diagramsFe.js';
import { FE_REASONING } from '../data/fe/feReasoning.js';
import { FE_LESSONS, FE_CARDS } from '../data/fe/feLessons.js';
import { buildFeDrills } from '../data/fe/feDrills.js';
import {
  FE_CHAPTERS,
  FE_EXAM_CONFIGS,
  FE_EXAM_SETS,
  FE_QUESTIONS,
  FE_TEST_EXAM_CONFIG,
  FE_TOPICS
} from '../data/fe/feExams.js';
import { buildUnifiedMad101Banks, CH10_TOPIC_UNIFY_MAP } from './questionBank.js';

import { NOTEBOOK } from '../data/fe/notebook.js';
import { FE_APPLIED_V55 } from '../data/fe/feAppliedV55.js';
import { ratePT3 } from './gradedBank.js';
const fePool = [...FE_QUESTIONS, ...buildFeDrills(FE_QUESTIONS), ...FE_REASONING, ...NOTEBOOK, ...FE_APPLIED_V55];
const madDiagramFn = (id, suffix = '0') => getFeDiagramSvg(id, suffix) || getMadDiagramSvg(id, suffix);
const unifiedBanks = buildUnifiedMad101Banks({
  pt3OldQuestions: MAD_ALL_QUESTIONS.map(ratePT3),
  pt3NewQuestions: PT3_NEW_QUESTIONS.map(ratePT3),
  feQuestions: fePool,
  getDiagramSvg: madDiagramFn
});

export function makeScopeKey(subjectId, moduleId) {
  return `${subjectId}::${moduleId}`;
}

export function parseScopeKey(scopeKey) {
  const [subjectId, moduleId] = String(scopeKey || '').split('::');
  return { subjectId: subjectId || 'MAD101', moduleId: moduleId || 'PT3' };
}

function isPlainObject(v) {
  return Boolean(v) && typeof v === 'object' && !Array.isArray(v);
}

export function normalizeModuleBundle(subjectMeta, rawMod, { trustedHtml = false, isBuiltin = false } = {}) {
  const topics = Array.isArray(rawMod.topics) ? rawMod.topics : [];
  const topicOrder = topics.map(t => t.topic);
  const topicMetaMap = Object.fromEntries(topics.map(t => [t.topic, t]));

  const lessons = Array.isArray(rawMod.lessons) ? rawMod.lessons : [];
  const lessonsByTopic = Object.fromEntries(lessons.map(l => [l.topic, l]));

  const rawAllQuestions = Array.isArray(rawMod.allQuestions)
    ? rawMod.allQuestions
    : Array.isArray(rawMod.questions)
      ? rawMod.questions
      : [];
  const allQuestions = rawAllQuestions.filter(q => q && !q.archived);
  const archivedQuestions = rawAllQuestions.filter(q => q && Boolean(q.archived));
  const rawCore = Array.isArray(rawMod.coreQuestions) ? rawMod.coreQuestions : allQuestions;
  const coreQuestions = rawCore.filter(q => q && !q.archived);
  const allQuestionsById = Object.fromEntries(allQuestions.map(q => [String(q.id), q]));
  const pt3Questions = Array.isArray(rawMod.pt3Questions) ? rawMod.pt3Questions.filter(Boolean) : [];
  const pt3QuestionsById = Object.fromEntries(pt3Questions.map(q => [String(q.id), q]));
  const resolvedQuestionsById = { ...allQuestionsById, ...pt3QuestionsById };
  const allQuestionsIncludingArchivedById = {
    ...Object.fromEntries(rawAllQuestions.filter(Boolean).map(q => [String(q.id), q])),
    ...pt3QuestionsById
  };

  const flashcards = Array.isArray(rawMod.flashcards) ? rawMod.flashcards : [];
  const flashcardsById = Object.fromEntries(flashcards.map(c => [String(c.id), c]));

  const examConfigs = Array.isArray(rawMod.examConfigs) ? rawMod.examConfigs : [];
  const testExamConfig = rawMod.testExamConfig || null;
  const examConfigMap = {
    ...Object.fromEntries(examConfigs.map(c => [c.key, c])),
    ...(testExamConfig ? { [testExamConfig.key]: testExamConfig } : {})
  };

  const chapters = Array.isArray(rawMod.chapters) && rawMod.chapters.length > 0
    ? rawMod.chapters
    : [...new Set(topics.map(t => t.chapter))].map(ch => ({ id: ch, title: `Phần ${ch}` }));

  return {
    subjectId: subjectMeta.id,
    subjectCode: subjectMeta.code || subjectMeta.id,
    subjectName: subjectMeta.name,
    subjectVersion: subjectMeta.version || '1.0.0',
    subjectDescription: subjectMeta.description || '',
    isDemo: Boolean(subjectMeta.isDemo),
    moduleId: rawMod.id,
    moduleCode: rawMod.code || rawMod.id,
    moduleName: rawMod.name || rawMod.code || rawMod.id,
    scopeKey: makeScopeKey(subjectMeta.id, rawMod.id),
    bankId: rawMod.bankId || `${subjectMeta.id.toLowerCase()}-${rawMod.id.toLowerCase()}`,
    bankVersion: Number.isFinite(rawMod.bankVersion) ? rawMod.bankVersion : 1,
    bankQuestions: Array.isArray(rawMod.bankQuestions) ? rawMod.bankQuestions : allQuestions,
    bankQuestionsById: rawMod.bankQuestionsById || resolvedQuestionsById,
    bankReport: rawMod.bankReport || null,
    excludedSlots: Array.isArray(rawMod.excludedSlots) ? rawMod.excludedSlots : [],
    trustedHtml,
    isBuiltin,
    isUserAuthored: Boolean(rawMod.isUserAuthored),
    versionHistory: Array.isArray(rawMod.versionHistory) ? rawMod.versionHistory : [],
    chapters,
    topics,
    topicOrder,
    topicMetaMap,
    lessons,
    lessonsByTopic,
    coreQuestions,
    allQuestions,
    archivedQuestions,
    allQuestionsById,
    allQuestionsIncludingArchivedById,
    pt3Questions,
    pt3QuestionsById,
    resolvedQuestionsById,
    flashcards,
    flashcardsById,
    examConfigs,
    testExamConfig,
    examConfigMap,
    defaultExamMode: typeof rawMod.defaultExamMode === 'string' && rawMod.defaultExamMode.trim() ? rawMod.defaultExamMode.trim() : null,
    hasAlgorithmLab: Boolean(rawMod.hasAlgorithmLab),
    hasLegacyFuflexHistory: Boolean(rawMod.hasLegacyFuflexHistory),
    curationReport: rawMod.curationReport || null,
    pt3ExamSets: Array.isArray(rawMod.pt3ExamSets) ? rawMod.pt3ExamSets : [],
    getDiagramSvg: typeof rawMod.getDiagramSvg === 'function' ? rawMod.getDiagramSvg : () => ''
  };
}

export function buildMad101Subject() {
  const subjectMeta = {
    id: 'MAD101',
    code: 'MAD101',
    name: 'Discrete Mathematics',
    version: '2.5.1',
    description: 'Ngân hàng 79 câu hỏi (45 câu lõi FUFLEX + 34 câu mở rộng) + bộ đề ôn tập PT3 và 60 flashcard theo giáo trình Rosen 7th Ed.',
    isDemo: false
  };

  const pt3Bundle = normalizeModuleBundle(
    subjectMeta,
    {
      id: 'PT3',
      code: 'PT3',
      name: 'Progress Test 3: Graphs & Trees',
      bankId: MAD_BANK_ID,
      bankVersion: MAD_BANK_VERSION,
      chapters: [
        { id: 10, title: 'Chương 10: Graphs (Đồ thị)' },
        { id: 11, title: 'Chương 11: Trees (Cây)' }
      ],
      topics: MAD_TOPICS,
      lessons: MAD_LESSONS,
      coreQuestions: MAD_CORE_QUESTIONS,
      allQuestions: MAD_ALL_QUESTIONS,
      pt3Questions: PT3_NEW_QUESTIONS,
      flashcards: MAD_FLASHCARDS,
      examConfigs: MAD_EXAM_CONFIGS,
      testExamConfig: MAD_TEST_EXAM_CONFIG,
      hasAlgorithmLab: true,
      hasLegacyFuflexHistory: true,
      curationReport: CURATION_REPORT,
      pt3ExamSets: PT3_EXAM_SETS,
      getDiagramSvg: getMadDiagramSvg
    },
    { trustedHtml: true, isBuiltin: true }
  );

  pt3Bundle.bankQuestions = unifiedBanks.pt3.bank;
  pt3Bundle.bankQuestionsById = unifiedBanks.pt3.byId;
  pt3Bundle.bankReport = unifiedBanks.pt3.report;
  pt3Bundle.excludedSlots = unifiedBanks.excludedSlots.filter(s => s.scope === 'PT3');

  const feBundle = normalizeModuleBundle(
    subjectMeta,
    {
      id: 'FE',
      code: 'FE',
      name: 'Ôn thi Final Exam (FE)',
      bankId: 'mad101-fe',
      bankVersion: 1,
      chapters: FE_CHAPTERS,
      topics: FE_TOPICS,
      lessons: FE_LESSONS,
      coreQuestions: FE_QUESTIONS.filter((q) => q.origin === 'official'),
      allQuestions: fePool,
      pt3Questions: [],
      bankQuestions: unifiedBanks.fe.bank,
      bankQuestionsById: unifiedBanks.fe.byId,
      bankReport: unifiedBanks.fe.report,
      excludedSlots: unifiedBanks.excludedSlots.filter(s => s.scope === 'FE'),
      flashcards: FE_CARDS,
      examConfigs: FE_EXAM_CONFIGS,
      testExamConfig: FE_TEST_EXAM_CONFIG,
      hasAlgorithmLab: false,
      hasLegacyFuflexHistory: false,
      curationReport: null,
      pt3ExamSets: FE_EXAM_SETS,
      getDiagramSvg: madDiagramFn
    },
    { trustedHtml: true, isBuiltin: true }
  );

  return {
    ...subjectMeta,
    isBuiltin: true,
    modules: [pt3Bundle, feBundle]
  };
}

function buildMad101AllBundle(mad101Subject) {
  const pt3Bundle = mad101Subject.modules[0];
  const feBundle = mad101Subject.modules[1];
  const allQuestions = unifiedBanks.all.bank;
  const topicMap = new Map();
  for (const t of [...(feBundle.topics || []), ...(pt3Bundle.topics || [])]) {
    const unifiedName = CH10_TOPIC_UNIFY_MAP[t.topic] || t.topic;
    if (!topicMap.has(unifiedName)) {
      topicMap.set(unifiedName, { ...t, topic: unifiedName });
    }
  }
  for (const q of allQuestions) {
    if (q.topic && !topicMap.has(q.topic)) {
      topicMap.set(q.topic, { chapter: q.chapter || 1, code: q.topic, topic: q.topic, shortTitle: q.topic });
    }
  }
  const unifiedTopics = [...topicMap.values()].sort((a, b) => {
    if ((a.chapter || 0) !== (b.chapter || 0)) return (a.chapter || 0) - (b.chapter || 0);
    return String(a.topic).localeCompare(String(b.topic));
  });

  const allBundle = normalizeModuleBundle(
    {
      id: mad101Subject.id,
      code: mad101Subject.code,
      name: mad101Subject.name,
      version: mad101Subject.version,
      description: 'Ngân hàng tổng hợp toàn bộ câu hỏi MAD101 (PT3 + FE).'
    },
    {
      id: 'ALL',
      code: 'Toàn bộ MAD101',
      name: 'Ngân hàng tổng hợp PT3 + FE',
      bankId: 'mad101-all',
      bankVersion: 1,
      chapters: FE_CHAPTERS,
      topics: unifiedTopics,
      lessons: [...FE_LESSONS, ...MAD_LESSONS.filter(l=>/^10\.[78] /.test(l.topic))],
      coreQuestions: allQuestions,
      allQuestions,
      pt3Questions: [],
      bankQuestions: allQuestions,
      bankQuestionsById: unifiedBanks.all.byId,
      bankReport: unifiedBanks.all.report,
      excludedSlots: unifiedBanks.excludedSlots,
      flashcards: MAD_FLASHCARDS,
      examConfigs: [],
      hasAlgorithmLab: true,
      hasLegacyFuflexHistory: false,
      curationReport: null,
      pt3ExamSets: [],
      getDiagramSvg: madDiagramFn
    },
    { trustedHtml: true, isBuiltin: true }
  );

  // Map unified Ch.10 topic names to existing lessons
  for (const [oldTopic, newTopic] of Object.entries(CH10_TOPIC_UNIFY_MAP)) {
    if (allBundle.lessonsByTopic[oldTopic] && !allBundle.lessonsByTopic[newTopic]) {
      allBundle.lessonsByTopic[newTopic] = allBundle.lessonsByTopic[oldTopic];
    }
  }
  allBundle.resolvedQuestionsById = unifiedBanks.all.byId;
  allBundle.allQuestionsById = unifiedBanks.all.byId;
  return allBundle;
}

export const DEFAULT_MAD101_SUBJECT = buildMad101Subject();
export const DEFAULT_MAD101_BUNDLE = DEFAULT_MAD101_SUBJECT.modules[0];
export const MAD101_ALL_BUNDLE = buildMad101AllBundle(DEFAULT_MAD101_SUBJECT);

export function getDefaultExamConfig(bundle) {
  if (!bundle || !Array.isArray(bundle.examConfigs) || bundle.examConfigs.length === 0) {
    return null;
  }
  const regularConfigs = bundle.examConfigs.filter(
    cfg => cfg && !cfg.isTestOnly && cfg.key !== bundle.testExamConfig?.key
  );
  if (regularConfigs.length === 0) {
    return null;
  }
  if (bundle.defaultExamMode) {
    const byMode = regularConfigs.find(cfg => cfg.key === bundle.defaultExamMode);
    if (byMode) return byMode;
  }
  const byFlag = regularConfigs.find(cfg => cfg.isDefault === true);
  if (byFlag) return byFlag;
  return regularConfigs[0];
}

function normalizePromptForDup(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function validateModuleInternal(mod, mIdx, seenModIds, fieldErrors, warnings, { forbiddenModuleIds = [] } = {}) {
  const prefix = `modules[${mIdx}]`;
  if (!isPlainObject(mod)) {
    fieldErrors.push({
      path: prefix,
      moduleIndex: mIdx,
      moduleId: '',
      itemType: 'module',
      itemIndex: mIdx,
      itemId: '',
      field: 'module',
      message: `${prefix}: học phần phải là đối tượng.`
    });
    return null;
  }

  const modId = String(mod.id || '').trim();
  const modLabel = mod.code || modId || `#${mIdx + 1}`;
  const pushErr = (path, itemType, itemIndex, itemId, field, message) => {
    fieldErrors.push({
      path,
      moduleIndex: mIdx,
      moduleId: modId,
      itemType,
      itemIndex,
      itemId,
      field,
      message
    });
  };

  if (!modId) {
    pushErr(`${prefix}.id`, 'module', mIdx, modId, 'id', `${prefix}.id: Mã học phần không được để trống.`);
  } else if (forbiddenModuleIds.includes(modId)) {
    pushErr(`${prefix}.id`, 'module', mIdx, modId, 'id', `${prefix}.id: Mã học phần "${modId}" được bảo vệ, vui lòng chọn mã khác.`);
  } else if (seenModIds.has(modId)) {
    pushErr(`${prefix}.id`, 'module', mIdx, modId, 'id', `${prefix}.id: Trùng mã học phần "${modId}" trong cùng môn.`);
  }
  seenModIds.add(modId);

  const topics = Array.isArray(mod.topics) ? mod.topics : [];
  if (topics.length === 0) {
    pushErr(`${prefix}.topics`, 'topic', 0, '', 'topics', `Học phần "${modLabel}": cần ít nhất 1 chủ đề.`);
  }
  const topicSet = new Set();
  topics.forEach((t, tIdx) => {
    const tName = String(t?.topic || '').trim();
    if (!isPlainObject(t) || !tName) {
      pushErr(`${prefix}.topics[${tIdx}].topic`, 'topic', tIdx, '', 'topic', `Học phần "${modLabel}", chủ đề #${tIdx + 1}: tên chủ đề không được để trống.`);
      return;
    }
    if (topicSet.has(tName)) {
      pushErr(`${prefix}.topics[${tIdx}].topic`, 'topic', tIdx, tName, 'topic', `Học phần "${modLabel}", chủ đề "${tName}": bị trùng tên chủ đề.`);
    }
    topicSet.add(tName);
  });

  const questions = Array.isArray(mod.questions) ? mod.questions : [];
  const activeQuestions = questions.filter(q => isPlainObject(q) && !q.archived);
  if (questions.length === 0) {
    pushErr(`${prefix}.questions`, 'question', 0, '', 'questions', `Học phần "${modLabel}": cần ít nhất 1 câu hỏi.`);
  } else if (activeQuestions.length === 0) {
    pushErr(`${prefix}.questions`, 'question', 0, '', 'questions', `Học phần "${modLabel}": cần ít nhất 1 câu hỏi đang hoạt động (chưa lưu trữ).`);
  }

  const seenQIds = new Set();
  const promptMap = new Map();

  questions.forEach((q, qIdx) => {
    const qp = `${prefix}.questions[${qIdx}]`;
    if (!isPlainObject(q)) {
      pushErr(qp, 'question', qIdx, '', 'question', `Học phần "${modLabel}", câu #${qIdx + 1}: câu hỏi phải là đối tượng.`);
      return;
    }
    const qKey = q.id === null || q.id === undefined ? '' : String(q.id).trim();
    const qLabel = qKey ? `#${qKey}` : `#${qIdx + 1}`;
    if (!qKey) {
      pushErr(`${qp}.id`, 'question', qIdx, qKey, 'id', `Học phần "${modLabel}", câu ${qLabel}: thiếu ID câu hỏi.`);
    } else if (seenQIds.has(qKey)) {
      pushErr(`${qp}.id`, 'question', qIdx, qKey, 'id', `Học phần "${modLabel}", câu ${qLabel}: trùng ID "${qKey}" trong cùng học phần.`);
    }
    seenQIds.add(qKey);

    if (!String(q.question || '').trim()) {
      pushErr(`${qp}.question`, 'question', qIdx, qKey, 'question', `Học phần "${modLabel}", câu ${qLabel}: thiếu nội dung câu hỏi.`);
    } else if (!q.archived) {
      const normPrompt = normalizePromptForDup(q.question);
      if (normPrompt.length >= 8) {
        if (promptMap.has(normPrompt)) {
          warnings.push({
            path: `${qp}.question`,
            moduleIndex: mIdx,
            moduleId: modId,
            itemType: 'question',
            itemId: qKey,
            message: `Học phần "${modLabel}", câu ${qLabel}: nội dung gần trùng với câu #${promptMap.get(normPrompt)}.`
          });
        } else {
          promptMap.set(normPrompt, qKey || String(qIdx + 1));
        }
      }
    }

    if (!topicSet.has(q.topic)) {
      pushErr(`${qp}.topic`, 'question', qIdx, qKey, 'topic', `Học phần "${modLabel}", câu ${qLabel}: chủ đề "${q.topic || ''}" không có trong danh sách chủ đề.`);
    }

    if (!Array.isArray(q.options) || q.options.length < 2 || q.options.length > 6) {
      pushErr(`${qp}.options`, 'question', qIdx, qKey, 'options', `Học phần "${modLabel}", câu ${qLabel}: cần từ 2 đến 6 lựa chọn.`);
    } else {
      const seenTrimmedOpts = new Map();
      q.options.forEach((opt, optIdx) => {
        const trimmed = typeof opt === 'string' ? opt.trim() : '';
        if (typeof opt !== 'string' || trimmed === '') {
          pushErr(
            `${qp}.options[${optIdx}]`,
            'question',
            qIdx,
            qKey,
            `option_${optIdx}`,
            `Học phần "${modLabel}", câu ${qLabel}, lựa chọn ${String.fromCharCode(65 + optIdx)}: không được để trống hoặc chỉ chứa khoảng trắng.`
          );
        } else if (seenTrimmedOpts.has(trimmed)) {
          const firstIdx = seenTrimmedOpts.get(trimmed);
          pushErr(
            `${qp}.options[${optIdx}]`,
            'question',
            qIdx,
            qKey,
            `option_${optIdx}`,
            `Học phần "${modLabel}", câu ${qLabel}, lựa chọn ${String.fromCharCode(65 + optIdx)}: bị trùng nội dung với lựa chọn ${String.fromCharCode(65 + firstIdx)}.`
          );
        } else {
          seenTrimmedOpts.set(trimmed, optIdx);
        }
      });

      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) {
        pushErr(
          `${qp}.answer`,
          'question',
          qIdx,
          qKey,
          'answer',
          `Học phần "${modLabel}", câu ${qLabel}: cần chọn một đáp án đúng hợp lệ.`
        );
      }
    }

    if (!String(q.explanation || '').trim()) {
      pushErr(`${qp}.explanation`, 'question', qIdx, qKey, 'explanation', `Học phần "${modLabel}", câu ${qLabel}: thiếu lời giải.`);
    }

    if (q.imageDataUrl !== undefined && q.imageDataUrl !== null && q.imageDataUrl !== '') {
      const validImg =
        typeof q.imageDataUrl === 'string' &&
        q.imageDataUrl.length <= 2 * 1024 * 1024 &&
        /^data:image\/(?:png|jpeg|jpg|webp|gif|svg\+xml);base64,[A-Za-z0-9+/=\s]+$/i.test(q.imageDataUrl);
      if (!validImg) {
        pushErr(`${qp}.imageDataUrl`, 'question', qIdx, qKey, 'imageDataUrl', `Học phần "${modLabel}", câu ${qLabel}: ảnh đính kèm không hợp lệ hoặc không an toàn.`);
      }
    }
  });

  const lessons = Array.isArray(mod.lessons) ? mod.lessons : [];
  lessons.forEach((l, lIdx) => {
    const lp = `${prefix}.lessons[${lIdx}]`;
    if (!isPlainObject(l) || !topicSet.has(l.topic)) {
      pushErr(`${lp}.topic`, 'lesson', lIdx, l?.topic || '', 'topic', `Học phần "${modLabel}", bài học #${lIdx + 1}: chủ đề "${l?.topic || ''}" không có trong danh sách chủ đề.`);
    }
    if (isPlainObject(l) && !String(l.title || '').trim()) {
      pushErr(`${lp}.title`, 'lesson', lIdx, l?.topic || '', 'title', `Học phần "${modLabel}", bài học #${lIdx + 1}: thiếu tiêu đề bài học.`);
    }
  });

  const flashcards = Array.isArray(mod.flashcards) ? mod.flashcards : [];
  const seenFcIds = new Set();
  flashcards.forEach((c, cIdx) => {
    const cp = `${prefix}.flashcards[${cIdx}]`;
    const fcId = String(c?.id || '').trim();
    const fcLabel = fcId ? `#${fcId}` : `#${cIdx + 1}`;
    if (!fcId) {
      pushErr(`${cp}.id`, 'flashcard', cIdx, fcId, 'id', `Học phần "${modLabel}", thẻ ${fcLabel}: thiếu ID thẻ.`);
    } else if (seenFcIds.has(fcId)) {
      pushErr(`${cp}.id`, 'flashcard', cIdx, fcId, 'id', `Học phần "${modLabel}", thẻ ${fcLabel}: trùng ID thẻ "${fcId}".`);
    }
    seenFcIds.add(fcId);
    if (!topicSet.has(c?.topic)) {
      pushErr(`${cp}.topic`, 'flashcard', cIdx, fcId, 'topic', `Học phần "${modLabel}", thẻ ${fcLabel}: chủ đề "${c?.topic || ''}" không có trong danh sách chủ đề.`);
    }
    if (!String(c?.front ?? '').trim()) {
      pushErr(`${cp}.front`, 'flashcard', cIdx, fcId, 'front', `Học phần "${modLabel}", thẻ ${fcLabel}: mặt trước (front) không được để trống.`);
    }
    if (!String(c?.back ?? '').trim()) {
      pushErr(`${cp}.back`, 'flashcard', cIdx, fcId, 'back', `Học phần "${modLabel}", thẻ ${fcLabel}: mặt sau (back) không được để trống.`);
    }
  });

  const examConfigs = Array.isArray(mod.examConfigs) ? mod.examConfigs : [];
  const seenCfgKeys = new Set();
  examConfigs.forEach((cfg, cIdx) => {
    const ep = `${prefix}.examConfigs[${cIdx}]`;
    const key = String(cfg?.key || '').trim();
    const cfgLabel = cfg?.title || key || `#${cIdx + 1}`;
    if (!key) {
      pushErr(`${ep}.key`, 'examConfig', cIdx, key, 'key', `Học phần "${modLabel}", đề "${cfgLabel}": thiếu mã cấu hình đề.`);
    } else if (seenCfgKeys.has(key)) {
      pushErr(`${ep}.key`, 'examConfig', cIdx, key, 'key', `Học phần "${modLabel}", đề "${cfgLabel}": trùng mã "${key}".`);
    }
    seenCfgKeys.add(key);

    if (!String(cfg?.title || '').trim()) {
      pushErr(`${ep}.title`, 'examConfig', cIdx, key, 'title', `Học phần "${modLabel}", đề "${cfgLabel}": thiếu tên đề thi.`);
    }

    const qCount = Number(cfg?.questionCount);
    if (!Number.isInteger(qCount) || qCount < 1) {
      pushErr(`${ep}.questionCount`, 'examConfig', cIdx, key, 'questionCount', `Học phần "${modLabel}", đề "${cfgLabel}": số câu hỏi phải >= 1.`);
    } else if (qCount > activeQuestions.length) {
      pushErr(`${ep}.questionCount`, 'examConfig', cIdx, key, 'questionCount', `Học phần "${modLabel}", đề "${cfgLabel}": yêu cầu ${qCount} câu nhưng chỉ có ${activeQuestions.length} câu đang hoạt động.`);
    } else if (cfg?.selection) {
      if (typeof cfg.selection.total === 'number' && cfg.selection.total !== qCount) {
        pushErr(`${ep}.selection.total`, 'examConfig', cIdx, key, 'questionCount', `Học phần "${modLabel}", đề "${cfgLabel}": selection.total (${cfg.selection.total}) mâu thuẫn với questionCount (${qCount}).`);
      }
      if (typeof cfg.selection.ch10 === 'number' || typeof cfg.selection.ch11 === 'number') {
        const ch10Need = cfg.selection.ch10 || 0;
        const ch11Need = cfg.selection.ch11 || 0;
        if (ch10Need + ch11Need !== qCount) {
          pushErr(`${ep}.selection`, 'examConfig', cIdx, key, 'questionCount', `Học phần "${modLabel}", đề "${cfgLabel}": tổng số câu theo chương (${ch10Need + ch11Need}) khác questionCount (${qCount}).`);
        }
        const ch10Avail = activeQuestions.filter(q => q.chapter === 10).length;
        const ch11Avail = activeQuestions.filter(q => q.chapter === 11).length;
        if (ch10Need > ch10Avail || ch11Need > ch11Avail) {
          pushErr(`${ep}.selection`, 'examConfig', cIdx, key, 'questionCount', `Học phần "${modLabel}", đề "${cfgLabel}": không đủ câu hỏi theo chương để tạo đề.`);
        }
      }
    }

    const mins = Number(cfg?.minutes || 0);
    const secs = Number(cfg?.durationSeconds || 0);
    if (mins <= 0 && secs <= 0) {
      pushErr(`${ep}.minutes`, 'examConfig', cIdx, key, 'minutes', `Học phần "${modLabel}", đề "${cfgLabel}": thời gian làm bài phải > 0.`);
    }
  });

  return {
    id: modId,
    code: mod.code || modId,
    name: mod.name || modId,
    lessons: lessons.length,
    questions: activeQuestions.length,
    archivedQuestions: questions.length - activeQuestions.length,
    flashcards: flashcards.length,
    examConfigs: examConfigs.length
  };
}

export function validateCustomModule(rawMod, existingModuleIds = [], options = {}) {
  const fieldErrors = [];
  const warnings = [];
  const seenModIds = new Set(existingModuleIds);
  const summary = validateModuleInternal(rawMod, 0, seenModIds, fieldErrors, warnings, {
    forbiddenModuleIds: options.forbiddenModuleIds || ['PT3']
  });
  return {
    valid: fieldErrors.length === 0,
    errors: fieldErrors.map(e => e.message),
    fieldErrors,
    warnings,
    summary
  };
}

export function validateSubjectPackage(jsonTextOrObj, existingSubjectIds = [], options = {}) {
  const fieldErrors = [];
  const warnings = [];
  let pkg = jsonTextOrObj;

  if (typeof jsonTextOrObj === 'string') {
    try {
      pkg = JSON.parse(jsonTextOrObj);
    } catch {
      return {
        valid: false,
        errors: ['JSON sai cú pháp, không thể phân tích tệp.'],
        fieldErrors: [{ path: '', field: 'json', message: 'JSON sai cú pháp, không thể phân tích tệp.' }],
        warnings: []
      };
    }
  }

  if (!isPlainObject(pkg)) {
    return {
      valid: false,
      errors: ['Gói môn học phải là một đối tượng JSON hợp lệ.'],
      fieldErrors: [{ path: '', field: 'root', message: 'Gói môn học phải là một đối tượng JSON hợp lệ.' }],
      warnings: []
    };
  }
  if (!isPlainObject(pkg.subject)) {
    return {
      valid: false,
      errors: ['Thiếu đối tượng subject (id, code, name).'],
      fieldErrors: [{ path: 'subject', field: 'subject', message: 'Thiếu đối tượng subject (id, code, name).' }],
      warnings: []
    };
  }

  const subId = String(pkg.subject.id || '').trim();
  const subCode = String(pkg.subject.code || subId).trim();
  const subName = String(pkg.subject.name || '').trim();
  const subVersion = String(pkg.subject.version || '1.0.0').trim();

  if (!subId) {
    fieldErrors.push({ path: 'subject.id', itemType: 'subject', field: 'id', message: 'subject.id không được để trống.' });
  }
  if (!subName) {
    fieldErrors.push({ path: 'subject.name', itemType: 'subject', field: 'name', message: 'subject.name không được để trống.' });
  }
  if (
    subId &&
    existingSubjectIds.includes(subId) &&
    subId !== options.allowExistingSubjectId
  ) {
    fieldErrors.push({ path: 'subject.id', itemType: 'subject', field: 'id', message: `Mã môn học "${subId}" đã tồn tại trong danh mục.` });
  }

  if (!Array.isArray(pkg.modules) || pkg.modules.length === 0) {
    fieldErrors.push({ path: 'modules', itemType: 'module', field: 'modules', message: 'modules phải là mảng có ít nhất 1 học phần.' });
  }

  const seenModIds = new Set();
  const modulesSummary = [];
  let totalLessons = 0;
  let totalQuestions = 0;
  let totalFlashcards = 0;
  let totalExamConfigs = 0;

  if (Array.isArray(pkg.modules)) {
    pkg.modules.forEach((mod, mIdx) => {
      const modSum = validateModuleInternal(mod, mIdx, seenModIds, fieldErrors, warnings);
      if (modSum) {
        totalLessons += modSum.lessons;
        totalQuestions += modSum.questions;
        totalFlashcards += modSum.flashcards;
        totalExamConfigs += modSum.examConfigs;
        modulesSummary.push(modSum);
      }
    });
  }

  const errors = fieldErrors.map(e => e.message);
  if (errors.length > 0) {
    return { valid: false, errors, fieldErrors, warnings };
  }

  return {
    valid: true,
    errors: [],
    fieldErrors: [],
    warnings,
    packageData: pkg,
    preview: {
      subjectId: subId,
      code: subCode,
      name: subName,
      version: subVersion,
      moduleCount: pkg.modules.length,
      totalLessons,
      totalQuestions,
      totalFlashcards,
      totalExamConfigs,
      modulesSummary
    }
  };
}

export function createCatalog(importedPackages = [], customModulesBySubject = {}) {
  const madCustomRaw = Array.isArray(customModulesBySubject?.MAD101) ? customModulesBySubject.MAD101 : [];
  const madCustomModules = [];
  const seenMadModIds = new Set(['PT3', 'FE']);
  for (const rawMod of madCustomRaw) {
    if (!isPlainObject(rawMod) || !String(rawMod.id || '').trim() || seenMadModIds.has(rawMod.id)) continue;
    seenMadModIds.add(rawMod.id);
    madCustomModules.push(
      normalizeModuleBundle(DEFAULT_MAD101_SUBJECT, { ...rawMod, isUserAuthored: true }, { trustedHtml: false, isBuiltin: false })
    );
  }

  const madSubject = {
    ...DEFAULT_MAD101_SUBJECT,
    modules: [...DEFAULT_MAD101_SUBJECT.modules, ...madCustomModules]
  };

  const subjects = [madSubject];
  const seenSubjectIds = new Set([DEFAULT_MAD101_SUBJECT.id]);

  for (const pkg of importedPackages || []) {
    if (!isPlainObject(pkg) || !isPlainObject(pkg.subject) || !String(pkg.subject.id || '').trim()) continue;
    if (seenSubjectIds.has(pkg.subject.id) || !Array.isArray(pkg.modules) || pkg.modules.length === 0) continue;

    const check = validateSubjectPackage(pkg, [...seenSubjectIds]);
    const normalizedModules = pkg.modules
      .filter(isPlainObject)
      .map(m => normalizeModuleBundle(pkg.subject, { ...m, isUserAuthored: Boolean(pkg.subject.isCustom || m.isUserAuthored) }, { trustedHtml: false, isBuiltin: false }));

    if (normalizedModules.length === 0) continue;

    seenSubjectIds.add(pkg.subject.id);
    subjects.push({
      id: pkg.subject.id,
      code: pkg.subject.code || pkg.subject.id,
      name: pkg.subject.name || pkg.subject.id,
      version: pkg.subject.version || '1.0.0',
      description: pkg.subject.description || '',
      isDemo: Boolean(pkg.subject.isDemo),
      isCustom: Boolean(pkg.subject.isCustom),
      isBuiltin: false,
      needsFix: !check.valid,
      validationIssues: check.errors || [],
      rawPackage: pkg,
      modules: normalizedModules
    });
  }

  const subjectsById = Object.fromEntries(subjects.map(s => [s.id, s]));
  const bundlesByScopeKey = {};
  for (const s of subjects) {
    for (const m of s.modules) {
      bundlesByScopeKey[m.scopeKey] = m;
    }
  }
  bundlesByScopeKey[MAD101_ALL_BUNDLE.scopeKey] = MAD101_ALL_BUNDLE;

  function getMad101BankBundle(scope = 'PT3') {
    if (scope === 'ALL') return MAD101_ALL_BUNDLE;
    if (scope === 'FE') return getModuleBundle('MAD101', 'FE');
    return getModuleBundle('MAD101', 'PT3');
  }

  function getSubjects() {
    return subjects;
  }

  function getSubject(subjectId) {
    return subjectsById[subjectId] || null;
  }

  function hasSubject(subjectId) {
    return Boolean(subjectsById[subjectId]);
  }

  function getModuleBundle(subjectId, moduleId) {
    const sub = subjectsById[subjectId];
    if (!sub) return null;
    if (moduleId) {
      const found = sub.modules.find(m => m.moduleId === moduleId);
      if (found) return found;
    }
    return sub.modules[0] || null;
  }

  function getBundleByScopeKey(scopeKey) {
    return bundlesByScopeKey[scopeKey] || null;
  }

  function getDefaultSelection() {
    return {
      subjectId: DEFAULT_MAD101_SUBJECT.id,
      moduleId: DEFAULT_MAD101_BUNDLE.moduleId
    };
  }

  return {
    getSubjects,
    getSubject,
    hasSubject,
    getModuleBundle,
    getBundleByScopeKey,
    getMad101BankBundle,
    getDefaultSelection
  };
}
