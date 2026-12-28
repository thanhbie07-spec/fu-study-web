/**
 * Quản lý lưu trữ localStorage có phiên bản cho ứng dụng học tập mới.
 * TUYỆT ĐỐI KHÔNG ghi đè, xóa hoặc sửa các khóa cũ:
 * - fuflex_mad101_pt3_history_v1
 * - mad101_pt3_history_v1
 * - mad101_pt3_draft_v1
 */

import { EXAM_CONFIG_MAP } from '../data/examConfigs.js';
import { ALL_QUESTIONS_BY_ID, BANK_ID, BANK_VERSION } from '../data/questions.js';
import { createEmptyProgress } from './engine.js';
import { normalizeQuestionId } from './questionId.js';
import {
  createCatalog,
  DEFAULT_MAD101_BUNDLE,
  makeScopeKey,
  validateCustomModule,
  validateSubjectPackage
} from './subjectCatalog.js';

export const PROGRESS_KEY = 'mad101_study_v1_progress';
export const PROGRESS_V2_KEY = 'mad101_study_v2_progress';
export const SESSION_KEY = 'mad101_study_v1_active_session';
export const TEST_PROGRESS_KEY = 'mad101_study_test_v2_progress';
export const TEST_SESSION_KEY = 'mad101_study_test_v2_active_session';
export const LEGACY_FUFLEX_KEY = 'fuflex_mad101_pt3_history_v1';
export const SUBJECT_ID = 'MAD101';

export const V3_STATE_KEY = 'fu_study_v3_state';
export const V3_ACTIVE_EXAM_KEY = 'fu_study_v3_active_exam';
export const V3_PRACTICE_DRAFTS_KEY = 'fu_study_v3_practice_drafts';
export const TEST_V3_STATE_KEY = 'fu_study_test_v3_state';
export const TEST_V3_ACTIVE_EXAM_KEY = 'fu_study_test_v3_active_exam';
export const TEST_V3_PRACTICE_DRAFTS_KEY = 'fu_study_test_v3_practice_drafts';

function isPlainObject(val) {
  return Boolean(val) && typeof val === 'object' && !Array.isArray(val);
}

export function validateActiveSession(parsed, questionsById = ALL_QUESTIONS_BY_ID, bundle = null) {
  if (!isPlainObject(parsed)) return { valid: false, reason: 'not_object' };
  if (parsed.schemaVersion !== 1 && parsed.schemaVersion !== 2) {
    return { valid: false, reason: 'schema_version' };
  }
  const expectedBankId = bundle ? bundle.bankId : BANK_ID;
  const expectedBankVersion = bundle ? bundle.bankVersion : BANK_VERSION;
  const hasSnapshots = isPlainObject(parsed.questionSnapshots);
  if (parsed.bankId !== expectedBankId) {
    return { valid: false, reason: 'bank_mismatch' };
  }
  if (!hasSnapshots && parsed.bankVersion !== expectedBankVersion) {
    return { valid: false, reason: 'bank_mismatch' };
  }
  if (hasSnapshots && (!Number.isFinite(parsed.bankVersion) || parsed.bankVersion > expectedBankVersion)) {
    return { valid: false, reason: 'bank_mismatch' };
  }
  if (parsed.kind !== 'exam' && parsed.kind !== 'practice') {
    return { valid: false, reason: 'invalid_kind' };
  }
  if (typeof parsed.attemptId !== 'string' || !parsed.attemptId.trim()) {
    return { valid: false, reason: 'invalid_attempt_id' };
  }
  if (typeof parsed.title !== 'string' || !parsed.title.trim()) {
    return { valid: false, reason: 'invalid_title' };
  }
  if (!Array.isArray(parsed.questionIds) || parsed.questionIds.length === 0) {
    return { valid: false, reason: 'empty_question_ids' };
  }

  const lookup = hasSnapshots ? { ...questionsById, ...parsed.questionSnapshots } : questionsById;
  const seenIds = new Set();
  for (const id of parsed.questionIds) {
    const key = String(id);
    if (!lookup[key] || seenIds.has(key)) {
      return { valid: false, reason: 'invalid_or_duplicate_question_id' };
    }
    seenIds.add(key);
  }

  if (
    !Number.isInteger(parsed.currentIndex) ||
    parsed.currentIndex < 0 ||
    parsed.currentIndex >= parsed.questionIds.length
  ) {
    return { valid: false, reason: 'invalid_current_index' };
  }

  if (!isPlainObject(parsed.answers)) {
    return { valid: false, reason: 'invalid_answers' };
  }
  for (const [k, ans] of Object.entries(parsed.answers)) {
    if (!seenIds.has(String(k))) return { valid: false, reason: 'answer_outside_session' };
    const q = lookup[String(k)];
    if (!Number.isInteger(ans) || ans < 0 || ans >= q.options.length) {
      return { valid: false, reason: 'invalid_answer_option' };
    }
  }

  if (!Number.isFinite(parsed.startedAt) || parsed.startedAt <= 0) {
    return { valid: false, reason: 'invalid_started_at' };
  }

  if (parsed.kind === 'exam') {
    const cfgMap = bundle ? bundle.examConfigMap : EXAM_CONFIG_MAP;
    if (!hasSnapshots && parsed.modeKey !== 'custom' && parsed.modeKey !== 'builder' && parsed.modeKey !== 'bank_custom' && !cfgMap[parsed.modeKey]) {
      return { valid: false, reason: 'invalid_mode_key' };
    }
    if (!Number.isFinite(parsed.durationSeconds) || parsed.durationSeconds <= 0) {
      return { valid: false, reason: 'invalid_duration' };
    }
    if (!Number.isFinite(parsed.expiresAt) || parsed.expiresAt <= parsed.startedAt) {
      return { valid: false, reason: 'invalid_expires_at' };
    }
    if (parsed.flags !== undefined && !isPlainObject(parsed.flags)) {
      return { valid: false, reason: 'invalid_flags' };
    }
  } else {
    if (parsed.checked !== undefined && !isPlainObject(parsed.checked)) {
      return { valid: false, reason: 'invalid_checked' };
    }
    if (parsed.expiresAt !== undefined && parsed.expiresAt !== null) {
      if (!Number.isFinite(parsed.durationSeconds) || parsed.durationSeconds <= 0) {
        return { valid: false, reason: 'invalid_duration' };
      }
      if (!Number.isFinite(parsed.expiresAt) || parsed.expiresAt <= parsed.startedAt) {
        return { valid: false, reason: 'invalid_expires_at' };
      }
    }
  }

  return { valid: true };
}

