import { makeScopeKey, validateCustomModule } from './subjectCatalog.js';

export function clonePackage(pkg) {
  return JSON.parse(JSON.stringify(pkg));
}

export function generateStableId(prefix = 'item', existingIds = []) {
  const used = new Set((existingIds || []).map(x => String(x)));
  let n = 1;
  while (used.has(`${prefix}_${n}`)) n++;
  return `${prefix}_${n}`;
}

export function createBlankSubjectDraft(existingSubjectIds = []) {
  const subId = generateStableId('SUB', existingSubjectIds);
  const firstTopic = 'Chủ đề 1: Giới thiệu';
  return {
    schemaVersion: 1,
    format: 'fu-study-subject-package',
    subject: {
      id: subId,
      code: subId,
      name: 'Môn học mới',
      version: '1.0.0',
      description: 'Môn học được biên soạn trực tiếp bằng FU Study Studio.',
      isDemo: false,
      isCustom: true
    },
    modules: [
      {
        id: 'M1',
        code: 'M1',
        name: 'Học phần 1',
        bankId: `${subId.toLowerCase()}-m1`,
        bankVersion: 1,
        hasAlgorithmLab: false,
        chapters: [{ id: 1, title: 'Phần 1: Cơ bản' }],
        topics: [{ topic: firstTopic, chapter: 1, code: 'C1', shortTitle: 'Giới thiệu' }],
        lessons: [],
        questions: [],
        flashcards: [],
        examConfigs: [],
        versionHistory: []
      }
    ]
  };
}

export function createMad101CustomModuleDraft(existingCustomModules = []) {
  const usedIds = ['PT3', 'FE', 'ALL', ...(existingCustomModules || []).map(m => m.id)];
  const modId = generateStableId('CUSTOM', usedIds);
  const firstTopic = 'Chủ đề tự soạn 1';
  return {
    schemaVersion: 1,
    format: 'fu-study-subject-package',
    subject: {
      id: 'MAD101',
      code: 'MAD101',
      name: 'Discrete Mathematics',
      version: '2.5.1',
      isCustom: true
    },
    modules:
      existingCustomModules && existingCustomModules.length > 0
        ? clonePackage(existingCustomModules)
        : [
            {
              id: modId,
              code: modId,
              name: 'Học phần tự soạn',
              bankId: `mad101-${modId.toLowerCase()}`,
              bankVersion: 1,
              isUserAuthored: true,
              hasAlgorithmLab: false,
              chapters: [{ id: 1, title: 'Phần 1' }],
              topics: [{ topic: firstTopic, chapter: 1, code: 'T1', shortTitle: 'Chủ đề 1' }],
              lessons: [],
              questions: [],
              flashcards: [],
              examConfigs: [],
              versionHistory: []
            }
          ]
  };
}

export function renameTopicInModule(mod, oldTopic, newTopic) {
  const cleanNew = String(newTopic || '').trim();
  if (!mod || !oldTopic || !cleanNew || oldTopic === cleanNew) return false;
  if ((mod.topics || []).some(t => t.topic === cleanNew)) return false;

  for (const t of mod.topics || []) {
    if (t.topic === oldTopic) t.topic = cleanNew;
  }
  for (const l of mod.lessons || []) {
    if (l.topic === oldTopic) l.topic = cleanNew;
  }
  for (const q of mod.questions || []) {
    if (q.topic === oldTopic) q.topic = cleanNew;
  }
  for (const c of mod.flashcards || []) {
    if (c.topic === oldTopic) c.topic = cleanNew;
  }
  return true;
}

export function addQuestionToModule(mod, topic) {
  if (!mod) return null;
  if (!Array.isArray(mod.questions)) mod.questions = [];
  const existingIds = mod.questions.map(q => q.id);
  const newId = generateStableId('q', existingIds);
  const topicObj = (mod.topics || []).find(t => t.topic === topic) || mod.topics?.[0];
  const q = {
    id: newId,
    chapter: topicObj?.chapter ?? 1,
    topic: topicObj?.topic || topic || '',
    question: '',
    options: ['', ''],
    answer: 0,
    explanation: '',
    difficulty: 'unclassified',
    lockOptionOrder: false,
    archived: false
  };
  mod.questions.push(q);
  return q;
}

