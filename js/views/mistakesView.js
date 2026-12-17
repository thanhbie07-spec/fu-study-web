import { renderQuestionCardHtml } from '../components/questionRenderer.js';
import { renderMathIn } from '../core/math.js';
import { dedupeValidQuestionIds, getQuestionById, normalizeQuestionId } from '../core/questionId.js';
import { renderSafeText } from '../core/sanitize.js';
import { DEFAULT_MAD101_BUNDLE } from '../core/subjectCatalog.js';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

export function renderMistakesView(root, { progress, filter, expandedIds, bundle = DEFAULT_MAD101_BUNDLE, actions }) {
  const mistakesMap = progress.mistakeBook || {};
  const starredMap = progress.starred || {};
  const qById = bundle.resolvedQuestionsById || bundle.allQuestionsById;
  const trusted = bundle.trustedHtml;

  const allMistakes = Object.values(mistakesMap)
    .map(m => {
      const normId = normalizeQuestionId(m?.questionId, qById);
      return normId !== null ? { ...m, questionId: normId } : null;
    })
    .filter(Boolean);
  const needsReviewItems = allMistakes.filter(m => m.status === 'needs_review');
  const fixedItems = allMistakes.filter(m => m.status === 'fixed');
  const starredIds = dedupeValidQuestionIds(Object.keys(starredMap).filter(k => starredMap[k]), qById);

  let displayIds = [];
  if (filter === 'needs_review') {
    displayIds = needsReviewItems
      .slice()
      .sort((a, b) => b.wrongCount - a.wrongCount || b.lastAttemptAt - a.lastAttemptAt)
      .map(m => m.questionId);
  } else if (filter === 'fixed') {
    displayIds = fixedItems
      .slice()
      .sort((a, b) => b.lastAttemptAt - a.lastAttemptAt)
      .map(m => m.questionId);
  } else if (filter === 'starred') {
    displayIds = starredIds;
  } else {
    displayIds = dedupeValidQuestionIds([...allMistakes.map(m => m.questionId), ...starredIds], qById);
  }

  const allCombinedIds = dedupeValidQuestionIds([...allMistakes.map(m => m.questionId), ...starredIds], qById);

  const filterButtons = [
    { key: 'needs_review', label: `Cần ôn (${needsReviewItems.length})` },
    { key: 'fixed', label: `Đã sửa (${fixedItems.length})` },
    { key: 'starred', label: `Đã đánh sao (${starredIds.length})` },
    { key: 'all', label: `Tất cả (${allCombinedIds.length})` }
  ]
    .map(
      f => `
      <button type="button" class="btn btn-sm ${filter === f.key ? 'btn-blue' : 'btn-outline'}" data-mistake-filter="${f.key}">
        ${f.label}
      </button>
    `
    )
    .join('');

  const cardsHtml =
    displayIds.length === 0
      ? `
        <div class="card card-pad" style="text-align: center; color: var(--text-muted); padding: 36px 20px;">
          <div style="font-size: 16px; font-weight: 700; color: var(--text); margin-bottom: 6px;">Chưa có câu hỏi nào trong mục này</div>
          <div style="font-size: 13.5px;">Các câu làm sai hoặc bỏ trống khi luyện tập và thi thử sẽ tự động được ghi nhận tại đây.</div>
        </div>
      `
      : displayIds
          .map(qId => {
            const q = getQuestionById(qId, qById);
            if (!q) return '';
            const qKey = String(q.id);
            const rec = mistakesMap[qKey];
            const isStarred = Boolean(starredMap[qKey]);
            const isExpanded = Boolean(expandedIds[qKey]);

            const statusBadge = rec
              ? rec.status === 'needs_review'
                ? '<span class="status-pill pill-red">! Cần ôn</span>'
                : '<span class="status-pill pill-green">✓ Đã sửa</span>'
              : '<span class="status-pill pill-amber">★ Đánh sao (Chưa từng sai)</span>';

            const metaText = rec
              ? `Số lần sai/trống: <strong>${rec.wrongCount}</strong> • Lần gần nhất: ${new Date(rec.lastAttemptAt).toLocaleString('vi-VN')} • Chọn gần nhất: <strong>${rec.lastUserAnswer !== null && rec.lastUserAnswer !== undefined ? LETTERS[rec.lastUserAnswer] : 'Bỏ trống'}</strong>`
              : 'Câu được đánh dấu sao để ôn thêm (không tính vào câu sai).';

            const diagramOnce = q.diagramId
              ? `<div class="svg-frame" style="margin: 10px 0;">${bundle.getDiagramSvg(q.diagramId, `mb_${q.id}`)}</div>`
              : '';

            let detailBlock = '';
            if (isExpanded) {
              const rendered = renderQuestionCardHtml({
                question: q,
                userAnswer: rec ? rec.lastUserAnswer : null,
                isStarred,
                mode: 'review',
                showResult: true,
                showExplanation: true,
                instanceKey: `mb_${q.id}`,
                includePrompt: false,
                includeDiagram: false,
                trustedHtml: trusted,
                getDiagramSvg: bundle.getDiagramSvg
              });
              detailBlock = `<div style="margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--border);">${rendered.bodyHtml}</div>`;
            }

            return `
              <div class="card card-pad" style="margin-bottom: 12px;">
                <div style="display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 10px;">
                  <div>
                    <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                      <span class="status-pill pill-blue">Câu #${q.id}</span>
                      <span class="status-pill pill-slate">${q.topic}</span>
                      ${statusBadge}
                    </div>
                    <div style="font-size: 14.5px; font-weight: 600; color: var(--text); margin-top: 8px;">${renderSafeText(q.question, trusted)}</div>
                    ${diagramOnce}
                    <div style="font-size: 12.5px; color: var(--text-muted); margin-top: 6px;">${metaText}</div>
                  </div>
                </div>

                <div style="margin-top: 12px; display: flex; flex-wrap: wrap; gap: 8px;">
                  <button type="button" class="btn btn-primary btn-sm" data-retry-one="${q.id}">Làm lại câu này →</button>
                  <button type="button" class="btn btn-outline btn-sm" data-toggle-explain="${q.id}">
                    ${isExpanded ? 'Ẩn lời giải' : 'Xem lời giải'}
                  </button>
                  ${bundle.lessonsByTopic[q.topic] ? `<button type="button" class="btn btn-outline btn-sm" data-open-lesson="${q.topic}">Mở bài học</button>` : ''}
                  <button type="button" class="btn btn-outline btn-sm" data-toggle-star="${q.id}">
                    ${isStarred ? '★ Bỏ sao' : '☆ Đánh sao'}
                  </button>
                </div>

                ${detailBlock}
              </div>
            `;
          })
          .join('');

  root.innerHTML = `
    <section class="card card-pad" style="margin-bottom: 18px;">
      <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;">
        <div>
          <h1 style="margin: 0 0 4px; font-size: 21px; font-weight: 800;">Sổ câu sai &amp; Câu đánh sao</h1>
          <p style="margin: 0; font-size: 13px; color: var(--text-muted);">Mỗi câu xuất hiện tối đa 1 lần. Làm lại đúng ở lượt sau sẽ chuyển trạng thái từ "Cần ôn" sang "Đã sửa".</p>
        </div>
        ${
          needsReviewItems.length > 0
            ? `<button type="button" id="btn-retry-all-needs" class="btn btn-primary btn-sm">Ôn ${Math.min(5, needsReviewItems.length)} câu cần ôn →</button>`
            : ''
        }
      </div>

      <div style="margin-top: 14px; display: flex; flex-wrap: wrap; gap: 8px;">${filterButtons}</div>
    </section>

    <section>${cardsHtml}</section>
  `;

  root.querySelectorAll('[data-mistake-filter]').forEach(btn => {
    btn.addEventListener('click', () => actions.setMistakeFilter(btn.dataset.mistakeFilter));
  });

  root.querySelector('#btn-retry-all-needs')?.addEventListener('click', () => {
    const batch = dedupeValidQuestionIds(
      needsReviewItems
        .slice()
        .sort((a, b) => b.wrongCount - a.wrongCount)
        .slice(0, 5)
        .map(m => m.questionId),
      qById
    );
    if (batch.length > 0) actions.startMistakePractice(batch);
  });

  root.querySelectorAll('[data-retry-one]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = normalizeQuestionId(btn.dataset.retryOne, qById);
      if (id !== null) actions.startMistakePractice([id]);
    });
  });

  root.querySelectorAll('[data-toggle-explain]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = normalizeQuestionId(btn.dataset.toggleExplain, qById);
      if (id !== null) actions.toggleMistakeExplain(id);
    });
  });

  root.querySelectorAll('[data-open-lesson]').forEach(btn => {
    btn.addEventListener('click', () => actions.openLesson(btn.dataset.openLesson));
  });

  root.querySelectorAll('[data-toggle-star]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = normalizeQuestionId(btn.dataset.toggleStar, qById);
      if (id !== null) actions.toggleStar(id);
    });
  });

  renderMathIn(root);
}
