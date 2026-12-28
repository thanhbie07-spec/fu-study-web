import {
  applyExamResultToProgress,
  checkExamConfigAvailability,
  computeRemainingSeconds,
  createEmptyProgress,
  filterCustomQuestions,
  generateCustomExamSession,
  generateExamSession,
  generatePracticeSession,
  getLocalDateIso,
  gradeExamSession,
  isSessionExpired,
  logDailyActivity,
  normalizeLegacyFuflexRecord,
  recordPracticeCheck,
  resolveSessionQuestion,
  setAttemptErrorCause,
  toggleLessonLearned,
  toggleStarred
} from './engine.js';
import {
  buildShuffledQuestionSnapshot,
  createDefaultBuilderDraft,
  createSessionFromBuilderVariant,
  generateExamVariants,
  validateSavedTemplateAgainstBundle
} from './examBuilder.js';
import {
  buildBankQuizSession,
  computeGradedPlan,
  filterBankQuestions,
  parsePositiveIntStrict,
  reviewSummary,
  validateBankSessionRequest
} from './questionBank.js';
import { adjustPlanForMissedDays, buildSmartReviewQueue } from './planner.js';
import {
  buildSubjectPackageFromStaged,
  isSafeImageDataUrl
} from './autoImporter.js';
import {
  dedupeValidQuestionIds,
  getQuestionById,
  normalizeQuestionId
} from './questionId.js';
import { reviewFlashcard, toggleFlashcardFavorite } from './srs.js';
import {
  bumpPackageVersion,
  clonePackage,
  computeDraftDiffSummary,
  createBlankSubjectDraft,
  createMad101CustomModuleDraft
} from './studio.js';
import {
  createCatalog,
  DEFAULT_MAD101_BUNDLE,
  getDefaultExamConfig,
  makeScopeKey,
  validateCustomModule,
  validateSubjectPackage
} from './subjectCatalog.js';
import { buildPt3SetSession } from '../data/pt3PracticeExams.js';