function normalizeQuestionKeyedMap(rawMap, mapEntry = v => v, questionsById = ALL_QUESTIONS_BY_ID) {
  if (!isPlainObject(rawMap)) return {};
  const out = {};
  for (const [rawKey, val] of Object.entries(rawMap)) {
    const normId = normalizeQuestionId(rawKey, questionsById);
    if (normId === null) continue;
    out[String(normId)] = mapEntry(val, normId);
  }
  return out;
}

const VALID_CAUSE_KEYS = new Set(['chua_hieu', 'tinh_nham', 'doc_nham', 'thieu_thoi_gian']);
function sanitizeAttemptErrorCauses(raw) {
  if (!isPlainObject(raw)) return {};
  const out = {};
  for (const [attemptId, qMap] of Object.entries(raw)) {
    if (!attemptId || !isPlainObject(qMap)) continue;
    const cleanMap = {};
    for (const [qId, entry] of Object.entries(qMap)) {
      if (!qId || !isPlainObject(entry)) continue;
      const cause = entry.cause === null || entry.cause === '' || entry.cause === undefined
        ? null
        : VALID_CAUSE_KEYS.has(String(entry.cause))
          ? String(entry.cause)
          : undefined;
      if (cause === undefined) continue;
      const updatedAt = Number(entry.updatedAt);
      if (!Number.isFinite(updatedAt)) continue;
      cleanMap[qId] = { cause, updatedAt };
    }
    if (Object.keys(cleanMap).length > 0) out[attemptId] = cleanMap;
  }
  return out;
}

export function migrateProgressToV2(parsed, bundle = DEFAULT_MAD101_BUNDLE) {
  const empty = createEmptyProgress(bundle);
  if (!isPlainObject(parsed)) return empty;

  const qById = bundle.resolvedQuestionsById || bundle.allQuestionsById;
  return {
    ...empty,
    ...parsed,
    schemaVersion: 2,
    subjectId: parsed.subjectId || bundle.subjectId,
    moduleId: parsed.moduleId || bundle.moduleId,
    learnedLessons: isPlainObject(parsed.learnedLessons) ? parsed.learnedLessons : {},
    mistakeBook: normalizeQuestionKeyedMap(
      parsed.mistakeBook,
      (m, normId) => (isPlainObject(m) ? { ...m, questionId: normId } : m),
      qById
    ),
    tombstones: isPlainObject(parsed.tombstones) ? parsed.tombstones : {},
    starTimes: normalizeQuestionKeyedMap(parsed.starTimes, v => Number(v) || 0, qById),
    starred: normalizeQuestionKeyedMap(parsed.starred, v => v, qById),
    examLatest: normalizeQuestionKeyedMap(parsed.examLatest, v => v, qById),
    practiceLatest: normalizeQuestionKeyedMap(parsed.practiceLatest, v => v, qById),
    examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
    practiceSessions: Array.isArray(parsed.practiceSessions) ? parsed.practiceSessions : [],
    questionNotes: isPlainObject(parsed.questionNotes) ? parsed.questionNotes : {},
    attemptErrorCauses: sanitizeAttemptErrorCauses(parsed.attemptErrorCauses),
    flashcards: isPlainObject(parsed.flashcards) ? parsed.flashcards : {},
    savedCustomExams: Array.isArray(parsed.savedCustomExams) ? parsed.savedCustomExams : [],
    examTemplates: Array.isArray(parsed.examTemplates) ? parsed.examTemplates : [],
    studyPlan: isPlainObject(parsed.studyPlan)
      ? { ...empty.studyPlan, ...parsed.studyPlan }
      : empty.studyPlan,
    dailyChecklist: isPlainObject(parsed.dailyChecklist) ? parsed.dailyChecklist : {},
    activityLog: isPlainObject(parsed.activityLog) ? parsed.activityLog : {},
    recentDraws: Array.isArray(parsed.recentDraws) ? parsed.recentDraws.slice(0, 3) : [],
    preferences: isPlainObject(parsed.preferences)
      ? { ...empty.preferences, ...parsed.preferences }
      : empty.preferences,
    subjectsMeta: isPlainObject(parsed.subjectsMeta) ? parsed.subjectsMeta : empty.subjectsMeta
  };
}

