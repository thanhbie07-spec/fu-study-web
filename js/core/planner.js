import { computeProgressStats, getLocalDateIso, shuffleArray } from './engine.js';
import { gradedSample } from './gradedBank.js';
import { getFlashcardStats, isCardDue } from './srs.js';
import { DEFAULT_MAD101_BUNDLE, getDefaultExamConfig } from './subjectCatalog.js';

const DAY_MS = 24 * 60 * 60 * 1000;

export const INTENSITY_MULTIPLIERS = {
  relaxed: 0.75,
  balanced: 1.0,
  intensive: 1.35
};

export const INTENSITY_LABELS = {
  relaxed: 'Nhẹ nhàng',
  balanced: 'Cân bằng',
  intensive: 'Nước rút'
};

export const PHASE_META = {
  foundation: {
    key: 'foundation',
    label: 'Nền tảng & Lý thuyết',
    shortLabel: 'Nền tảng',
    tone: 'blue'
  },
  remediation: {
    key: 'remediation',
    label: 'Lấp lỗ hổng & Dạng yếu',
    shortLabel: 'Củng cố',
    tone: 'amber'
  },
  spaced_review: {
    key: 'spaced_review',
    label: 'Ôn ngắt quãng SRS & Câu sai',
    shortLabel: 'Ôn SRS',
    tone: 'green'
  },
  mock_sprint: {
    key: 'mock_sprint',
    label: 'Thi thử tổng duyệt',
    shortLabel: 'Thi thử',
    tone: 'red'
  }
};

function addDaysIso(isoDate, deltaDays) {
  const ms = Date.parse(`${isoDate}T00:00:00`);
  if (!Number.isFinite(ms)) return isoDate;
  return getLocalDateIso(ms + deltaDays * DAY_MS);
}

function totalActsForEntry(entry) {
  if (!entry) return 0;
  return (
    (Number(entry.questionsPracticed) || 0) +
    (Number(entry.examsSubmitted) || 0) * 5 +
    (Number(entry.flashcardsReviewed) || 0) +
    (Number(entry.lessonsLearned) || 0) * 3
  );
}

/**
 * Tính chuỗi ngày học (streak), tốc độ 7 ngày gần nhất và số ngày bị bỏ lỡ.
 */
