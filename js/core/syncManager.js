/**
 * FU Study V6.0 — Accounts, Lossless Multi-Device Merge Engine & Encrypted Portable Sync.
 * Zero external dependencies: uses standard WebCrypto (PBKDF2 + AES-GCM-256) and fetch.
 */

export const SYNC_AUTH_KEY = 'fu_study_v6_auth';
export const TEST_SYNC_AUTH_KEY = 'fu_study_test_v6_auth';

function isPlainObject(v) {
  return Boolean(v) && typeof v === 'object' && !Array.isArray(v);
}

function unionById(localArr = [], remoteArr = [], idField = 'id', tsField = 'updatedAt', tombstones = {}) {
  const map = new Map();
  const pick = item => {
    if (!item) return;
    const id = String(item[idField] ?? '');
    if (!id) return;
    const delTs = Number(tombstones?.[id]) || 0;
    const itemTs = Number(item[tsField] ?? item.submittedAt ?? item.createdAt ?? 0) || 0;
    if (delTs > itemTs) return;

    const existing = map.get(id);
    if (!existing) {
      map.set(id, item);
      return;
    }
    const existTs = Number(existing[tsField] ?? existing.submittedAt ?? existing.createdAt ?? 0) || 0;
    const existVer = Number(existing.version ?? existing.bankVersion ?? 0) || 0;
    const itemVer = Number(item.version ?? item.bankVersion ?? 0) || 0;
    if (itemTs > existTs || (itemTs === existTs && itemVer > existVer)) {
      map.set(id, item);
    }
  };
  for (const x of localArr || []) pick(x);
  for (const x of remoteArr || []) pick(x);
  return [...map.values()];
}

function mergeLatestMap(localMap = {}, remoteMap = {}, preferNote = false) {
  const out = {};
  const keys = new Set([...Object.keys(localMap || {}), ...Object.keys(remoteMap || {})]);
  for (const k of keys) {
    const a = localMap?.[k];
    const b = remoteMap?.[k];
    if (!a) { out[k] = b; continue; }
    if (!b) { out[k] = a; continue; }
    const ta = Number(a.updatedAt) || 0;
    const tb = Number(b.updatedAt) || 0;
    // Equal-time notes converge in either order. Empty text records deletion.
    if (preferNote && ta === tb) {
      out[k] = String(b.text ?? '') < String(a.text ?? '') ? b : a;
    } else {
      out[k] = tb > ta ? b : a;
    }
  }
  return out;
}

function mergeAttemptErrorCauses(localMap = {}, remoteMap = {}) {
  const out = {};
  const attIds = new Set([...Object.keys(localMap || {}), ...Object.keys(remoteMap || {})]);
  for (const attId of attIds) {
    const la = isPlainObject(localMap?.[attId]) ? localMap[attId] : {};
    const rb = isPlainObject(remoteMap?.[attId]) ? remoteMap[attId] : {};
    const qOut = {};
    for (const qId of new Set([...Object.keys(la), ...Object.keys(rb)])) {
      const ea = la[qId];
      const eb = rb[qId];
      if (!ea) { qOut[qId] = eb; continue; }
      if (!eb) { qOut[qId] = ea; continue; }
      const ta = Number(ea.updatedAt) || 0;
      const tb = Number(eb.updatedAt) || 0;
      if (tb > ta) qOut[qId] = eb;
      else if (ta > tb) qOut[qId] = ea;
      else qOut[qId] = String(eb.cause || '') > String(ea.cause || '') ? eb : ea;
    }
    if (Object.keys(qOut).length > 0) out[attId] = qOut;
  }
  return out;
}

function mergeTombstones(a = {}, b = {}) {
  const out = {};
  const groups = new Set([...Object.keys(a || {}), ...Object.keys(b || {})]);
  for (const g of groups) {
    const ga = a?.[g] || {};
    const gb = b?.[g] || {};
    const mergedGroup = {};
    for (const k of new Set([...Object.keys(ga), ...Object.keys(gb)])) {
      mergedGroup[k] = Math.max(Number(ga[k]) || 0, Number(gb[k]) || 0);
    }
    out[g] = mergedGroup;
  }
  return out;
}

