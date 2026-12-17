/**
 * Tiện ích thoát ký tự HTML cho dữ liệu môn học do người dùng nhập từ JSON.
 * Ngăn chặn chèn HTML, <script>, hoặc thuộc tính sự kiện tùy ý, đồng thời giữ nguyên văn bản & công thức $...$.
 */

const ESCAPE_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
};

export function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, ch => ESCAPE_MAP[ch]);
}

export function renderSafeText(text, trustedHtml = false) {
  if (trustedHtml) return String(text ?? '');
  return escapeHtml(text).replace(/\n/g, '<br>');
}
