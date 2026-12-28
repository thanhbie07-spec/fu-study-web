import { computeProgressStats, getLocalDateIso } from './engine.js';
import {
  DIFFICULTY_ORDER,
  DIFFICULTY_VI_LABELS,
  getQuestionFamily,
  resolveDifficulty
} from './gradedBank.js';
import { getFlashcardStats } from './srs.js';
import { DEFAULT_MAD101_BUNDLE } from './subjectCatalog.js';

const DIFFICULTY_WEIGHT = { easy: 1.0, medium: 1.5, hard: 2.0 };

const SKILL_VI_LABELS = {
  conditional_forms: 'Mệnh đề đảo / phản đảo',
  truth_table: 'Bảng chân trị',
  tautology_class: 'Hằng đúng / mâu thuẫn',
  logical_equiv: 'Tương đương logic & De Morgan',
  negation: 'Phủ định mệnh đề',
  nested_quantifiers: 'Lượng từ lồng nhau',
  rules_of_inference: 'Quy tắc suy luận',
  bitwise_logic: 'Phép toán bit & XOR',
  set_cardinality_power: 'Tập lũy thừa & lực lượng',
  set_operations: 'Phép toán tập hợp',
  function_classification: 'Đơn ánh / toàn ánh / song ánh',
  function_composition: 'Hàm hợp',
  floor_ceiling: 'Hàm sàn / trần',
  summations: 'Tổng & cấp số',
  binary_search: 'Tìm kiếm nhị phân',
  linear_search: 'Tìm kiếm tuyến tính',
  sorting: 'Thuật toán sắp xếp',
  greedy_change: 'Thuật toán tham lam',
  asymptotic_growth: 'Độ phức tạp Big-O / Θ / Ω',
  loop_complexity: 'Phân tích vòng lặp',
  modular_arith: 'Số học đồng dư (mod/div)',
  base_conversion: 'Chuyển đổi hệ cơ số',
  gcd_primes: 'GCD / LCM / số nguyên tố',
  hash_prng: 'Hàm băm & PRNG',
  induction: 'Quy nạp toán học',
  recursive_def: 'Định nghĩa đệ quy',
  recursive_calls: 'Lời gọi đệ quy',
  pigeonhole: 'Nguyên lý Dirichlet',
  counting_rules: 'Quy tắc cộng / nhân / bù trừ',
  perm_comb: 'Hoán vị & tổ hợp',
  bitstring_recurrence: 'Truy hồi xâu nhị phân',
  master_dnc: 'Định lý Master & chia để trị',
  dijkstra: 'Đường đi ngắn nhất Dijkstra',
  degree_sequence: 'Bậc đỉnh & Handshaking',
  bipartite: 'Đồ thị hai phía',
  hypercube: 'Đồ thị siêu lập phương Qn',
  wheel: 'Đồ thị bánh xe Wn',
  adjacency_matrix: 'Ma trận kề',
  incidence_matrix: 'Ma trận liên thuộc',
  isomorphism: 'Đẳng cấu đồ thị',
  scc: 'Thành phần liên thông mạnh',
  cut_vertex: 'Đỉnh khớp (cut vertex)',
  bridge: 'Cạnh cầu (bridge)',
  walks_matrix: 'Số đường đi (A^k)',
  euler: 'Đường đi / chu trình Euler',
  hamilton: 'Đường đi / chu trình Hamilton',
  planar: 'Đồ thị phẳng',
  coloring: 'Tô màu đồ thị',
  huffman: 'Mã hóa Huffman',
  prefix_code: 'Mã tiền tố (prefix code)',
  decision_tree_coins: 'Cây quyết định cân đồng xu',
  bst: 'Cây tìm kiếm nhị phân (BST)',
  preorder: 'Duyệt tiền thứ tự (Preorder)',
  inorder: 'Duyệt trung thứ tự (Inorder)',
  postorder: 'Duyệt hậu thứ tự (Postorder)',
  prefix_notation: 'Biểu thức tiền tố (Polish)',
  postfix_notation: 'Biểu thức hậu tố (RPN)',
  dfs: 'Duyệt theo chiều sâu (DFS)',
  bfs: 'Duyệt theo chiều rộng (BFS)',
  prim: 'Thuật toán Prim',
  kruskal: 'Thuật toán Kruskal',
  mst: 'Cây khung nhỏ nhất (MST)',
  spanning_tree: 'Cây khung (Spanning tree)',
  m_ary_tree: 'Cây m-phân đầy đủ',
  tree_terminology: 'Thuật ngữ cây có gốc'
};

