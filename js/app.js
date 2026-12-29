import { createAppController } from './core/appController.js';
import { computeRemainingSeconds } from './core/engine.js';
import { createPwaManager } from './core/pwa.js';
import { createWorkspaceStorage } from './core/storage.js';
import { createSyncManager } from './core/syncManager.js';
import { EXAM_WARNING_SECONDS, formatMmSs, syncExamTimersInDom } from './core/timerSync.js';
import { renderAnalyticsView } from './views/analyticsView.js';
import { renderFlashcardsView } from './views/flashcardsView.js';
import { renderHomeView } from './views/homeView.js';
import { renderLabView } from './views/labView.js';
import { renderLearnView } from './views/learnView.js';
import { renderMistakesView } from './views/mistakesView.js';
import { renderPlannerView } from './views/plannerView.js';
import {
  renderActiveSessionView,
  renderExamHubView,
  renderExamResultView,
  renderPracticeHubView,
  renderPracticeSummaryView
} from './views/practiceExamView.js';
import { renderSettingsView } from './views/settingsView.js';
import { renderStudioView } from './views/studioView.js';
import { renderSubjectsView } from './views/subjectsView.js';

const isTestMode = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('testMode') === '1';
let applyingSync = false;
const storage = createWorkspaceStorage(undefined, {
  testMode: isTestMode,
  onWorkspaceSaved() {
    if (!applyingSync) syncManager?.markDirty();
  }
});
let pwaManager = null;
let syncManager = null;

function showToast(message) {
  const el = document.getElementById('app-toast');
  if (!el) return;
  el.textContent = message;
  el.classList.remove('is-hidden');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.add('is-hidden'), 3000);
}

let modalReturnFocus = null;

function closeModal() {
  const modal = document.getElementById('app-modal');
  if (!modal) return;
  modal.classList.add('is-hidden');
  if (modalReturnFocus && modalReturnFocus.isConnected && typeof modalReturnFocus.focus === 'function') {
    modalReturnFocus.focus();
  }
  modalReturnFocus = null;
}

function isModalOpen() {
  const modal = document.getElementById('app-modal');
  return Boolean(modal && !modal.classList.contains('is-hidden'));
}

function openModal({ title, html, buttons }) {
  const modal = document.getElementById('app-modal');
  const titleEl = document.getElementById('modal-title');
  const bodyEl = document.getElementById('modal-body');
  const actionsEl = document.getElementById('modal-actions');
  if (!modal || !titleEl || !bodyEl || !actionsEl) return;

  modalReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  titleEl.textContent = title;
  bodyEl.innerHTML = html;
  actionsEl.innerHTML = '';

  for (const b of buttons) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `btn btn-sm ${b.cls || 'btn-outline'}`;
    btn.textContent = b.label;
    btn.addEventListener('click', () => {
      closeModal();
      if (b.onClick) b.onClick();
    });
    actionsEl.appendChild(btn);
  }

  modal.classList.remove('is-hidden');
  actionsEl.querySelector('button')?.focus();
}

function updateTimerTick(remSeconds) {
  syncExamTimersInDom(document, remSeconds);
}

function syncClockOnResume() {
  if (!controller) return;
  if (controller.checkExpiryNow()) return;
  const timed =
    controller.state.activeExam && controller.state.activeExam.kind === 'exam'
      ? controller.state.activeExam
      : controller.state.activeSession && Number.isFinite(controller.state.activeSession.expiresAt)
        ? controller.state.activeSession
        : null;
  if (timed) {
    updateTimerTick(computeRemainingSeconds(timed, Date.now()));
  }
}

function updateSubjectSwitcherUI(state, bundle) {
  const subjects = state.catalog.getSubjects();
  const subSelect = document.getElementById('sidebar-subject-select');
  const modSelect = document.getElementById('sidebar-module-select');
  const mobSelect = document.getElementById('mobile-subject-select');

  const subOptionsHtml = subjects
    .map(s => `<option value="${s.id}" ${s.id === bundle.subjectId ? 'selected' : ''}>${s.code} — ${s.name}</option>`)
    .join('');

  if (subSelect) subSelect.innerHTML = subOptionsHtml;
  if (mobSelect) mobSelect.innerHTML = subOptionsHtml;

  const activeSub = state.catalog.getSubject(bundle.subjectId);
  const mobModSelect = document.getElementById('mobile-module-select');
  if (activeSub) {
    const hasMulti = activeSub.modules.length > 1;
    const modOptsHtml = hasMulti
      ? activeSub.modules
          .map(m => `<option value="${m.moduleId}" ${m.moduleId === bundle.moduleId ? 'selected' : ''}>${m.moduleCode} — ${m.moduleName}</option>`)
          .join('')
      : '';
    for (const sel of [modSelect, mobModSelect]) {
      if (!sel) continue;
      if (hasMulti) {
        sel.classList.remove('is-hidden');
        sel.innerHTML = modOptsHtml;
      } else {
        sel.classList.add('is-hidden');
        sel.innerHTML = '';
      }
    }
  }
}

