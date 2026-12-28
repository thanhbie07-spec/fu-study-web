import { displayExplanation } from '../core/displayExplanation.js';
import { escapeHtml, renderSafeText } from '../core/sanitize.js';
import { getDiagramSvg as defaultGetDiagramSvg } from '../data/diagrams.js';

// Old saved sessions also contain the original relative image path.
function reviewImageUrl(path) {
  const match = /^\.\/assets\/fe\/sources\/((?:fa26_521063|su26_b5)\/Q\d{2}\.webp)$/.exec(path);
  if (!match || !['localhost', '127.0.0.1'].includes(globalThis.location?.hostname)) return null;
  return '/review/' + match[1];
}

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

/**
 * Bộ hiển thị câu hỏi dùng chung cho Luyện tập, Thi thử, Chữa bài và Sổ câu sai.
 */
export function renderQuestionCardHtml({
  question,
  displayNumber = null,
  totalCount = null,
  userAnswer = null,
  isStarred = false,
  mode = 'exam', // 'exam' | 'practice' | 'review' | 'mistake_practice'
  showResult = false,
  showExplanation = false,
  statusLabel = null,
  instanceKey = 'main',
  includePrompt = true,
  includeDiagram = true,
  trustedHtml = true,
  getDiagramSvg = defaultGetDiagramSvg
}) {
  const diagramHtml =
    includeDiagram && question.diagramId
      ? `<div class="svg-frame" style="margin: 12px 0;">${getDiagramSvg(question.diagramId, `${question.id}_${instanceKey}`)}</div>`
      : '';
  const safeImgDataUrl =
    includeDiagram &&
    typeof question.imageDataUrl === 'string' &&
    /^data:image\/(?:png|jpeg|jpg|webp|gif|svg\+xml);base64,[A-Za-z0-9+/=\s]+$/i.test(question.imageDataUrl)
      ? `<div class="q-image-frame" style="margin: 12px 0;"><img src="${escapeHtml(question.imageDataUrl)}" alt="Hình minh họa câu ${escapeHtml(String(question.id))}" loading="lazy" style="max-width:100%; height:auto; border-radius:8px; border:1px solid var(--border); display:block; margin:0 auto;" /></div>`
      : '';

  const optionsHtml = question.options
    .map((optText, idx) => {
      const isSelected = userAnswer === idx;
      const isCorrectOpt = idx === question.answer;

      let stateClass = '';
      let tagHtml = '';

      if (showResult) {
        if (isCorrectOpt) {
          stateClass = 'correct';
          tagHtml = `<span class="status-pill pill-green" style="margin-left: auto;">✓ Đáp án đúng</span>`;
        } else if (isSelected && !isCorrectOpt) {
          stateClass = 'wrong';
          tagHtml = `<span class="status-pill pill-red" style="margin-left: auto;">✕ Bạn chọn</span>`;
        }
      } else if (isSelected) {
        stateClass = 'selected';
      }

      const disabledAttr = showResult && mode !== 'exam' ? 'disabled' : '';

      return `
        <button
          type="button"
          class="option-btn ${stateClass}"
          data-option-index="${idx}"
          data-question-id="${question.id}"
          aria-pressed="${isSelected ? 'true' : 'false'}"
          ${disabledAttr}
        >
          <span class="option-letter">${LETTERS[idx]}</span>
          <span class="option-content" style="flex: 1; line-height: 1.45;">${renderSafeText(optText, trustedHtml)}</span>
          ${tagHtml}
        </button>
      `;
    })
    .join('');

  const explanationHtml = showExplanation
    ? `
      <div class="explanation-box" style="margin-top: 14px;">
        <div class="explanation-title" style="font-size: 12px; font-weight: 800; text-transform: uppercase; margin-bottom: 6px;">
          Giải thích chi tiết
        </div>
        <div style="line-height: 1.6;">${renderSafeText(displayExplanation(question), trustedHtml)}</div>
        ${
          question.rosenRef
            ? `<div class="rosen-ref-note" style="margin-top: 8px; padding-top: 8px; border-top: 1px dashed var(--border); font-size: 12.5px; color: var(--text-muted);">
                <strong>Tham chiếu giáo trình:</strong> ${escapeHtml(question.rosenRef)}
              </div>`
            : ''
        }
        ${
          question.answerDiscrepancy
            ? `<div class="discrepancy-note" style="margin-top:8px; padding:8px 10px; border-radius:8px; border:1px solid #f59e0b; background:var(--warning-bg); font-size:12.5px;"><strong>Lưu ý hiệu chỉnh đáp án${Number.isInteger(question.sourceAnswer) ? ` (nguồn ghi ${LETTERS[question.sourceAnswer]})` : ''}:</strong> ${escapeHtml(question.answerDiscrepancy)}</div>`
            : ''
        }
        ${
          reviewImageUrl(question.sourceImage)
            ? `<details style="margin-top:8px; font-size:12.5px;"><summary style="cursor:pointer; font-weight:700; color:var(--fpt-blue);">Xem ảnh nguồn gốc (để đối chiếu)</summary><img src="${escapeHtml(reviewImageUrl(question.sourceImage))}" alt="Ảnh nguồn ${escapeHtml(question.stableId || String(question.id))}" loading="lazy" style="max-width:100%; height:auto; margin-top:8px; border:1px solid var(--border); border-radius:8px;" /></details>`
            : question.sourceImage ? `<small>Đối chiếu trên máy · ${escapeHtml(question.sourceImage.split('/').slice(-2).join('/'))}</small>` : ''
        }
      </div>
    `
    : '';

  const headerNumber =
    displayNumber !== null && totalCount !== null
      ? `<span class="status-pill pill-blue">Câu ${displayNumber} / ${totalCount}</span>`
      : `<span class="status-pill pill-blue">Câu #${question.id}</span>`;

  const starBadge = isStarred ? `<span class="status-pill pill-amber">★ Đã đánh sao</span>` : '';
  const sourceSlotBadge = Number.isInteger(question.sourceSlotNumber)
    ? `<span class="status-pill pill-slate">Câu gốc #${question.sourceSlotNumber}${question.sourceKey ? ` (${escapeHtml(question.sourceKey)})` : ''}</span>`
    : '';
  const originBadge =
    question.origin === 'self_authored' && question.originLabel
      ? `<span class="status-pill pill-blue">${escapeHtml(question.originLabel)}</span>`
      : '';

  return {
    headerHtml: `
      <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;">
        <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
          ${headerNumber}
          ${sourceSlotBadge}
          ${originBadge}
          ${['easy','medium','hard'].includes(question.difficulty) ? `<span class="status-pill ${({easy:'pill-green',medium:'pill-amber',hard:'pill-red'})[question.difficulty]} diff-badge" data-difficulty="${question.difficulty}">${({easy:'Dễ',medium:'Trung bình',hard:'Khó'})[question.difficulty]}</span>` : ''}
          <span class="status-pill pill-slate">${escapeHtml(question.topic)}</span>
          ${starBadge}
        </div>
        ${statusLabel || ''}
      </div>
    `,
    bodyHtml: `
      ${includePrompt ? `<div class="q-prompt" style="margin-top: 12px;">${renderSafeText(question.question, trustedHtml)}</div>` : ''}
      ${diagramHtml}
      ${safeImgDataUrl}
      <div class="options-stack" role="radiogroup" aria-label="Lựa chọn đáp án" style="margin-top: 14px;">
        ${optionsHtml}
      </div>
      ${explanationHtml}
    `
  };
}
