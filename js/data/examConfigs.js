/**
 * Cấu hình 5 chế độ thi thử chuẩn — dùng chung duy nhất cho UI thẻ chọn đề và bộ sinh đề.
 * TEST_EXAM_CONFIG chỉ phục vụ kiểm thử tự động/trình duyệt (?testMode=1), không thay đổi 5 đề thật.
 */

export const EXAM_CONFIGS = [
  {
    key: 'standard',
    badge: 'Khuyên dùng',
    tag: 'Đề thi thử tham khảo',
    title: 'Đề thi thử tham khảo',
    shortBadge: 'Thi 15 câu',
    description: 'Đề thi thử tham khảo gồm 15 câu trong 30 phút (8 câu Chương 10 Graphs và 7 câu Chương 11 Trees, trộn đề ngẫu nhiên).',
    questionCount: 15,
    minutes: 30,
    selection: { ch10: 8, ch11: 7, shuffle: true },
    accent: 'orange'
  },
  {
    key: 'advanced',
    badge: null,
    tag: 'Tổng hợp nâng cao',
    title: 'Tổng hợp nâng cao',
    shortBadge: 'Thi 30 câu',
    description: 'Phủ rộng hầu hết các dạng bài từ cơ bản đến vận dụng cao của cả 12 nhóm chủ đề trong Progress Test 3.',
    questionCount: 30,
    minutes: 50,
    selection: { ch10: 17, ch11: 13, shuffle: true },
    accent: 'blue'
  },
  {
    key: 'ch10',
    badge: null,
    tag: 'Chương 10: Graphs',
    title: 'Chương 10',
    shortBadge: 'Thi Ch.10',
    description: 'Trọn bộ 25 câu chuyên sâu về Đồ thị (10.1–10.8): Bậc đỉnh, Đẳng cấu, Liên thông, Euler/Hamilton, Dijkstra, Đồ thị phẳng & Tô màu.',
    questionCount: 25,
    minutes: 40,
    selection: { ch10: 25, ch11: 0, shuffle: true },
    accent: 'indigo'
  },
  {
    key: 'ch11',
    badge: null,
    tag: 'Chương 11: Trees',
    title: 'Chương 11',
    shortBadge: 'Thi Ch.11',
    description: 'Trọn bộ 20 câu chuyên sâu về Cây (11.1–11.5): Cây m-phân, BST, Mã Huffman, Duyệt cây tiền/trung/hậu thứ tự, Prim & Kruskal.',
    questionCount: 20,
    minutes: 35,
    selection: { ch10: 0, ch11: 20, shuffle: true },
    accent: 'green'
  },
  {
    key: 'full',
    badge: null,
    tag: 'Full Bank (45 câu)',
    title: 'Trọn bộ',
    shortBadge: 'Thi 45 câu',
    description: 'Thử thách toàn bộ 45 câu hỏi tham khảo PT3 MAD101 theo đúng thứ tự hệ thống từ 10.1 đến 11.5.',
    questionCount: 45,
    minutes: 75,
    selection: { ordered: true, shuffle: false },
    accent: 'purple'
  }
];

export const TEST_EXAM_CONFIG = {
  key: 'test_10s',
  badge: 'Test Mode',
  tag: 'Kiểm thử hết giờ (10s)',
  title: 'Đề kiểm thử hết giờ 10 giây',
  shortBadge: 'Test 10s',
  description: 'Cấu hình kiểm thử riêng 15 câu với thời gian 10 giây để xác minh tự động nộp bài trên trình duyệt thật.',
  questionCount: 15,
  minutes: 0,
  durationSeconds: 10,
  isTestOnly: true,
  selection: { ch10: 8, ch11: 7, shuffle: true },
  accent: 'orange'
};

export const EXAM_CONFIG_MAP = {
  ...Object.fromEntries(EXAM_CONFIGS.map(c => [c.key, c])),
  [TEST_EXAM_CONFIG.key]: TEST_EXAM_CONFIG
};
