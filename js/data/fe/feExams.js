import { FA26_BATCH_01_QUESTIONS, FA26_BATCH_01_SLOTS } from './fa26Batch01.js';
import { FA26_BATCH_02_QUESTIONS, FA26_BATCH_02_SLOTS } from './fa26Batch02.js';
import { FA26_BATCH_03_QUESTIONS, FA26_BATCH_03_SLOTS } from './fa26Batch03.js';
import { FA26_BATCH_04_QUESTIONS, FA26_BATCH_04_SLOTS } from './fa26Batch04.js';
import { FA26_BATCH_05_QUESTIONS, FA26_BATCH_05_SLOTS } from './fa26Batch05.js';
import { SU26_BATCH_01_QUESTIONS, SU26_BATCH_01_SLOTS } from './su26Batch01.js';
import { SU26_BATCH_02_QUESTIONS, SU26_BATCH_02_SLOTS } from './su26Batch02.js';
import { SU26_BATCH_03_QUESTIONS, SU26_BATCH_03_SLOTS } from './su26Batch03.js';
import { SU26_BATCH_04_QUESTIONS, SU26_BATCH_04_SLOTS } from './su26Batch04.js';
import { SU26_BATCH_05_QUESTIONS, SU26_BATCH_05_SLOTS } from './su26Batch05.js';
import { FE_EXPANSION_QUESTIONS } from './feExpansionBatch.js';

export const FE_FA26_QUESTIONS = [
  ...FA26_BATCH_01_QUESTIONS,
  ...FA26_BATCH_02_QUESTIONS,
  ...FA26_BATCH_03_QUESTIONS,
  ...FA26_BATCH_04_QUESTIONS,
  ...FA26_BATCH_05_QUESTIONS
];

export const FE_FA26_SLOTS = [
  ...FA26_BATCH_01_SLOTS,
  ...FA26_BATCH_02_SLOTS,
  ...FA26_BATCH_03_SLOTS,
  ...FA26_BATCH_04_SLOTS,
  ...FA26_BATCH_05_SLOTS
];

export const FE_SU26_QUESTIONS = [
  ...SU26_BATCH_01_QUESTIONS,
  ...SU26_BATCH_02_QUESTIONS,
  ...SU26_BATCH_03_QUESTIONS,
  ...SU26_BATCH_04_QUESTIONS,
  ...SU26_BATCH_05_QUESTIONS
];

export const FE_SU26_SLOTS = [
  ...SU26_BATCH_01_SLOTS,
  ...SU26_BATCH_02_SLOTS,
  ...SU26_BATCH_03_SLOTS,
  ...SU26_BATCH_04_SLOTS,
  ...SU26_BATCH_05_SLOTS
];

export const FE_OFFICIAL_QUESTIONS = [...FE_FA26_QUESTIONS, ...FE_SU26_QUESTIONS];
export const FE_QUESTIONS = [...FE_OFFICIAL_QUESTIONS, ...FE_EXPANSION_QUESTIONS];
export { FE_EXPANSION_QUESTIONS };

export const FE_CHAPTERS = [
  { id: 1, title: 'Chương 1: Logic & Proofs' },
  { id: 2, title: 'Chương 2: Sets & Functions' },
  { id: 3, title: 'Chương 3: Algorithms & Complexity' },
  { id: 4, title: 'Chương 4: Number Theory & Cryptography' },
  { id: 5, title: 'Chương 5: Induction & Recursion' },
  { id: 6, title: 'Chương 6: Counting' },
  { id: 8, title: 'Chương 8: Advanced Counting' },
  { id: 10, title: 'Chương 10: Graphs (Đồ thị)' },
  { id: 11, title: 'Chương 11: Trees (Cây)' }
];