export function duplicateQuestionInModule(mod, questionId) {
  if (!mod || !Array.isArray(mod.questions)) return null;
  const idx = mod.questions.findIndex(q => String(q.id) === String(questionId));
  if (idx === -1) return null;
  const src = mod.questions[idx];
  const newId = generateStableId('q', mod.questions.map(q => q.id));
  const copy = {
    ...clonePackage(src),
    id: newId,
    question: `${src.question} (Bản sao)`,
    archived: false
  };
  mod.questions.splice(idx + 1, 0, copy);
  return copy;
}

export function toggleArchiveQuestion(mod, questionId, archived) {
  if (!mod || !Array.isArray(mod.questions)) return false;
  const q = mod.questions.find(x => String(x.id) === String(questionId));
  if (!q) return false;
  q.archived = Boolean(archived);
  return true;
}

export function moveQuestionOption(question, fromIdx, toIdx) {
  if (!question || !Array.isArray(question.options)) return false;
  if (
    fromIdx < 0 ||
    fromIdx >= question.options.length ||
    toIdx < 0 ||
    toIdx >= question.options.length ||
    fromIdx === toIdx
  ) {
    return false;
  }
  const [moved] = question.options.splice(fromIdx, 1);
  question.options.splice(toIdx, 0, moved);

  if (Number.isInteger(question.answer)) {
    if (question.answer === fromIdx) {
      question.answer = toIdx;
    } else if (fromIdx < question.answer && toIdx >= question.answer) {
      question.answer -= 1;
    } else if (fromIdx > question.answer && toIdx <= question.answer) {
      question.answer += 1;
    }
  }
  return true;
}

export function removeQuestionOption(question, idx) {
  if (!question || !Array.isArray(question.options) || question.options.length <= 2) return false;
  if (idx < 0 || idx >= question.options.length) return false;
  question.options.splice(idx, 1);
  if (Number.isInteger(question.answer)) {
    if (question.answer === idx) {
      question.answer = null;
    } else if (question.answer > idx) {
      question.answer -= 1;
    }
  }
  return true;
}