/**
 * Deterministic, commutative, idempotent merge for a single scope's progress.
 */
export function mergeScopeProgress(localProg = {}, remoteProg = {}) {
  const a = isPlainObject(localProg) ? localProg : {};
  const b = isPlainObject(remoteProg) ? remoteProg : {};
  const tombstones = mergeTombstones(a.tombstones, b.tombstones);

  // examHistory & practiceSessions: union by attemptId, newest first
  const examHistory = unionById(a.examHistory, b.examHistory, 'attemptId', 'submittedAt')
    .sort((x, y) => (Number(y.submittedAt) || 0) - (Number(x.submittedAt) || 0));
  const practiceSessions = unionById(a.practiceSessions, b.practiceSessions, 'attemptId', 'submittedAt')
    .sort((x, y) => (Number(y.submittedAt) || 0) - (Number(x.submittedAt) || 0));

  // examLatest & practiceLatest: LWW by updatedAt
  const examLatest = mergeLatestMap(a.examLatest, b.examLatest);
  const practiceLatest = mergeLatestMap(a.practiceLatest, b.practiceLatest);

  // mistakeBook: max wrongCount, latest status/lastAttemptAt
  const mistakeBook = {};
  for (const k of new Set([...Object.keys(a.mistakeBook || {}), ...Object.keys(b.mistakeBook || {})])) {
    const ma = a.mistakeBook?.[k];
    const mb = b.mistakeBook?.[k];
    if (!ma) { mistakeBook[k] = mb; continue; }
    if (!mb) { mistakeBook[k] = ma; continue; }
    const winner = (Number(mb.lastAttemptAt) || 0) > (Number(ma.lastAttemptAt) || 0) ? mb : ma;
    mistakeBook[k] = {
      ...winner,
      wrongCount: Math.max(Number(ma.wrongCount) || 0, Number(mb.wrongCount) || 0),
      fixCount: Math.max(Number(ma.fixCount) || 0, Number(mb.fixCount) || 0)
    };
  }

  // flashcards (SRS): LWW by lastReviewedAt
  const flashcards = {};
  for (const k of new Set([...Object.keys(a.flashcards || {}), ...Object.keys(b.flashcards || {})])) {
    const fa = a.flashcards?.[k];
    const fb = b.flashcards?.[k];
    if (!fa) { flashcards[k] = fb; continue; }
    if (!fb) { flashcards[k] = fa; continue; }
    const ta = Number(fa.lastReviewedAt) || 0;
    const tb = Number(fb.lastReviewedAt) || 0;
    // Review and favorite are independent edits. Resolve concurrent reviews by stable field order.
    const rank = card => JSON.stringify(Object.keys(card).sort()
      .filter(k => k !== 'favorite' && k !== 'favoriteUpdatedAt').map(k => [k, card[k]]));
    const winner = tb > ta || (tb === ta && rank(fb) > rank(fa)) ? fb : fa;
    const left = Number(fa.favoriteUpdatedAt) || 0;
    const right = Number(fb.favoriteUpdatedAt) || 0;
    flashcards[k] = {
      ...winner,
      ...(Math.max(left, right) ? { favoriteUpdatedAt: Math.max(left, right) } : {}),
      favorite: Boolean(left === right ? fa.favorite || fb.favorite : left > right ? fa.favorite : fb.favorite)
    };
  }

  // learnedLessons: union respecting tombstones
  const learnedLessons = {};
  const lessonDel = tombstones.learnedLessons || {};
  for (const k of new Set([...Object.keys(a.learnedLessons || {}), ...Object.keys(b.learnedLessons || {})])) {
    const la = a.learnedLessons?.[k];
    const lb = b.learnedLessons?.[k];
    const ts = Math.max(Number(la?.learnedAt) || 0, Number(lb?.learnedAt) || 0);
    if ((Number(lessonDel[k]) || 0) > ts) continue;
    learnedLessons[k] = { learnedAt: ts || Date.now() };
  }

  // starred: union respecting tombstones
  const starred = {};
  const starTimes = mergeTombstones({ times: a.starTimes }, { times: b.starTimes }).times;
  const starDel = tombstones.starred || {};
  for (const k of new Set([...Object.keys(a.starred || {}), ...Object.keys(b.starred || {})])) {
    const va = a.starred?.[k];
    const vb = b.starred?.[k];
    if (!va && !vb) continue;
    const ts = Math.max(
      starTimes[k] || 0,
      typeof va === 'object' ? Number(va.updatedAt) || 1 : 1,
      typeof vb === 'object' ? Number(vb.updatedAt) || 1 : 1
    );
    if ((Number(starDel[k]) || 0) >= ts) continue;
    starred[k] = true;
  }

  // activityLog: max per metric per day
  const activityLog = {};
  for (const day of new Set([...Object.keys(a.activityLog || {}), ...Object.keys(b.activityLog || {})])) {
    const da = a.activityLog?.[day] || {};
    const db = b.activityLog?.[day] || {};
    const mergedDay = {};
    for (const metric of new Set([...Object.keys(da), ...Object.keys(db)])) {
      mergedDay[metric] = Math.max(Number(da[metric]) || 0, Number(db[metric]) || 0);
    }
    activityLog[day] = mergedDay;
  }

  // dailyChecklist: boolean OR per task per day
  const dailyChecklist = {};
  for (const day of new Set([...Object.keys(a.dailyChecklist || {}), ...Object.keys(b.dailyChecklist || {})])) {
    const ca = a.dailyChecklist?.[day] || {};
    const cb = b.dailyChecklist?.[day] || {};
    const merged = {};
    for (const tid of new Set([...Object.keys(ca), ...Object.keys(cb)])) {
      merged[tid] = Boolean(ca[tid] || cb[tid]);
    }
    dailyChecklist[day] = merged;
  }

  const savedCustomExams = unionById(a.savedCustomExams, b.savedCustomExams, 'id', 'updatedAt', tombstones.savedCustomExams);
  const examTemplates = unionById(a.examTemplates, b.examTemplates, 'id', 'updatedAt', tombstones.examTemplates);

  const planTsA = Number(a.studyPlan?.updatedAt) || 0;
  const planTsB = Number(b.studyPlan?.updatedAt) || 0;
  const studyPlan = planTsB > planTsA ? { ...(a.studyPlan || {}), ...(b.studyPlan || {}) } : { ...(b.studyPlan || {}), ...(a.studyPlan || {}) };

  const recentDraws = unionById(
    (a.recentDraws || []).map((d, i) => ({ ...d, _k: d.attemptId || `${d.createdAt}_${i}` })),
    (b.recentDraws || []).map((d, i) => ({ ...d, _k: d.attemptId || `${d.createdAt}_${i}` })),
    '_k',
    'createdAt'
  )
    .sort((x, y) => (Number(y.createdAt) || 0) - (Number(x.createdAt) || 0))
    .slice(0, 3)
    .map(({ _k, ...rest }) => rest);

  return {
    ...a,
    ...b,
    schemaVersion: 2,
    examHistory,
    practiceSessions,
    questionNotes: mergeLatestMap(a.questionNotes, b.questionNotes, true),
    attemptErrorCauses: mergeAttemptErrorCauses(a.attemptErrorCauses, b.attemptErrorCauses),
    examLatest,
    practiceLatest,
    mistakeBook,
    flashcards,
    learnedLessons,
    starred,
    starTimes,
    activityLog,
    dailyChecklist,
    savedCustomExams,
    examTemplates,
    studyPlan,
    recentDraws,
    tombstones
  };
}

