export const EXAM_WARNING_SECONDS = 180;

export function formatMmSs(totalSec) {
  const sec = Math.max(0, Math.floor(totalSec));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/**
 * Đồng bộ tất cả đồng hồ thi đang hiển thị (bảng câu, thanh di động, banner trang chủ/luyện/thi)
 * mà không dựng lại toàn bộ DOM hay làm mất focus/vị trí cuộn/bộ đếm luyện tự do.
 */
export function syncExamTimersInDom(rootEl, remSeconds) {
  if (!rootEl || typeof rootEl.querySelectorAll !== 'function') return;

  const formatted = formatMmSs(remSeconds);
  const isWarning = remSeconds <= EXAM_WARNING_SECONDS;

  rootEl.querySelectorAll('[data-exam-timer-digits]').forEach(el => {
    el.textContent = formatted;
  });

  rootEl.querySelectorAll('[data-exam-timer-card]').forEach(el => {
    el.classList.toggle('warning', isWarning);
  });

  rootEl.querySelectorAll('[data-exam-timer-pill]').forEach(el => {
    el.classList.toggle('pill-red', isWarning);
    el.classList.toggle('pill-blue', !isWarning);
    el.setAttribute('aria-label', `Thời gian còn lại ${formatted}`);
  });

  rootEl.querySelectorAll('[data-exam-timer-banner]').forEach(el => {
    el.classList.toggle('timer-inline-warning', isWarning);
  });
}