export function formatSkillFamilyLabel(familyKey, topicMetaMap = {}) {
  const raw = String(familyKey || 'misc');
  const sepIdx = raw.indexOf('::');
  if (sepIdx === -1) return raw;
  const code = raw.slice(0, sepIdx);
  const skill = raw.slice(sepIdx + 2);
  const vi = SKILL_VI_LABELS[skill] || skill.replace(/_/g, ' ');
  return code ? `${code} · ${vi}` : vi;
}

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
    const row = chapters.get(key) || { chapter: key, size: 0, attempted: 0, correct: 0 };
    row.size++;
    chapters.set(key, row);
    const exam = progress.examLatest?.[q.id];
    const practice = progress.practiceLatest?.[q.id];
    const latest = !exam || (practice?.updatedAt ?? 0) > (exam.updatedAt ?? 0) ? practice : exam;
    if (typeof latest?.isCorrect !== 'boolean') continue;
    row.attempted++;
    row.correct += Number(latest.isCorrect);
    const t = topics.get(q.topic) || { topic: q.topic, attempted: 0, correct: 0 };
    t.attempted++;
    t.correct += Number(latest.isCorrect);
    topics.set(q.topic, t);
  }
  const rate = r => r.correct / r.attempted;
  const weak = [...topics.values()]
    .filter(t => t.attempted >= 3 && rate(t) < 0.7)
    .sort((a, b) => rate(a) - rate(b) || b.attempted - a.attempted)
    .slice(0, 3);
  let seconds = 0;
  let questions = 0;
  for (const e of progress.examHistory || []) {
    if (!Number.isFinite(e.spentSeconds) || e.spentSeconds < 0 || !(e.totalQuestions > 0)) continue;
    seconds += e.spentSeconds;
    questions += Number(e.totalQuestions);
  }
  return {
    rows: [...chapters.values()].sort((a, b) => a.chapter - b.chapter),
    weak,
    secondsPerQuestion: questions ? Math.round(seconds / questions) : null
  };
}

/**
 * V5.3 — Phân tích năng lực học tập toàn diện (Competency Analytics).
 * - Tách riêng độ phủ, độ chính xác có trọng số (độ khó & thi thử), khả năng ghi nhớ và tốc độ làm bài.
 * - Có guard kích thước mẫu tối thiểu để không kết luận sớm.
 */
