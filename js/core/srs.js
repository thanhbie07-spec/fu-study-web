/**
 * Động cơ Spaced Repetition (SRS) cho Flashcards MAD101.
 * Các mốc ôn tập chuẩn: 1, 3, 7, 14, 30 ngày.
 */

export const SRS_MILESTONES_DAYS = [1, 3, 7, 14, 30];
const DAY_MS = 24 * 60 * 60 * 1000;

export function createInitialCardState(cardId) {
  return {
    cardId,
    stage: 0,
    intervalDays: 0,
    dueAt: 0,
    lastReviewedAt: null,
    lastRating: null,
    reps: 0,
    lapses: 0,
    favorite: false
  };
}

export function isCardDue(cardState, nowMs = Date.now()) {
  if (!cardState || !cardState.lastReviewedAt) return false;
  return nowMs >= (cardState.dueAt || 0);
}

/**
 * Đánh giá thẻ:
 * - 'again' (Chưa nhớ): về mốc 0 (1 ngày), tăng lapses.
 * - 'hard'  (Khó): giữ nguyên stage hiện tại, hẹn lại theo mốc hiện tại (tối thiểu 1 ngày).
 * - 'good'  (Nhớ): tăng 1 mốc (tối đa mốc 30 ngày).
 * - 'easy'  (Dễ): tăng 2 mốc (tối đa mốc 30 ngày).
 */
export function reviewFlashcard(prevState, rating, nowMs = Date.now(), cardId = '') {
  const base = prevState ? { ...prevState } : createInitialCardState(cardId);
  const maxStage = SRS_MILESTONES_DAYS.length - 1;
  let nextStage = base.stage || 0;
  let lapses = base.lapses || 0;

  if (rating === 'again') {
    nextStage = 0;
    lapses += 1;
  } else if (rating === 'hard') {
    nextStage = Math.max(0, Math.min(maxStage, nextStage));
  } else if (rating === 'good') {
    nextStage = base.lastReviewedAt ? Math.min(maxStage, nextStage + 1) : 0;
  } else if (rating === 'easy') {
    nextStage = base.lastReviewedAt ? Math.min(maxStage, nextStage + 2) : 1;
  } else {
    throw new Error(`Unknown SRS rating: ${rating}`);
  }

  const intervalDays = SRS_MILESTONES_DAYS[nextStage];
  return {
    ...base,
    cardId: base.cardId || cardId,
    stage: nextStage,
    intervalDays,
    dueAt: nowMs + intervalDays * DAY_MS,
    lastReviewedAt: nowMs,
    lastRating: rating,
    reps: (base.reps || 0) + 1,
    lapses
  };
}

export function toggleFlashcardFavorite(prevState, cardId) {
  const base = prevState ? { ...prevState } : createInitialCardState(cardId);
  return {
    ...base,
    cardId: base.cardId || cardId,
    favoriteUpdatedAt: Math.max(Date.now(), (Number(base.favoriteUpdatedAt) || 0) + 1),
    favorite: !base.favorite
  };
}

export function filterFlashcards(allCards, flashcardsProgress, { chapter = 'all', topic = 'all', mode = 'all', nowMs = Date.now() } = {}) {
  return allCards.filter(card => {
    if (chapter !== 'all' && card.chapter !== Number(chapter)) return false;
    if (topic !== 'all' && card.topic !== topic) return false;
    const st = flashcardsProgress?.[card.id];
    if (mode === 'due') return Boolean(st && st.lastReviewedAt && isCardDue(st, nowMs));
    if (mode === 'unseen') return !st || !st.lastReviewedAt;
    if (mode === 'favorite') return Boolean(st && st.favorite);
    return true;
  });
}

export function getFlashcardStats(flashcardsProgress = {}, allCards = [], nowMs = Date.now()) {
  let learned = 0;
  let due = 0;
  let favorites = 0;
  let masteredLongTerm = 0;

  for (const card of allCards) {
    const st = flashcardsProgress[card.id];
    if (!st) continue;
    if (st.favorite) favorites++;
    if (st.lastReviewedAt) {
      learned++;
      if (isCardDue(st, nowMs)) due++;
      if ((st.intervalDays || 0) >= 7) masteredLongTerm++;
    }
  }

  return {
    total: allCards.length,
    learned,
    newCount: Math.max(0, allCards.length - learned),
    due,
    favorites,
    masteredLongTerm
  };
}