/**
 * Deterministic, commutative, idempotent workspace-level merge.
 */
export function mergeWorkspaces(localWs = {}, remoteWs = {}) {
  const a = isPlainObject(localWs) ? localWs : {};
  const b = isPlainObject(remoteWs) ? remoteWs : {};
  const tombstones = mergeTombstones(a.tombstones, b.tombstones);

  const importedPackages = unionById(
    (a.importedPackages || []).map(p => ({ ...p, _sid: p?.subject?.id, _ts: Number(p?.updatedAt) || 0, version: p?.subject?.version })),
    (b.importedPackages || []).map(p => ({ ...p, _sid: p?.subject?.id, _ts: Number(p?.updatedAt) || 0, version: p?.subject?.version })),
    '_sid',
    '_ts',
    tombstones.importedPackages
  ).map(({ _sid, _ts, version, ...rest }) => rest);

  const customModulesBySubject = {};
  const subKeys = new Set([
    ...Object.keys(a.customModulesBySubject || {}),
    ...Object.keys(b.customModulesBySubject || {})
  ]);
  for (const sid of subKeys) {
    customModulesBySubject[sid] = unionById(
      a.customModulesBySubject?.[sid] || [],
      b.customModulesBySubject?.[sid] || [],
      'id',
      'bankVersion'
    );
  }

  const studioDrafts = {};
  for (const dk of new Set([...Object.keys(a.studioDrafts || {}), ...Object.keys(b.studioDrafts || {})])) {
    const da = a.studioDrafts?.[dk];
    const db = b.studioDrafts?.[dk];
    if (!da) { studioDrafts[dk] = db; continue; }
    if (!db) { studioDrafts[dk] = da; continue; }
    studioDrafts[dk] = (Number(db.updatedAt) || 0) > (Number(da.updatedAt) || 0) ? db : da;
  }

  const progressByScope = {};
  const scopeKeys = new Set([
    ...Object.keys(a.progressByScope || {}),
    ...Object.keys(b.progressByScope || {})
  ]);
  for (const sk of scopeKeys) {
    progressByScope[sk] = mergeScopeProgress(a.progressByScope?.[sk], b.progressByScope?.[sk]);
  }

  const prefA = a.preferences || {};
  const prefB = b.preferences || {};
  const preferences = (Number(prefB.updatedAt) || 0) > (Number(prefA.updatedAt) || 0)
    ? { ...prefA, ...prefB }
    : { ...prefB, ...prefA };

  return {
    ...a,
    schemaVersion: 3,
    selectedSubjectId: a.selectedSubjectId || b.selectedSubjectId || 'MAD101',
    selectedModuleId: a.selectedModuleId || b.selectedModuleId || 'PT3',
    preferences,
    importedPackages,
    customModulesBySubject,
    studioDrafts,
    progressByScope,
    bankGeneratorConfigByScope: {
      ...(b.bankGeneratorConfigByScope || {}),
      ...(a.bankGeneratorConfigByScope || {})
    },
    practiceDraftsByScope: a.practiceDraftsByScope || {},
    tombstones
  };
}