export function computeStudyStreakAndVelocity(progress = {}, todayIso = getLocalDateIso()) {
  const log = progress.activityLog || {};
  const todayEntry = log[todayIso] || {};
  const todayActivity = {
    questionsPracticed: Number(todayEntry.questionsPracticed) || 0,
    examsSubmitted: Number(todayEntry.examsSubmitted) || 0,
    flashcardsReviewed: Number(todayEntry.flashcardsReviewed) || 0,
    lessonsLearned: Number(todayEntry.lessonsLearned) || 0
  };

  // Current streak: count backwards from today (or yesterday if today hasn't started yet)
  let currentStreakDays = 0;
  const startOffset = totalActsForEntry(log[todayIso]) > 0 ? 0 : 1;
  for (let i = startOffset; i < 365; i += 1) {
    const iso = addDaysIso(todayIso, -i);
    if (totalActsForEntry(log[iso]) > 0) currentStreakDays += 1;
    else break;
  }

  // Longest streak across recorded keys
  const activeDates = Object.keys(log)
    .filter(k => /^\d{4}-\d{2}-\d{2}$/.test(k) && totalActsForEntry(log[k]) > 0)
    .sort();
  let longestStreakDays = 0;
  let running = 0;
  let prevMs = null;
  for (const iso of activeDates) {
    const ms = Date.parse(`${iso}T00:00:00`);
    if (prevMs !== null && Math.round((ms - prevMs) / DAY_MS) === 1) {
      running += 1;
    } else {
      running = 1;
    }
    if (running > longestStreakDays) longestStreakDays = running;
    prevMs = ms;
  }

  // Last 7 days velocity
  let activeDaysLast7 = 0;
  let questionsLast7 = 0;
  for (let i = 0; i < 7; i += 1) {
    const iso = addDaysIso(todayIso, -i);
    const e = log[iso];
    if (totalActsForEntry(e) > 0) activeDaysLast7 += 1;
    questionsLast7 += Number(e?.questionsPracticed) || 0;
  }
  const avgQuestionsPerActiveDay = activeDaysLast7 > 0 ? Math.round(questionsLast7 / activeDaysLast7) : 0;
  const adherencePctLast7 = Math.round((activeDaysLast7 / 7) * 100);

  let missedDaysSinceLastActive = 0;
  if (activeDates.length > 0) {
    const lastActive = activeDates[activeDates.length - 1];
    const diff = Math.round((Date.parse(`${todayIso}T00:00:00`) - Date.parse(`${lastActive}T00:00:00`)) / DAY_MS);
    missedDaysSinceLastActive = Math.max(0, diff - (totalActsForEntry(log[todayIso]) > 0 ? 0 : 1));
  }

  return {
    currentStreakDays,
    longestStreakDays,
    activeDaysLast7,
    questionsLast7,
    avgQuestionsPerActiveDay,
    adherencePctLast7,
    missedDaysSinceLastActive,
    todayActivity
  };
}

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
  const planCfg = {
    examDate: null,
    targetScore: 8.0,
    dailyMinutes: 45,
    dailyQuestions: 15,
    intensity: 'balanced',
    ...(progress.studyPlan || {})
  };

  const stats = computeProgressStats(progress, bundle);
  const fcList = Array.isArray(allCards) ? allCards : bundle.flashcards;
  const fcStats = fcList.length > 0 ? getFlashcardStats(progress.flashcards || {}, fcList) : { due: 0, newCount: 0, learned: 0, total: 0 };
  const checklist = progress.dailyChecklist?.[todayIso] || {};
  const velocity = computeStudyStreakAndVelocity(progress, todayIso);
  const todayAct = velocity.todayActivity;

  let daysLeft = null;
  if (planCfg.examDate) {
    const todayMs = Date.parse(`${todayIso}T00:00:00`);
    const examMs = Date.parse(`${planCfg.examDate}T00:00:00`);
    if (Number.isFinite(todayMs) && Number.isFinite(examMs)) {
      daysLeft = Math.max(0, Math.ceil((examMs - todayMs) / DAY_MS));
    }
  }

  const resolveDone = (id, autoDone) => (typeof checklist[id] === 'boolean' ? checklist[id] : autoDone);
  const tasks = [];

  if (fcList.length > 0) {
    if (fcStats.due > 0) {
      const target = Math.min(5, fcStats.due);
      const autoDone = todayAct.flashcardsReviewed >= target;
      tasks.push({
        id: 'task_fc_due',
        priority: 1,
        title: `Ôn ${fcStats.due} flashcard đến hạn`,
        detail: 'Củng cố trí nhớ dài hạn theo lịch lặp lại ngắt quãng.',
        progressText: `Hôm nay đã ôn ${todayAct.flashcardsReviewed} thẻ`,
        autoDone,
        actionType: 'flashcards_due',
        done: resolveDone('task_fc_due', autoDone)
      });
    } else if (fcStats.newCount > 0) {
      const target = Math.min(5, fcStats.newCount);
      const autoDone = todayAct.flashcardsReviewed >= target;
      tasks.push({
        id: 'task_fc_new',
        priority: 1,
        title: `Học ${target} flashcard mới (${fcStats.learned}/${fcStats.total} thẻ đã học)`,
        detail: 'Mở khóa thẻ mới ở chuyên đề bạn đang theo học.',
        progressText: `Hôm nay đã ôn ${todayAct.flashcardsReviewed}/${target} thẻ`,
        autoDone,
        actionType: 'flashcards',
        done: resolveDone('task_fc_new', autoDone)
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
      progressText: `${stats.needsReviewCount} câu đang chờ sửa`,
      autoDone: false,
      actionType: 'mistakes',
      done: resolveDone('task_mistakes', false)
    });
  }

  const weakTopics = bundle.topicOrder
    .map(topic => {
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
      detail: 'Luyện tập lại để nâng tỷ lệ đúng lên trên 70%.',
      progressText: `Đã thử ${weakest.attempted} câu ở chuyên đề này`,
      autoDone: false,
      actionType: 'practice_topic',
      topic: weakest.topic,
      done: resolveDone('task_weak_topic', false)
    });
  }

  const lessonTopics = bundle.lessons.map(l => l.topic);
  const nextUnlearned = lessonTopics.find(t => !(progress.learnedLessons && progress.learnedLessons[t]));
  if (nextUnlearned) {
    const autoDone = todayAct.lessonsLearned >= 1;
    tasks.push({
      id: 'task_learn_topic',
      priority: 4,
      title: `Học lý thuyết bài tiếp theo: ${nextUnlearned}`,
      detail: `Đọc tóm tắt, ví dụ minh họa và xác nhận đã học (${stats.learnedCount}/${lessonTopics.length} bài).`,
      progressText: `Hôm nay đã học ${todayAct.lessonsLearned} bài`,
      autoDone,
      actionType: 'learn_topic',
      topic: nextUnlearned,
      done: resolveDone('task_learn_topic', autoDone)
    });
  }

  const dailyGoalQuestions = Math.max(1, Number(planCfg.dailyQuestions) || 15);
  const bankSize = bundle.allQuestions.length;
  const sessionSuggestedQuestions = bankSize > 0 ? Math.min(dailyGoalQuestions, bankSize) : 0;
  const defaultExamCfg = getDefaultExamConfig(bundle);

  if (bankSize > 0) {
    const autoDone = todayAct.questionsPracticed >= sessionSuggestedQuestions || todayAct.examsSubmitted >= 1;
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
      progressText: `Hôm nay đã làm ${todayAct.questionsPracticed}/${sessionSuggestedQuestions} câu${todayAct.examsSubmitted > 0 ? ` · ${todayAct.examsSubmitted} đề thi` : ''}`,
      autoDone,
      suggestedCount: sessionSuggestedQuestions,
      dailyGoalQuestions,
      examModeKey: defaultExamCfg?.key || null,
      actionType: defaultExamCfg ? 'exam_standard' : 'practice_all',
      done: resolveDone('task_daily_practice', autoDone)
    });
  }

  const doneCount = tasks.filter(t => t.done).length;
  return {
    todayIso,
    daysLeft,
    planCfg,
    velocity,
    dailyGoalQuestions,
    sessionSuggestedQuestions,
    bankQuestionCount: bankSize,
    tasks,
    doneCount,
    totalTasks: tasks.length,
    completionPct: tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0
  };
}