export function exportBackupPayload(progress) {
  return JSON.stringify(
    {
      format: 'mad101-study-backup',
      exportedAt: new Date().toISOString(),
      schemaVersion: 2,
      subjectId: progress.subjectId || SUBJECT_ID,
      progress
    },
    null,
    2
  );
}

export function validateBackupPayload(jsonText) {
  try {
    const parsed = JSON.parse(jsonText);
    if (!isPlainObject(parsed)) return { valid: false, error: 'Tệp JSON không phải đối tượng hợp lệ.' };
    const rawProgress = isPlainObject(parsed.progress) ? parsed.progress : parsed;
    if (rawProgress.schemaVersion !== 1 && rawProgress.schemaVersion !== 2) {
      return { valid: false, error: 'Phiên bản dữ liệu không được hỗ trợ (cần schemaVersion 1 hoặc 2).' };
    }
    const migrated = migrateProgressToV2(rawProgress);
    const preview = {
      schemaVersion: rawProgress.schemaVersion,
      subjectId: migrated.subjectId,
      examCount: migrated.examHistory.length,
      learnedCount: Object.keys(migrated.learnedLessons).length,
      mistakeCount: Object.keys(migrated.mistakeBook).length,
      flashcardCount: Object.keys(migrated.flashcards).length,
      customPresetCount: migrated.savedCustomExams.length
    };
    return { valid: true, progress: migrated, preview };
  } catch {
    return { valid: false, error: 'JSON sai cú pháp, không thể đọc tệp sao lưu.' };
  }
}

