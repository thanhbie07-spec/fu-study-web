import { computeProgressStats, getLocalDateIso } from './engine.js';
import { getFlashcardStats } from './srs.js';
import { DEFAULT_MAD101_BUNDLE } from './subjectCatalog.js';

/**
 * Tổng hợp dữ liệu biểu đồ thống kê nâng cao từ dữ liệu thực tế.
 * Không tạo số liệu giả; tách riêng Luyện tập và Thi thử.
 * Không kết luận "đã thành thạo" nếu số câu đã thử < 3.
 */
export function buildAdvancedAnalytics(
  progress,
  allCards = [],
  nowMs = Date.now(),
  bundle = DEFAULT_MAD101_BUNDLE
) {
  const baseStats = computeProgressStats(progress, bundle);
  const fcStats = allCards.length > 0
    ? getFlashcardStats(progress.flashcards || {}, allCards, nowMs)
    : { total: 0, learned: 0, newCount: 0, due: 0, masteredLongTerm: 0, favorites: 0 };
  const examHistory = [...(progress.examHistory || [])].reverse(); // cũ -> mới

  const scoreTrend = examHistory.map((e, idx) => ({
    label: `#${idx + 1}`,
    title: e.title,
    score10: e.score10,
    dateLabel: new Date(e.submittedAt).toLocaleDateString('vi-VN')
  }));

  const examComparison = (progress.examHistory || []).slice(0, 6).map((e, idx, arr) => {
    const prev = arr[idx + 1];
    const delta = prev ? Number((e.score10 - prev.score10).toFixed(2)) : null;
    return {
      title: e.title,
      score10: e.score10,
      correctCount: e.correctCount,
      totalQuestions: e.totalQuestions,
      delta,
      submittedAt: e.submittedAt
    };
  });

  const topicAccuracy = bundle.topicOrder.map(topic => {
    const ex = baseStats.examTopicStats[topic];
    const pr = baseStats.practiceTopicStats[topic];
    return {
      topic,
      examPct: ex.attempted > 0 ? Math.round((ex.correct / ex.attempted) * 100) : null,
      examSample: `${ex.correct}/${ex.attempted}`,
      examEnoughSample: ex.attempted >= 3,
      practicePct: pr.attempted > 0 ? Math.round((pr.correct / pr.attempted) * 100) : null,
      practiceSample: `${pr.correct}/${pr.attempted}`,
      practiceEnoughSample: pr.attempted >= 3
    };
  });

  // 14 ngày gần nhất cho biểu đồ cột số câu luyện mỗi ngày
  const dailyPractice14 = [];
  for (let i = 13; i >= 0; i--) {
    const iso = getLocalDateIso(nowMs - i * 24 * 60 * 60 * 1000);
    const entry = progress.activityLog?.[iso];
    dailyPractice14.push({
      dateIso: iso,
      shortDate: iso.slice(5),
      count: entry ? entry.questionsPracticed || 0 : 0
    });
  }

  // 56 ngày (8 tuần) cho heatmap hoạt động
  const heatmap56 = [];
  for (let i = 55; i >= 0; i--) {
    const iso = getLocalDateIso(nowMs - i * 24 * 60 * 60 * 1000);
    const entry = progress.activityLog?.[iso];
    const totalActs = entry
      ? (entry.questionsPracticed || 0) +
        (entry.examsSubmitted || 0) * 5 +
        (entry.flashcardsReviewed || 0) +
        (entry.lessonsLearned || 0) * 3
      : 0;
    const level = totalActs === 0 ? 0 : totalActs <= 3 ? 1 : totalActs <= 10 ? 2 : totalActs <= 20 ? 3 : 4;
    heatmap56.push({ dateIso: iso, totalActs, level });
  }

  return {
    baseStats,
    fcStats,
    scoreTrend,
    examComparison,
    topicAccuracy,
    dailyPractice14,
    heatmap56
  };
}

// Count each question once across practice and exams in the selected scope.
export function chapterReport(bank, progress = {}) {
  const chapters = new Map();
  const topics = new Map();
  for (const q of bank) {
    const key = Number(q.chapter);
    const row = chapters.get(key) || {chapter:key,size:0,attempted:0,correct:0};
    row.size++;
    chapters.set(key,row);
    const exam = progress.examLatest?.[q.id];
    const practice = progress.practiceLatest?.[q.id];
    const latest = !exam || (practice?.updatedAt ?? 0) > (exam.updatedAt ?? 0) ? practice : exam;
    if (typeof latest?.isCorrect !== 'boolean') continue;
    row.attempted++;
    row.correct += Number(latest.isCorrect);
    const t = topics.get(q.topic) || {topic:q.topic,attempted:0,correct:0};
    t.attempted++;
    t.correct += Number(latest.isCorrect);
    topics.set(q.topic,t);
  }
  const rate = r => r.correct/r.attempted;
  const weak = [...topics.values()].filter(t=>t.attempted>=3 && rate(t)<0.7)
    .sort((a,b)=>rate(a)-rate(b) || b.attempted-a.attempted).slice(0,3);
  let seconds = 0, questions = 0;
  for (const e of progress.examHistory || []) {
    if (!Number.isFinite(e.spentSeconds) || e.spentSeconds<0 || !(e.totalQuestions>0)) continue;
    seconds += e.spentSeconds;
    questions += Number(e.totalQuestions);
  }
  return {rows:[...chapters.values()].sort((a,b)=>a.chapter-b.chapter),weak,
    secondsPerQuestion:questions ? Math.round(seconds/questions) : null};
}