/**
 * Hàng đợi ôn tập thông minh kết hợp đường cong quên lãng:
 * 1. Flashcard đến hạn (SRS)
 * 2. Câu sai chưa sửa + câu đã sửa đến hạn nhắc lại (3 -> 6 -> 12 -> 24 ngày)
 * 3. Chuyên đề yếu (<70%) hoặc lâu chưa ôn (>=7 ngày)
 * 4. Câu chưa làm theo tỉ lệ độ khó 30/40/30
 */
export function buildSmartReviewQueue(
  progress = {},
  bundle = DEFAULT_MAD101_BUNDLE,
  nowMs = Date.now(),
  rng = Math.random
) {
  const bank = Array.isArray(bundle?.bankQuestions)
    ? bundle.bankQuestions
    : Array.isArray(bundle?.allQuestions)
      ? bundle.allQuestions
      : [];
  const bankById = new Map(bank.map(q => [String(q.id), q]));
  const dailyGoal = Math.max(1, Math.min(bank.length || 1, Number(progress.studyPlan?.dailyQuestions) || 15));

  // 1. Due flashcards
  const dueFlashcards = (bundle?.flashcards || [])
    .filter(c => isCardDue(progress.flashcards?.[c.id], nowMs))
    .map(c => c.id);

  // 2. Overdue mistakes (needs_review + due fixed retention checks)
  const needsReviewEntries = [];
  const retentionDueEntries = [];
  for (const m of Object.values(progress.mistakeBook || {})) {
    if (!m || !bankById.has(String(m.questionId))) continue;
    if (m.status === 'needs_review') {
      needsReviewEntries.push(m);
    } else if (m.status === 'fixed' && Number.isFinite(m.lastAttemptAt)) {
      const intervalDays = 3 * (2 ** Math.min(3, Math.max(0, (Number(m.fixCount) || 1) - 1)));
      if (nowMs - m.lastAttemptAt >= intervalDays * DAY_MS) {
        retentionDueEntries.push(m);
      }
    }
  }
  needsReviewEntries.sort((a, b) => (b.wrongCount || 0) - (a.wrongCount || 0) || (a.lastAttemptAt || 0) - (b.lastAttemptAt || 0));
  retentionDueEntries.sort((a, b) => (a.lastAttemptAt || 0) - (b.lastAttemptAt || 0));
  const overdueMistakeIds = [
    ...needsReviewEntries.map(m => bankById.get(String(m.questionId)).id),
    ...retentionDueEntries.map(m => bankById.get(String(m.questionId)).id)
  ];

  // 3. Decaying or weak topics
  const topicStats = new Map();
  for (const q of bank) {
    if (!q.topic) continue;
    const exam = progress.examLatest?.[q.id];
    const practice = progress.practiceLatest?.[q.id];
    const latest = !exam || (practice?.updatedAt ?? 0) > (exam.updatedAt ?? 0) ? practice : exam;
    if (typeof latest?.isCorrect !== 'boolean') continue;
    const row = topicStats.get(q.topic) || { topic: q.topic, attempted: 0, correct: 0, lastAt: 0 };
    row.attempted += 1;
    if (latest.isCorrect) row.correct += 1;
    const ts = Number(latest.updatedAt) || 0;
    if (ts > row.lastAt) row.lastAt = ts;
    topicStats.set(q.topic, row);
  }

  const decayingTopics = [...topicStats.values()]
    .map(r => {
      const accPct = Math.round((r.correct / r.attempted) * 100);
      const daysSince = r.lastAt > 0 ? Math.floor((nowMs - r.lastAt) / DAY_MS) : 0;
      const isWeak = r.attempted >= 2 && accPct < 70;
      const isDecaying = r.lastAt > 0 && daysSince >= 7;
      return { ...r, accPct, daysSince, isWeak, isDecaying };
    })
    .filter(r => r.isWeak || r.isDecaying)
    .sort((a, b) => Number(b.isWeak) - Number(a.isWeak) || a.accPct - b.accPct || b.daysSince - a.daysSince);

  // Build recommended question list up to dailyGoal
  const picked = [];
  const seen = new Set();
  const pushId = id => {
    const k = String(id);
    if (seen.has(k) || !bankById.has(k) || picked.length >= dailyGoal) return;
    seen.add(k);
    picked.push(bankById.get(k).id);
  };

  for (const id of overdueMistakeIds) pushId(id);

  if (picked.length < dailyGoal && decayingTopics.length > 0) {
    const decayTopicSet = new Set(decayingTopics.slice(0, 4).map(t => t.topic));
    const topicPool = shuffleArray(bank.filter(q => decayTopicSet.has(q.topic) && !seen.has(String(q.id))), rng);
    for (const q of topicPool) {
      pushId(q.id);
      if (picked.length >= dailyGoal) break;
    }
  }

  if (picked.length < dailyGoal) {
    const remainPool = shuffleArray(bank.filter(q => !seen.has(String(q.id))), rng);
    const graded = gradedSample(remainPool, dailyGoal - picked.length, progress, { balanceTopics: true });
    for (const q of graded) pushId(q.id);
  }

  return {
    dueFlashcards,
    dueFlashcardCount: dueFlashcards.length,
    overdueMistakeIds,
    overdueMistakeCount: overdueMistakeIds.length,
    needsReviewCount: needsReviewEntries.length,
    retentionDueCount: retentionDueEntries.length,
    decayingTopics,
    recommendedQuestionIds: picked,
    recommendedCount: picked.length
  };
}