export const FE_TOPICS = [
  { topic: '1.1 Propositional Logic', chapter: 1, code: '1.1', shortTitle: 'Logic mệnh đề & Phép toán bit' },
  { topic: '1.3 Propositional Equivalences', chapter: 1, code: '1.3', shortTitle: 'Tương đương logic & Hằng đúng' },
  { topic: '1.4 Predicates and Quantifiers', chapter: 1, code: '1.4', shortTitle: 'Vị từ & Lượng từ' },
  { topic: '1.5 Nested Quantifiers', chapter: 1, code: '1.5', shortTitle: 'Lượng từ lồng nhau' },
  { topic: '1.6 Rules of Inference', chapter: 1, code: '1.6', shortTitle: 'Quy tắc suy diễn' },
  { topic: '2.1 Sets', chapter: 2, code: '2.1', shortTitle: 'Tập hợp & Tập lũy thừa' },
  { topic: '2.2 Set Operations', chapter: 2, code: '2.2', shortTitle: 'Phép toán tập hợp & Chuỗi bit' },
  { topic: '2.3 Functions', chapter: 2, code: '2.3', shortTitle: 'Hàm số, Đơn ánh, Toàn ánh & Hàm hợp' },
  { topic: '2.4 Sequences and Summations', chapter: 2, code: '2.4', shortTitle: 'Dãy số & Tổng' },
  { topic: '3.1 Algorithms', chapter: 3, code: '3.1', shortTitle: 'Thuật toán & Tìm kiếm nhị phân' },
  { topic: '3.2 The Growth of Functions', chapter: 3, code: '3.2', shortTitle: 'Tốc độ tăng trưởng hàm (Big-O)' },
  { topic: '3.3 Complexity of Algorithms', chapter: 3, code: '3.3', shortTitle: 'Độ phức tạp thuật toán' },
  { topic: '4.1 Divisibility and Modular Arithmetic', chapter: 4, code: '4.1', shortTitle: 'Chia hết & Đồng dư' },
  { topic: '4.2 Integer Representations and Algorithms', chapter: 4, code: '4.2', shortTitle: 'Biểu diễn số nguyên & Hệ cơ số' },
  { topic: '4.3 Primes and Greatest Common Divisors', chapter: 4, code: '4.3', shortTitle: 'Số nguyên tố, GCD & LCM' },
  { topic: '4.5 Applications of Congruences', chapter: 4, code: '4.5', shortTitle: 'Ứng dụng đồng dư (Hash, PRNG)' },
  { topic: '5.1 Mathematical Induction', chapter: 5, code: '5.1', shortTitle: 'Quy nạp toán học' },
  { topic: '5.3 Recursive Definitions and Structural Induction', chapter: 5, code: '5.3', shortTitle: 'Định nghĩa đệ quy' },
  { topic: '5.4 Recursive Algorithms', chapter: 5, code: '5.4', shortTitle: 'Thuật toán đệ quy' },
  { topic: '6.1 The Basics of Counting', chapter: 6, code: '6.1', shortTitle: 'Nguyên lý đếm & Bù trừ' },
  { topic: '6.3 Permutations and Combinations', chapter: 6, code: '6.3', shortTitle: 'Hoán vị, Chỉnh hợp & Tổ hợp' },
  { topic: '8.1 Applications of Recurrence Relations', chapter: 8, code: '8.1', shortTitle: 'Hệ thức truy hồi' },
  { topic: '8.3 Divide-and-Conquer Algorithms and Recurrence Relations', chapter: 8, code: '8.3', shortTitle: 'Chia để trị & Định lý Master' },
  { topic: '10.2 Graph Terminology and Special Types of Graphs', chapter: 10, code: '10.2', shortTitle: 'Thuật ngữ & Đồ thị đặc biệt' },
  { topic: '10.3 Representing Graphs and Graph Isomorphism', chapter: 10, code: '10.3', shortTitle: 'Ma trận kề, Liên thuộc & Đẳng cấu' },
  { topic: '10.4 Connectivity', chapter: 10, code: '10.4', shortTitle: 'Tính liên thông & SCC' },
  { topic: '10.5 Euler and Hamilton Paths', chapter: 10, code: '10.5', shortTitle: 'Đường đi & Chu trình Euler / Hamilton' },
  { topic: '10.6 Shortest-Path Problems', chapter: 10, code: '10.6', shortTitle: 'Đường đi ngắn nhất (Dijkstra)' },
  { topic: '11.1 Introduction to Trees', chapter: 11, code: '11.1', shortTitle: 'Đại cương về Cây & Cây có gốc' },
  { topic: '11.2 Applications of Trees', chapter: 11, code: '11.2', shortTitle: 'Mã tiền tố & Cây quyết định' },
  { topic: '11.3 Tree Traversal', chapter: 11, code: '11.3', shortTitle: 'Duyệt cây & Ký pháp biểu thức' },
  { topic: '11.4 Spanning Trees', chapter: 11, code: '11.4', shortTitle: 'Cây khung' },
  { topic: '11.5 Minimum Spanning Trees', chapter: 11, code: '11.5', shortTitle: 'Cây khung nhỏ nhất (Prim, Kruskal)' }
];

