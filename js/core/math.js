/**
 * Tiện ích render công thức toán bằng KaTeX auto-render.
 * An toàn khi KaTeX tải bất đồng bộ: yêu cầu CẢ window.katex VÀ window.renderMathInElement
 * sẵn sàng trước khi render và chỉ đánh dấu mathRendered='1' sau khi render thành công.
 */

const KATEX_DELIMITERS = [
  { left: '$$', right: '$$', display: true },
  { left: '$', right: '$', display: false }
];

const pendingRoots = new Set();
let listenerRegistered = false;
let retryTimer = null;
let retryAttempts = 0;

export function isKatexReady(win = typeof window !== 'undefined' ? window : null) {
  return Boolean(
    win &&
      win.katex &&
      typeof win.katex.render === 'function' &&
      typeof win.renderMathInElement === 'function'
  );
}

function stopRetryPoll() {
  if (retryTimer !== null && typeof clearInterval === 'function') {
    clearInterval(retryTimer);
    retryTimer = null;
  }
}

function flushPendingRoots() {
  if (!isKatexReady()) return;
  stopRetryPoll();
  const snapshot = [...pendingRoots];
  pendingRoots.clear();
  for (const root of snapshot) {
    if (root && root.isConnected !== false) {
      applyKatex(root);
    }
  }
}

function scheduleRetry() {
  if (typeof window === 'undefined') return;
  if (!listenerRegistered) {
    listenerRegistered = true;
    window.addEventListener('katex-ready', flushPendingRoots);
    window.addEventListener('load', flushPendingRoots, { once: true });
    window.addEventListener('DOMContentLoaded', flushPendingRoots, { once: true });
  }
  if (retryTimer === null && typeof setInterval === 'function') {
    retryAttempts = 0;
    retryTimer = setInterval(() => {
      retryAttempts++;
      if (isKatexReady()) {
        flushPendingRoots();
      } else if (retryAttempts >= 50) {
        stopRetryPoll();
      }
    }, 100);
  }
}

function renderSingleTarget(el) {
  if (!el || el.dataset?.mathRendered === '1') return;
  window.renderMathInElement(el, {
    delimiters: KATEX_DELIMITERS,
    throwOnError: false,
    strict: false,
    ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code']
  });
  if (el.dataset) {
    el.dataset.mathRendered = '1';
  }
}

function applyKatex(rootEl) {
  if (!rootEl) return;
  if (!isKatexReady()) {
    pendingRoots.add(rootEl);
    scheduleRetry();
    return;
  }

  try {
    if (rootEl.children && rootEl.children.length > 0) {
      for (const child of rootEl.children) {
        renderSingleTarget(child);
      }
    } else {
      renderSingleTarget(rootEl);
    }
  } catch (err) {
    console.warn('KaTeX render warning:', err);
  }
}

export function renderMathIn(rootEl) {
  if (!rootEl) return;
  applyKatex(rootEl);
}

export function notifyKatexLoaded() {
  flushPendingRoots();
}