function tokenizeNormalized(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

export function findNearDuplicateQuestions(questions = []) {
  const active = (questions || []).filter(q => q && !q.archived && String(q.question || '').trim());
  const warnings = [];
  for (let i = 0; i < active.length; i++) {
    const tA = tokenizeNormalized(active[i].question);
    if (tA.length < 3) continue;
    const setA = new Set(tA);
    for (let j = i + 1; j < active.length; j++) {
      const tB = tokenizeNormalized(active[j].question);
      if (tB.length < 3) continue;
      const setB = new Set(tB);
      let inter = 0;
      for (const w of setA) if (setB.has(w)) inter++;
      const union = setA.size + setB.size - inter;
      const jaccard = union > 0 ? inter / union : 0;
      if (jaccard >= 0.78) {
        warnings.push({
          idA: active[i].id,
          idB: active[j].id,
          similarity: Math.round(jaccard * 100),
          message: `Câu #${active[i].id} và câu #${active[j].id} có nội dung gần giống nhau (${Math.round(jaccard * 100)}%).`
        });
      }
    }
  }
  return warnings;
}

export function computeDraftDiffSummary(publishedPkg, draftPkg, { activeExam = null, progressByScope = {} } = {}) {
  const pubMods = new Map((publishedPkg?.modules || []).map(m => [m.id, m]));
  const summary = {
    addedQuestions: 0,
    modifiedQuestions: 0,
    archivedQuestions: 0,
    restoredQuestions: 0,
    changedAnswers: 0,
    addedLessons: 0,
    modifiedLessons: 0,
    addedFlashcards: 0,
    modifiedFlashcards: 0,
    addedExamConfigs: 0,
    modifiedExamConfigs: 0,
    warnings: []
  };

  const subId = draftPkg?.subject?.id;

  for (const mod of draftPkg?.modules || []) {
    const oldMod = pubMods.get(mod.id);
    const oldQs = new Map((oldMod?.questions || []).map(q => [String(q.id), q]));
    for (const q of mod.questions || []) {
      const oq = oldQs.get(String(q.id));
      if (!oq) {
        summary.addedQuestions++;
      } else {
        if (!oq.archived && q.archived) summary.archivedQuestions++;
        else if (oq.archived && !q.archived) summary.restoredQuestions++;
        else if (JSON.stringify(oq) !== JSON.stringify(q)) summary.modifiedQuestions++;
        if (oq.answer !== q.answer) summary.changedAnswers++;
      }
    }

    const oldLessons = new Map((oldMod?.lessons || []).map(l => [l.topic, l]));
    for (const l of mod.lessons || []) {
      const ol = oldLessons.get(l.topic);
      if (!ol) summary.addedLessons++;
      else if (JSON.stringify(ol) !== JSON.stringify(l)) summary.modifiedLessons++;
    }

    const oldFcs = new Map((oldMod?.flashcards || []).map(c => [String(c.id), c]));
    for (const c of mod.flashcards || []) {
      const oc = oldFcs.get(String(c.id));
      if (!oc) summary.addedFlashcards++;
      else if (JSON.stringify(oc) !== JSON.stringify(c)) summary.modifiedFlashcards++;
    }

    const oldCfgs = new Map((oldMod?.examConfigs || []).map(c => [c.key, c]));
    for (const c of mod.examConfigs || []) {
      const oc = oldCfgs.get(c.key);
      if (!oc) summary.addedExamConfigs++;
      else if (JSON.stringify(oc) !== JSON.stringify(c)) summary.modifiedExamConfigs++;
    }

    const scopeKey = makeScopeKey(subId, mod.id);
    const prog = progressByScope?.[scopeKey];
    if (prog?.examHistory?.length > 0 && (summary.changedAnswers > 0 || summary.archivedQuestions > 0)) {
      summary.warnings.push(`Học phần ${mod.code || mod.id} đã có ${prog.examHistory.length} lượt thi cũ — các lượt thi cũ vẫn giữ nguyên điểm và đáp án tại thời điểm làm.`);
    }
    if (activeExam && activeExam.scopeKey === scopeKey) {
      summary.warnings.push(`Đang có bài thi tính giờ của ${mod.code || mod.id} — bài đang thi giữ nguyên đề gốc và không bị hủy hay cộng giờ.`);
    }
  }

  return summary;
}

export function bumpPackageVersion(publishedPkg, draftPkg, nowMs = Date.now()) {
  const next = clonePackage(draftPkg);
  const oldVer = String(publishedPkg?.subject?.version || next.subject?.version || '1.0.0');
  const parts = oldVer.split('.').map(n => parseInt(n, 10));
  if (publishedPkg && parts.length === 3 && parts.every(Number.isFinite)) {
    parts[2] += 1;
    next.subject.version = parts.join('.');
  } else if (!next.subject.version) {
    next.subject.version = '1.0.0';
  }

  const pubMods = new Map((publishedPkg?.modules || []).map(m => [m.id, m]));
  for (const mod of next.modules || []) {
    const oldMod = pubMods.get(mod.id);
    const prevVer = Number.isFinite(oldMod?.bankVersion) ? oldMod.bankVersion : Number.isFinite(mod.bankVersion) ? mod.bankVersion : 1;
    const changed = !oldMod || JSON.stringify(oldMod) !== JSON.stringify(mod);
    mod.bankVersion = oldMod && changed ? prevVer + 1 : prevVer;
    const hist = Array.isArray(mod.versionHistory) ? [...mod.versionHistory] : [];
    if (changed) {
      hist.unshift({
        version: mod.bankVersion,
        updatedAt: nowMs,
        questionCount: (mod.questions || []).filter(q => !q.archived).length
      });
    }
    mod.versionHistory = hist.slice(0, 20);
  }
  return next;
}

export function serializeSubjectPackageForExport(pkg) {
  const clean = clonePackage(pkg);
  clean.schemaVersion = 1;
  clean.format = 'fu-study-subject-package';
  return JSON.stringify(clean, null, 2);
}