export const FE_EXAM_SETS = [
  {
    key: 'fe_fa26_521063',
    code: 'FA26 FE 521063',
    title: 'Đề gốc #1 — MAD101 FA26 FE 521063 (FUFLEX #8266)',
    sourceTotal: 50,
    defaultMinutes: 60,
    isSimulatedDuration: true,
    status: 'ready',
    description:
      '49/50 câu tính điểm (47 VERIFIED, 2 CORRECTED: Q23 E→D, Q37 D→A; 1 vị trí Q17 INVALID_SOURCE loại khỏi mẫu số điểm). Thời lượng 60 phút là thời gian mô phỏng (có thể tùy chỉnh).',
    slots: FE_FA26_SLOTS
  },
  {
    key: 'fe_su26_b5',
    code: 'SU26 B5 FE',
    title: 'Đề gốc #2 — MAD101 SU26 B5 FE (FUFLEX #2337)',
    sourceTotal: 50,
    defaultMinutes: 60,
    isSimulatedDuration: true,
    status: 'ready',
    description:
      '48/50 câu tính điểm (48 VERIFIED; 2 vị trí Q07 & Q47 AMBIGUOUS loại khỏi mẫu số điểm do ảnh nguồn không in đáp án và đề có 2 cách hiểu hợp lý theo Rosen 7th Ed.). Thời lượng 60 phút là thời gian mô phỏng (có thể tùy chỉnh).',
    slots: FE_SU26_SLOTS
  },
  {
    key: 'fe_official_all',
    code: 'Tổng hợp FE',
    title: 'Tổng hợp 2 đề gốc FE (97 câu đã kiểm toán)',
    sourceTotal: 97,
    defaultMinutes: 90,
    isSimulatedDuration: true,
    status: 'ready',
    description:
      'Toàn bộ 97 câu đã kiểm toán từ FA26 FE 521063 (49) và SU26 B5 FE (48), không trùng lặp (0 cặp trùng giữa 2 đề), không trộn câu tự biên soạn. Thời lượng 90 phút là mô phỏng.',
    slots: FE_OFFICIAL_QUESTIONS.map((q, i) => ({
      slotNumber: i + 1,
      sourceKey: q.stableId,
      sourceImage: q.sourceImage,
      sourceAnswer: q.sourceAnswer,
      status: 'ready',
      questionId: q.id
    }))
  }
];

export const FE_EXAM_CONFIGS = [
  {
    key: 'fe_mock_50',
    badge: 'Mô phỏng FE',
    tag: 'Đề thi thử FE',
    title: 'Đề thi thử FE (50 câu ngẫu nhiên)',
    shortBadge: 'Thi FE 50c',
    description: 'Chọn ngẫu nhiên 50 câu từ 97 câu đề gốc FE (60 phút mô phỏng).',
    questionCount: 50,
    minutes: 60,
    isSimulatedDuration: true,
    selection: { shuffle: true },
    accent: 'orange'
  },
  {
    key: 'fe_full_99',
    badge: null,
    tag: 'Full Đề gốc (97 câu)',
    title: 'Trọn bộ 2 đề gốc FE',
    shortBadge: 'Thi FE 97c',
    description: 'Làm toàn bộ 97 câu đã kiểm toán từ FA26 FE 521063 và SU26 B5 FE theo thứ tự.',
    questionCount: 97,
    minutes: 90,
    isSimulatedDuration: true,
    selection: { ordered: true, shuffle: false },
    accent: 'purple'
  }
];

export const FE_TEST_EXAM_CONFIG = {
  key: 'fe_test_10s',
  badge: 'Chỉ TestMode',
  tag: 'Kiểm thử nhanh',
  title: 'Đề FE test 10 giây',
  shortBadge: 'Test 10s',
  description: 'Đề thử 5 câu / 10 giây phục vụ kiểm thử tự động nộp bài (?testMode=1).',
  questionCount: 5,
  minutes: 1,
  durationSeconds: 10,
  selection: { shuffle: true },
  accent: 'amber'
};