let sessionMenuExpanded = false;
const shortLabels = {
  subjects: 'Môn học', home: 'Trang chủ', learn: 'Lý thuyết', flashcards: 'Thẻ ôn',
  lab: 'Mô phỏng', practice: 'Luyện tập', exam: 'Thi thử', mistakes: 'Câu sai',
  planner: 'Lịch học', analytics: 'Thống kê', settings: 'Cài đặt'
};

function updateHeaderUI(state, bundle) {
  const theme = state.workspace.preferences?.theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', theme);
  document.title = `FU Study — ${bundle.subjectCode} · ${bundle.moduleCode}`;

  const brandSub = document.getElementById('brand-sub-label');
  if (brandSub) brandSub.textContent = `${bundle.subjectCode} · ${bundle.moduleCode}`;
  const mobSub = document.getElementById('mobile-brand-sub');
  if (mobSub) mobSub.textContent = `${bundle.subjectCode} · ${bundle.moduleCode}`;
  const sideFooter = document.getElementById('sidebar-footer-subject');
  if (sideFooter) sideFooter.textContent = `${bundle.subjectCode} · ${bundle.moduleCode}`;
  const appFooter = document.querySelector('.app-footer');
  if (appFooter) {
    const bankCount = (bundle.bankQuestions || bundle.allQuestions || []).length;
    appFooter.textContent = `FU Study — ${bundle.subjectCode} · ${bundle.moduleCode} (${bankCount} câu hỏi). Dữ liệu lưu cục bộ trên trình duyệt.`;
  }

  const emptyLibrary = bundle.subjectId === 'LIBRARY';
  document.body.classList.toggle('empty-library',emptyLibrary);
  if(emptyLibrary){
    document.title='FU Study — Thư viện môn học';
    if(brandSub) brandSub.textContent='Thư viện';
    if(mobSub) mobSub.textContent='FU Study';
    if(sideFooter) sideFooter.textContent='Thư viện cá nhân';
    if(appFooter) appFooter.textContent='FU Study · Dữ liệu học tập được lưu trên trình duyệt này.';
  }
  const themeBtn = document.getElementById('btn-theme-toggle');
  if (themeBtn) {
    themeBtn.textContent = theme === 'dark' ? '☀ Giao diện sáng' : '☾ Giao diện tối';
    themeBtn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối');
  }

  const layout = document.getElementById('v2-layout');
  if (layout) {
    layout.classList.toggle('exam-focus-mode', state.subView === 'active_session' && Boolean(state.activeSession));
  }

  const sidebar = document.getElementById('desktop-sidebar');
  if (sidebar) {
    const inSession = layout?.classList.contains('exam-focus-mode');
    if (!inSession) sessionMenuExpanded = false;
    const compact = inSession ? !sessionMenuExpanded : Boolean(state.workspace.preferences?.sidebarCollapsed);
    sidebar.classList.toggle('collapsed', compact);
    const toggle = document.getElementById('btn-sidebar-collapse');
    toggle.textContent = compact ? '☰ Mở' : '«';
    toggle.title = compact ? 'Mở rộng menu' : 'Thu gọn menu';
    toggle.setAttribute('aria-label', toggle.title);
    toggle.setAttribute('aria-expanded', String(!compact));
    sidebar.querySelectorAll('.side-link').forEach(btn => {
      const label = btn.querySelector('.side-label').textContent.trim();
      btn.dataset.shortLabel = shortLabels[btn.dataset.nav] || label;
      btn.setAttribute('aria-label', label);
      btn.title = label;
    });
  }

  // Hide nav items that current subject/module doesn't have
  const navRules = {
    learn: bundle.lessons.length > 0,
    flashcards: bundle.flashcards.length > 0,
    lab: bundle.hasAlgorithmLab,
    practice: bundle.allQuestions.length > 0,
    exam: bundle.allQuestions.length > 0
  };
  document.querySelectorAll('[data-nav]').forEach(btn => {
    const target = btn.dataset.nav;
    if(bundle.subjectId==='LIBRARY' && !['home','subjects','settings'].includes(target)){btn.classList.add('is-hidden');return;}
    btn.classList.remove('is-hidden');
    const isActive = target === state.tab;
    btn.classList.toggle('active', isActive);
    if (target in navRules) {
      btn.classList.toggle('is-hidden', !navRules[target]);
    }
  });
  let navNum = 1;
  document.querySelectorAll('.sidebar-nav .side-link').forEach(btn => {
    if (btn.classList.contains('is-hidden')) return;
    if (emptyLibrary && btn.dataset.nav === 'subjects') return;
    const code = btn.querySelector('.side-code');
    if (code) code.textContent = String(navNum++).padStart(2, '0');
  });

  updateSubjectSwitcherUI(state, bundle);

  const drawer = document.getElementById('mobile-more-drawer');
  if (drawer) {
    const opening = drawer.classList.contains('is-hidden') && state.mobileDrawerOpen;
    drawer.classList.toggle('is-hidden', !state.mobileDrawerOpen);
    document.getElementById('btn-mobile-more')?.setAttribute('aria-expanded',String(state.mobileDrawerOpen));
    if (opening) {
      drawer.querySelector('.mobile-drawer-card').scrollTop = 0;
      document.getElementById('btn-close-mobile-drawer')?.focus();
    }
  }

  const needsCount = Object.values(state.progress.mistakeBook || {}).filter(m => m.status === 'needs_review').length;
  for (const id of ['nav-mistake-pill', 'mobile-mistake-pill']) {
    const pill = document.getElementById(id);
    if (!pill) continue;
    pill.textContent = String(needsCount);
    pill.classList.toggle('is-hidden', needsCount === 0);
  }

  const modeBadge = document.getElementById('header-mode-badge');
  if (modeBadge) {
    if (state.subView === 'active_session' && state.activeSession) {
      modeBadge.textContent = state.activeSession.shortBadge || state.activeSession.title;
      modeBadge.classList.remove('is-hidden');
    } else if (state.subView === 'studio' && state.studio) {
      modeBadge.textContent = 'Soạn nội dung (Studio)';
      modeBadge.classList.remove('is-hidden');
    } else if (state.subView === 'exam_result' && state.currentReview) {
      modeBadge.textContent = 'Chữa bài';
      modeBadge.classList.remove('is-hidden');
    } else {
      modeBadge.textContent = '';
      modeBadge.classList.add('is-hidden');
    }
  }

  const netBadge = document.getElementById('header-network-badge');
  if (netBadge && pwaManager) {
    const pwaSt = pwaManager.getState();
    if (!pwaSt.online) {
      netBadge.textContent = '⚡ Ngoại tuyến';
      netBadge.classList.remove('is-hidden');
    } else {
      netBadge.textContent = '';
      netBadge.classList.add('is-hidden');
    }
  }

  const syncBadge = document.getElementById('header-sync-badge');
  if (syncBadge && syncManager) {
    const ss = syncManager.getState();
    if (ss.token) {
      syncBadge.textContent =
        ss.status === 'syncing' ? '↻ Đang đồng bộ'
          : ss.status === 'offline_queued' ? '● Chờ mạng'
            : ss.status === 'error' ? '⚠ Lỗi đồng bộ'
              : `✓ ${ss.user?.displayName || ss.user?.username || 'Đã đồng bộ'}`;
      syncBadge.classList.remove('is-hidden');
    } else {
      syncBadge.textContent = '';
      syncBadge.classList.add('is-hidden');
    }
  }

  const testBanner = document.getElementById('test-mode-banner');
  if (testBanner) {
    testBanner.classList.toggle('is-hidden', !isTestMode);
  }

  const storageStatus = storage.getStorageStatus();
  const banner = document.getElementById('storage-warning-banner');
  if (banner) {
    if (!storageStatus.ok && storageStatus.warningMessage) {
      banner.textContent = storageStatus.warningMessage;
      banner.classList.remove('is-hidden');
    } else {
      banner.classList.add('is-hidden');
    }
  }

  const returnBanner = document.getElementById('active-exam-return-banner');
  const returnText = document.getElementById('active-exam-return-text');
  if (returnBanner && returnText) {
    const showReturn = Boolean(state.activeExam) && !(state.subView === 'active_session' && state.activeSession?.kind === 'exam');
    if (showReturn) {
      const exBundle = state.catalog.getBundleByScopeKey(state.activeExam.scopeKey) || bundle;
      const rem = computeRemainingSeconds(state.activeExam, Date.now());
      returnText.innerHTML = `Đang thi dở <strong>[${exBundle.subjectCode} · ${exBundle.moduleCode}]</strong> ${state.activeExam.title} <span data-exam-timer-banner="return_banner" class="${rem <= EXAM_WARNING_SECONDS ? 'timer-inline-warning' : ''}">• Còn <strong data-exam-timer-digits="return_banner">${formatMmSs(rem)}</strong></span>`;
      returnBanner.classList.remove('is-hidden');
    } else {
      returnBanner.classList.add('is-hidden');
    }
  }

  const expiredBanner = document.getElementById('expired-notice-banner');
  const expiredText = document.getElementById('expired-notice-text');
  if (expiredBanner && expiredText) {
    if (state.expiredNotice) {
      expiredText.textContent = state.expiredNotice.message;
      expiredBanner.classList.remove('is-hidden');
    } else {
      expiredBanner.classList.add('is-hidden');
    }
  }

  const updateBanner = document.getElementById('pwa-update-banner');
  const updateText = document.getElementById('pwa-update-text');
  const applyUpdateBtn = document.getElementById('btn-pwa-apply-update');
  if (updateBanner && updateText && pwaManager) {
    const pwaSt = pwaManager.getState();
    if (pwaSt.updateAvailable && !pwaSt.updateDismissed) {
      const inSessionOrExam = Boolean(state.activeExam) || Boolean(controller?.isInActiveWorkspace?.());
      updateText.textContent = inSessionOrExam
        ? 'Đã có bản cập nhật FU Study mới. Hệ thống không tự tải lại khi bạn đang làm bài — hãy cập nhật sau khi nộp bài.'
        : 'Đã có phiên bản FU Study mới sẵn sàng.';
      if (applyUpdateBtn) {
        applyUpdateBtn.disabled = inSessionOrExam;
        applyUpdateBtn.classList.toggle('is-hidden', inSessionOrExam);
      }
      updateBanner.classList.remove('is-hidden');
    } else {
      updateBanner.classList.add('is-hidden');
    }
  }
}