export function createStorage(backendOrEnv, options = {}) {
  const isTestMode = Boolean(options?.testMode || (isPlainObject(backendOrEnv) && backendOrEnv.testMode));
  const progressPrimaryKey = isTestMode ? TEST_PROGRESS_KEY : PROGRESS_V2_KEY;
  const progressFallbackV1Key = isTestMode ? null : PROGRESS_KEY;
  const activeSessionKey = isTestMode ? TEST_SESSION_KEY : SESSION_KEY;

  let memoryProgress = null;
  let memorySession = null;
  let status = { ok: true, warningMessage: null };
  let resolvedBackend = null;

  function setWarning(msg) {
    status = { ok: false, warningMessage: msg };
  }

  try {
    if (backendOrEnv === undefined) {
      resolvedBackend = typeof globalThis !== 'undefined' ? globalThis.localStorage : null;
    } else if (backendOrEnv && typeof backendOrEnv.getItem === 'function') {
      resolvedBackend = backendOrEnv;
    } else if (backendOrEnv && 'env' in backendOrEnv) {
      resolvedBackend = backendOrEnv.env ? backendOrEnv.env.localStorage : null;
    } else {
      resolvedBackend = backendOrEnv;
    }
  } catch {
    resolvedBackend = null;
    setWarning(
      'Trình duyệt chặn quyền truy cập localStorage. Bạn vẫn có thể học và thi trong bộ nhớ, nhưng dữ liệu sẽ không còn sau khi tải lại trang.'
    );
  }

  function safeGet(key) {
    if (!resolvedBackend) {
      setWarning(
        'Không thể truy cập localStorage. Bạn vẫn có thể học và thi trong bộ nhớ, nhưng dữ liệu sẽ không được giữ lại sau khi tải lại trang.'
      );
      return { ok: false, value: null };
    }
    try {
      return { ok: true, value: resolvedBackend.getItem(key) };
    } catch {
      setWarning(
        'Không thể đọc dữ liệu từ localStorage (bộ nhớ bị chặn). Tiến độ hiện tại chỉ được giữ tạm trong phiên.'
      );
      return { ok: false, value: null };
    }
  }

  function safeSet(key, rawValue) {
    if (!resolvedBackend) {
      setWarning(
        'Không thể lưu vào localStorage. Tiến độ hiện tại chỉ được giữ tạm trong bộ nhớ và sẽ mất khi tải lại trang.'
      );
      return false;
    }
    try {
      resolvedBackend.setItem(key, rawValue);
      return true;
    } catch {
      setWarning(
        'Không thể lưu vào localStorage (bộ nhớ bị chặn hoặc đầy). Tiến độ hiện tại chỉ được giữ tạm trong phiên.'
      );
      return false;
    }
  }

  function safeRemove(key) {
    if (!resolvedBackend) return;
    try {
      resolvedBackend.removeItem(key);
    } catch {
      setWarning('Không thể xóa dữ liệu trong localStorage do bộ nhớ bị chặn.');
    }
  }

  function loadProgress() {
    if (memoryProgress) return memoryProgress;
    const resV2 = safeGet(progressPrimaryKey);
    const resV1 =
      progressFallbackV1Key && (!resV2.ok || !resV2.value)
        ? safeGet(progressFallbackV1Key)
        : { ok: true, value: null };
    const rawStr = resV2.ok && resV2.value ? resV2.value : resV1.ok && resV1.value ? resV1.value : null;

    if (!rawStr) {
      memoryProgress = createEmptyProgress();
      return memoryProgress;
    }
    try {
      const parsed = JSON.parse(rawStr);
      if (!isPlainObject(parsed) || (parsed.schemaVersion !== 1 && parsed.schemaVersion !== 2)) {
        setWarning('Dữ liệu tiến độ cũ bị sai định dạng; hệ thống đã khởi tạo phiên làm việc sạch trong bộ nhớ.');
        memoryProgress = createEmptyProgress();
        return memoryProgress;
      }
      memoryProgress = migrateProgressToV2(parsed);
      return memoryProgress;
    } catch {
      setWarning('Dữ liệu lưu trữ bị hỏng (JSON không hợp lệ). Hệ thống vẫn cho phép làm bài trong phiên hiện tại.');
      memoryProgress = createEmptyProgress();
      return memoryProgress;
    }
  }

  function saveProgress(progress) {
    memoryProgress = progress;
    safeSet(progressPrimaryKey, JSON.stringify(progress));
  }

  function loadActiveSession() {
    if (memorySession !== null) return memorySession;
    const res = safeGet(activeSessionKey);
    if (!res.ok || !res.value) return null;
    try {
      const parsed = JSON.parse(res.value);
      const check = validateActiveSession(parsed, ALL_QUESTIONS_BY_ID);
      if (!check.valid) {
        setWarning('Phiên làm bài dở không hợp lệ và đã được bỏ qua. Lịch sử đã lưu vẫn được giữ nguyên.');
        return null;
      }
      memorySession = parsed;
      return parsed;
    } catch {
      setWarning('Dữ liệu phiên làm bài dở bị hỏng (JSON không hợp lệ) và đã được bỏ qua.');
      return null;
    }
  }

  function saveActiveSession(session) {
    memorySession = session;
    safeSet(activeSessionKey, JSON.stringify(session));
  }

  function clearActiveSession() {
    memorySession = null;
    safeRemove(activeSessionKey);
  }

  function clearStudyData() {
    memoryProgress = createEmptyProgress();
    memorySession = null;
    safeRemove(progressPrimaryKey);
    if (progressFallbackV1Key) safeRemove(progressFallbackV1Key);
    safeRemove(activeSessionKey);
  }

  function loadLegacyFuflexHistory() {
    if (isTestMode) return [];
    const res = safeGet(LEGACY_FUFLEX_KEY);
    if (!res.ok || !res.value) return [];
    try {
      const parsed = JSON.parse(res.value);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(item => isPlainObject(item) && Array.isArray(item.details));
    } catch {
      return [];
    }
  }

  function getStorageStatus() {
    return status;
  }

  return {
    loadProgress,
    saveProgress,
    loadActiveSession,
    saveActiveSession,
    clearActiveSession,
    clearStudyData,
    loadLegacyFuflexHistory,
    getStorageStatus,
    isTestMode: () => isTestMode
  };
}


export function createEmptyWorkspace() {
  return {
    schemaVersion: 3,
    selectedSubjectId: 'MAD101',
    selectedModuleId: 'PT3',
    preferences: {
      theme: 'light',
      sidebarCollapsed: false
    },
    importedPackages: [],
    customModulesBySubject: {},
    studioDrafts: {},
    progressByScope: {
      [makeScopeKey('MAD101', 'PT3')]: createEmptyProgress(DEFAULT_MAD101_BUNDLE)
    },
    practiceDraftsByScope: {},
    migration: {
      fromV2Done: false,
      migratedAt: null
    }
  };
}