export function createAppController({
  storage,
  now = () => Date.now(),
  setIntervalFn = (fn, ms) => setInterval(fn, ms),
  clearIntervalFn = id => clearInterval(id),
  ui = {}
}) {
  const inFlightAttemptIds = new Set();
  const safeUi = {
    render: ui.render || (() => {}),
    showToast: ui.showToast || (() => {}),
    openModal: ui.openModal || (() => {}),
    closeModal: ui.closeModal || (() => {}),
    isModalOpen: ui.isModalOpen || (() => false),
    updateTimerTick: ui.updateTimerTick || (() => {})
  };

  const isWorkspaceStorage = typeof storage.loadWorkspace === 'function';
  const initialWorkspace = isWorkspaceStorage
    ? storage.loadWorkspace()
    : {
        schemaVersion: 3,
        selectedSubjectId: 'MAD101',
        selectedModuleId: 'PT3',
        preferences: { theme: 'light', sidebarCollapsed: false },
        importedPackages: [],
        customModulesBySubject: {},
        studioDrafts: {},
        progressByScope: { [makeScopeKey('MAD101', 'PT3')]: storage.loadProgress() },
        practiceDraftsByScope: {}
      };

  const initialCatalog = createCatalog(initialWorkspace.importedPackages, initialWorkspace.customModulesBySubject);
  const initialBundle =
    initialCatalog.getModuleBundle(initialWorkspace.selectedSubjectId, initialWorkspace.selectedModuleId) ||
    DEFAULT_MAD101_BUNDLE;

  let initialActiveExam = null;
  let initialActivePractice = null;
  if (isWorkspaceStorage) {
    initialActiveExam = storage.loadActiveExam(initialCatalog);
    initialActivePractice = initialWorkspace.practiceDraftsByScope?.[initialBundle.scopeKey] || null;
  } else {
    const legacySess = storage.loadActiveSession();
    if (legacySess && legacySess.kind === 'exam') initialActiveExam = legacySess;
    else if (legacySess && legacySess.kind === 'practice') initialActivePractice = legacySess;
  }

  function ensureScopeProgress(ws, bundle) {
    const existing = ws.progressByScope?.[bundle.scopeKey];
    if (existing) return existing;
    const fresh = createEmptyProgress(bundle);
    ws.progressByScope = { ...(ws.progressByScope || {}), [bundle.scopeKey]: fresh };
    return fresh;
  }

  const initProg = ensureScopeProgress(initialWorkspace, initialBundle);
  if (isWorkspaceStorage) {
    initProg.preferences = { ...(initProg.preferences || {}), ...(initialWorkspace.preferences || {}) };
  }

  const state = {
    tab: 'home', // 'subjects' | 'home' | 'learn' | 'flashcards' | 'lab' | 'practice' | 'exam' | 'mistakes' | 'planner' | 'analytics' | 'settings'
    subView: null, // null | 'active_session' | 'exam_result'
    workspace: initialWorkspace,
    catalog: initialCatalog,
    progress: initProg,
    activeExam: initialActiveExam,
    activeSession: initialActiveExam || initialActivePractice,
    selectedTopic: initialBundle.lessons[0]?.topic || initialBundle.topicOrder[0] || '',
    practiceSelection: { topics: [], chapters: [], originFilter: 'all', count: 10 },
    customExamDraft: {
      name: 'Đề tùy chỉnh',
      poolMode: 'all',
      originFilter: 'all',
      chapters: [],
      topics: [],
      questionCount: 15,
      minutes: 25,
      onlyUnseen: false,
      onlyWrong: false,
      onlyStarred: false,
      shuffle: true
    },
    flashcardState: {
      chapter: 'all',
      topic: 'all',
      mode: 'all',
      index: 0,
      flipped: false
    },
    labState: {
      algo: 'dijkstra',
      presetIdx: 0,
      orderType: 'preorder',
      stepIdx: 0,
      playing: false,
      speedMs: 1100,
      guessFeedback: ''
    },
    currentReview: null,
    mistakeFilter: 'needs_review',
    expandedMistakeIds: {},
    expiredNotice: null,
    studio: null,
    examBuilder: createDefaultBuilderDraft(initialBundle),
    pt3OptionsBySet: {},
    mobileDrawerOpen: false,
    timerId: null
  };

  function getCurrentBundle() {
    return (
      state.catalog.getModuleBundle(state.workspace.selectedSubjectId, state.workspace.selectedModuleId) ||
      DEFAULT_MAD101_BUNDLE
    );
  }

  function getBundleForSession(session) {
    if (!session) return getCurrentBundle();
    const key = session.scopeKey || makeScopeKey(session.subjectId || 'MAD101', session.moduleId || 'PT3');
    return state.catalog.getBundleByScopeKey(key) || getCurrentBundle();
  }

  function syncActiveSessionForCurrentScope() {
    const bundle = getCurrentBundle();
    if (state.activeExam && (state.activeExam.scopeKey || 'MAD101::PT3') === bundle.scopeKey) {
      state.activeSession = state.activeExam;
    } else if (state.workspace.practiceDraftsByScope?.[bundle.scopeKey]) {
      state.activeSession = state.workspace.practiceDraftsByScope[bundle.scopeKey];
    } else {
      state.activeSession = null;
    }
  }

  function persistScopeProgress(nextProgress, scopeKey = getCurrentBundle().scopeKey) {
    state.workspace = {
      ...state.workspace,
      progressByScope: {
        ...(state.workspace.progressByScope || {}),
        [scopeKey]: nextProgress
      }
    };
    if (scopeKey === getCurrentBundle().scopeKey) {
      state.progress = {
        ...nextProgress,
        preferences: state.workspace.preferences || nextProgress.preferences
      };
    }
    if (isWorkspaceStorage) {
      storage.saveWorkspace(state.workspace);
    } else {
      storage.saveProgress(state.progress);
    }
  }

  function recordRecentDraw(scopeKey, questionIds, nowMs = now(), attemptId = null) {
    if (!Array.isArray(questionIds) || questionIds.length === 0) return;
    const bundle = state.catalog.getBundleByScopeKey(scopeKey) || getCurrentBundle();
    const prev = ensureScopeProgress(state.workspace, bundle);
    const nextRecent = [
      { ...(attemptId ? { attemptId } : {}), questionIds: questionIds.map(String), createdAt: nowMs },
      ...(Array.isArray(prev.recentDraws) ? prev.recentDraws : [])
    ].slice(0, 3);
    persistScopeProgress({ ...prev, recentDraws: nextRecent }, scopeKey);
  }

  function persistActiveSession(session) {
    if (!session) return;
    if (session.kind === 'exam') {
      state.activeExam = session;
      state.activeSession = session;
      if (isWorkspaceStorage) storage.saveActiveExam(session);
      else storage.saveActiveSession(session);
    } else {
      const key = session.scopeKey || getCurrentBundle().scopeKey;
      const nextDrafts = {
        ...(state.workspace.practiceDraftsByScope || {}),
        [key]: session
      };
      state.workspace = {
        ...state.workspace,
        practiceDraftsByScope: nextDrafts
      };
      state.activeSession = session;
      if (isWorkspaceStorage) {
        if (typeof storage.savePracticeDrafts === 'function') {
          storage.savePracticeDrafts(nextDrafts);
        } else {
          storage.saveWorkspace(state.workspace);
        }
      } else {
        storage.saveActiveSession(session);
      }
    }
  }

  function clearCurrentPracticeDraft(scopeKey = getCurrentBundle().scopeKey) {
    const nextDrafts = { ...(state.workspace.practiceDraftsByScope || {}) };
    delete nextDrafts[scopeKey];
    state.workspace = { ...state.workspace, practiceDraftsByScope: nextDrafts };
    if (isWorkspaceStorage) {
      if (typeof storage.savePracticeDrafts === 'function') {
        storage.savePracticeDrafts(nextDrafts);
      } else {
        storage.saveWorkspace(state.workspace);
      }
    } else if (!state.activeExam) {
      storage.clearActiveSession();
    }
    syncActiveSessionForCurrentScope();
  }

  function clearGlobalActiveExam() {
    state.activeExam = null;
    if (isWorkspaceStorage) storage.clearActiveExam();
    else storage.clearActiveSession();
    syncActiveSessionForCurrentScope();
  }

  function stopTimer() {
    if (state.timerId !== null) {
      clearIntervalFn(state.timerId);
      state.timerId = null;
    }
  }

  function isInActiveWorkspace() {
    return state.subView === 'active_session' && Boolean(state.activeSession);
  }

  function finalizeActiveExam(reason = 'manual') {
    const session = state.activeExam;
    if (!session || session.kind !== 'exam') return null;
    if (inFlightAttemptIds.has(session.attemptId)) return null;

    inFlightAttemptIds.add(session.attemptId);
    const examBundle = getBundleForSession(session);
    const examScopeKey = examBundle.scopeKey;
    const isViewingSameScope = getCurrentBundle().scopeKey === examScopeKey;
    const wasInExamWorkspace = isInActiveWorkspace() && state.activeSession?.attemptId === session.attemptId;

    const hasVersionMismatch = session.questionIds.some(
      id => resolveSessionQuestion(session, id, examBundle).reason === 'version_mismatch_no_snapshot'
    );
    if (hasVersionMismatch) {
      inFlightAttemptIds.delete(session.attemptId);
      stopTimer();
      safeUi.showToast('Không thể xác định phiên bản câu hỏi gốc của bản thi dở cũ. Hệ thống giữ nguyên bản dở và không tự chấm sai.');
      safeUi.render(state);
      return null;
    }

    safeUi.closeModal();
    stopTimer();

    try {
      const nowMs = now();
      const record = gradeExamSession(
        session,
        examBundle.allQuestionsIncludingArchivedById || examBundle.allQuestionsById,
        { nowMs, reason }
      );
      const targetPrevProgress = ensureScopeProgress(state.workspace, examBundle);
      const applied = applyExamResultToProgress(targetPrevProgress, record, examBundle);
      let updatedProg = applied.progress;
      if (!applied.duplicate) {
        updatedProg = logDailyActivity(updatedProg, getLocalDateIso(nowMs), { examsSubmitted: 1 });
      }
      persistScopeProgress(updatedProg, examScopeKey);
      clearGlobalActiveExam();

      if (reason === 'timeout' && (!wasInExamWorkspace || !isViewingSameScope)) {
        state.expiredNotice = {
          examRecord: record,
          scopeKey: examScopeKey,
          subjectCode: examBundle.subjectCode,
          moduleCode: examBundle.moduleCode,
          message: `Bài thi [${examBundle.subjectCode} · ${examBundle.moduleCode}] "${record.title}" đã hết giờ và được tự động nộp (${record.score10.toFixed(2)} / 10).`
        };
      } else {
        state.expiredNotice = null;
        state.tab = 'exam';
        state.subView = 'exam_result';
        state.currentReview = { examRecord: record, examBundle, filter: 'all', isLegacy: false };
        if (reason === 'timeout') {
          safeUi.showToast('Đã hết thời gian làm bài. Hệ thống đã tự động nộp và chấm điểm.');
        }
      }

      safeUi.render(state);
      return record;
    } finally {
      inFlightAttemptIds.delete(session.attemptId);
    }
  }

  function checkExpiryNow() {
    if (state.activeExam && state.activeExam.kind === 'exam') {
      if (isSessionExpired(state.activeExam, now())) {
        finalizeActiveExam('timeout');
        return true;
      }
    }
    if (
      state.activeSession &&
      state.activeSession.kind === 'practice' &&
      Number.isFinite(state.activeSession.expiresAt) &&
      isSessionExpired(state.activeSession, now())
    ) {
      finalizeTimedPractice('timeout');
      return true;
    }
    return false;
  }

  function buildPracticeSummary(session, sessBundle, reason = 'manual', nowMs = now()) {
    const checked = session.checked || {};
    const total = session.questionIds.length;
    let correctCount = 0;
    let wrongCount = 0;
    const wrongIds = [];
    for (const qId of session.questionIds) {
      const entry = checked[String(qId)];
      if (entry) {
        if (entry.isCorrect) correctCount += 1;
        else {
          wrongCount += 1;
          wrongIds.push(qId);
        }
      }
    }
    const checkedCount = Object.keys(checked).length;
    const spentSeconds = Math.max(0, Math.round((nowMs - (session.startedAt || nowMs)) / 1000));
    return {
      title: session.title,
      scopeKey: session.scopeKey || sessBundle.scopeKey,
      reason,
      totalQuestions: total,
      checkedCount,
      correctCount,
      wrongCount,
      unansweredCount: Math.max(0, total - checkedCount),
      wrongIds,
      spentSeconds,
      questionIds: [...session.questionIds],
      bankConfig: session.bankConfig ? { ...session.bankConfig } : null
    };
  }

  function finalizeTimedPractice(reason = 'timeout') {
    const session = state.activeSession;
    if (!session || session.kind !== 'practice') return null;
    if (inFlightAttemptIds.has(session.attemptId)) return null;
    inFlightAttemptIds.add(session.attemptId);
    stopTimer();
    try {
      const sessBundle = getBundleForSession(session);
      const endedAt = now();
      const summary = buildPracticeSummary(session, sessBundle, reason, endedAt);
      // Keep original shuffled options and answers, without updating exam scores.
      const record = gradeExamSession({
        ...session, scopeKey: sessBundle.scopeKey,
        expiresAt: session.expiresAt ?? endedAt,
        durationSeconds: session.durationSeconds || summary.spentSeconds
      }, sessBundle.resolvedQuestionsById, { nowMs: endedAt, reason });
      record.kind = 'practice';
      record.hasFlags = false;
      record.spentSeconds = summary.spentSeconds;
      summary.attemptId = record.attemptId;
      const prev = ensureScopeProgress(state.workspace, sessBundle);
      const past = prev.practiceSessions || [];
      persistScopeProgress({ ...prev, practiceSessions: [
        record, ...past.filter(r => r.attemptId !== record.attemptId)
      ] }, sessBundle.scopeKey);
      clearCurrentPracticeDraft(sessBundle.scopeKey);
      state.practiceSummary = summary;
      state.tab = 'practice';
      state.subView = 'practice_summary';
      if (reason === 'timeout') {
        safeUi.showToast('Đã hết thời gian luyện tập. Hệ thống đã kết thúc lượt luyện.');
      }
      safeUi.render(state);
      return summary;
    } finally {
      inFlightAttemptIds.delete(session.attemptId);
    }
  }

  function startExamTicker() {
    stopTimer();
    const timedExam = state.activeExam && state.activeExam.kind === 'exam' ? state.activeExam : null;
    const timedPractice =
      !timedExam &&
      state.activeSession &&
      state.activeSession.kind === 'practice' &&
      Number.isFinite(state.activeSession.expiresAt)
        ? state.activeSession
        : null;
    const targetTimed = timedExam || timedPractice;
    if (!targetTimed) return;
    if (checkExpiryNow()) return;

    state.timerId = setIntervalFn(() => {
      const curTimed =
        state.activeExam && state.activeExam.kind === 'exam'
          ? state.activeExam
          : state.activeSession &&
              state.activeSession.kind === 'practice' &&
              Number.isFinite(state.activeSession.expiresAt)
            ? state.activeSession
            : null;
      if (!curTimed) {
        stopTimer();
        return;
      }
      if (checkExpiryNow()) return;

      const rem = computeRemainingSeconds(curTimed, now());
      safeUi.updateTimerTick(rem);
    }, 500);
  }

  function guardLeaveWorkspace(proceed) {
    if (!isInActiveWorkspace()) {
      proceed();
      return;
    }

    const isExam = state.activeSession.kind === 'exam';
    const msg = isExam
      ? 'Bài thi đang tính giờ và vẫn được tự động lưu. Đồng hồ vẫn tiếp tục chạy theo thời hạn thực tế khi bạn rời màn hình. Bạn muốn rời khỏi màn hình làm bài?'
      : 'Lượt luyện tập đang làm đã được tự động lưu. Bạn muốn tạm rời khỏi màn hình làm bài?';

    safeUi.openModal({
      title: 'Rời khỏi màn hình làm bài?',
      html: msg,
      buttons: [
        { label: 'Ở lại làm tiếp', cls: 'btn-outline' },
        {
          label: 'Rời màn hình',
          cls: 'btn-primary',
          onClick: () => {
            if (checkExpiryNow()) return;
            state.subView = null;
            proceed();
          }
        }
      ]
    });
  }

  function confirmReplaceTimedExamIfNeeded(onCreateNew) {
    if (checkExpiryNow()) return;
    if (!state.activeExam) {
      onCreateNew();
      return;
    }
    const exBundle = getBundleForSession(state.activeExam);
    safeUi.openModal({
      title: 'Đang có một bài thi tính giờ',
      html: `Bạn đang làm dở bài thi <strong>[${exBundle.subjectCode} · ${exBundle.moduleCode}] ${state.activeExam.title}</strong>. Mỗi lúc chỉ chạy một bài thi tính giờ. Bạn muốn quay lại bài đang thi hay hủy bài đó để tạo bài mới?`,
      buttons: [
        { label: 'Hủy', cls: 'btn-outline' },
        {
          label: 'Quay lại bài đang thi',
          cls: 'btn-blue',
          onClick: () => {
            if (checkExpiryNow()) return;
            actions.resumeGlobalActiveExam();
          }
        },
        {
          label: 'Hủy bài cũ, tạo bài mới',
          cls: 'btn-primary',
          onClick: () => {
            if (checkExpiryNow()) return;
            stopTimer();
            clearGlobalActiveExam();
            onCreateNew();
          }
        }
      ]
    });
  }

  function confirmReplacePracticeIfNeeded(onCreateNew, targetScopeKey = getCurrentBundle().scopeKey) {
    if (checkExpiryNow()) return;
    const existingPractice = state.workspace.practiceDraftsByScope?.[targetScopeKey] || null;
    if (!existingPractice) {
      onCreateNew();
      return;
    }
    safeUi.openModal({
      title: 'Đang có lượt luyện tập dở',
      html: `Bạn đang có lượt luyện tập dở: <strong>${existingPractice.title}</strong>. Bạn muốn tiếp tục lượt cũ hay tạo lượt mới?`,
      buttons: [
        { label: 'Hủy', cls: 'btn-outline' },
        {
          label: 'Tiếp tục lượt cũ',
          cls: 'btn-blue',
          onClick: () => {
            if (checkExpiryNow()) return;
            actions.resumePracticeSession();
          }
        },
        {
          label: 'Bỏ lượt cũ, tạo lượt mới',
          cls: 'btn-primary',
          onClick: () => {
            if (checkExpiryNow()) return;
            clearCurrentPracticeDraft(targetScopeKey);
            onCreateNew();
          }
        }
      ]
    });
  }

  function applyScopeBundle(targetBundle, { targetTab = null, subView = null, clearExpiredNotice = false } = {}) {
    state.mobileDrawerOpen = false;
    state.workspace = {
      ...state.workspace,
      selectedSubjectId: targetBundle.subjectId,
      selectedModuleId: targetBundle.moduleId
    };
    const prog = ensureScopeProgress(state.workspace, targetBundle);
    state.progress = { ...prog, preferences: state.workspace.preferences };
    state.selectedTopic = targetBundle.lessons[0]?.topic || targetBundle.topicOrder[0] || '';
    state.practiceSelection = { topics: [], chapters: [], originFilter: 'all', count: Math.min(10, targetBundle.allQuestions.length || 1) };
    state.customExamDraft = {
      name: 'Đề tùy chỉnh',
      poolMode: 'all',
      originFilter: 'all',
      chapters: [],
      topics: [],
      questionCount: Math.min(15, targetBundle.allQuestions.length || 1),
      minutes: 20,
      onlyUnseen: false,
      onlyWrong: false,
      onlyStarred: false,
      shuffle: true
    };
    state.flashcardState = { chapter: 'all', topic: 'all', mode: 'all', index: 0, flipped: false };
    state.examBuilder = createDefaultBuilderDraft(targetBundle);
    state.mistakeFilter = 'needs_review';
    state.expandedMistakeIds = {};
    state.subView = subView;
    if (clearExpiredNotice) {
      state.expiredNotice = null;
    }

    if (targetTab) {
      state.tab = targetTab;
    } else if (
      (state.tab === 'lab' && !targetBundle.hasAlgorithmLab) ||
      (state.tab === 'flashcards' && targetBundle.flashcards.length === 0) ||
      (state.tab === 'learn' && targetBundle.lessons.length === 0) ||
      state.tab === 'subjects'
    ) {
      state.tab = 'home';
    }

    syncActiveSessionForCurrentScope();
    if (isWorkspaceStorage) storage.saveWorkspace(state.workspace);
  }

  function createDefaultBankConfig() {
    return {
      countRaw: '15',
      minutesRaw: '20',
      unlimitedTime: false,
      shuffleQuestions: true,
      shuffleOptions: true,
      advancedOpen: false,
      filters: {
        chapters: [],
        topics: [],
        progressive: getCurrentBundle().subjectId === 'MAD101',
        prioritizeReview: false,
        balanceTopics: false,
        onlyUnseen: false,
        onlyWrong: false,
        onlyStarred: false,
        originFilter: 'all'
      }
    };
  }

  function resolveBankBundle(scopeOverride = null, scopeKeyOverride = null) {
    if (scopeKeyOverride) {
      return state.catalog.getBundleByScopeKey(scopeKeyOverride) || getCurrentBundle();
    }
    const cur = getCurrentBundle();
    if (cur.subjectId === 'MAD101') {
      const targetScope = scopeOverride || state.bankScope || cur.moduleId || 'PT3';
      if (typeof state.catalog.getMad101BankBundle === 'function') {
        return state.catalog.getMad101BankBundle(targetScope);
      }
    }
    return cur;
  }

  function getBankConfigForScope(scopeKey) {
    const saved = state.workspace.bankGeneratorConfigByScope?.[scopeKey];
    const def = createDefaultBankConfig();
    if (!saved || typeof saved !== 'object') return def;
    return {
      ...def,
      ...saved,
      filters: {
        ...def.filters,
        ...(saved.filters || {})
      }
    };
  }

  function saveBankConfigForScope(scopeKey, cfg) {
    state.workspace = {
      ...state.workspace,
      bankGeneratorConfigByScope: {
        ...(state.workspace.bankGeneratorConfigByScope || {}),
        [scopeKey]: cfg
      }
    };
    if (isWorkspaceStorage) storage.saveWorkspace(state.workspace);
  }

  function getBankContext() {
    const cur = getCurrentBundle();
    const bankScope = cur.subjectId === 'MAD101' ? (state.bankScope || cur.moduleId || 'PT3') : cur.moduleId;
    const bankBundle = resolveBankBundle(bankScope);
    const bankProgress = ensureScopeProgress(state.workspace, bankBundle);
    const bankConfig = getBankConfigForScope(bankBundle.scopeKey);
    const pool = bankBundle.bankQuestions || bankBundle.allQuestions || [];
    const filteredPool = filterBankQuestions(pool, bankConfig.filters || {}, bankProgress);

    let mad101ScopeCounts = null;
    if (cur.subjectId === 'MAD101' && typeof state.catalog.getMad101BankBundle === 'function') {
      mad101ScopeCounts = {
        PT3: (state.catalog.getMad101BankBundle('PT3')?.bankQuestions || []).length,
        FE: (state.catalog.getMad101BankBundle('FE')?.bankQuestions || []).length,
        ALL: (state.catalog.getMad101BankBundle('ALL')?.bankQuestions || []).length
      };
    }

    const parsedCount = parsePositiveIntStrict(bankConfig.countRaw ?? bankConfig.count);
    const gradedPlan =
      bankConfig.filters?.progressive && !bankConfig.filters?.prioritizeReview && bankConfig.shuffleQuestions !== false && parsedCount !== null && parsedCount > 0
        ? computeGradedPlan(filteredPool, parsedCount)
        : null;

    return {
      bankScope,
      bankBundle,
      bankProgress,
      review: bankConfig.filters.prioritizeReview ? reviewSummary(pool, filteredPool, bankProgress) : null,
      gradedPlan,
      bankConfig,
      availableCount: filteredPool.length,
      totalInScope: pool.length,
      bankValidationError: state.bankValidationError || null,
      mad101ScopeCounts
    };
  }

  const actions = {
    getCurrentBundle,
    getBankContext,

    setBankScope(scope) {
      state.bankScope = scope === 'ALL' || scope === 'FE' || scope === 'PT3' ? scope : 'PT3';
      state.bankValidationError = null;
      safeUi.render(state);
    },

    updateBankGenerator(patch, { silent = false } = {}) {
      const ctx = getBankContext();
      const prev = ctx.bankConfig;
      const next = {
        ...prev,
        ...patch,
        filters: patch?.filters ? { ...prev.filters, ...patch.filters } : prev.filters
      };
      state.bankValidationError = null;
      state.workspace = {
        ...state.workspace,
        bankGeneratorConfigByScope: {
          ...(state.workspace.bankGeneratorConfigByScope || {}),
          [ctx.bankBundle.scopeKey]: next
        }
      };
      if (!silent) {
        if (isWorkspaceStorage) storage.saveWorkspace(state.workspace);
        safeUi.render(state);
      }
    },

    resetBankFilters() {
      const ctx = getBankContext();
      const next = {
        ...ctx.bankConfig,
        filters: createDefaultBankConfig().filters
      };
      state.bankValidationError = null;
      saveBankConfigForScope(ctx.bankBundle.scopeKey, next);
      safeUi.render(state);
    },

    useAllAvailableBankCount(availableCount) {
      const ctx = getBankContext();
      const next = {
        ...ctx.bankConfig,
        countRaw: String(Math.max(1, Number(availableCount) || 1))
      };
      state.bankValidationError = null;
      saveBankConfigForScope(ctx.bankBundle.scopeKey, next);
      safeUi.render(state);
    },

    startBankSession(mode = 'practice', { configOverride = null, fixedQuestionIds = null, scopeKeyOverride = null } = {}) {
      if (checkExpiryNow()) return { ok: false, reason: 'expired' };
      const ctx = getBankContext();
      const targetBundle = scopeKeyOverride
        ? resolveBankBundle(null, scopeKeyOverride)
        : ctx.bankBundle;
      const targetProgress = ensureScopeProgress(state.workspace, targetBundle);
      const cfg = configOverride ? { ...createDefaultBankConfig(), ...configOverride } : ctx.bankConfig;
      const pool = targetBundle.bankQuestions || targetBundle.allQuestions || [];
      const filteredPool = filterBankQuestions(pool, cfg.filters || {}, targetProgress);

      if (!Array.isArray(fixedQuestionIds) || fixedQuestionIds.length === 0) {
        const val = validateBankSessionRequest({
          countRaw: cfg.countRaw ?? cfg.count,
          minutesRaw: cfg.minutesRaw ?? cfg.minutes,
          unlimitedTime: Boolean(cfg.unlimitedTime),
          mode,
          availableCount: filteredPool.length
        });
        if (!val.ok) {
          state.bankValidationError = val;
          safeUi.render(state);
          return { ok: false, validation: val };
        }
      }

      const launch = () => {
        const built = buildBankQuizSession({
          bankQuestions: pool,
          config: cfg,
          progress: targetProgress,
          bundle: targetBundle,
          mode,
          nowMs: now(),
          fixedQuestionIds,
          snapshotBuilder: buildShuffledQuestionSnapshot
        });
        if (built.error || !built.session) {
          state.bankValidationError = built.validation || { ok: false, message: built.error };
          safeUi.showToast(built.error || 'Không thể tạo phiên làm bài.');
          safeUi.render(state);
          return;
        }
        state.bankValidationError = null;
        state.practiceSummary = null;
        if (!Array.isArray(fixedQuestionIds) || fixedQuestionIds.length === 0) {
          recordRecentDraw(targetBundle.scopeKey, built.session.questionIds, now(), built.session.attemptId);
        }
        if (mode === 'exam') {
          state.expiredNotice = null;
          persistActiveSession(built.session);
          state.tab = 'exam';
          state.subView = 'active_session';
          startExamTicker();
        } else {
          persistActiveSession(built.session);
          state.tab = 'practice';
          state.subView = 'active_session';
          if (Number.isFinite(built.session.expiresAt)) {
            startExamTicker();
          }
        }
        safeUi.render(state);
      };

      if (mode === 'exam') {
        confirmReplaceTimedExamIfNeeded(launch);
      } else {
        confirmReplacePracticeIfNeeded(launch, targetBundle.scopeKey);
      }
      return { ok: true };
    },

    generateNewBankWithSameConfig(bankConfig, mode = 'exam', scopeKey = null) {
      return actions.startBankSession(mode, { configOverride: bankConfig, scopeKeyOverride: scopeKey });
    },

    restartSameBankQuestions(questionIds, bankConfig, mode = 'exam', scopeKey = null) {
      return actions.startBankSession(mode, {
        configOverride: bankConfig,
        fixedQuestionIds: questionIds,
        scopeKeyOverride: scopeKey
      });
    },

    navigate(targetTab, options = {}) {
      if (checkExpiryNow()) return;
      let targetBundle = null;
      if (options?.scopeKey) {
        targetBundle = state.catalog.getBundleByScopeKey(options.scopeKey);
        if (!targetBundle) {
          safeUi.showToast('Không xác định được môn học hoặc học phần nguồn.');
          return false;
        }
      }
      state.mobileDrawerOpen = false;
      guardLeaveWorkspace(() => {
        if (targetBundle && targetBundle.scopeKey !== getCurrentBundle().scopeKey) {
          applyScopeBundle(targetBundle, { targetTab, subView: null });
        } else {
          state.tab = targetTab;
          state.subView = null;
          syncActiveSessionForCurrentScope();
        }
        safeUi.render(state);
      });
      return true;
    },

    selectSubjectModule(subjectId, moduleId = null, targetTab = null) {
      if (checkExpiryNow()) return;
      const targetBundle = state.catalog.getModuleBundle(subjectId, moduleId);
      if (!targetBundle) {
        safeUi.showToast('Không tìm thấy môn học hoặc học phần đã chọn.');
        return;
      }

      guardLeaveWorkspace(() => {
        if (targetBundle.subjectId === 'MAD101') {
          state.bankScope = targetBundle.moduleId;
          state.bankValidationError = null;
        }
        applyScopeBundle(targetBundle, { targetTab, subView: null });
        safeUi.render(state);
      });
    },

    importSubjectPackage(pkgObj) {
      const existingIds = state.catalog.getSubjects().map(s => s.id);
      const check = validateSubjectPackage(pkgObj, existingIds);
      if (!check.valid) {
        safeUi.showToast(check.errors[0] || 'Gói môn học không hợp lệ.');
        return { ok: false, errors: check.errors };
      }

      const nextImported = [...(state.workspace.importedPackages || []), check.packageData];
      const nextCatalog = createCatalog(nextImported, state.workspace.customModulesBySubject);
      const nextProgressByScope = { ...(state.workspace.progressByScope || {}) };
      const addedSub = nextCatalog.getSubject(check.packageData.subject.id);
      if (addedSub) {
        for (const mod of addedSub.modules) {
          if (!nextProgressByScope[mod.scopeKey]) {
            nextProgressByScope[mod.scopeKey] = createEmptyProgress(mod);
          }
        }
      }

      const nextWorkspace = {
        ...state.workspace,
        importedPackages: nextImported,
        progressByScope: nextProgressByScope
      };
      if (isWorkspaceStorage && !storage.saveWorkspace(nextWorkspace)) {
        safeUi.showToast('Không thể lưu môn học mới (bộ nhớ trình duyệt bị đầy hoặc chặn). Dữ liệu hiện tại được giữ nguyên.');
        return { ok: false, errors: ['Không thể lưu vào bộ nhớ trình duyệt.'] };
      }

      state.workspace = nextWorkspace;
      state.catalog = nextCatalog;
      safeUi.showToast(`Đã nhập môn học "${check.preview.code} — ${check.preview.name}".`);
      safeUi.render(state);
      return { ok: true, preview: check.preview };
    },

    commitAutoImport({
      items = [],
      destination = 'new_subject',
      newSubjectMeta = {},
      targetSubjectId = null,
      targetModuleId = null
    } = {}) {
      const approved = (items || []).filter(it => it && it.selected && it.status === 'ready');
      if (approved.length === 0) {
        safeUi.showToast('Không có câu hỏi hợp lệ nào được chọn để nhập.');
        return { ok: false, error: 'Không có câu hỏi hợp lệ nào được chọn.' };
      }

      if (destination === 'new_subject') {
        const existingIds = state.catalog.getSubjects().map(s => s.id);
        let pkg;
        try {
          pkg = buildSubjectPackageFromStaged({
            stagedItems: approved,
            subjectId: newSubjectMeta.code || newSubjectMeta.id || 'IMP',
            subjectCode: newSubjectMeta.code || 'IMP',
            subjectName: newSubjectMeta.name || 'Đề thi tự nhập',
            moduleName: newSubjectMeta.moduleName || 'Đề thi tự nhập (V5.5)',
            existingSubjectIds: existingIds
          });
        } catch (err) {
          safeUi.showToast(err.message || 'Không thể tạo gói môn học mới.');
          return { ok: false, error: err.message };
        }
        return actions.importSubjectPackage(pkg);
      }

      const toCleanQuestion = (q, existingIds) => {
        const used = new Set(existingIds.map(String));
        let nextNum = existingIds.length + 1;
        while (used.has(`imp_${nextNum}`)) nextNum += 1;
        const id = `imp_${nextNum}`;
        existingIds.push(id);
        return {
          id,
          chapter: 1,
          topic: String(q.topic || 'Tổng hợp').trim() || 'Tổng hợp',
          question: String(q.question || '').trim(),
          options: q.options.map(o => String(o).trim()),
          answer: q.answer,
          explanation: String(q.explanation || '').trim() || 'Câu hỏi được nhập tự động (FU Study V5.5).',
          difficulty: ['easy', 'medium', 'hard'].includes(q.difficulty) ? q.difficulty : 'medium',
          ...(isSafeImageDataUrl(q.imageDataUrl) ? { imageDataUrl: q.imageDataUrl } : {}),
          origin: 'self_authored',
          originLabel: 'Tự nhập (V5.5)'
        };
      };

      if (destination === 'existing_subject') {
        const idx = (state.workspace.importedPackages || []).findIndex(p => p.subject?.id === targetSubjectId);
        if (idx === -1) {
          safeUi.showToast('Không tìm thấy môn tự nhập đích.');
          return { ok: false, error: 'Không tìm thấy môn tự nhập đích.' };
        }
        const prevPkg = state.workspace.importedPackages[idx];
        const nextPkg = clonePackage(prevPkg);
        const mod = nextPkg.modules.find(m => m.id === targetModuleId) || nextPkg.modules[0];
        const existingTopics = new Set((mod.topics || []).map(t => t.topic));
        const existingIds = (mod.questions || []).map(q => q.id);
        for (const it of approved) {
          const cleanQ = toCleanQuestion(it, existingIds);
          if (!existingTopics.has(cleanQ.topic)) {
            existingTopics.add(cleanQ.topic);
            mod.topics.push({ topic: cleanQ.topic, chapter: 1, code: `T${existingTopics.size}`, shortTitle: cleanQ.topic.slice(0, 24) });
          }
          mod.questions.push(cleanQ);
        }
        const bumped = bumpPackageVersion(prevPkg, nextPkg, now());
        const existingIdsAll = state.catalog.getSubjects().map(s => s.id);
        const check = validateSubjectPackage(bumped, existingIdsAll, { allowExistingSubjectId: prevPkg.subject.id });
        if (!check.valid) {
          safeUi.showToast(check.errors[0] || 'Dữ liệu sau khi gộp chưa hợp lệ.');
          return { ok: false, error: check.errors[0] };
        }
        const nextImported = [...state.workspace.importedPackages];
        nextImported[idx] = bumped;
        const nextWs = { ...state.workspace, importedPackages: nextImported };
        if (isWorkspaceStorage && !storage.saveWorkspace(nextWs)) {
          safeUi.showToast('Không thể lưu vào bộ nhớ trình duyệt (có thể ảnh quá lớn).');
          return { ok: false, error: 'storage_write_failed' };
        }
        state.workspace = nextWs;
        state.catalog = createCatalog(nextImported, nextWs.customModulesBySubject);
        safeUi.showToast(`Đã thêm ${approved.length} câu hỏi vào "${bumped.subject.code}".`);
        safeUi.render(state);
        return { ok: true, count: approved.length, subjectId: bumped.subject.id };
      }

      if (destination === 'mad101_custom') {
        const prevCustom = state.workspace.customModulesBySubject?.MAD101 || [];
        const modId = `AUTO_${now().toString(36).slice(-4).toUpperCase()}`;
        const topicNames = [...new Set(approved.map(q => String(q.topic || 'Tổng hợp').trim() || 'Tổng hợp'))];
        const existingIds = [];
        const newMod = {
          id: modId,
          code: newSubjectMeta.code || modId,
          name: newSubjectMeta.name || `Đề tự nhập MAD101 (${approved.length} câu)`,
          bankId: `mad101-${modId.toLowerCase()}`,
          bankVersion: 1,
          isUserAuthored: true,
          hasAlgorithmLab: false,
          chapters: [{ id: 1, title: 'Phần 1: Đề tự nhập' }],
          topics: topicNames.map((t, i) => ({ topic: t, chapter: 1, code: `T${i + 1}`, shortTitle: t.slice(0, 24) })),
          lessons: [],
          questions: approved.map(q => toCleanQuestion(q, existingIds)),
          flashcards: [],
          examConfigs: [{
            key: 'auto_std',
            title: 'Đề tự nhập',
            shortBadge: `${Math.min(15, approved.length)} câu`,
            questionCount: Math.min(15, approved.length),
            minutes: Math.max(10, Math.round(Math.min(15, approved.length) * 1.5)),
            isDefault: true,
            selection: { total: Math.min(15, approved.length), shuffle: true }
          }],
          versionHistory: []
        };
        const check = validateCustomModule(newMod, ['PT3', 'FE', 'ALL', ...prevCustom.map(m => m.id)], { forbiddenModuleIds: ['PT3', 'FE', 'ALL'] });
        if (!check.valid) {
          safeUi.showToast(check.errors[0] || 'Học phần tự soạn chưa hợp lệ.');
          return { ok: false, error: check.errors[0] };
        }
        const nextCustomMods = {
          ...(state.workspace.customModulesBySubject || {}),
          MAD101: [...prevCustom, newMod]
        };
        const nextWs = { ...state.workspace, customModulesBySubject: nextCustomMods };
        if (isWorkspaceStorage && !storage.saveWorkspace(nextWs)) {
          safeUi.showToast('Không thể lưu học phần tự soạn (bộ nhớ đầy).');
          return { ok: false, error: 'storage_write_failed' };
        }
        state.workspace = nextWs;
        state.catalog = createCatalog(nextWs.importedPackages, nextCustomMods);
        safeUi.showToast(`Đã tạo học phần "${newMod.code}" (${approved.length} câu) trong MAD101.`);
        safeUi.render(state);
        return { ok: true, count: approved.length, subjectId: 'MAD101', moduleId: newMod.id };
      }

      return { ok: false, error: 'Đích nhập không hợp lệ.' };
    },

    deleteImportedSubject(subjectId) {
      const sub = state.catalog.getSubject(subjectId);
      if (!sub || sub.isBuiltin) return;

      if (state.activeExam && state.activeExam.subjectId === subjectId) {
        safeUi.showToast('Không thể xóa môn đang có bài thi tính giờ. Hãy nộp hoặc hủy bài thi trước.');
        return;
      }

      safeUi.openModal({
        title: `Xóa môn tự nhập "${sub.code}"?`,
        html: `Toàn bộ nội dung và tiến độ học của môn <strong>${sub.code} — ${sub.name}</strong> sẽ bị xóa khỏi trình duyệt. Dữ liệu MAD101 và các môn khác không bị ảnh hưởng.`,
        buttons: [
          { label: 'Hủy', cls: 'btn-outline' },
          {
            label: 'Xóa môn này',
            cls: 'btn-danger-soft',
            onClick: () => {
              const nextImported = (state.workspace.importedPackages || []).filter(p => p.subject?.id !== subjectId);
              const nextProgressByScope = { ...(state.workspace.progressByScope || {}) };
              const nextDrafts = { ...(state.workspace.practiceDraftsByScope || {}) };
              for (const mod of sub.modules) {
                delete nextProgressByScope[mod.scopeKey];
                delete nextDrafts[mod.scopeKey];
              }
              state.catalog = createCatalog(nextImported, state.workspace.customModulesBySubject);
              const needFallback = state.workspace.selectedSubjectId === subjectId;
              state.workspace = {
                ...state.workspace,
                importedPackages: nextImported,
                progressByScope: nextProgressByScope,
                practiceDraftsByScope: nextDrafts,
                selectedSubjectId: needFallback ? 'MAD101' : state.workspace.selectedSubjectId,
                selectedModuleId: needFallback ? 'PT3' : state.workspace.selectedModuleId
              };
              const curBundle = getCurrentBundle();
              state.progress = {
                ...ensureScopeProgress(state.workspace, curBundle),
                preferences: state.workspace.preferences
              };
              syncActiveSessionForCurrentScope();
              if (isWorkspaceStorage) storage.saveWorkspace(state.workspace);
              safeUi.showToast(`Đã xóa môn "${sub.code}".`);
              safeUi.render(state);
            }
          }
        ]
      });
    },

    resumeGlobalActiveExam() {
      if (!state.activeExam) return;
      if (checkExpiryNow()) return;
      const exBundle = getBundleForSession(state.activeExam);
      state.workspace = {
        ...state.workspace,
        selectedSubjectId: exBundle.subjectId,
        selectedModuleId: exBundle.moduleId
      };
      state.progress = {
        ...ensureScopeProgress(state.workspace, exBundle),
        preferences: state.workspace.preferences
      };
      state.activeSession = state.activeExam;
      state.tab = 'exam';
      state.subView = 'active_session';
      if (isWorkspaceStorage) storage.saveWorkspace(state.workspace);
      startExamTicker();
      safeUi.render(state);
    },

    resumePracticeSession() {
      const bundle = getCurrentBundle();
      const draft = state.workspace.practiceDraftsByScope?.[bundle.scopeKey];
      if (!draft) return;
      state.activeSession = draft;
      state.tab = 'practice';
      state.subView = 'active_session';
      safeUi.render(state);
    },

    toggleMobileDrawer(forceVal) {
      state.mobileDrawerOpen = typeof forceVal === 'boolean' ? forceVal : !state.mobileDrawerOpen;
      safeUi.render(state);
    },

    toggleSidebar() {
      const prev = Boolean(state.workspace.preferences?.sidebarCollapsed);
      state.workspace = {
        ...state.workspace,
        preferences: { ...(state.workspace.preferences || {}), sidebarCollapsed: !prev }
      };
      state.progress = { ...state.progress, preferences: state.workspace.preferences };
      if (isWorkspaceStorage) storage.saveWorkspace(state.workspace);
      else storage.saveProgress(state.progress);
      safeUi.render(state);
    },

    toggleTheme() {
      const curr = state.workspace.preferences?.theme === 'dark' ? 'dark' : 'light';
      const next = curr === 'dark' ? 'light' : 'dark';
      state.workspace = {
        ...state.workspace,
        preferences: { ...(state.workspace.preferences || {}), theme: next }
      };
      state.progress = { ...state.progress, preferences: state.workspace.preferences };
      if (isWorkspaceStorage) storage.saveWorkspace(state.workspace);
      else storage.saveProgress(state.progress);
      safeUi.render(state);
    },

    // Flashcards & SRS
    updateFlashcardFilter(patch) {
      state.flashcardState = { ...state.flashcardState, ...patch, index: 0, flipped: false };
      safeUi.render(state);
    },

    openDueFlashcards() {
      if (checkExpiryNow()) return;
      state.mobileDrawerOpen = false;
      state.tab = 'flashcards';
      state.subView = null;
      state.flashcardState = { ...state.flashcardState, chapter: 'all', topic: 'all', mode: 'due', index: 0, flipped: false };
      safeUi.render(state);
    },

    openTopicFlashcards(topic) {
      if (checkExpiryNow()) return;
      state.mobileDrawerOpen = false;
      state.tab = 'flashcards';
      state.subView = null;
      state.flashcardState = { ...state.flashcardState, chapter: 'all', topic, mode: 'all', index: 0, flipped: false };
      safeUi.render(state);
    },

    openMistakesNeedsReview() {
      if (checkExpiryNow()) return;
      state.mobileDrawerOpen = false;
      state.tab = 'mistakes';
      state.subView = null;
      state.mistakeFilter = 'needs_review';
      safeUi.render(state);
    },

    flipFlashcard() {
      state.flashcardState.flipped = !state.flashcardState.flipped;
      safeUi.render(state);
    },

    moveFlashcard(delta, listLength) {
      if (!listLength) return;
      const next = (state.flashcardState.index + delta + listLength) % listLength;
      state.flashcardState.index = next;
      state.flashcardState.flipped = false;
      safeUi.render(state);
    },

    rateFlashcard(cardId, rating, listLength) {
      const nowMs = now();
      const prevCard = state.progress.flashcards?.[cardId];
      const nextCard = reviewFlashcard(prevCard, rating, nowMs, cardId);
      let nextProg = {
        ...state.progress,
        flashcards: { ...(state.progress.flashcards || {}), [cardId]: nextCard }
      };
      nextProg = logDailyActivity(nextProg, getLocalDateIso(nowMs), { flashcardsReviewed: 1 });
      persistScopeProgress(nextProg);
      if (listLength > 1) {
        state.flashcardState.index = (state.flashcardState.index + 1) % listLength;
      }
      state.flashcardState.flipped = false;
      safeUi.render(state);
    },

    toggleCardFavorite(cardId) {
      const prevCard = state.progress.flashcards?.[cardId];
      const nextCard = toggleFlashcardFavorite(prevCard, cardId);
      const nextProg = {
        ...state.progress,
        flashcards: { ...(state.progress.flashcards || {}), [cardId]: nextCard }
      };
      persistScopeProgress(nextProg);
      safeUi.render(state);
    },

    // Custom Exam
    updateCustomExamDraft(patch) {
      state.customExamDraft = { ...state.customExamDraft, ...patch };
      safeUi.render(state);
    },

    startCustomExam(configOverride = null) {
      if (checkExpiryNow()) return false;
      const bundle = getCurrentBundle();
      const cfg = configOverride || state.customExamDraft;
      const available = filterCustomQuestions(bundle.allQuestions, cfg, state.progress).length;
      if (available === 0) {
        safeUi.showToast('Không có câu hỏi nào khớp với bộ lọc đã chọn.');
        return false;
      }
      confirmReplaceTimedExamIfNeeded(() => {
        const res = generateCustomExamSession(cfg, state.progress, { nowMs: now(), bundle });
        if (res.error || !res.session) {
          safeUi.showToast(res.error || 'Không thể tạo đề tùy chỉnh.');
          return;
        }
        if (cfg.shuffle !== false) {
          recordRecentDraw(bundle.scopeKey, res.session.questionIds, now(), res.session.attemptId);
        }
        state.expiredNotice = null;
        persistActiveSession(res.session);
        state.tab = 'exam';
        state.subView = 'active_session';
        startExamTicker();
        safeUi.render(state);
      });
      return true;
    },

    saveCustomExamPreset(name) {
      const cleanName = (name || state.customExamDraft.name || '').trim() || 'Đề tùy chỉnh';
      const preset = {
        ...state.customExamDraft,
        id: `preset_${now()}`,
        name: cleanName
      };
      const nextProg = {
        ...state.progress,
        savedCustomExams: [preset, ...(state.progress.savedCustomExams || [])].slice(0, 12)
      };
      persistScopeProgress(nextProg);
      safeUi.showToast(`Đã lưu cấu hình "${cleanName}".`);
      safeUi.render(state);
    },

    deleteCustomExamPreset(id) {
      const nextProg = {
        ...state.progress,
        savedCustomExams: (state.progress.savedCustomExams || []).filter(p => p.id !== id)
      };
      persistScopeProgress(nextProg);
      safeUi.render(state);
    },

    // Study Planner
    updateStudyPlan(patch) {
      const nextProg = {
        ...state.progress,
        studyPlan: { ...(state.progress.studyPlan || {}), ...patch, updatedAt: now() }
      };
      persistScopeProgress(nextProg);
      safeUi.showToast('Đã cập nhật mục tiêu học tập.');
      safeUi.render(state);
    },

    startSmartStudySession({ mode = 'practice' } = {}) {
      const bundle = getCurrentBundle();
      const queue = buildSmartReviewQueue(state.progress, bundle, now());
      if (queue.recommendedQuestionIds.length === 0) {
        safeUi.showToast('Học phần hiện tại chưa có câu hỏi để tạo phiên ôn thông minh.');
        return { ok: false };
      }
      return actions.startBankSession(mode, {
        fixedQuestionIds: queue.recommendedQuestionIds,
        configOverride: {
          unlimitedTime: mode === 'practice',
          minutesRaw: String(Math.max(15, Math.ceil(queue.recommendedQuestionIds.length * 1.5))),
          shuffleQuestions: false,
          shuffleOptions: true
        }
      });
    },

    toggleDailyTask(todayIso, taskId) {
      const dayMap = { ...(state.progress.dailyChecklist?.[todayIso] || {}) };
      dayMap[taskId] = !dayMap[taskId];
      const nextProg = {
        ...state.progress,
        dailyChecklist: { ...(state.progress.dailyChecklist || {}), [todayIso]: dayMap }
      };
      persistScopeProgress(nextProg);
      safeUi.render(state);
    },

    adjustMissedPlan() {
      const todayIso = getLocalDateIso(now());
      const nextProg = adjustPlanForMissedDays(state.progress, todayIso, getCurrentBundle());
      persistScopeProgress(nextProg);
      safeUi.showToast('Đã điều chỉnh khối lượng học hằng ngày theo số ngày còn lại.');
      safeUi.render(state);
    },

    importBackupProgress(importedProgress) {
      stopTimer();
      clearGlobalActiveExam();
      state.subView = null;
      state.currentReview = null;
      persistScopeProgress(importedProgress, makeScopeKey('MAD101', 'PT3'));
      safeUi.showToast('Đã khôi phục dữ liệu học tập MAD101 thành công.');
      safeUi.render(state);
    },

    importWorkspaceBackup(validatedResult) {
      if (!validatedResult || !validatedResult.valid) {
        return { ok: false, error: validatedResult?.error || 'invalid_backup' };
      }

      if (validatedResult.isLegacyMad101Backup) {
        const madKey = makeScopeKey('MAD101', 'PT3');
        const nextWs = {
          ...state.workspace,
          progressByScope: {
            ...(state.workspace.progressByScope || {}),
            [madKey]: validatedResult.legacyProgress
          }
        };
        if (isWorkspaceStorage && !storage.saveWorkspace(nextWs)) {
          safeUi.showToast('Không thể ghi bản sao lưu vào bộ nhớ trình duyệt. Tiến độ hiện tại được giữ nguyên.');
          return { ok: false, error: 'storage_write_failed' };
        }
        stopTimer();
        clearGlobalActiveExam();
        state.subView = null;
        state.currentReview = null;
        state.expiredNotice = null;
        state.workspace = nextWs;
        if (madKey === getCurrentBundle().scopeKey) {
          state.progress = {
            ...validatedResult.legacyProgress,
            preferences: state.workspace.preferences || validatedResult.legacyProgress.preferences
          };
        }
        safeUi.showToast('Đã khôi phục bản sao lưu MAD101 cũ vào MAD101 · PT3.');
        safeUi.render(state);
        return { ok: true };
      }

      const ws = validatedResult.workspace;
      const nextCatalog = createCatalog(ws.importedPackages, ws.customModulesBySubject);
      if (isWorkspaceStorage && !(storage.restoreWorkspace ? storage.restoreWorkspace(ws) : storage.saveWorkspace(ws))) {
        safeUi.showToast('Không thể ghi bản sao lưu vào bộ nhớ trình duyệt (bộ nhớ đầy hoặc bị chặn). Tiến độ hiện tại được giữ nguyên.');
        return { ok: false, error: 'storage_write_failed' };
      }

      stopTimer();
      clearGlobalActiveExam();
      if (isWorkspaceStorage && !storage.restoreWorkspace && typeof storage.savePracticeDrafts === 'function') {
        storage.savePracticeDrafts(ws.practiceDraftsByScope || {});
      }
      state.subView = null;
      state.currentReview = null;
      state.expiredNotice = null;
      state.workspace = ws;
      state.catalog = nextCatalog;
      const curBundle = getCurrentBundle();
      state.progress = {
        ...ensureScopeProgress(state.workspace, curBundle),
        preferences: state.workspace.preferences
      };
      state.selectedTopic = curBundle.lessons[0]?.topic || curBundle.topicOrder[0] || '';
      syncActiveSessionForCurrentScope();
      safeUi.showToast('Đã khôi phục toàn bộ dữ liệu đa môn thành công.');
      safeUi.render(state);
      return { ok: true };
    },

    applySyncedWorkspace(mergedWs) {
      if (!mergedWs || typeof mergedWs !== 'object') return { ok: false };
      const nextCatalog = createCatalog(mergedWs.importedPackages || [], mergedWs.customModulesBySubject || {});
      const preservedDrafts = state.workspace.practiceDraftsByScope || {};
      const nextWs = { ...mergedWs, practiceDraftsByScope: preservedDrafts };
      if (isWorkspaceStorage && !storage.saveWorkspace(nextWs)) {
        return { ok: false, error: 'storage_write_failed' };
      }
      state.workspace = nextWs;
      state.catalog = nextCatalog;
      const curBundle = getCurrentBundle();
      state.progress = {
        ...ensureScopeProgress(state.workspace, curBundle),
        preferences: state.workspace.preferences
      };
      if (!isInActiveWorkspace()) {
        safeUi.render(state);
      }
      return { ok: true };
    },

    openLesson(topic, options = {}) {
      if (checkExpiryNow()) return false;
      let targetBundle = getCurrentBundle();
      if (options?.scopeKey) {
        targetBundle = state.catalog.getBundleByScopeKey(options.scopeKey);
        if (!targetBundle) {
          safeUi.showToast('Không xác định được môn học hoặc học phần nguồn để mở lý thuyết.');
          return false;
        }
      }
      if (!targetBundle.lessons || targetBundle.lessons.length === 0) {
        safeUi.showToast('Học phần này chưa có bài lý thuyết.');
        return false;
      }
      guardLeaveWorkspace(() => {
        if (targetBundle.scopeKey !== getCurrentBundle().scopeKey) {
          applyScopeBundle(targetBundle, { targetTab: 'learn', subView: null });
        } else {
          state.tab = 'learn';
          state.subView = null;
        }
        state.selectedTopic = targetBundle.lessonsByTopic?.[topic] ? topic : targetBundle.lessons[0].topic;
        safeUi.render(state);
      });
      return true;
    },

    selectTopic(topic) {
      state.selectedTopic = topic;
      safeUi.render(state);
    },

    toggleLearned(topic) {
      const wasLearned = Boolean(state.progress.learnedLessons?.[topic]);
      const nowMs = now();
      let nextProg = toggleLessonLearned(state.progress, topic, nowMs);
      if (!wasLearned) {
        nextProg = logDailyActivity(nextProg, getLocalDateIso(nowMs), { lessonsLearned: 1 });
      }
      persistScopeProgress(nextProg);
      safeUi.render(state);
    },

    updatePracticeSelection(patch) {
      state.practiceSelection = { ...state.practiceSelection, ...patch };
      safeUi.render(state);
    },

    startExam(modeKey, options = {}) {
      if (checkExpiryNow()) return false;
      const targetBundle = options?.scopeKey
        ? state.catalog.getBundleByScopeKey(options.scopeKey)
        : getCurrentBundle();
      if (!targetBundle) {
        safeUi.showToast('Không xác định được môn học hoặc học phần nguồn để bắt đầu thi.');
        return false;
      }
      const resolvedCfg = modeKey ? targetBundle.examConfigMap?.[modeKey] : getDefaultExamConfig(targetBundle);
      if (!resolvedCfg) {
        safeUi.showToast('Học phần hiện tại không có cấu hình đề thi phù hợp.');
        return false;
      }
      const avail = checkExamConfigAvailability(resolvedCfg.key, targetBundle);
      if (!avail.ok) {
        safeUi.showToast(avail.error || 'Học phần hiện tại chưa đủ câu hỏi để tạo đề thi.');
        return false;
      }
      confirmReplaceTimedExamIfNeeded(() => {
        if (targetBundle.scopeKey !== getCurrentBundle().scopeKey) {
          applyScopeBundle(targetBundle, { targetTab: 'exam', subView: null });
        }
        const scopeProg = ensureScopeProgress(state.workspace, targetBundle);
        const session = generateExamSession(resolvedCfg.key, { nowMs: now(), bundle: targetBundle, progress: scopeProg });
        if (!resolvedCfg.selection?.ordered && resolvedCfg.selection?.shuffle !== false) {
          recordRecentDraw(targetBundle.scopeKey, session.questionIds, now(), session.attemptId);
        }
        state.expiredNotice = null;
        persistActiveSession(session);
        state.tab = 'exam';
        state.subView = 'active_session';
        startExamTicker();
        safeUi.render(state);
      });
      return true;
    },

    startPractice({ topics = [], chapters = [], originFilter = 'all', count = 10 }) {
      if (checkExpiryNow()) return;
      const bundle = getCurrentBundle();
      confirmReplacePracticeIfNeeded(() => {
        const title =
          topics.length === 1
            ? `Luyện: ${topics[0]}`
            : topics.length > 1
              ? `Luyện ${topics.length} chủ đề`
              : 'Luyện tập tổng hợp';

        const res = generatePracticeSession({
          topics,
          chapters,
          originFilter,
          count,
          title,
          source: 'topic_practice',
          progress: state.progress,
          nowMs: now(),
          bundle
        });

        if (res.error || !res.session) {
          safeUi.showToast(res.error || 'Không có câu hỏi hợp lệ.');
          return;
        }
        recordRecentDraw(bundle.scopeKey, res.session.questionIds, now());

        const { session, requestedCount, availableCount } = res;
        if (requestedCount > availableCount) {
          safeUi.showToast(`Chủ đề này hiện có ${availableCount} câu; hệ thống đã tạo lượt luyện ${availableCount} câu.`);
        }

        persistActiveSession(session);
        state.tab = 'practice';
        state.subView = 'active_session';
        safeUi.render(state);
      });
    },

    startTopicPractice(topic) {
      const bundle = getCurrentBundle();
      const count = bundle.allQuestions.filter(q => q.topic === topic).length;
      this.startPractice({ topics: [topic], count });
    },

    updatePt3SetOptions(setKey, patch) {
      const prev = state.pt3OptionsBySet?.[setKey] || { shuffleQuestions: false, shuffleOptions: false };
      state.pt3OptionsBySet = {
        ...state.pt3OptionsBySet,
        [setKey]: { ...prev, ...patch }
      };
      safeUi.render(state);
    },

    startPt3Set(setKey, options = {}) {
      if (checkExpiryNow()) return false;
      const bundle = getCurrentBundle();
      const setObj = (bundle.pt3ExamSets || []).find(s => s.key === setKey);
      if (!setObj) {
        safeUi.showToast('Không tìm thấy bộ đề ôn tập PT3.');
        return false;
      }
      const readyCount = (setObj.slots || []).filter(s => s.status === 'ready').length;
      if (readyCount === 0) {
        safeUi.showToast(`${setObj.code} hiện đang cập nhật, chưa có câu hỏi sẵn sàng.`);
        return false;
      }
      const savedOpts = state.pt3OptionsBySet?.[setKey] || {};
      const mode = options.mode === 'exam' ? 'exam' : 'practice';
      const shuffleQuestions = options.shuffleQuestions ?? Boolean(savedOpts.shuffleQuestions);
      const shuffleOptions = options.shuffleOptions ?? Boolean(savedOpts.shuffleOptions);
      const minutes = options.minutes ?? savedOpts.minutes ?? setObj.defaultMinutes;

      const launch = () => {
        const session = buildPt3SetSession(setObj, bundle, {
          mode,
          shuffleQuestions,
          shuffleOptions,
          minutes,
          nowMs: now(),
          rng: options.rng
        });
        if (!session) {
          safeUi.showToast('Không thể khởi tạo phiên làm bài cho bộ đề này.');
          return;
        }
        state.expiredNotice = null;
        persistActiveSession(session);
        state.tab = mode === 'exam' ? 'exam' : 'practice';
        state.subView = 'active_session';
        if (mode === 'exam') startExamTicker();
        safeUi.render(state);
      };

      if (mode === 'exam') {
        confirmReplaceTimedExamIfNeeded(launch);
      } else {
        confirmReplacePracticeIfNeeded(launch);
      }
      return true;
    },

    startMistakePractice(questionIds, options = {}) {
      if (checkExpiryNow()) return false;
      let targetBundle = getCurrentBundle();
      if (options?.scopeKey) {
        targetBundle = state.catalog.getBundleByScopeKey(options.scopeKey);
        if (!targetBundle) {
          safeUi.showToast('Không xác định được môn học hoặc học phần nguồn để ôn tập.');
          return false;
        }
      }
      const qLookup = targetBundle.resolvedQuestionsById || targetBundle.allQuestionsById;
      const validIds = dedupeValidQuestionIds(questionIds, qLookup);
      if (validIds.length === 0) {
        safeUi.showToast('Không có câu hỏi hợp lệ để ôn tập.');
        return false;
      }
      confirmReplacePracticeIfNeeded(() => {
        if (targetBundle.scopeKey !== getCurrentBundle().scopeKey) {
          applyScopeBundle(targetBundle, { targetTab: 'practice', subView: null });
        }
        const res = generatePracticeSession({
          questionIds: validIds,
          count: validIds.length,
          title: options?.title || `Ôn tập câu sai/bỏ trống (${validIds.length} câu)`,
          source: 'mistake_review',
          nowMs: now(),
          bundle: targetBundle
        });
        if (res.error || !res.session) {
          safeUi.showToast(res.error || 'Không có câu hỏi hợp lệ để ôn tập.');
          return;
        }
        persistActiveSession(res.session);
        state.tab = 'practice';
        state.subView = 'active_session';
        safeUi.render(state);
      }, targetBundle.scopeKey);
      return true;
    },

    resumeActiveSession() {
      if (!state.activeSession) {
        if (state.activeExam) {
          this.resumeGlobalActiveExam();
        }
        return;
      }
      if (state.activeSession.kind === 'exam') {
        if (checkExpiryNow()) return;
        state.tab = 'exam';
        state.subView = 'active_session';
        startExamTicker();
        safeUi.render(state);
      } else {
        state.tab = 'practice';
        state.subView = 'active_session';
        safeUi.render(state);
      }
    },

    discardActiveSession() {
      if (checkExpiryNow()) return;
      if (!state.activeSession) return;
      const isExam = state.activeSession.kind === 'exam';
      safeUi.openModal({
        title: 'Hủy bài làm dở?',
        html: 'Phiên làm dở hiện tại sẽ bị xóa khỏi bộ nhớ tạm. Dữ liệu các bài đã nộp trước đó không bị ảnh hưởng.',
        buttons: [
          { label: 'Giữ lại', cls: 'btn-outline' },
          {
            label: 'Xóa bản dở',
            cls: 'btn-danger-soft',
            onClick: () => {
              if (checkExpiryNow()) return;
              if (isExam) {
                stopTimer();
                clearGlobalActiveExam();
              } else {
                clearCurrentPracticeDraft();
              }
              safeUi.render(state);
            }
          }
        ]
      });
    },

    jumpToQuestion(index) {
      if (checkExpiryNow()) return;
      if (!state.activeSession) return;
      if (index < 0 || index >= state.activeSession.questionIds.length) return;
      state.activeSession.currentIndex = index;
      persistActiveSession(state.activeSession);
      safeUi.render(state);
    },

    selectOption(qId, optIdx) {
      if (checkExpiryNow()) return;
      if (!state.activeSession) return;
      const sessBundle = getBundleForSession(state.activeSession);
      const res = resolveSessionQuestion(state.activeSession, qId, sessBundle);
      if (!res.ok) {
        if (res.reason === 'version_mismatch_no_snapshot') {
          safeUi.showToast('Không thể xác định phiên bản câu hỏi gốc của bản dở cũ. Hệ thống giữ nguyên bản dở và không tự ghi đè.');
        }
        return;
      }
      if (state.activeSession.kind === 'practice' && state.activeSession.checked?.[res.key]) return;
      if (!Number.isInteger(optIdx) || optIdx < 0 || optIdx >= res.question.options.length) return;
      state.activeSession.answers[res.key] = optIdx;
      persistActiveSession(state.activeSession);
      safeUi.render(state);
    },

    clearOption(qId) {
      if (checkExpiryNow()) return;
      if (!state.activeSession) return;
      const sessBundle = getBundleForSession(state.activeSession);
      const res = resolveSessionQuestion(state.activeSession, qId, sessBundle);
      if (!res.ok) return;
      if (state.activeSession.kind === 'practice' && state.activeSession.checked?.[res.key]) return;
      delete state.activeSession.answers[res.key];
      persistActiveSession(state.activeSession);
      safeUi.render(state);
    },

    toggleExamFlag(qId) {
      if (checkExpiryNow()) return;
      if (!state.activeSession || state.activeSession.kind !== 'exam') return;
      const sessBundle = getBundleForSession(state.activeSession);
      const res = resolveSessionQuestion(state.activeSession, qId, sessBundle);
      if (!res.ok) return;
      state.activeSession.flags[res.key] = !state.activeSession.flags[res.key];
      persistActiveSession(state.activeSession);
      safeUi.render(state);
    },

    savePracticeNote(qId, text) {
      const session = state.activeSession;
      if (session?.kind !== 'practice' || !session.questionIds.includes(qId)) return false;
      const bundle = getBundleForSession(session);
      const prev = ensureScopeProgress(state.workspace, bundle);
      const notes = { ...prev.questionNotes };
      notes[qId] = { text: text.slice(0, 3000), updatedAt: Math.max(now(), (Number(notes[qId]?.updatedAt) || 0) + 1) };
      const next = { ...prev, questionNotes: notes };
      const ws = { ...state.workspace, progressByScope: { ...state.workspace.progressByScope, [bundle.scopeKey]: next } };
      if (isWorkspaceStorage && !storage.saveWorkspace(ws)) return false;
      state.workspace = ws;
      if (getCurrentBundle().scopeKey === bundle.scopeKey) state.progress = { ...state.progress, questionNotes: notes };
      if (!isWorkspaceStorage) storage.saveProgress(state.progress);
      return true;
    },

    setExamErrorCause(scopeKey, attemptId, questionId, cause) {
      const targetBundle = scopeKey ? state.catalog.getBundleByScopeKey(scopeKey) : getCurrentBundle();
      if (!targetBundle || !attemptId || questionId === null || questionId === undefined) return false;
      const prev = ensureScopeProgress(state.workspace, targetBundle);
      const next = setAttemptErrorCause(prev, attemptId, questionId, cause, now());
      if (next === prev) return false;
      const nextWs = {
        ...state.workspace,
        progressByScope: {
          ...(state.workspace.progressByScope || {}),
          [targetBundle.scopeKey]: next
        }
      };
      if (isWorkspaceStorage && !storage.saveWorkspace(nextWs)) {
        safeUi.showToast('Không thể lưu phân loại nguyên nhân (bộ nhớ trình duyệt bị chặn hoặc đầy).');
        return false;
      }
      state.workspace = nextWs;
      if (getCurrentBundle().scopeKey === targetBundle.scopeKey) {
        state.progress = { ...next, preferences: state.workspace.preferences || next.preferences };
      }
      if (!isWorkspaceStorage) storage.saveProgress(state.progress);
      safeUi.render(state);
      return true;
    },

    toggleStar(qId, options = {}) {
      let targetBundle = getCurrentBundle();
      if (options?.scopeKey) {
        targetBundle = state.catalog.getBundleByScopeKey(options.scopeKey);
        if (!targetBundle) {
          safeUi.showToast('Không xác định được môn học nguồn để đánh sao.');
          return;
        }
      } else if (state.subView === 'exam_result' && state.currentReview?.examBundle) {
        targetBundle = state.currentReview.examBundle;
      }
      const qLookup = targetBundle.resolvedQuestionsById || targetBundle.allQuestionsById;
      const normId = normalizeQuestionId(qId, qLookup);
      if (normId === null) return;
      const targetPrevProg = ensureScopeProgress(state.workspace, targetBundle);
      const nextProg = toggleStarred(targetPrevProg, normId, qLookup);
      persistScopeProgress(nextProg, targetBundle.scopeKey);
      safeUi.render(state);
    },

    checkPracticeQuestion(qId) {
      if (!state.activeSession || state.activeSession.kind !== 'practice') return;
      const sessBundle = getBundleForSession(state.activeSession);
      const resQ = resolveSessionQuestion(state.activeSession, qId, sessBundle);
      if (!resQ.ok) {
        if (resQ.reason === 'version_mismatch_no_snapshot') {
          safeUi.showToast('Không thể xác định phiên bản câu hỏi gốc của bản dở cũ. Hệ thống giữ nguyên bản dở và không tự chấm sai.');
        }
        return;
      }
      const ans = state.activeSession.answers[resQ.key];
      if (ans === undefined) return;
      const nowMs = now();
      const targetPrevProg = ensureScopeProgress(state.workspace, sessBundle);
      const res = recordPracticeCheck(
        targetPrevProg,
        state.activeSession,
        resQ.id,
        ans,
        resQ.question,
        nowMs,
        sessBundle
      );
      if (res.errorReason) return;
      let nextProg = res.progress;
      if (!res.alreadyChecked) {
        nextProg = logDailyActivity(nextProg, getLocalDateIso(nowMs), { questionsPracticed: 1 });
      }
      persistScopeProgress(nextProg, sessBundle.scopeKey);
      persistActiveSession(res.session);
      safeUi.render(state);
    },

    finishPractice() {
      if (state.activeSession?.kind === 'practice') finalizeTimedPractice('manual');
    },

    confirmSubmitExam() {
      if (checkExpiryNow()) return;
      if (!state.activeExam || state.activeExam.kind !== 'exam') return;
      const total = state.activeExam.questionIds.length;
      const answered = Object.keys(state.activeExam.answers || {}).length;
      const unanswered = total - answered;

      const msg =
        unanswered > 0
          ? `Bạn đã trả lời <strong>${answered}/${total}</strong> câu (còn <strong>${unanswered}</strong> câu bỏ trống sẽ tính 0 điểm). Xác nhận nộp bài?`
          : `Bạn đã trả lời đủ <strong>${total}/${total}</strong> câu. Xác nhận nộp bài và chấm điểm?`;

      safeUi.openModal({
        title: 'Xác nhận nộp bài thi',
        html: msg,
        buttons: [
          { label: 'Tiếp tục làm', cls: 'btn-outline' },
          {
            label: 'Nộp bài ngay',
            cls: 'btn-green',
            onClick: () => finalizeActiveExam('manual')
          }
        ]
      });
    },

    setReviewFilter(filter) {
      if (!state.currentReview) return;
      state.currentReview.filter = filter;
      safeUi.render(state);
    },

    setMistakeFilter(filter) {
      state.mistakeFilter = filter;
      safeUi.render(state);
    },

    toggleMistakeExplain(qId) {
      const bundle = getCurrentBundle();
      const normId = normalizeQuestionId(qId, bundle.resolvedQuestionsById || bundle.allQuestionsById);
      if (normId === null) return;
      const key = String(normId);
      state.expandedMistakeIds[key] = !state.expandedMistakeIds[key];
      safeUi.render(state);
    },

    openSavedAttempt(scopeKey, kind, index) {
      const bundle = state.catalog.getBundleByScopeKey(scopeKey);
      const progress = state.workspace.progressByScope?.[scopeKey];
      const list = kind === 'practice' ? progress?.practiceSessions : progress?.examHistory;
      const rec = list?.[index];
      if (!bundle || !rec?.details?.length) {
        safeUi.showToast('Không tìm thấy chi tiết bài làm trên trình duyệt này.');
        return false;
      }
      state.currentReview = { examRecord: rec, examBundle: bundle, filter: 'all', isLegacy: false };
      state.subView = 'exam_result';
      safeUi.render(state);
      return true;
    },

    openExamHistory(idx, scopeKey = null) {
      const source = scopeKey ? state.workspace.progressByScope[scopeKey] : state.progress;
      const rec = source?.examHistory?.[idx];
      if (!rec) return false;
      const recBundle = rec.scopeKey
        ? state.catalog.getBundleByScopeKey(rec.scopeKey)
        : scopeKey ? state.catalog.getBundleByScopeKey(scopeKey) : getCurrentBundle();
      if (!recBundle) {
        safeUi.showToast('Không xác định được môn học hoặc học phần nguồn của bài thi.');
        return false;
      }
      if (recBundle.scopeKey !== getCurrentBundle().scopeKey) {
        applyScopeBundle(recBundle, { targetTab: 'exam', subView: 'exam_result' });
      } else {
        state.tab = 'exam';
        state.subView = 'exam_result';
      }
      state.currentReview = { examRecord: rec, examBundle: recBundle, filter: 'all', isLegacy: false };
      safeUi.render(state);
      return true;
    },

    openLegacyHistory(idx) {
      const legacy = storage.loadLegacyFuflexHistory();
      const raw = legacy[idx];
      if (!raw) return false;
      const record = normalizeLegacyFuflexRecord(raw, DEFAULT_MAD101_BUNDLE.allQuestionsById);
      if (DEFAULT_MAD101_BUNDLE.scopeKey !== getCurrentBundle().scopeKey) {
        applyScopeBundle(DEFAULT_MAD101_BUNDLE, { targetTab: 'exam', subView: 'exam_result' });
      } else {
        state.tab = 'exam';
        state.subView = 'exam_result';
      }
      state.currentReview = { examRecord: record, examBundle: DEFAULT_MAD101_BUNDLE, filter: 'all', isLegacy: true };
      safeUi.render(state);
      return true;
    },

    openExpiredNoticeResult() {
      if (!state.expiredNotice) return false;
      const rec = state.expiredNotice.examRecord;
      const scopeKey = state.expiredNotice.scopeKey || rec?.scopeKey;
      const recBundle = scopeKey ? state.catalog.getBundleByScopeKey(scopeKey) : null;
      if (!rec || !recBundle) {
        safeUi.showToast('Không xác định được môn học hoặc học phần nguồn của bài thi. Không thể mở kết quả.');
        return false;
      }
      guardLeaveWorkspace(() => {
        applyScopeBundle(recBundle, { targetTab: 'exam', subView: 'exam_result', clearExpiredNotice: true });
        state.currentReview = { examRecord: rec, examBundle: recBundle, filter: 'all', isLegacy: false };
        safeUi.render(state);
      });
      return true;
    },

    dismissExpiredNotice() {
      state.expiredNotice = null;
      safeUi.render(state);
    },

    // =========================================================================
    // FU STUDY STUDIO (SOẠN NỘI DUNG TRỰC TIẾP)
    // =========================================================================
    openStudioCreate() {
      const existingDraft = state.workspace.studioDrafts?.['__new__'];
      const existingIds = state.catalog.getSubjects().map(s => s.id);
      const pkg = existingDraft ? clonePackage(existingDraft.packageData) : createBlankSubjectDraft(existingIds);
      const firstMod = pkg.modules?.[0];
      state.studio = {
        draftKey: '__new__',
        mode: 'create',
        targetSubjectId: null,
        packageData: pkg,
        activeModuleIdx: 0,
        activeSection: 'structure',
        selectedQuestionId: firstMod?.questions?.[0]?.id ?? null,
        selectedLessonIdx: firstMod?.lessons?.length ? 0 : null,
        selectedFlashcardId: firstMod?.flashcards?.[0]?.id ?? null,
        selectedExamIdx: firstMod?.examConfigs?.length ? 0 : null,
        questionSearch: '',
        questionTopicFilter: 'all',
        questionStatusFilter: 'active',
        previewKind: 'question',
        previewMode: 'exam',
        previewAnswers: {},
        previewFlipped: false,
        validationResult: null,
        lastSavedAt: existingDraft?.updatedAt || null,
        saveError: false
      };
      state.tab = 'subjects';
      state.subView = 'studio';
      safeUi.render(state);
    },

    openStudioEdit(subjectId) {
      if (subjectId === 'MAD101') {
        this.openStudioMad101Modules();
        return;
      }
      const existingDraft = state.workspace.studioDrafts?.[subjectId];
      const pubPkg = (state.workspace.importedPackages || []).find(p => p.subject?.id === subjectId);
      if (!existingDraft && !pubPkg) {
        safeUi.showToast('Không tìm thấy môn học để chỉnh sửa.');
        return;
      }
      const pkg = clonePackage(existingDraft ? existingDraft.packageData : pubPkg);
      const firstMod = pkg.modules?.[0];
      state.studio = {
        draftKey: subjectId,
        mode: 'edit',
        targetSubjectId: subjectId,
        packageData: pkg,
        activeModuleIdx: 0,
        activeSection: 'structure',
        selectedQuestionId: firstMod?.questions?.[0]?.id ?? null,
        selectedLessonIdx: firstMod?.lessons?.length ? 0 : null,
        selectedFlashcardId: firstMod?.flashcards?.[0]?.id ?? null,
        selectedExamIdx: firstMod?.examConfigs?.length ? 0 : null,
        questionSearch: '',
        questionTopicFilter: 'all',
        questionStatusFilter: 'active',
        previewKind: 'question',
        previewMode: 'exam',
        previewAnswers: {},
        previewFlipped: false,
        validationResult: null,
        lastSavedAt: existingDraft?.updatedAt || null,
        saveError: false
      };
      state.tab = 'subjects';
      state.subView = 'studio';
      safeUi.render(state);
    },

    openStudioMad101Modules() {
      const draftKey = 'MAD101::CUSTOM';
      const existingDraft = state.workspace.studioDrafts?.[draftKey];
      const existingCustom = state.workspace.customModulesBySubject?.MAD101 || [];
      const pkg = existingDraft ? clonePackage(existingDraft.packageData) : createMad101CustomModuleDraft(existingCustom);
      const firstMod = pkg.modules?.[0];
      state.studio = {
        draftKey,
        mode: 'mad101_module',
        targetSubjectId: 'MAD101',
        packageData: pkg,
        activeModuleIdx: 0,
        activeSection: 'structure',
        selectedQuestionId: firstMod?.questions?.[0]?.id ?? null,
        selectedLessonIdx: firstMod?.lessons?.length ? 0 : null,
        selectedFlashcardId: firstMod?.flashcards?.[0]?.id ?? null,
        selectedExamIdx: firstMod?.examConfigs?.length ? 0 : null,
        questionSearch: '',
        questionTopicFilter: 'all',
        questionStatusFilter: 'active',
        previewKind: 'question',
        previewMode: 'exam',
        previewAnswers: {},
        previewFlipped: false,
        validationResult: null,
        lastSavedAt: existingDraft?.updatedAt || null,
        saveError: false
      };
      state.tab = 'subjects';
      state.subView = 'studio';
      safeUi.render(state);
    },

    openStudioDraft(draftKey) {
      if (draftKey === '__new__') return this.openStudioCreate();
      if (draftKey === 'MAD101::CUSTOM') return this.openStudioMad101Modules();
      return this.openStudioEdit(draftKey);
    },

    deleteStudioDraft(draftKey) {
      const nextDrafts = { ...(state.workspace.studioDrafts || {}) };
      delete nextDrafts[draftKey];
      state.workspace = { ...state.workspace, studioDrafts: nextDrafts };
      if (isWorkspaceStorage) storage.saveWorkspace(state.workspace);
      if (state.studio?.draftKey === draftKey) {
        state.studio = null;
        state.subView = null;
      }
      safeUi.showToast('Đã xóa bản nháp.');
      safeUi.render(state);
    },

    updateStudioState(patch) {
      if (!state.studio) return;
      state.studio = { ...state.studio, ...patch };
      safeUi.render(state);
    },

    mutateStudioDraft(mutatorFn, { render = true, validate = false } = {}) {
      if (!state.studio) return;
      const nextPkg = clonePackage(state.studio.packageData);
      if (typeof mutatorFn === 'function') {
        mutatorFn(nextPkg, state.studio);
      }
      const nowMs = now();
      const draftEntry = {
        draftKey: state.studio.draftKey,
        mode: state.studio.mode,
        targetSubjectId: state.studio.targetSubjectId,
        subjectCode: nextPkg.subject?.code || nextPkg.subject?.id || 'Môn mới',
        subjectName: nextPkg.subject?.name || 'Môn học mới',
        updatedAt: nowMs,
        packageData: nextPkg
      };
      state.workspace = {
        ...state.workspace,
        studioDrafts: {
          ...(state.workspace.studioDrafts || {}),
          [state.studio.draftKey]: draftEntry
        }
      };
      let savedOk = true;
      if (isWorkspaceStorage) {
        savedOk = storage.saveWorkspace(state.workspace);
      }
      let nextValidation = state.studio.validationResult;
      if (validate || state.studio.validationResult) {
        nextValidation = this.validateCurrentStudioDraft(nextPkg);
      }
      state.studio = {
        ...state.studio,
        packageData: nextPkg,
        lastSavedAt: nowMs,
        saveError: !savedOk,
        validationResult: nextValidation
      };
      if (!savedOk) {
        safeUi.showToast('Không thể lưu bản nháp vào bộ nhớ trình duyệt. Hãy tải bản nháp JSON về máy.');
      }
      if (render || !savedOk) safeUi.render(state);
    },

    validateCurrentStudioDraft(pkgOverride = null) {
      if (!state.studio) return { valid: false, errors: [], fieldErrors: [], warnings: [] };
      const pkg = pkgOverride || state.studio.packageData;
      if (state.studio.mode === 'mad101_module') {
        const allFieldErrors = [];
        const allWarnings = [];
        const seenIds = ['PT3'];
        for (let i = 0; i < (pkg.modules || []).length; i++) {
          const res = validateCustomModule(pkg.modules[i], seenIds, { forbiddenModuleIds: ['PT3', 'FE'] });
          for (const fe of res.fieldErrors) {
            allFieldErrors.push({ ...fe, moduleIndex: i, path: fe.path.replace(/^modules\[0\]/, `modules[${i}]`) });
          }
          allWarnings.push(...res.warnings);
          if (pkg.modules[i]?.id) seenIds.push(pkg.modules[i].id);
        }
        return {
          valid: allFieldErrors.length === 0,
          errors: allFieldErrors.map(e => e.message),
          fieldErrors: allFieldErrors,
          warnings: allWarnings
        };
      }
      const existingIds = state.catalog.getSubjects().map(s => s.id);
      return validateSubjectPackage(pkg, existingIds, {
        allowExistingSubjectId: state.studio.mode === 'edit' ? state.studio.targetSubjectId : null
      });
    },

    closeStudio() {
      state.studio = null;
      state.subView = null;
      state.tab = 'subjects';
      safeUi.render(state);
    },

    discardStudioChanges() {
      if (!state.studio) return;
      const draftKey = state.studio.draftKey;
      safeUi.openModal({
        title: 'Hủy thay đổi trong Studio?',
        html: 'Bản nháp đang soạn sẽ bị xóa. Nội dung đang sử dụng trong thư viện (nếu có) không bị ảnh hưởng.',
        buttons: [
          { label: 'Tiếp tục soạn', cls: 'btn-outline' },
          {
            label: 'Xóa bản nháp',
            cls: 'btn-danger-soft',
            onClick: () => {
              this.deleteStudioDraft(draftKey);
            }
          }
        ]
      });
    },

    requestPublishStudio() {
      if (!state.studio) return false;
      const check = this.validateCurrentStudioDraft();
      state.studio = { ...state.studio, validationResult: check };
      if (!check.valid) {
        const firstErr = check.fieldErrors?.[0];
        if (firstErr) {
          const sectionMap = {
            subject: 'structure',
            module: 'structure',
            topic: 'structure',
            lesson: 'lessons',
            question: 'questions',
            flashcard: 'flashcards',
            examConfig: 'exams'
          };
          state.studio.activeModuleIdx = Number.isInteger(firstErr.moduleIndex) ? firstErr.moduleIndex : state.studio.activeModuleIdx;
          state.studio.activeSection = sectionMap[firstErr.itemType] || 'structure';
        }
        safeUi.showToast(`Còn ${check.errors.length} lỗi cần sửa trước khi áp dụng.`);
        safeUi.render(state);
        return false;
      }

      const publishedPkg =
        state.studio.mode === 'edit'
          ? (state.workspace.importedPackages || []).find(p => p.subject?.id === state.studio.targetSubjectId)
          : state.studio.mode === 'mad101_module'
            ? { subject: { id: 'MAD101', version: '2.5.1' }, modules: state.workspace.customModulesBySubject?.MAD101 || [] }
            : null;

      const diff = computeDraftDiffSummary(publishedPkg, state.studio.packageData, {
        activeExam: state.activeExam,
        progressByScope: state.workspace.progressByScope
      });

      const warnHtml = diff.warnings.length > 0
        ? `<div style="margin-top:10px; padding:10px; border-radius:8px; background:var(--warning-bg); color:var(--warning); font-size:12.5px;">${diff.warnings.map(w => `<div>• ${w}</div>`).join('')}</div>`
        : '';

      safeUi.openModal({
        title: 'Xác nhận áp dụng vào thư viện học?',
        html: `
          <div style="font-size:13.5px; line-height:1.6;">
            <div><strong>Tóm tắt thay đổi:</strong></div>
            <ul style="margin:6px 0; padding-left:18px;">
              <li>Câu hỏi: +${diff.addedQuestions} thêm mới, ${diff.modifiedQuestions} chỉnh sửa, ${diff.archivedQuestions} lưu trữ, ${diff.restoredQuestions} khôi phục</li>
              <li>Bài học: +${diff.addedLessons} thêm, ${diff.modifiedLessons} sửa • Flashcards: +${diff.addedFlashcards} thêm, ${diff.modifiedFlashcards} sửa</li>
              <li>Cấu hình đề thi: +${diff.addedExamConfigs} thêm, ${diff.modifiedExamConfigs} sửa</li>
            </ul>
            ${warnHtml}
          </div>
        `,
        buttons: [
          { label: 'Quay lại chỉnh sửa', cls: 'btn-outline' },
          {
            label: 'Xác nhận áp dụng',
            cls: 'btn-green',
            onClick: () => this.commitPublishStudio()
          }
        ]
      });
      return true;
    },

    commitPublishStudio() {
      if (!state.studio) return false;
      const check = this.validateCurrentStudioDraft();
      if (!check.valid) {
        state.studio = { ...state.studio, validationResult: check };
        safeUi.showToast(check.errors[0] || 'Dữ liệu chưa hợp lệ.');
        safeUi.render(state);
        return false;
      }

      const prevWorkspace = state.workspace;
      const prevCatalog = state.catalog;
      const nowMs = now();

      let nextImported = [...(state.workspace.importedPackages || [])];
      let nextCustomMods = { ...(state.workspace.customModulesBySubject || {}) };
      const nextProgressByScope = { ...(state.workspace.progressByScope || {}) };
      const nextDrafts = { ...(state.workspace.studioDrafts || {}) };
      delete nextDrafts[state.studio.draftKey];

      let targetSubId = state.studio.packageData.subject.id;
      let targetModId = state.studio.packageData.modules[0]?.id;

      if (state.studio.mode === 'mad101_module') {
        const pubPkg = { subject: { id: 'MAD101', version: '2.5.1' }, modules: nextCustomMods.MAD101 || [] };
        const bumped = bumpPackageVersion(pubPkg, state.studio.packageData, nowMs);
        nextCustomMods.MAD101 = bumped.modules.map(m => ({ ...m, isUserAuthored: true }));
        targetSubId = 'MAD101';
        targetModId = bumped.modules[0]?.id || 'PT3';
      } else if (state.studio.mode === 'edit') {
        const idx = nextImported.findIndex(p => p.subject?.id === state.studio.targetSubjectId);
        const pubPkg = idx >= 0 ? nextImported[idx] : null;
        const bumped = bumpPackageVersion(pubPkg, state.studio.packageData, nowMs);
        if (idx >= 0) nextImported[idx] = bumped;
        else nextImported.push(bumped);
        targetSubId = bumped.subject.id;
        targetModId = bumped.modules[0]?.id;
      } else {
        const bumped = bumpPackageVersion(null, state.studio.packageData, nowMs);
        nextImported.push(bumped);
        targetSubId = bumped.subject.id;
        targetModId = bumped.modules[0]?.id;
      }

      const nextCatalog = createCatalog(nextImported, nextCustomMods);
      const subObj = nextCatalog.getSubject(targetSubId);
      if (subObj) {
        for (const mod of subObj.modules) {
          if (!nextProgressByScope[mod.scopeKey]) {
            nextProgressByScope[mod.scopeKey] = createEmptyProgress(mod);
          }
        }
      }

      const nextWorkspace = {
        ...state.workspace,
        importedPackages: nextImported,
        customModulesBySubject: nextCustomMods,
        studioDrafts: nextDrafts,
        progressByScope: nextProgressByScope
      };

      if (isWorkspaceStorage) {
        const ok = storage.saveWorkspace(nextWorkspace);
        if (!ok) {
          state.workspace = prevWorkspace;
          state.catalog = prevCatalog;
          state.studio = { ...state.studio, saveError: true };
          safeUi.showToast('Lưu thư viện thất bại (bộ nhớ trình duyệt đầy). Bản đang dùng được giữ nguyên — hãy tải bản nháp JSON về máy.');
          safeUi.render(state);
          return false;
        }
      }

      state.workspace = nextWorkspace;
      state.catalog = nextCatalog;
      state.studio = null;
      state.subView = null;
      state.tab = 'subjects';
      const curBundle = getCurrentBundle();
      state.progress = {
        ...ensureScopeProgress(state.workspace, curBundle),
        preferences: state.workspace.preferences
      };
      safeUi.showToast('Đã áp dụng nội dung vào thư viện học thành công.');
      safeUi.render(state);
      return { ok: true, subjectId: targetSubId, moduleId: targetModId };
    },

    // =========================================================================
    // EXAM BUILDER V3.2 (TRÌNH TẠO ĐỀ THI NÂNG CAO)
    // =========================================================================
    updateExamBuilder(patch) {
      state.examBuilder = { ...state.examBuilder, ...patch };
      safeUi.render(state);
    },

    generateBuilderVariants() {
      const bundle = getCurrentBundle();
      const res = generateExamVariants(state.examBuilder, bundle, state.progress, {
        variantCount: state.examBuilder.variantCount || 1,
        baseSeed: now()
      });
      state.examBuilder = {
        ...state.examBuilder,
        lastEvaluation: res,
        generatedVariants: res.ok ? res.variants : [],
        activePreviewCode: res.ok && res.variants[0] ? res.variants[0].code : 'A'
      };
      if (!res.ok) {
        safeUi.showToast(res.errors[0] || 'Không thể sinh mã đề.');
      } else {
        safeUi.showToast(`Đã tạo ${res.variants.length} mã đề (${res.variants.map(v => v.code).join(', ')}).`);
      }
      safeUi.render(state);
      return res;
    },

    saveExamTemplate(options = {}) {
      const bundle = getCurrentBundle();
      const res = generateExamVariants(state.examBuilder, bundle, state.progress, {
        variantCount: state.examBuilder.variantCount || 1,
        baseSeed: now()
      });
      if (!res.ok) {
        state.examBuilder = { ...state.examBuilder, lastEvaluation: res };
        safeUi.showToast(res.errors[0] || 'Cấu hình đề chưa hợp lệ để lưu.');
        safeUi.render(state);
        return { ok: false, errors: res.errors };
      }

      const existing = state.progress.examTemplates || [];
      const isUpdate = Boolean(state.examBuilder.id) && !options.saveAsNew;
      const tmplId = isUpdate ? state.examBuilder.id : `tmpl_${now()}`;
      const prevTmpl = isUpdate ? existing.find(t => t.id === tmplId) : null;
      const nextVersion = prevTmpl ? (prevTmpl.version || 1) + 1 : 1;

      const savedRecord = {
        id: tmplId,
        name: String(options.name || state.examBuilder.name || 'Đề nâng cao').trim(),
        version: nextVersion,
        mode: state.examBuilder.mode,
        minutes: Number(state.examBuilder.minutes) || 30,
        variantCount: Number(state.examBuilder.variantCount) || 1,
        shuffleQuestions: Boolean(state.examBuilder.shuffleQuestions),
        shuffleOptions: Boolean(state.examBuilder.shuffleOptions),
        progressive: Boolean(state.examBuilder.progressive),
        resamplePerAttempt: Boolean(state.examBuilder.resamplePerAttempt),
        favorite: Boolean(state.examBuilder.favorite),
        filters: JSON.parse(JSON.stringify(state.examBuilder.filters || {})),
        selectedQuestionIds: [...(state.examBuilder.selectedQuestionIds || [])],
        matrixRows: JSON.parse(JSON.stringify(state.examBuilder.matrixRows || [])),
        savedVariants: res.variants.map(v => ({ ...v, version: nextVersion, templateId: tmplId })),
        updatedAt: now()
      };

      const nextList = isUpdate
        ? existing.map(t => (t.id === tmplId ? savedRecord : t))
        : [savedRecord, ...existing];

      const nextProg = { ...state.progress, examTemplates: nextList };
      persistScopeProgress(nextProg);
      state.examBuilder = {
        ...state.examBuilder,
        id: tmplId,
        version: nextVersion,
        generatedVariants: savedRecord.savedVariants,
        lastEvaluation: res
      };
      safeUi.showToast(`Đã lưu mẫu đề "${savedRecord.name}" (v${nextVersion}).`);
      safeUi.render(state);
      return { ok: true, template: savedRecord };
    },

    loadExamTemplate(templateId) {
      const bundle = getCurrentBundle();
      const tmpl = (state.progress.examTemplates || []).find(t => t.id === templateId);
      if (!tmpl) return false;
      const check = validateSavedTemplateAgainstBundle(tmpl, bundle, state.progress);
      state.examBuilder = {
        ...createDefaultBuilderDraft(bundle),
        ...JSON.parse(JSON.stringify(tmpl)),
        generatedVariants: tmpl.savedVariants || [],
        activePreviewCode: tmpl.savedVariants?.[0]?.code || 'A',
        lastEvaluation: check.ok ? null : check
      };
      if (!check.ok) {
        safeUi.showToast(check.errors[0] || 'Mẫu đề có câu hỏi bị thiếu hoặc thay đổi.');
      }
      safeUi.render(state);
      return true;
    },

    duplicateExamTemplate(templateId) {
      const existing = state.progress.examTemplates || [];
      const src = existing.find(t => t.id === templateId);
      if (!src) return;
      const copy = {
        ...JSON.parse(JSON.stringify(src)),
        id: `tmpl_${now()}`,
        name: `${src.name} (Bản sao)`,
        version: 1,
        favorite: false,
        updatedAt: now()
      };
      persistScopeProgress({ ...state.progress, examTemplates: [copy, ...existing] });
      safeUi.showToast(`Đã nhân bản "${src.name}".`);
      safeUi.render(state);
    },

    toggleFavoriteExamTemplate(templateId) {
      const nextList = (state.progress.examTemplates || []).map(t =>
        t.id === templateId ? { ...t, favorite: !t.favorite } : t
      );
      persistScopeProgress({ ...state.progress, examTemplates: nextList });
      safeUi.render(state);
    },

    deleteExamTemplate(templateId) {
      const nextList = (state.progress.examTemplates || []).filter(t => t.id !== templateId);
      persistScopeProgress({ ...state.progress, examTemplates: nextList });
      if (state.examBuilder?.id === templateId) {
        state.examBuilder = { ...state.examBuilder, id: null, version: 1 };
      }
      safeUi.showToast('Đã xóa mẫu đề.');
      safeUi.render(state);
    },

    startExamFromBuilderVariant(variantCode = null, templateOverride = null) {
      if (checkExpiryNow()) return false;
      const bundle = getCurrentBundle();
      const tmpl = templateOverride || state.examBuilder;
      const targetCode = variantCode || tmpl.activePreviewCode || 'A';

      let chosenVariant = null;
      if (!tmpl.resamplePerAttempt && Array.isArray(tmpl.generatedVariants) && tmpl.generatedVariants.length > 0) {
        chosenVariant = tmpl.generatedVariants.find(v => v.code === targetCode) || tmpl.generatedVariants[0];
      }
      if (!chosenVariant) {
        const res = generateExamVariants(tmpl, bundle, state.progress, {
          variantCount: tmpl.variantCount || 1,
          baseSeed: now()
        });
        if (!res.ok) {
          if (!templateOverride) {
            state.examBuilder = { ...state.examBuilder, lastEvaluation: res };
          }
          safeUi.showToast(res.errors[0] || 'Không đủ câu hỏi để tạo đề thi.');
          safeUi.render(state);
          return false;
        }
        chosenVariant = res.variants.find(v => v.code === targetCode) || res.variants[0];
      }

      confirmReplaceTimedExamIfNeeded(() => {
        const session = createSessionFromBuilderVariant(chosenVariant, tmpl, bundle, { nowMs: now() });
        if (tmpl.mode === 'matrix' && tmpl.shuffleQuestions !== false) {
          recordRecentDraw(bundle.scopeKey, session.questionIds, now(), session.attemptId);
        }
        state.expiredNotice = null;
        persistActiveSession(session);
        state.tab = 'exam';
        state.subView = 'active_session';
        startExamTicker();
        safeUi.render(state);
      });
      return true;
    },

    canPrintAnswerKey(templateId = null) {
      if (!state.activeExam) return true;
      if (!templateId) return false;
      return state.activeExam.templateId !== templateId;
    },

    confirmDialog({ title = 'Xác nhận', html = '', confirmLabel = 'Xác nhận', confirmCls = 'btn-primary', onConfirm = null } = {}) {
      safeUi.openModal({
        title,
        html,
        buttons: [
          { label: 'Hủy', cls: 'btn-outline' },
          { label: confirmLabel, cls: confirmCls, onClick: () => { if (onConfirm) onConfirm(); } }
        ]
      });
    },

    confirmClearStudyData() {
      safeUi.openModal({
        title: 'Xóa dữ liệu học tập mới?',
        html: 'Thao tác này chỉ xóa dữ liệu FU Study hiện tại (các khóa V1/V2 và FUFLEX cũ được giữ nguyên). Bạn chắc chắn muốn xóa?',
        buttons: [
          { label: 'Hủy', cls: 'btn-outline' },
          {
            label: 'Xóa dữ liệu mới',
            cls: 'btn-danger-soft',
            onClick: () => {
              stopTimer();
              if (isWorkspaceStorage) {
                storage.clearWorkspaceData();
                state.workspace = storage.loadWorkspace();
                state.catalog = createCatalog(state.workspace.importedPackages, state.workspace.customModulesBySubject);
                const cur = getCurrentBundle();
                state.progress = ensureScopeProgress(state.workspace, cur);
                state.activeExam = null;
                state.activeSession = null;
              } else {
                storage.clearStudyData();
                state.progress = storage.loadProgress();
                state.activeExam = null;
                state.activeSession = null;
              }
              state.subView = null;
              state.currentReview = null;
              state.expiredNotice = null;
              safeUi.showToast('Đã xóa dữ liệu học tập mới.');
              safeUi.render(state);
            }
          }
        ]
      });
    }
  };

  function handleKeydown(key, isInputFocused = false) {
    if (safeUi.isModalOpen()) {
      if (key === 'Escape') safeUi.closeModal();
      return;
    }
    if (!isInActiveWorkspace() || isInputFocused) return;
    if (checkExpiryNow()) return;

    const idx = state.activeSession.currentIndex || 0;
    const qId = state.activeSession.questionIds[idx];
    const sessBundle = getBundleForSession(state.activeSession);
    const resQ = resolveSessionQuestion(state.activeSession, qId, sessBundle);
    const q = resQ.question;

    if (key === 'ArrowLeft') actions.jumpToQuestion(idx - 1);
    else if (key === 'ArrowRight') actions.jumpToQuestion(idx + 1);
    else if (['1', '2', '3', '4', '5', '6'].includes(key)) {
      const optIdx = Number(key) - 1;
      if (resQ.ok && q && optIdx < q.options.length) {
        if (state.activeSession.kind === 'exam' || !(state.activeSession.checked && state.activeSession.checked[resQ.key])) {
          actions.selectOption(resQ.id, optIdx);
        }
      }
    }
  }

  function init() {
    if (state.activeExam && state.activeExam.kind === 'exam') {
      if (isSessionExpired(state.activeExam, now())) {
        finalizeActiveExam('timeout');
        return;
      }
      const exBundle = getBundleForSession(state.activeExam);
      if (exBundle.scopeKey === getCurrentBundle().scopeKey) {
        state.tab = 'exam';
        state.subView = 'active_session';
      }
      startExamTicker();
    } else if (state.activeSession && state.activeSession.kind === 'practice') {
      state.tab = 'home';
    }
    safeUi.render(state);
  }

  return {
    state,
    actions,
    init,
    stopTimer,
    checkExpiryNow,
    finalizeActiveExam,
    handleKeydown,
    isInActiveWorkspace,
    getCurrentBundle,
    getBankContext
  };
}