export function buildCompetencyAnalytics(
  progress = {},
  bundle = DEFAULT_MAD101_BUNDLE,
  nowMs = Date.now()
) {
  const bank = Array.isArray(bundle?.bankQuestions)
    ? bundle.bankQuestions
    : Array.isArray(bundle?.allQuestions)
      ? bundle.allQuestions
      : [];
  const topicMetaMap = bundle?.topicMetaMap || {};

  const diffBuckets = {
    easy: { level: 'easy', label: DIFFICULTY_VI_LABELS.easy, total: 0, attempted: 0, correct: 0 },
    medium: { level: 'medium', label: DIFFICULTY_VI_LABELS.medium, total: 0, attempted: 0, correct: 0 },
    hard: { level: 'hard', label: DIFFICULTY_VI_LABELS.hard, total: 0, attempted: 0, correct: 0 }
  };

  const chapterMap = new Map();
  for (const ch of bundle?.chapters || []) {
    const num = Number(ch.id);
    if (!Number.isFinite(num)) continue;
    chapterMap.set(num, {
      chapter: num,
      title: ch.title || `Chương ${num}`,
      size: 0,
      attempted: 0,
      correct: 0
    });
  }

  const familyMap = new Map();
  let uniqueAttempted = 0;
  let weightedCorrect = 0;
  let weightedTotal = 0;

  for (const q of bank) {
    if (!q) continue;
    const diff = resolveDifficulty(q);
    diffBuckets[diff].total += 1;

    const chNum = Number(q.chapter) || 0;
    if (!chapterMap.has(chNum)) {
      chapterMap.set(chNum, {
        chapter: chNum,
        title: `Chương ${chNum}`,
        size: 0,
        attempted: 0,
        correct: 0
      });
    }
    const chRow = chapterMap.get(chNum);
    chRow.size += 1;

    const famKey = getQuestionFamily(q);
    if (!familyMap.has(famKey)) {
      familyMap.set(famKey, {
        familyKey: famKey,
        label: formatSkillFamilyLabel(famKey, topicMetaMap),
        topic: q.topic || '',
        chapter: chNum,
        total: 0,
        attempted: 0,
        correct: 0,
        questionIds: [],
        wrongQuestionIds: []
      });
    }
    const fam = familyMap.get(famKey);
    fam.total += 1;
    fam.questionIds.push(q.id);

    const exam = progress.examLatest?.[q.id];
    const practice = progress.practiceLatest?.[q.id];
    const isPracticeNewer = !exam || (practice?.updatedAt ?? 0) > (exam.updatedAt ?? 0);
    const latest = isPracticeNewer ? practice : exam;
    if (typeof latest?.isCorrect !== 'boolean') continue;

    uniqueAttempted += 1;
    const isCorrect = latest.isCorrect;
    const w = (DIFFICULTY_WEIGHT[diff] || 1) * (isPracticeNewer ? 1.0 : 1.2);
    weightedTotal += w;
    if (isCorrect) weightedCorrect += w;

    diffBuckets[diff].attempted += 1;
    if (isCorrect) diffBuckets[diff].correct += 1;

    chRow.attempted += 1;
    if (isCorrect) chRow.correct += 1;

    fam.attempted += 1;
    if (isCorrect) fam.correct += 1;
    else fam.wrongQuestionIds.push(q.id);
  }

  const difficultyBreakdown = DIFFICULTY_ORDER.map(level => {
    const b = diffBuckets[level];
    return {
      ...b,
      accuracyPct: b.attempted > 0 ? Math.round((b.correct / b.attempted) * 100) : null,
      enoughSample: b.attempted >= 3
    };
  });

  const chapterCompetency = [...chapterMap.values()]
    .filter(c => c.size > 0)
    .sort((a, b) => a.chapter - b.chapter)
    .map(c => {
      const accuracyPct = c.attempted > 0 ? Math.round((c.correct / c.attempted) * 100) : 0;
      const coveragePct = c.size > 0 ? Math.round((c.attempted / c.size) * 100) : 0;
      const sampleFactor = Math.min(1, c.attempted / Math.max(3, Math.min(c.size, 12)));
      const masteryScore = c.attempted === 0 ? 0 : Math.round(accuracyPct * (0.5 + 0.5 * sampleFactor));
      return {
        ...c,
        accuracyPct,
        coveragePct,
        masteryScore
      };
    });

  const allFamilies = [...familyMap.values()].map(f => ({
    ...f,
    accuracyPct: f.attempted > 0 ? Math.round((f.correct / f.attempted) * 100) : null,
    enoughSample: f.attempted >= 2
  }));

  const weakFamilies = allFamilies
    .filter(f => f.enoughSample && f.accuracyPct < 70)
    .sort((a, b) => a.accuracyPct - b.accuracyPct || b.attempted - a.attempted)
    .slice(0, 8);

  const strongFamilies = allFamilies
    .filter(f => f.attempted >= 3 && f.accuracyPct >= 80)
    .sort((a, b) => b.accuracyPct - a.accuracyPct || b.attempted - a.attempted)
    .slice(0, 5);

  // Exam pacing & error diagnostics (up to 5 most recent exams)
  const recentExams = (progress.examHistory || []).slice(0, 5);
  let totalSpent = 0;
  let totalExamQs = 0;
  let targetSum = 0;
  let targetCount = 0;
  const totals = {
    correct: 0,
    wrongAnswered: 0,
    blank: 0,
    flaggedWrong: 0,
    flaggedCorrect: 0,
    total: 0
  };

  for (const e of recentExams) {
    if (Number.isFinite(e.spentSeconds) && e.spentSeconds >= 0 && e.totalQuestions > 0) {
      totalSpent += e.spentSeconds;
      totalExamQs += Number(e.totalQuestions);
      const dur = Number(e.durationSeconds);
      const tgt = dur > 0 ? dur / Number(e.totalQuestions) : 90;
      targetSum += tgt * Number(e.totalQuestions);
      targetCount += Number(e.totalQuestions);
    }
    if (Array.isArray(e.details) && e.details.length > 0) {
      for (const d of e.details) {
        totals.total += 1;
        if (d.status === 'correct') {
          totals.correct += 1;
          if (d.flagged) totals.flaggedCorrect += 1;
        } else if (d.status === 'wrong') {
          totals.wrongAnswered += 1;
          if (d.flagged) totals.flaggedWrong += 1;
        } else {
          totals.blank += 1;
          if (d.flagged) totals.flaggedWrong += 1;
        }
      }
    } else {
      totals.correct += Number(e.correctCount) || 0;
      totals.wrongAnswered += Number(e.wrongCount) || 0;
      totals.blank += Number(e.blankCount) || 0;
      totals.total += Number(e.totalQuestions) || 0;
    }
  }

  const avgSecondsPerQuestion = totalExamQs > 0 ? Math.round(totalSpent / totalExamQs) : null;
  const targetSecondsPerQuestion = targetCount > 0 ? Math.round(targetSum / targetCount) : 90;
  let pacingStatus = 'no_data';
  if (avgSecondsPerQuestion !== null) {
    const ratio = avgSecondsPerQuestion / Math.max(1, targetSecondsPerQuestion);
    if (ratio < 0.45) pacingStatus = 'fast';
    else if (ratio > 1.05) pacingStatus = 'slow';
    else pacingStatus = 'optimal';
  }

  const adviceVi = [];
  if (totals.blank > 0) {
    adviceVi.push(`Còn ${totals.blank} câu bỏ trống trong ${recentExams.length} đề gần nhất — hãy dành 2 phút cuối rà và chọn phương án tốt nhất.`);
  }
  if (pacingStatus === 'fast') {
    adviceVi.push(`Tốc độ ${avgSecondsPerQuestion}s/câu nhanh hơn nhiều so với mục tiêu ${targetSecondsPerQuestion}s/câu — hãy kiểm tra kỹ bẫy đề và câu đánh cờ.`);
  } else if (pacingStatus === 'slow') {
    adviceVi.push(`Tốc độ ${avgSecondsPerQuestion}s/câu chậm hơn mục tiêu ${targetSecondsPerQuestion}s/câu — luyện thêm các dạng câu hay tốn thời gian.`);
  } else if (pacingStatus === 'optimal') {
    adviceVi.push(`Nhịp làm bài rất tốt (${avgSecondsPerQuestion}s/câu so với mục tiêu ${targetSecondsPerQuestion}s/câu).`);
  }
  if (totals.flaggedWrong > 0) {
    adviceVi.push(`Có ${totals.flaggedWrong} câu bạn đánh cờ xem lại vẫn sai — ưu tiên ôn nhóm câu đánh dấu này trước.`);
  }
  if (weakFamilies.length > 0) {
    adviceVi.push(`Dạng kỹ năng yếu nhất hiện tại: ${weakFamilies[0].label} (${weakFamilies[0].accuracyPct}%).`);
  }

  // Readiness Index (0-100)
  const minSample = Math.min(5, Math.max(1, bank.length));
  const enoughData = uniqueAttempted >= minSample;

  const accuracyScore = weightedTotal > 0 ? Math.round((weightedCorrect / weightedTotal) * 100) : 0;
  const attemptedChapters = chapterCompetency.filter(c => c.attempted > 0).length;
  const totalChapters = Math.max(1, chapterCompetency.length);
  const coverageGoal = Math.max(1, Math.min(bank.length, 60));
  const coverageScore = Math.round(
    60 * Math.min(1, uniqueAttempted / coverageGoal) +
    40 * (attemptedChapters / totalChapters)
  );

  const mistakes = Object.values(progress.mistakeBook || {});
  const fixedCount = mistakes.filter(m => m?.status === 'fixed').length;
  const needsReviewCount = mistakes.filter(m => m?.status === 'needs_review').length;
  const mistakeRetention = fixedCount + needsReviewCount > 0
    ? Math.round((fixedCount / (fixedCount + needsReviewCount)) * 100)
    : accuracyScore;
  const fcList = Array.isArray(bundle?.flashcards) ? bundle.flashcards : [];
  const fcStats = fcList.length > 0 ? getFlashcardStats(progress.flashcards || {}, fcList, nowMs) : null;
  const retentionScore = fcStats && fcStats.learned > 0
    ? Math.round(0.65 * mistakeRetention + 0.35 * Math.min(100, Math.round((fcStats.masteredLongTerm / Math.max(1, fcStats.learned)) * 100)))
    : mistakeRetention;

  let pacingScore = 75;
  if (pacingStatus === 'optimal') pacingScore = 95;
  else if (pacingStatus === 'fast') pacingScore = totals.wrongAnswered > totals.correct ? 55 : 80;
  else if (pacingStatus === 'slow') pacingScore = 60;

  const readinessScore = enoughData
    ? Math.max(0, Math.min(100, Math.round(
        0.50 * accuracyScore +
        0.25 * coverageScore +
        0.15 * retentionScore +
        0.10 * pacingScore
      )))
    : null;
  const projectedScore10 = readinessScore !== null ? Number((readinessScore / 10).toFixed(1)) : null;

  let levelLabel = 'Chưa đủ mẫu dữ liệu';
  let levelTone = 'slate';
  if (readinessScore !== null) {
    if (readinessScore >= 85) { levelLabel = 'Xuất sắc'; levelTone = 'green'; }
    else if (readinessScore >= 70) { levelLabel = 'Vững vàng'; levelTone = 'blue'; }
    else if (readinessScore >= 55) { levelLabel = 'Đang tiến bộ'; levelTone = 'amber'; }
    else { levelLabel = 'Cần củng cố'; levelTone = 'red'; }
  }

  return {
    scopeKey: bundle?.scopeKey || 'MAD101::PT3',
    bankSize: bank.length,
    uniqueAttempted,
    minSample,
    enoughData,
    readinessScore,
    projectedScore10,
    levelLabel,
    levelTone,
    subScores: {
      accuracyScore,
      coverageScore,
      retentionScore,
      pacingScore
    },
    difficultyBreakdown,
    chapterCompetency,
    skillFamilyReport: {
      allFamilies,
      weakFamilies,
      strongFamilies
    },
    examDiagnostics: {
      examCount: recentExams.length,
      avgSecondsPerQuestion,
      targetSecondsPerQuestion,
      pacingStatus,
      totals,
      adviceVi
    }
  };
}

// Compare disjoint windows; scores are per exam, regardless of question count.
export function examTrends(history = [], now = Date.now()) {
  const day = 86400000;
  const valid = history.filter(e => Number.isFinite(e.score10) && e.score10 >= 0 &&
    e.score10 <= 10 && Number.isFinite(e.submittedAt) && e.submittedAt <= now)
    .sort((a,b) => b.submittedAt - a.submittedAt);
  const summarize = items => ({
    count: items.length,
    mean: items.length ? items.reduce((sum,e) => sum+e.score10,0)/items.length : null
  });
  const windows = [7,30].map(days => {
    const within = (start,end) => valid.filter(e => now-e.submittedAt >= start*day && now-e.submittedAt < end*day);
    const current = summarize(within(0,days));
    const previous = summarize(within(days,2*days));
    const delta = current.count && previous.count ? current.mean-previous.mean : null;
    return {days,current,previous,delta};
  });
  const scores = valid.slice(0,10).map(e => e.score10).sort((a,b)=>a-b);
  const range = scores.length >= 5 ? [scores[Math.floor(scores.length*.25)],scores[Math.ceil(scores.length*.75)-1]] : null;
  return { windows, range, sample: scores.length, latest: valid.slice(0,2) };
}
