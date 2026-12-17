import { computeProgressStats } from './engine.js';
import { getFlashcardStats } from './srs.js';
import { DEFAULT_MAD101_BUNDLE, getDefaultExamConfig } from './subjectCatalog.js';

/**
 * Tạo kế hoạch học tập hằng ngày từ dữ liệu thực tế theo thứ tự ưu tiên:
 * 1. Flashcard đến hạn
 * 2. Câu từng trả lời sai (Cần ôn)
 * 3. Chuyên đề có tỷ lệ đúng thấp (chỉ xét khi đã thử >= 2 câu)
 * 4. Kiến thức chưa học
 * 5. Đề thi thử tổng hợp
 */
export function generateStudyPlan(
  progress,
  allCards,
  todayIso,
  bundle = DEFAULT_MAD101_BUNDLE
) {
  const planCfg = progress.studyPlan || {
    examDate: null,
    targetScore: 8.0,
    dailyMinutes: 45,
    dailyQuestions: 15
  };

  const stats = computeProgressStats(progress, bundle);
  const fcList = Array.isArray(allCards) ? allCards : bundle.flashcards;
  const fcStats = fcList.length > 0 ? getFlashcardStats(progress.flashcards || {}, fcList) : { due: 0, newCount: 0, learned: 0, total: 0 };
  const checklist = progress.dailyChecklist?.[todayIso] || {};

  let daysLeft = null;
  if (planCfg.examDate) {
    const todayMs = Date.parse(`${todayIso}T00:00:00`);
    const examMs = Date.parse(`${planCfg.examDate}T00:00:00`);
    if (Number.isFinite(todayMs) && Number.isFinite(examMs)) {
      daysLeft = Math.max(0, Math.ceil((examMs - todayMs) / (24 * 60 * 60 * 1000)));
    }
  }

  const tasks = [];

  if (fcList.length > 0) {
    if (fcStats.due > 0) {
      tasks.push({
        id: 'task_fc_due',
        priority: 1,
        title: `Ôn ${fcStats.due} flashcard đến hạn`,
        detail: 'Củng cố trí nhớ dài hạn theo lịch lặp lại ngắt quãng.',
        actionType: 'flashcards_due',
        done: Boolean(checklist.task_fc_due)
      });
    } else if (fcStats.newCount > 0) {
      tasks.push({
        id: 'task_fc_new',
        priority: 1,
        title: `Học ${Math.min(5, fcStats.newCount)} flashcard mới (${fcStats.learned}/${fcStats.total} thẻ đã học)`,
        detail: 'Mở khóa thẻ mới ở chuyên đề bạn đang theo học.',
        actionType: 'flashcards',
        done: Boolean(checklist.task_fc_new)
      });
    }
  }

  if (stats.needsReviewCount > 0) {
    const batch = Math.min(5, stats.needsReviewCount);
    tasks.push({
      id: 'task_mistakes',
      priority: 2,
      title: `Làm lại ${batch} câu trong Sổ câu sai (tổng ${stats.needsReviewCount} câu cần ôn)`,
      detail: 'Chuyển các câu sai/bỏ trống sang trạng thái Đã sửa.',
      actionType: 'mistakes',
      done: Boolean(checklist.task_mistakes)
    });
  }

  // Chuyên đề tỷ lệ đúng thấp (xét từ >= 2 câu đã thử để tránh kết luận vội)
  const weakTopics = bundle.topicOrder.map(topic => {
    const st = stats.examTopicStats[topic]?.attempted >= 2
      ? stats.examTopicStats[topic]
      : stats.practiceTopicStats[topic];
    const acc = st && st.attempted >= 2 ? st.correct / st.attempted : null;
    return { topic, acc, attempted: st?.attempted || 0 };
  })
    .filter(x => x.acc !== null && x.acc < 0.7)
    .sort((a, b) => a.acc - b.acc);

  if (weakTopics.length > 0) {
    const weakest = weakTopics[0];
    tasks.push({
      id: 'task_weak_topic',
      priority: 3,
      title: `Củng cố chuyên đề yếu: ${weakest.topic} (${Math.round(weakest.acc * 100)}%)`,
      detail: `Luyện tập lại để nâng tỷ lệ đúng lên trên 70%.`,
      actionType: 'practice_topic',
      topic: weakest.topic,
      done: Boolean(checklist.task_weak_topic)
    });
  }

  const lessonTopics = bundle.lessons.map(l => l.topic);
  const nextUnlearned = lessonTopics.find(t => !(progress.learnedLessons && progress.learnedLessons[t]));
  if (nextUnlearned) {
    tasks.push({
      id: 'task_learn_topic',
      priority: 4,
      title: `Học lý thuyết bài tiếp theo: ${nextUnlearned}`,
      detail: `Đọc tóm tắt, ví dụ minh họa và xác nhận đã học (${stats.learnedCount}/${lessonTopics.length} bài).`,
      actionType: 'learn_topic',
      topic: nextUnlearned,
      done: Boolean(checklist.task_learn_topic)
    });
  }

  const dailyGoalQuestions = Math.max(1, Number(planCfg.dailyQuestions) || 15);
  const bankSize = bundle.allQuestions.length;
  const sessionSuggestedQuestions = bankSize > 0 ? Math.min(dailyGoalQuestions, bankSize) : 0;
  const defaultExamCfg = getDefaultExamConfig(bundle);

  if (bankSize > 0) {
    const title =
      dailyGoalQuestions > bankSize
        ? defaultExamCfg
          ? `Luyện tối đa ${sessionSuggestedQuestions} câu khác nhau/lượt hoặc làm đề ${defaultExamCfg.questionCount} câu`
          : `Luyện tối đa ${sessionSuggestedQuestions} câu khác nhau/lượt`
        : defaultExamCfg
          ? `Luyện ${sessionSuggestedQuestions} câu hoặc làm 1 đề thi thử (${defaultExamCfg.questionCount} câu)`
          : `Luyện ${sessionSuggestedQuestions} câu tự luyện`;

    const detail =
      dailyGoalQuestions > bankSize
        ? `Mục tiêu ngày: ${dailyGoalQuestions} câu • ${planCfg.dailyMinutes || 45} phút • Điểm mục tiêu: ${planCfg.targetScore || 8.0}/10 (ngân hàng hiện có ${bankSize} câu).`
        : `Mục tiêu ngày: ${dailyGoalQuestions} câu • ${planCfg.dailyMinutes || 45} phút • Điểm mục tiêu: ${planCfg.targetScore || 8.0}/10.`;

    tasks.push({
      id: 'task_daily_practice',
      priority: 5,
      title,
      detail,
      suggestedCount: sessionSuggestedQuestions,
      dailyGoalQuestions,
      examModeKey: defaultExamCfg?.key || null,
      actionType: defaultExamCfg ? 'exam_standard' : 'practice_all',
      done: Boolean(checklist.task_daily_practice)
    });
  }

  const doneCount = tasks.filter(t => t.done).length;
  return {
    todayIso,
    daysLeft,
    planCfg,
    dailyGoalQuestions,
    sessionSuggestedQuestions,
    bankQuestionCount: bankSize,
    tasks,
    doneCount,
    totalTasks: tasks.length,
    completionPct: tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0
  };
}