/**
 * Xây dựng lộ trình đa ngày thích ứng (4 giai đoạn) đến ngày thi hoặc 14 ngày cuốn chiếu.
 */
export function buildMultiDaySchedule(
  progress = {},
  bundle = DEFAULT_MAD101_BUNDLE,
  todayIso = getLocalDateIso(),
  options = {}
) {
  const cfg = {
    examDate: null,
    targetScore: 8.0,
    dailyMinutes: 45,
    dailyQuestions: 15,
    intensity: 'balanced',
    ...(progress.studyPlan || {})
  };
  const intensity = INTENSITY_MULTIPLIERS[cfg.intensity] ? cfg.intensity : 'balanced';
  const mult = INTENSITY_MULTIPLIERS[intensity];

  let daysLeft = null;
  let isRolling = true;
  if (cfg.examDate) {
    const todayMs = Date.parse(`${todayIso}T00:00:00`);
    const examMs = Date.parse(`${cfg.examDate}T00:00:00`);
    if (Number.isFinite(todayMs) && Number.isFinite(examMs)) {
      daysLeft = Math.max(0, Math.ceil((examMs - todayMs) / DAY_MS));
      isRolling = false;
    }
  }

  const maxHorizon = options.maxDays || 30;
  const horizonDays = isRolling ? 14 : Math.max(1, Math.min(maxHorizon, daysLeft || 1));

  const stats = computeProgressStats(progress, bundle);
  const unlearnedLessons = (bundle.lessons || [])
    .map(l => l.topic)
    .filter(t => !(progress.learnedLessons && progress.learnedLessons[t]));

  const weakTopics = (bundle.topicOrder || [])
    .map(topic => {
      const st = stats.examTopicStats[topic]?.attempted >= 2
        ? stats.examTopicStats[topic]
        : stats.practiceTopicStats[topic];
      const acc = st && st.attempted >= 2 ? st.correct / st.attempted : null;
      return { topic, acc };
    })
    .filter(x => x.acc !== null && x.acc < 0.7)
    .sort((a, b) => a.acc - b.acc)
    .map(x => x.topic);

  const remainingQuestions = Math.max(0, stats.totalQuestionsInBank - stats.uniqueAttemptedCount) + stats.needsReviewCount;
  const minutes = Math.min(240, Math.max(15, Math.round(Number(cfg.dailyMinutes) || 45)));
  const recent = [...(progress.examHistory || [])]
    .filter(e => e.totalQuestions > 0 && Number.isFinite(e.score10) && e.spentSeconds > 0)
    .sort((a,b) => b.submittedAt - a.submittedAt).slice(0,5);
  const pace = recent.map(e => e.spentSeconds / e.totalQuestions).sort((a,b) => a-b);
  const secondsPerQuestion = pace.length >= 3
    ? Math.max(30, Math.min(300, Math.round(pace[Math.floor(pace.length / 2)]))) : 90;
  const belowTarget = recent.length >= 3 && recent.reduce((s,e) => s+e.score10,0) / recent.length < Number(cfg.targetScore);
  const reviewMinutes = Math.ceil(minutes * (belowTarget ? 0.4 : 0.2));
  const capacity = Math.max(1, Math.floor((minutes - reviewMinutes) * 60 / secondsPerQuestion));
  const preferred = Math.max(1, Math.round((Number(cfg.dailyQuestions) || 15) * mult));
  const requiredDailyForExam = !isRolling && daysLeft > 0 ? Math.ceil(remainingQuestions / daysLeft) : preferred;
  const baseDailyQs = Math.min(capacity, Math.max(preferred, Math.min(requiredDailyForExam, Math.ceil(preferred * 1.25))));
  const overloadWarning = requiredDailyForExam > capacity;

  const days = [];
  let lessonCursor = 0;

  for (let i = 0; i < horizonDays; i += 1) {
    const dateIso = addDaysIso(todayIso, i);
    const ratio = horizonDays === 1 ? 1 : i / (horizonDays - 1);

    let phaseKey = 'spaced_review';
    const isFinalSprint = !isRolling && (i >= horizonDays - Math.min(3, Math.max(1, Math.ceil(horizonDays * 0.25))));
    if (isFinalSprint) {
      phaseKey = 'mock_sprint';
    } else if (lessonCursor < unlearnedLessons.length && ratio < 0.45) {
      phaseKey = 'foundation';
    } else if (weakTopics.length > 0 && ratio < 0.75) {
      phaseKey = 'remediation';
    } else if (ratio >= 0.8 && !isRolling) {
      phaseKey = 'mock_sprint';
    } else {
      phaseKey = 'spaced_review';
    }

    const phaseMeta = PHASE_META[phaseKey];
    let lessonTopic = null;
    if (phaseKey === 'foundation' && lessonCursor < unlearnedLessons.length) {
      lessonTopic = unlearnedLessons[lessonCursor++];
    }

    const focusTopics = [];
    if (lessonTopic) focusTopics.push(lessonTopic);
    else if (phaseKey === 'remediation' && weakTopics.length > 0) {
      focusTopics.push(weakTopics[i % weakTopics.length]);
    } else if (bundle.topicOrder.length > 0) {
      focusTopics.push(bundle.topicOrder[i % bundle.topicOrder.length]);
    }

    const isMockExamDay = phaseKey === 'mock_sprint' || (i > 0 && (i + 1) % 7 === 0);
    const plannedQuestions = Math.min(
      capacity, bundle.allQuestions.length,
      isMockExamDay ? Math.max(baseDailyQs, 15) : baseDailyQs
    );
    const rawEst = Math.max(1, Math.round((plannedQuestions * secondsPerQuestion) / 60) + (lessonTopic ? 10 : 0));
    const plannedMinutes = plannedQuestions < baseDailyQs ? Math.min(minutes, rawEst) : minutes;

    days.push({
      dayNumber: i + 1,
      dateIso,
      isToday: i === 0,
      phaseKey,
      phaseLabel: phaseMeta.shortLabel,
      phaseFullLabel: phaseMeta.label,
      phaseTone: phaseMeta.tone,
      lessonTopic,
      focusTopics,
      isMockExamDay,
      plannedQuestions,
      plannedMinutes
    });
  }

  return {
    todayIso,
    examDate: cfg.examDate,
    daysLeft,
    isRolling,
    intensity,
    intensityLabel: INTENSITY_LABELS[intensity],
    horizonDays,
    baseDailyQs,
    capacity, reviewMinutes, secondsPerQuestion, belowTarget,
    requiredDailyForExam,
    overloadWarning,
    days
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
      daysLeft = Math.max(1, Math.ceil((examMs - todayMs) / DAY_MS));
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
