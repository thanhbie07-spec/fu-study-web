/**
 * FU Study V5.6 — PWA Installation & Offline Cache Manager
 */

export function createPwaManager({ onChange = () => {} } = {}) {
  const isBrowser = typeof window !== 'undefined' && typeof navigator !== 'undefined';
  const noSw = isBrowser && new URLSearchParams(window.location.search).get('noSw') === '1';

  let deferredPrompt = null;
  let registration = null;
  let state = {
    supported: isBrowser && 'serviceWorker' in navigator && !noSw,
    online: isBrowser ? navigator.onLine : true,
    installable: false,
    standalone: isBrowser
      ? Boolean(window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone)
      : false,
    swStatus: 'idle', // 'idle' | 'active' | 'updating' | 'unsupported' | 'error'
    cacheName: 'fu-study-shell-v73',
    cachedCount: 0,
    updateAvailable: false,
    updateDismissed: false,
    lastUpdatedAt: null
  };

  function emit() {
    onChange(getState());
  }

  function getState() {
    return { ...state };
  }

  function sendSwMessage(msg) {
    return new Promise(resolve => {
      const target = navigator?.serviceWorker?.controller || registration?.active;
      if (!target || typeof MessageChannel === 'undefined') {
        resolve(null);
        return;
      }
      const ch = new MessageChannel();
      const timer = setTimeout(() => resolve(null), msg.type === 'REFRESH_PWA_CACHE' ? 60000 : 2500);
      ch.port1.onmessage = e => {
        clearTimeout(timer);
        resolve(e.data || null);
      };
      target.postMessage(msg, [ch.port2]);
    });
  }

  async function refreshCacheInfo() {
    if (!state.supported) return getState();
    const info = await sendSwMessage({ type: 'GET_PWA_CACHE_INFO' });
    if (info) {
      state = {
        ...state,
        cacheName: info.cacheName || state.cacheName,
        cachedCount: Number(info.cachedCount) || 0,
        swStatus: 'active'
      };
      emit();
    }
    return getState();
  }

  async function register() {
    if (!isBrowser) return getState();

    window.addEventListener('online', () => {
      state = { ...state, online: true };
      emit();
    });
    window.addEventListener('offline', () => {
      state = { ...state, online: false };
      emit();
    });
    window.addEventListener('beforeinstallprompt', e => {
      e.preventDefault();
      deferredPrompt = e;
      state = { ...state, installable: true };
      emit();
    });
    window.addEventListener('appinstalled', () => {
      deferredPrompt = null;
      state = { ...state, installable: false, standalone: true };
      emit();
    });

    if (!state.supported) {
      state = { ...state, swStatus: 'unsupported' };
      emit();
      return getState();
    }

    try {
      registration = await navigator.serviceWorker.register('./sw.js', { scope: './' });
      const markUpdateReady = () => {
        state = { ...state, updateAvailable: true, updateDismissed: false };
        emit();
      };
      // Passive listener: never auto-reload another tab (e.g. an active exam tab) when SW updates.
      navigator.serviceWorker.addEventListener?.('controllerchange', () => {
        state = { ...state, updateAvailable: false, updateDismissed: false };
        refreshCacheInfo();
      });
      if (registration.waiting && navigator.serviceWorker.controller) {
        markUpdateReady();
      }
      registration.addEventListener?.('updatefound', () => {
        const installing = registration.installing;
        if (!installing) return;
        installing.addEventListener('statechange', () => {
          if (installing.state === 'installed' && navigator.serviceWorker.controller) {
            markUpdateReady();
          }
        });
      });
      state = { ...state, swStatus: 'active' };
      await refreshCacheInfo();
      emit();
    } catch {
      state = { ...state, swStatus: 'error' };
      emit();
    }
    return getState();
  }

  function applyUpdate() {
    if (!isBrowser) return false;
    const waiting = registration?.waiting;
    if (!waiting) {
      window.location.reload();
      return true;
    }
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (reloaded) return;
      reloaded = true;
      window.location.reload();
    });
    waiting.postMessage({ type: 'SKIP_WAITING' });
    return true;
  }

  function dismissUpdate() {
    state = { ...state, updateDismissed: true };
    emit();
  }

  async function promptInstall() {
    if (!deferredPrompt) return { ok: false, reason: 'not_installable' };
    deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    deferredPrompt = null;
    state = { ...state, installable: false };
    emit();
    return { ok: choice?.outcome === 'accepted', outcome: choice?.outcome || 'dismissed' };
  }

  async function refreshOfflineCache() {
    if (!state.supported) return { ok: false };
    state = { ...state, swStatus: 'updating' };
    emit();
    if (registration?.update) {
      try {
        await registration.update();
      } catch {
        // ignore network errors while offline
      }
    }
    const info = await sendSwMessage({ type: 'REFRESH_PWA_CACHE' }).catch(() => null);
    if (!info?.cachedCount) {
      state = { ...state, swStatus: 'refresh-failed' };
      emit();
      return { ok: false, state: getState() };
    }
    state = {
      ...state,
      swStatus: 'active',
      cachedCount: info ? Number(info.cachedCount) || state.cachedCount : state.cachedCount,
      lastUpdatedAt: Date.now()
    };
    emit();
    return { ok: true, state: getState() };
  }

  async function clearOfflineCache() {
    if (typeof caches !== 'undefined') {
      const keys = await caches.keys();
      await Promise.all(keys.filter(k => k.startsWith('fu-study-')).map(k => caches.delete(k)));
    }
    state = { ...state, cachedCount: 0, lastUpdatedAt: Date.now() };
    emit();
    return { ok: true };
  }

  return {
    register,
    getState,
    refreshCacheInfo,
    promptInstall,
    refreshOfflineCache,
    clearOfflineCache,
    applyUpdate,
    dismissUpdate
  };
}
