import { ALL_QUESTIONS_BY_ID } from '../data/questions.js';

/**
 * Chuẩn hóa ID câu hỏi dùng chung cho cả bộ lõi (số 1..45) và bộ mở rộng ('idx_*').
 * Không ép kiểu chuỗi 'idx_*' thành Number (tránh NaN).
 */
export function normalizeQuestionId(rawId, questionsById = ALL_QUESTIONS_BY_ID) {
  if (rawId === null || rawId === undefined) return null;
  if (typeof rawId === 'number' && !Number.isFinite(rawId)) return null;

  const key = String(rawId).trim();
  if (!key || key === 'NaN' || key === 'undefined' || key === 'null') return null;

  if (questionsById) {
    const found = questionsById[key];
    return found ? found.id : null;
  }

  return /^\d+$/.test(key) ? Number(key) : key;
}

export function questionIdKey(rawId, questionsById = ALL_QUESTIONS_BY_ID) {
  const norm = normalizeQuestionId(rawId, questionsById);
  return norm === null ? null : String(norm);
}

export function dedupeValidQuestionIds(ids, questionsById = ALL_QUESTIONS_BY_ID) {
  if (!Array.isArray(ids)) return [];
  const seen = new Set();
  const out = [];
  for (const raw of ids) {
    const norm = normalizeQuestionId(raw, questionsById);
    if (norm === null) continue;
    const key = String(norm);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(norm);
  }
  return out;
}

export function getQuestionById(rawId, questionsById = ALL_QUESTIONS_BY_ID) {
  const key = questionIdKey(rawId, questionsById);
  if (key === null) return null;
  return questionsById[key] || null;
}
