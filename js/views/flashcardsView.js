import { renderMathIn } from '../core/math.js';
import { escapeHtml, renderSafeText } from '../core/sanitize.js';
import { filterFlashcards, getFlashcardStats, isCardDue } from '../core/srs.js';
import { DEFAULT_MAD101_BUNDLE } from '../core/subjectCatalog.js';

export function renderFlashcardsView(root, { progress, flashcardState, bundle = DEFAULT_MAD101_BUNDLE, nowMs, actions }) {
  const allCards = bundle.flashcards;
  if (allCards.length === 0) {
    root.innerHTML = `<div class="card card-pad" style="text-align:center; color:var(--text-muted);">Học phần <strong>${escapeHtml(bundle.subjectCode)} · ${escapeHtml(bundle.moduleCode)}</strong> chưa có flashcard.</div>`;
    return;
  }
  const fcProgress = progress.flashcards || {};
  const stats = getFlashcardStats(fcProgress, allCards, nowMs);
  const filtered = filterFlashcards(allCards, fcProgress, {
    chapter: flashcardState.chapter,
    topic: flashcardState.topic,
    mode: flashcardState.mode,
    nowMs
  });
  const trusted = bundle.trustedHtml;

  const safeIdx = filtered.length > 0 ? flashcardState.index % filtered.length : 0;
  const card = filtered[safeIdx] || null;
  const cardState = card ? fcProgress[card.id] : null;
  const isFav = Boolean(cardState?.favorite);
  const isDue = cardState ? isCardDue(cardState, nowMs) : false;

  const topicOptions = bundle.topicOrder.map(
    t => `<option value="${escapeHtml(t)}" ${flashcardState.topic === t ? 'selected' : ''}>${escapeHtml(t)}</option>`
  ).join('');
  const chapterOptions = bundle.chapters
    .map(ch => `<option value="${ch.id}" ${String(flashcardState.chapter) === String(ch.id) ? 'selected' : ''}>${escapeHtml(ch.title)}</option>`)
    .join('');

  const cardBlock = !card
    ? `
      <div class="card card-pad" style="text-align: center; padding: 36px 20px;">
        <div style="font-size: 16px; font-weight: 700; margin-bottom: 6px;">Không có thẻ nào khớp bộ lọc</div>
        <div style="font-size: 13.5px; color: var(--text-muted);">Hãy thử chọn "Tất cả" hoặc chuyển sang chuyên đề khác.</div>
      </div>
    `
    : `
      <div class="card card-pad" style="max-width: 780px; margin: 0 auto;">
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; margin-bottom: 12px;">
          <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
            <span class="status-pill pill-blue">Thẻ ${safeIdx + 1} / ${filtered.length}</span>
            <span class="status-pill pill-slate">${card.topic}</span>
            <span class="status-pill pill-slate">${card.type}</span>
            ${isDue ? '<span class="status-pill pill-amber">Đến hạn ôn</span>' : cardState?.lastReviewedAt ? `<span class="status-pill pill-green">Mốc ${cardState.intervalDays} ngày</span>` : '<span class="status-pill pill-slate">Thẻ mới</span>'}
          </div>
          <button type="button" id="btn-fc-fav" class="btn btn-sm ${isFav ? 'btn-primary' : 'btn-outline'}">
            ${isFav ? '★ Đã yêu thích' : '☆ Yêu thích'}
          </button>
        </div>

        <div id="fc-card-face" class="flashcard-face" tabindex="0" role="button" aria-label="Bấm để lật flashcard">
          <div style="font-size: 11.5px; font-weight: 700; text-transform: uppercase; color: var(--text-muted); margin-bottom: 8px;">
            ${flashcardState.flipped ? 'Mặt sau • Kiến thức & Ví dụ' : 'Mặt trước • Câu hỏi / Khái niệm (Bấm để lật)'}
          </div>
          <div style="font-size: 17px; font-weight: 700; line-height: 1.55;">
            ${renderSafeText(flashcardState.flipped ? card.back : card.front, trusted)}
          </div>
          ${
            flashcardState.flipped && card.example
              ? `<div style="margin-top: 12px; padding: 10px 12px; border-radius: 10px; background: var(--surface-alt); border: 1px solid var(--border); font-size: 13.5px;"><strong>Ví dụ:</strong> ${renderSafeText(card.example, trusted)}</div>`
              : ''
          }
        </div>

        <div style="margin-top: 14px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;">
          <button type="button" id="btn-fc-prev" class="btn btn-outline btn-sm">← Thẻ trước</button>
          <button type="button" id="btn-fc-flip" class="btn btn-blue btn-sm">${flashcardState.flipped ? 'Xem mặt trước' : 'Lật thẻ'} (Space/Enter)</button>
          <button type="button" id="btn-fc-next" class="btn btn-outline btn-sm">Thẻ sau →</button>
        </div>

        ${
          flashcardState.flipped
            ? `
              <div style="margin-top: 16px; padding-top: 14px; border-top: 1px solid var(--border);">
                <div style="font-size: 12.5px; font-weight: 700; margin-bottom: 8px; color: var(--text-muted);">
                  Tự đánh giá mức độ nhớ để xếp lịch ôn tập (1, 3, 7, 14, 30 ngày):
                </div>
                <div class="grid-4" style="gap: 8px;">
                  <button type="button" class="btn btn-danger-soft btn-sm fc-rate-btn" data-rating="again">Chưa nhớ (1 ngày)</button>
                  <button type="button" class="btn btn-outline btn-sm fc-rate-btn" data-rating="hard">Khó (Giữ mốc)</button>
                  <button type="button" class="btn btn-blue btn-sm fc-rate-btn" data-rating="good">Nhớ (+1 mốc)</button>
                  <button type="button" class="btn btn-green btn-sm fc-rate-btn" data-rating="easy">Dễ (+2 mốc)</button>
                </div>
              </div>
            `
            : ''
        }
      </div>
    `;

  root.innerHTML = `
    <section class="grid-4" style="margin-bottom: 16px;">
      <div class="card stat-card">
        <div class="stat-label">Tổng số thẻ</div>
        <div class="stat-val">${stats.total}</div>
        <div class="stat-sub">${bundle.subjectCode} • ${bundle.topics.length} chuyên đề</div>
      </div>
      <div class="card stat-card">
        <div class="stat-label">Đã học</div>
        <div class="stat-val">${stats.learned} / ${stats.total}</div>
        <div class="stat-sub">${stats.newCount} thẻ chưa mở</div>
      </div>
      <div class="card stat-card">
        <div class="stat-label">Đến hạn ôn</div>
        <div class="stat-val" style="color: ${stats.due > 0 ? '#d97706' : '#00a651'};">${stats.due}</div>
        <div class="stat-sub">Theo lịch Spaced Repetition</div>
      </div>
      <div class="card stat-card">
        <div class="stat-label">Nhớ dài hạn (≥ 7 ngày)</div>
        <div class="stat-val">${stats.masteredLongTerm}</div>
        <div class="stat-sub">${stats.favorites} thẻ yêu thích</div>
      </div>
    </section>

    <section class="card card-pad" style="margin-bottom: 16px;">
      <div style="display: flex; flex-wrap: wrap; gap: 10px; align-items: center; justify-content: space-between;">
        <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center; min-width:0; max-width:100%;">
          <select id="fc-filter-chapter" class="input-ctrl" style="min-width:0;max-width:100%" aria-label="Lọc theo chương">
            <option value="all" ${flashcardState.chapter === 'all' ? 'selected' : ''}>Tất cả phần</option>
            ${chapterOptions}
          </select>
          <select id="fc-filter-topic" class="input-ctrl" style="min-width:0;max-width:100%" aria-label="Lọc theo chuyên đề">
            <option value="all" ${flashcardState.topic === 'all' ? 'selected' : ''}>Tất cả ${bundle.topicOrder.length} chuyên đề</option>
            ${topicOptions}
          </select>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 6px;">
          ${[
            { key: 'all', label: 'Tất cả' },
            { key: 'due', label: `Đến hạn (${stats.due})` },
            { key: 'unseen', label: `Chưa học (${stats.newCount})` },
            { key: 'favorite', label: `Yêu thích (${stats.favorites})` }
          ]
            .map(
              m => `<button type="button" class="btn btn-sm ${flashcardState.mode === m.key ? 'btn-blue' : 'btn-outline'} fc-mode-btn" data-mode="${m.key}">${m.label}</button>`
            )
            .join('')}
        </div>
      </div>
    </section>

    ${cardBlock}
  `;

  root.querySelector('#fc-filter-chapter')?.addEventListener('change', e => {
    actions.updateFlashcardFilter({ chapter: e.target.value, topic: 'all' });
  });
  root.querySelector('#fc-filter-topic')?.addEventListener('change', e => {
    actions.updateFlashcardFilter({ topic: e.target.value });
  });
  root.querySelectorAll('.fc-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => actions.updateFlashcardFilter({ mode: btn.dataset.mode }));
  });
  root.querySelector('#fc-card-face')?.addEventListener('click', () => actions.flipFlashcard());
  root.querySelector('#fc-card-face')?.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      actions.flipFlashcard();
    }
  });
  root.querySelector('#btn-fc-flip')?.addEventListener('click', () => actions.flipFlashcard());
  root.querySelector('#btn-fc-prev')?.addEventListener('click', () => actions.moveFlashcard(-1, filtered.length));
  root.querySelector('#btn-fc-next')?.addEventListener('click', () => actions.moveFlashcard(1, filtered.length));
  root.querySelector('#btn-fc-fav')?.addEventListener('click', () => card && actions.toggleCardFavorite(card.id));
  root.querySelectorAll('.fc-rate-btn').forEach(btn => {
    btn.addEventListener('click', () => card && actions.rateFlashcard(card.id, btn.dataset.rating, filtered.length));
  });

  renderMathIn(root);
}