export function exportWorkspaceBackupPayload(workspace) {
  return JSON.stringify(
    {
      format: 'fu-study-backup',
      schemaVersion: 3,
      exportedAt: new Date().toISOString(),
      workspace: {
        selectedSubjectId: workspace.selectedSubjectId || 'MAD101',
        selectedModuleId: workspace.selectedModuleId || 'PT3',
        preferences: workspace.preferences || { theme: 'light', sidebarCollapsed: false },
        importedPackages: Array.isArray(workspace.importedPackages) ? workspace.importedPackages : [],
        customModulesBySubject: isPlainObject(workspace.customModulesBySubject) ? workspace.customModulesBySubject : {},
        studioDrafts: isPlainObject(workspace.studioDrafts) ? workspace.studioDrafts : {},
        progressByScope: isPlainObject(workspace.progressByScope) ? workspace.progressByScope : {},
        bankGeneratorConfigByScope: isPlainObject(workspace.bankGeneratorConfigByScope) ? workspace.bankGeneratorConfigByScope : {}
      }
    },
    null,
    2
  );
}

export function validateWorkspaceBackupPayload(jsonText) {
  try {
    const parsed = JSON.parse(jsonText);
    if (!isPlainObject(parsed)) {
      return { valid: false, error: 'Tệp JSON không phải đối tượng hợp lệ.' };
    }

    // Legacy V1/V2 MAD101 backup compatibility
    if (parsed.format === 'mad101-study-backup' || parsed.schemaVersion === 1 || parsed.schemaVersion === 2) {
      const legacyCheck = validateBackupPayload(jsonText);
      if (!legacyCheck.valid) return legacyCheck;
      return {
        valid: true,
        isLegacyMad101Backup: true,
        legacyProgress: legacyCheck.progress,
        preview: {
          schemaVersion: legacyCheck.preview.schemaVersion,
          subjectCount: 1,
          importedSubjectNames: [],
          examCount: legacyCheck.preview.examCount,
          learnedCount: legacyCheck.preview.learnedCount,
          mistakeCount: legacyCheck.preview.mistakeCount,
          flashcardCount: legacyCheck.preview.flashcardCount,
          note: 'Bản sao lưu MAD101 cũ — sẽ khôi phục vào MAD101 · PT3 mà không xóa các môn khác.'
        }
      };
    }

    if (parsed.format !== 'fu-study-backup' || parsed.schemaVersion !== 3 || !isPlainObject(parsed.workspace)) {
      return { valid: false, error: 'Định dạng sao lưu không được hỗ trợ (cần fu-study-backup v3 hoặc mad101-study-backup v1/v2).' };
    }

    const rawWs = parsed.workspace;
    const rawPackages = Array.isArray(rawWs.importedPackages) ? rawWs.importedPackages : [];
    const validPackages = [];
    const seenIds = new Set(['MAD101']);

    for (let i = 0; i < rawPackages.length; i++) {
      const rawPkg = rawPackages[i];
      if (!isPlainObject(rawPkg) || !isPlainObject(rawPkg.subject) || !String(rawPkg.subject.id || '').trim() || !Array.isArray(rawPkg.modules) || rawPkg.modules.length === 0) {
        return { valid: false, error: `Gói môn tự nhập #${i + 1} không hợp lệ về cấu trúc.` };
      }
      if (seenIds.has(rawPkg.subject.id)) {
        return { valid: false, error: `Gói môn tự nhập #${i + 1} bị trùng mã môn "${rawPkg.subject.id}".` };
      }
      const pkgCheck = validateSubjectPackage(rawPkg, [...seenIds]);
      if (!pkgCheck.valid) {
        return {
          valid: false,
          error: `Gói môn tự nhập #${i + 1} ("${rawPkg.subject.code || rawPkg.subject.id}") không hợp lệ: ${pkgCheck.errors[0] || 'sai schema hoặc trùng ID.'}`
        };
      }
      seenIds.add(rawPkg.subject.id);
      validPackages.push(pkgCheck.packageData);
    }

    const rawCustomMods = isPlainObject(rawWs.customModulesBySubject) ? rawWs.customModulesBySubject : {};
    const customModulesBySubject = {};
    for (const [subId, mods] of Object.entries(rawCustomMods)) {
      if (!Array.isArray(mods)) {
        return { valid: false, error: `Danh sách học phần tự soạn của "${subId}" không hợp lệ.` };
      }
      const seenModIds = subId === 'MAD101' ? ['PT3', 'FE', 'ALL'] : [];
      for (let mIdx = 0; mIdx < mods.length; mIdx++) {
        const modCheck = validateCustomModule(mods[mIdx], seenModIds, {
          forbiddenModuleIds: subId === 'MAD101' ? ['PT3', 'FE', 'ALL'] : []
        });
        if (!modCheck.valid) {
          return {
            valid: false,
            error: `Học phần tự soạn #${mIdx + 1} của "${subId}" không hợp lệ: ${modCheck.errors[0] || 'sai schema.'}`
          };
        }
        seenModIds.push(mods[mIdx].id);
      }
      customModulesBySubject[subId] = mods;
    }

    if (rawWs.studioDrafts !== undefined && !isPlainObject(rawWs.studioDrafts)) {
      return { valid: false, error: 'Dữ liệu studioDrafts không phải đối tượng hợp lệ.' };
    }
    const studioDrafts = isPlainObject(rawWs.studioDrafts) ? rawWs.studioDrafts : {};
    for (const [dKey, dVal] of Object.entries(studioDrafts)) {
      if (!isPlainObject(dVal) || !isPlainObject(dVal.packageData)) {
        return { valid: false, error: `Bản nháp Studio "${dKey}" không hợp lệ về cấu trúc.` };
      }
    }
    const catalog = createCatalog(validPackages, customModulesBySubject);
    const normalizedProgressByScope = {};
    let totalExams = 0;
    let totalMistakes = 0;
    let totalFlashcards = 0;

    if (rawWs.progressByScope !== undefined && !isPlainObject(rawWs.progressByScope)) {
      return { valid: false, error: 'Dữ liệu progressByScope không phải đối tượng hợp lệ.' };
    }
    if (isPlainObject(rawWs.progressByScope)) {
      for (const [scopeKey, rawProg] of Object.entries(rawWs.progressByScope)) {
        const bundle = catalog.getBundleByScopeKey(scopeKey);
        if (!bundle || !isPlainObject(rawProg)) continue;
        if (rawProg.examHistory !== undefined && !Array.isArray(rawProg.examHistory)) {
          return { valid: false, error: `Lịch sử thi của "${scopeKey}" không hợp lệ (cần mảng).` };
        }
        if (rawProg.practiceSessions !== undefined && !Array.isArray(rawProg.practiceSessions)) {
          return { valid: false, error: `Lịch sử luyện của "${scopeKey}" không hợp lệ (cần mảng).` };
        }
        const norm = migrateProgressToV2(rawProg, bundle);
        normalizedProgressByScope[scopeKey] = norm;
        totalExams += norm.examHistory.length;
        totalMistakes += Object.keys(norm.mistakeBook).length;
        totalFlashcards += Object.keys(norm.flashcards).length;
      }
    }

    const madKey = makeScopeKey('MAD101', 'PT3');
    if (!normalizedProgressByScope[madKey]) {
      normalizedProgressByScope[madKey] = createEmptyProgress(DEFAULT_MAD101_BUNDLE);
    }

    const selBundle = catalog.getModuleBundle(rawWs.selectedSubjectId, rawWs.selectedModuleId) || DEFAULT_MAD101_BUNDLE;
    const workspace = {
      schemaVersion: 3,
      selectedSubjectId: selBundle.subjectId,
      selectedModuleId: selBundle.moduleId,
      preferences: isPlainObject(rawWs.preferences)
        ? { theme: rawWs.preferences.theme === 'dark' ? 'dark' : 'light', sidebarCollapsed: Boolean(rawWs.preferences.sidebarCollapsed) }
        : { theme: 'light', sidebarCollapsed: false },
      importedPackages: validPackages,
      customModulesBySubject,
      studioDrafts,
      progressByScope: normalizedProgressByScope,
      bankGeneratorConfigByScope: isPlainObject(rawWs.bankGeneratorConfigByScope) ? rawWs.bankGeneratorConfigByScope : {},
      practiceDraftsByScope: {},
      migration: { fromV2Done: true, migratedAt: Date.now() }
    };

    return {
      valid: true,
      isLegacyMad101Backup: false,
      workspace,
      preview: {
        schemaVersion: 3,
        subjectCount: catalog.getSubjects().length,
        importedSubjectNames: validPackages.map(p => `${p.subject.code} — ${p.subject.name}`),
        examCount: totalExams,
        mistakeCount: totalMistakes,
        flashcardCount: totalFlashcards
      }
    };
  } catch {
    return { valid: false, error: 'JSON sai cú pháp, không thể đọc tệp sao lưu.' };
  }
}