export function adjustPlanForMissedDays(progress, todayIso, bundle = DEFAULT_MAD101_BUNDLE) {
  const cfg = progress.studyPlan || {};
  const stats = computeProgressStats(progress, bundle);
  const remainingLessons = Math.max(0, stats.totalLessons - stats.learnedCount);
  const remainingQuestions = Math.max(0, stats.totalQuestionsInBank - stats.uniqueAttemptedCount) + stats.needsReviewCount;

  let daysLeft = 7;
  if (cfg.examDate) {
    const todayMs = Date.parse(`${todayIso}T00:00:00`);
    const examMs = Date.parse(`${cfg.examDate}T00:00:00`);
    if (Number.isFinite(todayMs) && Number.isFinite(examMs)) {
      daysLeft = Math.max(1, Math.ceil((examMs - todayMs) / (24 * 60 * 60 * 1000)));
    }
  }

  const suggestedDailyQuestions = Math.min(35, Math.max(10, Math.ceil(remainingQuestions / daysLeft)));
  const suggestedDailyMinutes = Math.min(120, Math.max(30, Math.round(suggestedDailyQuestions * 2.5 + remainingLessons * 5)));

  return {
    ...progress,
    studyPlan: {
      ...cfg,
      dailyQuestions: suggestedDailyQuestions,
      dailyMinutes: suggestedDailyMinutes,
      lastAdjustedAt: todayIso
    }
  };
}