let controller = null;

function render(state) {
  if (!controller) return;
  const bundle = controller.getCurrentBundle();
  updateHeaderUI(state, bundle);
  const root = document.getElementById('view-root');
  if (!root) return;
  const route = [bundle.scopeKey,state.tab,state.subView,state.activeSession?.attemptId,
    state.subView === 'active_session' ? state.activeSession?.currentIndex : '',
    state.subView === 'exam_result' ? state.currentReview?.examRecord?.attemptId : ''].join('|');
  if (root.dataset.route !== route) {
    root.dataset.route = route;
    window.scrollTo({top:0,behavior:'instant'});
  }

  const nowMs = Date.now();
  const { actions } = controller;

  if (state.subView === 'active_session' && state.activeSession) {
    const sessBundle = state.catalog.getBundleByScopeKey(state.activeSession.scopeKey) || bundle;
    const sessProgress = state.workspace.progressByScope?.[sessBundle.scopeKey] || state.progress;
    renderActiveSessionView(root, {
      session: state.activeSession,
      progress: sessProgress,
      bundle: sessBundle,
      nowMs,
      actions
    });
    return;
  }

  if (state.subView === 'exam_result' && state.currentReview) {
    const examBundle = state.currentReview.examBundle || bundle;
    const examProgress = state.workspace.progressByScope?.[examBundle.scopeKey] || state.progress;
    renderExamResultView(root, {
      examRecord: state.currentReview.examRecord,
      filter: state.currentReview.filter,
      isLegacy: state.currentReview.isLegacy,
      progress: examProgress,
      bundle: examBundle,
      actions
    });
    return;
  }

  if (state.subView === 'practice_summary' && state.practiceSummary) {
    renderPracticeSummaryView(root, {
      summary: state.practiceSummary,
      bundle,
      actions
    });
    return;
  }

  if (state.subView === 'studio' && state.studio) {
    renderStudioView(root, {
      studio: state.studio,
      workspace: state.workspace,
      catalog: state.catalog,
      activeExam: state.activeExam,
      actions
    });
    return;
  }

  if (state.tab === 'subjects' || (bundle.subjectId==='LIBRARY' && state.tab!=='settings')) {
    renderSubjectsView(root, {
      workspace: state.workspace,
      catalog: state.catalog,
      activeExam: state.activeExam,
      actions
    });
  } else if (state.tab === 'home') {
    renderHomeView(root, {
      searchBundles: [...state.catalog.getSubjects().flatMap(s => s.modules)],
      progress: state.progress,
      activeSession: state.activeSession,
      expiredNotice: state.expiredNotice,
      bundle,
      progressByScope: state.workspace.progressByScope,
      bankContext: controller.getBankContext(),
      nowMs,
      actions
    });
  } else if (state.tab === 'learn') {
    renderLearnView(root, { progress: state.progress, selectedTopic: state.selectedTopic, bundle, actions });
  } else if (state.tab === 'flashcards') {
    renderFlashcardsView(root, { progress: state.progress, flashcardState: state.flashcardState, bundle, nowMs, actions });
  } else if (state.tab === 'lab') {
    renderLabView(root, {
      labState: state.labState,
      onUpdateLab: patch => {
        state.labState = { ...state.labState, ...patch };
        render(state);
      }
    });
  } else if (state.tab === 'practice') {
    renderPracticeHubView(root, {
      activeSession: state.activeSession,
      bundle,
      nowMs,
      practiceDraftSelection: state.practiceSelection,
      actions
    });
  } else if (state.tab === 'exam') {
    renderExamHubView(root, {
      progress: state.progress,
      activeSession: state.activeSession,
      customExamDraft: state.customExamDraft,
      examBuilder: state.examBuilder,
      bundle,
      isTestMode,
      nowMs,
      actions
    });
  } else if (state.tab === 'mistakes') {
    renderMistakesView(root, {
      progress: state.progress,
      filter: state.mistakeFilter,
      expandedIds: state.expandedMistakeIds,
      bundle,
      actions
    });
  } else if (state.tab === 'planner') {
    renderPlannerView(root, { progress: state.progress, bundle, nowMs, actions });
  } else if (state.tab === 'analytics') {
    renderAnalyticsView(root, {
      chapterScopes: bundle.subjectId === 'MAD101'
        ? ['PT3','FE','ALL'].map(key => {
            const target = state.catalog.getMad101BankBundle(key);
            return {bundle:target,progress:state.workspace.progressByScope[target.scopeKey] || {}};
          })
        : [{bundle,progress:state.progress}],
      progress: state.progress,
      legacyHistory: bundle.hasLegacyFuflexHistory ? storage.loadLegacyFuflexHistory() : [],
      bundle,
      nowMs,
      actions
    });
  } else if (state.tab === 'settings') {
    renderSettingsView(root, {
      workspace: state.workspace,
      progress: state.progress,
      bundle,
      isTestMode,
      pwaState: pwaManager ? pwaManager.getState() : null,
      pwaManager,
      syncState: syncManager ? syncManager.getState() : null,
      syncManager,
      actions
    });
  }
}