export function createWorkspaceStorage(backendOrEnv, options = {}) {
  const isTestMode = Boolean(options?.testMode || (isPlainObject(backendOrEnv) && backendOrEnv.testMode));
  const stateKey = isTestMode ? TEST_V3_STATE_KEY : V3_STATE_KEY;
  const activeExamKey = isTestMode ? TEST_V3_ACTIVE_EXAM_KEY : V3_ACTIVE_EXAM_KEY;
  const practiceDraftsKey = isTestMode ? TEST_V3_PRACTICE_DRAFTS_KEY : V3_PRACTICE_DRAFTS_KEY;

  let memoryWorkspace = null;
  let memoryActiveExam = undefined;
  let lastSavedWorkspaceJson = null;
  let status = { ok: true, warningMessage: null };
  let resolvedBackend = null;

  function setWarning(msg) {
    status = { ok: false, warningMessage: msg };
  }

  try {
    if (backendOrEnv === undefined) {
      resolvedBackend = typeof globalThis !== 'undefined' ? globalThis.localStorage : null;
    } else if (backendOrEnv && typeof backendOrEnv.getItem === 'function') {
      resolvedBackend = backendOrEnv;
    } else if (backendOrEnv && 'env' in backendOrEnv) {
      resolvedBackend = backendOrEnv.env ? backendOrEnv.env.localStorage : null;
    } else {
      resolvedBackend = backendOrEnv;
    }
  } catch {
    resolvedBackend = null;
    setWarning('Trình duyệt chặn quyền truy cập localStorage. Tiến độ chỉ được giữ tạm trong bộ nhớ.');
  }

  function safeGet(key) {
    if (!resolvedBackend) return { ok: false, value: null };
    try {
      return { ok: true, value: resolvedBackend.getItem(key) };
    } catch {
      setWarning('Không thể đọc dữ liệu từ localStorage. Tiến độ hiện tại chỉ được giữ tạm trong phiên.');
      return { ok: false, value: null };
    }
  }

  function safeSet(key, rawValue) {
    if (!resolvedBackend) {
      setWarning('Không thể lưu vào localStorage. Tiến độ chỉ được giữ tạm trong bộ nhớ.');
      return false;
    }
    try {
      resolvedBackend.setItem(key, rawValue);
      return true;
    } catch {
      setWarning('Bộ nhớ trình duyệt bị chặn hoặc đã đầy (QuotaExceeded). Một phần thay đổi chưa thể ghi xuống đĩa.');
      return false;
    }
  }

  function safeRemove(key) {
    if (!resolvedBackend) return;
    try {
      resolvedBackend.removeItem(key);
    } catch {
      setWarning('Không thể xóa dữ liệu trong localStorage do bộ nhớ bị chặn.');
    }
  }

  function loadWorkspace() {
    if (memoryWorkspace) return memoryWorkspace;

    const resV3 = safeGet(stateKey);
    if (resV3.ok && resV3.value) {
      try {
        const parsed = JSON.parse(resV3.value);
        if (isPlainObject(parsed) && parsed.schemaVersion === 3) {
          const empty = createEmptyWorkspace();
          const importedPackages = Array.isArray(parsed.importedPackages) ? parsed.importedPackages : [];
          const customModulesBySubject = isPlainObject(parsed.customModulesBySubject) ? parsed.customModulesBySubject : {};
          const studioDrafts = isPlainObject(parsed.studioDrafts) ? parsed.studioDrafts : {};
          const catalog = createCatalog(importedPackages, customModulesBySubject);
          const sel = catalog.getModuleBundle(parsed.selectedSubjectId, parsed.selectedModuleId) || DEFAULT_MAD101_BUNDLE;
          const legacyDrafts = isPlainObject(parsed.practiceDraftsByScope) ? parsed.practiceDraftsByScope : {};
          let separateDrafts = null;
          const resDrafts = safeGet(practiceDraftsKey);
          if (resDrafts.ok && resDrafts.value) {
            try {
              const parsedDrafts = JSON.parse(resDrafts.value);
              if (isPlainObject(parsedDrafts)) separateDrafts = parsedDrafts;
            } catch {
              separateDrafts = null;
            }
          }
          memoryWorkspace = {
            ...empty,
            ...parsed,
            selectedSubjectId: sel.subjectId,
            selectedModuleId: sel.moduleId,
            importedPackages,
            customModulesBySubject,
            studioDrafts,
            progressByScope: isPlainObject(parsed.progressByScope) ? parsed.progressByScope : empty.progressByScope,
            practiceDraftsByScope: separateDrafts !== null ? separateDrafts : legacyDrafts,
            preferences: isPlainObject(parsed.preferences) ? { ...empty.preferences, ...parsed.preferences } : empty.preferences
          };
          return memoryWorkspace;
        }
      } catch {
        setWarning('Dữ liệu V3 bị hỏng (JSON không hợp lệ). Hệ thống đã khởi tạo phiên làm việc sạch trong bộ nhớ.');
      }
    }

    const ws = createEmptyWorkspace();
    if (!isTestMode) {
      const resV2 = safeGet(PROGRESS_V2_KEY);
      const resV1 = !resV2.ok || !resV2.value ? safeGet(PROGRESS_KEY) : { ok: true, value: null };
      const rawStr = resV2.ok && resV2.value ? resV2.value : resV1.ok && resV1.value ? resV1.value : null;

      if (rawStr) {
        try {
          const parsedV2 = JSON.parse(rawStr);
          if (isPlainObject(parsedV2) && (parsedV2.schemaVersion === 1 || parsedV2.schemaVersion === 2)) {
            const migratedMad = migrateProgressToV2(parsedV2, DEFAULT_MAD101_BUNDLE);
            const madKey = makeScopeKey('MAD101', 'PT3');
            ws.progressByScope[madKey] = migratedMad;
            if (isPlainObject(migratedMad.preferences)) {
              ws.preferences = { ...ws.preferences, ...migratedMad.preferences };
            }

            // Migrate active session non-destructively if not already submitted
            const resDraft = safeGet(SESSION_KEY);
            if (resDraft.ok && resDraft.value) {
              try {
                const parsedDraft = JSON.parse(resDraft.value);
                const check = validateActiveSession(
                  parsedDraft,
                  DEFAULT_MAD101_BUNDLE.resolvedQuestionsById || DEFAULT_MAD101_BUNDLE.allQuestionsById,
                  DEFAULT_MAD101_BUNDLE
                );
                if (check.valid) {
                  const alreadySubmitted = migratedMad.examHistory.some(h => h.attemptId === parsedDraft.attemptId);
                  if (!alreadySubmitted) {
                    const tagged = {
                      ...parsedDraft,
                      subjectId: 'MAD101',
                      moduleId: 'PT3',
                      scopeKey: madKey
                    };
                    if (tagged.kind === 'exam') {
                      safeSet(activeExamKey, JSON.stringify(tagged));
                    } else if (tagged.kind === 'practice') {
                      ws.practiceDraftsByScope[madKey] = tagged;
                    }
                  }
                }
              } catch {
                // Ignore corrupt legacy draft without blocking progress migration
              }
            }

            ws.migration = { fromV2Done: true, migratedAt: Date.now() };
            safeSet(stateKey, JSON.stringify(ws));
          }
        } catch {
          // Ignore corrupt legacy progress
        }
      }
    }

    memoryWorkspace = ws;
    return memoryWorkspace;
  }

  function saveWorkspace(ws) {
    const serialized = JSON.stringify({ ...ws, practiceDraftsByScope: undefined });
    if (serialized === lastSavedWorkspaceJson && memoryWorkspace) {
      memoryWorkspace = ws;
      return true;
    }
    const ok = safeSet(stateKey, serialized);
    if (ok) {
      lastSavedWorkspaceJson = serialized;
      memoryWorkspace = ws;
      options.onWorkspaceSaved?.();
    }
    return ok;
  }

  // Keep the lightweight draft key and the main workspace in step on restore.
  function restoreWorkspace(ws) {
    const before = safeGet(practiceDraftsKey);
    if (!before.ok) return false;
    if (!safeSet(practiceDraftsKey, JSON.stringify(ws.practiceDraftsByScope || {}))) return false;
    if (saveWorkspace(ws)) return true;
    if (before.value === null) safeRemove(practiceDraftsKey);
    else safeSet(practiceDraftsKey, before.value);
    return false;
  }

  function savePracticeDrafts(drafts) {
    const nextDrafts = isPlainObject(drafts) ? drafts : {};
    const ok = safeSet(practiceDraftsKey, JSON.stringify(nextDrafts));
    if (ok && memoryWorkspace) {
      memoryWorkspace = { ...memoryWorkspace, practiceDraftsByScope: nextDrafts };
    }
    return ok;
  }

  function loadActiveExam(catalog) {
    if (memoryActiveExam !== undefined) return memoryActiveExam;
    const res = safeGet(activeExamKey);
    if (!res.ok || !res.value) {
      memoryActiveExam = null;
      return null;
    }
    try {
      const parsed = JSON.parse(res.value);
      const bundle = catalog.getBundleByScopeKey(parsed.scopeKey || makeScopeKey(parsed.subjectId || 'MAD101', parsed.moduleId || 'PT3')) || DEFAULT_MAD101_BUNDLE;
      const check = validateActiveSession(parsed, bundle.resolvedQuestionsById || bundle.allQuestionsById, bundle);
      if (!check.valid) {
        setWarning('Phiên thi dở không hợp lệ và đã được bỏ qua.');
        memoryActiveExam = null;
        return null;
      }
      memoryActiveExam = parsed;
      return parsed;
    } catch {
      memoryActiveExam = null;
      return null;
    }
  }

  function saveActiveExam(examSession) {
    memoryActiveExam = examSession;
    return safeSet(activeExamKey, JSON.stringify(examSession));
  }

  function clearActiveExam() {
    memoryActiveExam = null;
    safeRemove(activeExamKey);
  }

  function clearWorkspaceData() {
    memoryWorkspace = createEmptyWorkspace();
    memoryActiveExam = null;
    lastSavedWorkspaceJson = null;
    safeRemove(stateKey);
    safeRemove(activeExamKey);
    safeRemove(practiceDraftsKey);
    try { globalThis.sessionStorage?.removeItem(stateKey + '_restore'); } catch { /* session storage unavailable */ }
  }

  function loadLegacyFuflexHistory() {
    if (isTestMode) return [];
    const res = safeGet(LEGACY_FUFLEX_KEY);
    if (!res.ok || !res.value) return [];
    try {
      const parsed = JSON.parse(res.value);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(item => isPlainObject(item) && Array.isArray(item.details));
    } catch {
      return [];
    }
  }

  function getStorageStatus() {
    return status;
  }

  return {
    loadWorkspace,
    saveWorkspace,
    restoreWorkspace,
    savePracticeDrafts,
    loadActiveExam,
    saveActiveExam,
    clearActiveExam,
    clearWorkspaceData,
    loadLegacyFuflexHistory,
    getStorageStatus,
    isTestMode: () => isTestMode
  };
}