function bytesToBase64(bytes) {
  if (typeof Buffer !== 'undefined') return Buffer.from(bytes).toString('base64');
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function base64ToBytes(b64) {
  if (typeof Buffer !== 'undefined') return new Uint8Array(Buffer.from(b64, 'base64'));
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function deriveAesKey(passphrase, saltBytes) {
  const subtle = globalThis.crypto.subtle;
  const enc = new TextEncoder();
  const baseKey = await subtle.importKey('raw', enc.encode(passphrase), 'PBKDF2', false, ['deriveKey']);
  return subtle.deriveKey(
    { name: 'PBKDF2', salt: saltBytes, iterations: 100000, hash: 'SHA-256' },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

/**
 * Export a portable device-to-device sync snapshot (optionally encrypted with AES-GCM-256).
 */
export async function exportPortableSyncPackage(workspace, { passphrase = '' } = {}) {
  const cleanWs = { ...workspace, practiceDraftsByScope: {} };
  const jsonStr = JSON.stringify(cleanWs);
  if (!passphrase) {
    return JSON.stringify({
      format: 'fu-study-sync-package',
      schemaVersion: 6,
      encrypted: false,
      exportedAt: new Date().toISOString(),
      workspace: cleanWs
    }, null, 2);
  }
  const salt = globalThis.crypto.getRandomValues(new Uint8Array(16));
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveAesKey(passphrase, salt);
  const cipher = new Uint8Array(await globalThis.crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    new TextEncoder().encode(jsonStr)
  ));
  return JSON.stringify({
    format: 'fu-study-sync-package',
    schemaVersion: 6,
    encrypted: true,
    exportedAt: new Date().toISOString(),
    salt: bytesToBase64(salt),
    iv: bytesToBase64(iv),
    ciphertext: bytesToBase64(cipher)
  }, null, 2);
}

export async function importPortableSyncPackage(rawText, { passphrase = '' } = {}) {
  let parsed;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { ok: false, error: 'Gói đồng bộ không phải JSON hợp lệ.' };
  }
  if (parsed?.format !== 'fu-study-sync-package' || parsed?.schemaVersion !== 6) {
    return { ok: false, error: 'Định dạng gói đồng bộ không được hỗ trợ.' };
  }
  if (!parsed.encrypted) {
    if (!isPlainObject(parsed.workspace)) return { ok: false, error: 'Thiếu dữ liệu workspace trong gói đồng bộ.' };
    return { ok: true, workspace: parsed.workspace, exportedAt: parsed.exportedAt };
  }
  if (!passphrase) {
    return { ok: false, error: 'Gói đồng bộ này được mã hóa. Vui lòng nhập mật khẩu giải mã.' };
  }
  try {
    const salt = base64ToBytes(parsed.salt);
    const iv = base64ToBytes(parsed.iv);
    const ciphertext = base64ToBytes(parsed.ciphertext);
    const key = await deriveAesKey(passphrase, salt);
    const plainBuf = await globalThis.crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ciphertext);
    const ws = JSON.parse(new TextDecoder().decode(plainBuf));
    return { ok: true, workspace: ws, exportedAt: parsed.exportedAt };
  } catch {
    return { ok: false, error: 'Sai mật khẩu giải mã hoặc dữ liệu gói đồng bộ bị hỏng.' };
  }
}

export function createSyncManager({
  storageBackend = null,
  testMode = false,
  fetchFn = null,
  getWorkspace = () => ({}),
  applyMergedWorkspace = () => {},
  onStateChange = () => {}
} = {}) {
  const authKey = testMode ? TEST_SYNC_AUTH_KEY : SYNC_AUTH_KEY;
  const resolvedStorage = storageBackend || (typeof globalThis !== 'undefined' ? globalThis.localStorage : null);
  const resolvedFetch = fetchFn || (typeof globalThis !== 'undefined' ? globalThis.fetch?.bind(globalThis) : null);

  function readAuth() {
    try {
      const raw = resolvedStorage?.getItem(authKey);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }
  function writeAuth(data) {
    try {
      if (!data) resolvedStorage?.removeItem(authKey);
      else resolvedStorage?.setItem(authKey, JSON.stringify(data));
    } catch {
      // ignore quota errors
    }
  }

  const saved = readAuth();
  const deviceId = saved?.deviceId || `dev_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  let state = {
    serverUrl: saved?.serverUrl || '',
    token: saved?.token || null,
    user: saved?.user || null,
    deviceId,
    deviceName: saved?.deviceName || 'Trình duyệt hiện tại',
    autoSync: saved?.autoSync !== false,
    syncRevision: saved?.syncRevision || 0,
    lastSyncedAt: saved?.lastSyncedAt || null,
    pendingSync: Boolean(saved?.pendingSync),
    status: saved?.token ? 'idle' : 'signed_out', // 'signed_out' | 'idle' | 'syncing' | 'synced' | 'offline_queued' | 'error'
    lastError: null,
    devices: saved?.devices || []
  };

  let debounceTimer = null;
  let activeSync = null;
  let generation = 0;
  let edits = 0;
  function invalidateSync() {
    generation++;
    clearTimeout(debounceTimer);
    activeSync = null;
  }

  function endLocalSession() {
    invalidateSync();
    state = {
      ...state, token: null, user: null, devices: [], syncRevision: 0,
      pendingSync: false, lastSyncedAt: null, status: 'signed_out', lastError: null
    };
  }

  function persistAndEmit() {
    writeAuth({
      serverUrl: state.serverUrl,
      token: state.token,
      user: state.user,
      deviceId: state.deviceId,
      deviceName: state.deviceName,
      autoSync: state.autoSync,
      syncRevision: state.syncRevision,
      lastSyncedAt: state.lastSyncedAt,
      pendingSync: state.pendingSync,
      devices: state.devices
    });
    onStateChange(getState());
  }

  function getState() {
    return { ...state };
  }

  function apiBase(overrideUrl = null) {
    const raw = (overrideUrl ?? state.serverUrl ?? '').trim().replace(/\/+$/, '');
    if (!raw) return '/study/api';
    return raw.endsWith('/study/api') ? raw : `${raw}/study/api`;
  }

  async function apiRequest(path, { method = 'GET', body = null, token = state.token, serverUrl = null } = {}) {
    if (!resolvedFetch) throw new Error('Không hỗ trợ fetch trong môi trường này.');
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers.Authorization = `Bearer ${token}`;
    const res = await resolvedFetch(`${apiBase(serverUrl)}${path}`, {
      method,
      headers,
      body: body !== null ? JSON.stringify(body) : undefined
    });
    const data = await res.json().catch(() => null);
    if (!isPlainObject(data)) throw new Error('Phản hồi không hợp lệ. Kiểm tra địa chỉ máy chủ đồng bộ.');
    if (data.ok === false && res.ok) throw new Error(data.error || 'Máy chủ từ chối đồng bộ.');
    if (!res.ok) {
      throw new Error(data.error || `Lỗi máy chủ (${res.status}).`);
    }
    return data;
  }

  async function register({ username, displayName, password, deviceName, serverUrl = '' }) {
    endLocalSession();
    const session = generation;
    state = { ...state, status: 'syncing', lastError: null, serverUrl: serverUrl.trim(), deviceName: deviceName?.trim() || state.deviceName };
    persistAndEmit();
    try {
      const data = await apiRequest('/auth/register', {
        method: 'POST',
        token: null,
        serverUrl: state.serverUrl,
        body: {
          username: String(username || '').trim(),
          displayName: String(displayName || username || '').trim(),
          password: String(password || ''),
          deviceId: state.deviceId,
          deviceName: state.deviceName
        }
      });
      if (session !== generation) return { ok: false, cancelled: true };
      if (!data.token || !data.user) throw new Error('Máy chủ chưa xác nhận phiên đăng nhập.');
      state = {
        ...state,
        token: data.token,
        user: data.user,
        devices: data.devices || [],
        status: 'idle',
        lastError: null
      };
      persistAndEmit();
      await syncNow();
      if (session !== generation) return { ok: false, cancelled: true };
      return { ok: true, user: data.user };
    } catch (err) {
      if (session !== generation) return { ok: false, cancelled: true };
      state = { ...state, status: 'error', lastError: err.message };
      persistAndEmit();
      return { ok: false, error: err.message };
    }
  }

  async function login({ username, password, deviceName, serverUrl = '', mergeLocal = true }) {
    endLocalSession();
    const session = generation;
    state = { ...state, status: 'syncing', lastError: null, serverUrl: serverUrl.trim(), deviceName: deviceName?.trim() || state.deviceName };
    persistAndEmit();
    try {
      const data = await apiRequest('/auth/login', {
        method: 'POST',
        token: null,
        serverUrl: state.serverUrl,
        body: {
          username: String(username || '').trim(),
          password: String(password || ''),
          deviceId: state.deviceId,
          deviceName: state.deviceName
        }
      });
      if (session !== generation) return { ok: false, cancelled: true };
      if (!data.token || !data.user) throw new Error('Máy chủ chưa xác nhận phiên đăng nhập.');
      state = {
        ...state,
        token: data.token,
        user: data.user,
        devices: data.devices || [],
        status: 'idle',
        lastError: null
      };
      persistAndEmit();
      if (mergeLocal) await syncNow();
      if (session !== generation) return { ok: false, cancelled: true };
      return { ok: true, user: data.user };
    } catch (err) {
      if (session !== generation) return { ok: false, cancelled: true };
      state = { ...state, status: 'error', lastError: err.message };
      persistAndEmit();
      return { ok: false, error: err.message };
    }
  }

  async function logout() {
    const {token, serverUrl} = state;
    endLocalSession();
    persistAndEmit();
    if (token) {
      try {
        await apiRequest('/auth/logout', { method: 'POST', token, serverUrl });
      } catch {
        // Stay signed out locally even while offline.
      }
    }
    return { ok: true };
  }

  function syncNow() {
    if (activeSync) return activeSync;
    clearTimeout(debounceTimer);
    const session = generation;
    const run = runSync(session).finally(() => {
      if (activeSync === run) activeSync = null;
    });
    activeSync = run;
    return run;
  }

  async function runSync(session) {
    if (!state.token) return { ok: false, error: 'Chưa đăng nhập tài khoản.' };
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      state = { ...state, pendingSync: true, status: 'offline_queued', lastError: null };
      persistAndEmit();
      return { ok: false, offline: true };
    }
    state = { ...state, status: 'syncing', lastError: null };
    persistAndEmit();
    try {
      const pulled = await apiRequest('/sync/pull', { method: 'GET' });
      if (session !== generation) return { ok: false, cancelled: true };
      const revision = edits;
      const localWs = getWorkspace();
      const merged = pulled.workspace ? mergeWorkspaces(localWs, pulled.workspace) : localWs;
      const cleanForPush = { ...merged, practiceDraftsByScope: {} };
      const pushed = await apiRequest('/sync/push', {
        method: 'POST',
        body: {
          workspace: cleanForPush,
          deviceId: state.deviceId,
          deviceName: state.deviceName,
          baseRevision: pulled.syncRevision || 0
        }
      });
      if (session !== generation) return { ok: false, cancelled: true };
      const changed = edits !== revision;
      // Avoid replacing edits made while the server was processing the push.
      if (changed) {
        if (state.autoSync) scheduleSync();
      } else {
        const applied = applyMergedWorkspace(pushed.workspace ? mergeWorkspaces(getWorkspace(), pushed.workspace) : merged);
        if (applied?.ok === false) throw new Error('Không lưu được dữ liệu đồng bộ trên thiết bị.');
      }
      state = {
        ...state,
        syncRevision: pushed.syncRevision || pulled.syncRevision || state.syncRevision,
        lastSyncedAt: Date.now(),
        pendingSync: changed,
        status: changed ? 'idle' : 'synced',
        lastError: null,
        devices: pushed.devices || pulled.devices || state.devices
      };
      persistAndEmit();
      return { ok: true, syncRevision: state.syncRevision };
    } catch (err) {
      if (session !== generation) return { ok: false, cancelled: true };
      state = { ...state, pendingSync: true, status: 'error', lastError: err.message };
      persistAndEmit();
      return { ok: false, error: err.message };
    }
  }

  function scheduleSync() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      if (state.token && state.autoSync && state.pendingSync) syncNow();
    }, 1500);
  }

  function markDirty() {
    if (!state.token) return;
    edits++;
    state = { ...state, pendingSync: true };
    persistAndEmit();
    if (state.autoSync) scheduleSync();
  }

  function updateSettings({ deviceName, autoSync, serverUrl } = {}) {
    if (serverUrl !== undefined && apiBase(String(serverUrl)) !== apiBase()) endLocalSession();
    state = {
      ...state,
      ...(deviceName !== undefined ? { deviceName: String(deviceName).trim() || state.deviceName } : {}),
      ...(autoSync !== undefined ? { autoSync: Boolean(autoSync) } : {}),
      ...(serverUrl !== undefined ? { serverUrl: String(serverUrl).trim() } : {})
    };
    persistAndEmit();
    if (state.autoSync && state.pendingSync) scheduleSync();
  }

  if (state.token && state.autoSync && state.pendingSync) scheduleSync();
  if (typeof window !== 'undefined') {
    window.addEventListener('online', () => {
      if (state.token && state.autoSync && state.pendingSync) syncNow();
    });
  }

  return {
    getState,
    register,
    login,
    logout,
    syncNow,
    markDirty,
    updateSettings
  };
}