controller = createAppController({
  storage,
  now: () => Date.now(),
  setIntervalFn: (fn, ms) => window.setInterval(fn, ms),
  clearIntervalFn: id => window.clearInterval(id),
  ui: {
    render,
    showToast,
    openModal,
    closeModal,
    isModalOpen,
    updateTimerTick
  }
});

function initApp() {
  document.getElementById('btn-logo-home')?.addEventListener('click', () => controller.actions.navigate('home'));
  document.getElementById('btn-logo-mobile')?.addEventListener('click', () => controller.actions.navigate('home'));
  document.getElementById('btn-sidebar-collapse')?.addEventListener('click', () => {
    if (controller.isInActiveWorkspace()) {
      sessionMenuExpanded = !sessionMenuExpanded;
      updateHeaderUI(controller.state, controller.getCurrentBundle());
    } else {
      controller.actions.toggleSidebar();
    }
  });
  document.getElementById('btn-theme-toggle')?.addEventListener('click', () => controller.actions.toggleTheme());
  document.getElementById('btn-mobile-more')?.addEventListener('click', () => controller.actions.toggleMobileDrawer(true));
  const drawer = document.getElementById('mobile-more-drawer');
  const closeDrawer = () => {
    controller.actions.toggleMobileDrawer(false);
    document.getElementById('btn-mobile-more')?.focus();
  };
  document.getElementById('btn-close-mobile-drawer')?.addEventListener('click', closeDrawer);
  drawer?.addEventListener('click', e => { if (e.target === drawer) closeDrawer(); });
  document.addEventListener('keydown', e => {
    if (!controller.state.mobileDrawerOpen) return;
    if (e.key === 'Escape') closeDrawer();
    if (e.key !== 'Tab') return;
    const items = [...drawer.querySelectorAll('button,select')].filter(el=>el.offsetWidth && !el.disabled);
    const first = items[0], last = items.at(-1);
    if (document.activeElement === (e.shiftKey ? first : last)) {
      e.preventDefault();
      (e.shiftKey ? last : first)?.focus();
    }
  });
  window.matchMedia('(min-width: 901px)').addEventListener('change', e => {
    if (e.matches && controller.state.mobileDrawerOpen) closeDrawer();
  });

  document.getElementById('sidebar-subject-select')?.addEventListener('change', e => {
    controller.actions.selectSubjectModule(e.target.value, null);
  });
  document.getElementById('sidebar-module-select')?.addEventListener('change', e => {
    controller.actions.selectSubjectModule(controller.state.workspace.selectedSubjectId, e.target.value);
  });
  document.getElementById('mobile-subject-select')?.addEventListener('change', e => {
    controller.actions.selectSubjectModule(e.target.value, null);
  });
  document.getElementById('mobile-module-select')?.addEventListener('change', e => {
    controller.actions.selectSubjectModule(controller.state.workspace.selectedSubjectId, e.target.value);
  });

  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => controller.actions.navigate(btn.dataset.nav));
  });

  document.getElementById('btn-exit-test-mode')?.addEventListener('click', () => {
    window.location.href = './';
  });

  document.getElementById('btn-return-active-exam')?.addEventListener('click', () => {
    controller.actions.resumeGlobalActiveExam();
  });

  document.getElementById('btn-expired-view-result')?.addEventListener('click', () => {
    controller.actions.openExpiredNoticeResult();
  });
  document.getElementById('btn-expired-dismiss')?.addEventListener('click', () => {
    controller.actions.dismissExpiredNotice();
  });

  document.getElementById('btn-pwa-apply-update')?.addEventListener('click', () => {
    if (controller.state.activeExam || controller.isInActiveWorkspace()) {
      showToast('Hãy hoàn thành hoặc nộp bài trước khi cập nhật ứng dụng.');
      return;
    }
    pwaManager?.applyUpdate();
  });
  document.getElementById('btn-pwa-dismiss-update')?.addEventListener('click', () => {
    pwaManager?.dismissUpdate();
  });

  const appModal = document.getElementById('app-modal');
  appModal?.addEventListener('click', e => {
    if (e.target === appModal) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (!isModalOpen() || e.key !== 'Tab') return;
    const focusables = [...appModal.querySelectorAll('button,input,select,textarea,a[href]')]
      .filter(el => el.offsetWidth && !el.disabled);
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (document.activeElement === (e.shiftKey ? first : last)) {
      e.preventDefault();
      (e.shiftKey ? last : first)?.focus();
    }
  });

  document.addEventListener('keydown', e => {
    const isInputFocused = Boolean(e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName));
    controller.handleKeydown(e.key, isInputFocused);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      syncClockOnResume();
    }
  });
  window.addEventListener('focus', syncClockOnResume);
  window.addEventListener('pageshow', syncClockOnResume);
  window.addEventListener('resize', syncClockOnResume);

  controller.init();
  pwaManager = createPwaManager({
    onChange: () => {
      updateHeaderUI(controller.state, controller.getCurrentBundle());
      if (controller.state.tab === 'settings') render(controller.state);
    }
  });
  pwaManager.register();

  syncManager = createSyncManager({
    testMode: isTestMode,
    getWorkspace: () => controller.state.workspace,
    applyMergedWorkspace(mergedWs) {
      applyingSync = true;
      try { return controller.actions.applySyncedWorkspace(mergedWs); }
      finally { applyingSync = false; }
    },
    onStateChange: () => {
      updateHeaderUI(controller.state, controller.getCurrentBundle());
      if (controller.state.tab === 'settings') render(controller.state);
    }
  });

  document.body.dataset.appReady = '1';
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', initApp, { once: true });
} else {
  initApp();
}
