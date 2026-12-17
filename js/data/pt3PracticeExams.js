import { createAttemptId, shuffleArray } from '../core/engine.js';
import { buildShuffledQuestionSnapshot } from '../core/examBuilder.js';
import { DE02_BATCH_01_QUESTIONS, DE02_BATCH_01_SLOTS } from './de02/batch01.js';
import { DE02_BATCH_02_QUESTIONS, DE02_BATCH_02_SLOTS } from './de02/batch02.js';
import { DE02_BATCH_03_QUESTIONS, DE02_BATCH_03_SLOTS } from './de02/batch03.js';
import { DE02_BATCH_04_QUESTIONS, DE02_BATCH_04_SLOTS } from './de02/batch04.js';
import { DE02_BATCH_05_QUESTIONS, DE02_BATCH_05_SLOTS } from './de02/batch05.js';
import { DE02_BATCH_06_QUESTIONS, DE02_BATCH_06_SLOTS } from './de02/batch06.js';
import { DE02_BATCH_07_QUESTIONS, DE02_BATCH_07_SLOTS } from './de02/batch07.js';
import { DE02_BATCH_08_QUESTIONS, DE02_BATCH_08_SLOTS } from './de02/batch08.js';
import { DE02_BATCH_09_QUESTIONS, DE02_BATCH_09_SLOTS } from './de02/batch09.js';
import { DE02_BATCH_10_QUESTIONS, DE02_BATCH_10_SLOTS } from './de02/batch10.js';
import { DE02_BATCH_11_QUESTIONS, DE02_BATCH_11_SLOTS } from './de02/batch11.js';
import { DE02_BATCH_12_QUESTIONS, DE02_BATCH_12_SLOTS } from './de02/batch12.js';

/**
 * 8 câu hỏi mới từ Đề 01 (MAD101 - PT3 - SU 2025 #5094).
 * 5 câu trùng hoàn toàn với ngân hàng 79 câu (001=idx_1, 005=idx_5, 006=idx_6, 009=idx_9, 010=idx_10)
 * được tái sử dụng qua ánh xạ slot trong PT3_EXAM_SETS, không nhân đôi trong ngân hàng tổng hợp.
 */
export const PT3_DE01_NEW_QUESTIONS = [
  {
    id: 'pt3_d01_003',
    stableId: 'PT3-D01-003',
    source: 'pt3-de01',
    isCoreBank: false,
    chapter: 10,
    topic: '10.6 Shortest-Path Problems',
    diagramId: 'pt3_d01_q03_dijkstra',
    question:
      'Apply the Dijkstra algorithm to find the shortest path from $A$ to $Z$. What are the first three vertices chosen?',
    options: [
      'A, B, C',
      'A, B, D',
      'A, C, E',
      'None of the other choices is correct',
      'A, B, E'
    ],
    answer: 4,
    rosenRef: 'Rosen 7th Ed., Section 10.6, Algorithm 1 (Dijkstra\'s Algorithm), trang in 711–712 (PDF p.732–733)',
    explanation:
      '<strong>Kiến thức cần nhớ:</strong> Thuật toán Dijkstra khởi tạo nhãn $L(A) = 0$, các đỉnh khác $\\infty$. Ở mỗi bước, chọn đỉnh chưa cố định có nhãn nhỏ nhất để đưa vào tập $S$, rồi cập nhật nhãn các đỉnh kề.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Bước 1: Chọn đỉnh <code>A</code> ($L(A) = 0$). Cập nhật: $L(B) = 2$, $L(C) = 9$.<br>' +
      '2. Bước 2: Trong các đỉnh chưa thăm, <code>B</code> có nhãn nhỏ nhất ($2 < 9$) $\\Rightarrow$ chọn <code>B</code>. Cập nhật từ <code>B</code>: $L(C) = \\min(9, 2+8) = 9$, $L(D) = 2+7 = 9$, $L(E) = 2+3 = 5$.<br>' +
      '3. Bước 3: Trong các đỉnh chưa thăm ($C:9, D:9, E:5$), <code>E</code> có nhãn nhỏ nhất ($5$) $\\Rightarrow$ chọn <code>E</code>.<br>' +
      '<strong>Kết luận:</strong> Ba đỉnh đầu tiên được chọn là <code>A, B, E</code>.<br>' +
      '<strong>Loại trừ:</strong> <code>A, B, C</code> và <code>A, B, D</code> sai vì ở bước 3 nhãn của <code>E</code> ($5$) nhỏ hơn <code>C</code> ($9$) và <code>D</code> ($9$); <code>A, C, E</code> sai vì ở bước 2 nhãn của <code>B</code> ($2$) nhỏ hơn <code>C</code> ($9$).'
  },
  {
    id: 'pt3_d01_004',
    stableId: 'PT3-D01-004',
    source: 'pt3-de01',
    isCoreBank: false,
    chapter: 11,
    topic: '11.3 Tree Traversal',
    diagramId: 'pt3_d01_q04_preorder_tree',
    question:
      'If using preorder traversal to visit the vertices of the given rooted tree, what is the position of vertex $d$?',
    options: [
      '4th',
      '11th',
      '13th',
      'None of the choices is correct',
      '7th'
    ],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 11.3, Definition 1 & Example 2 / Figure 4–5, trang in 773–775 (PDF p.794–796)',
    explanation:
      '<strong>Kiến thức cần nhớ:</strong> Duyệt tiền thứ tự (Preorder) thăm <strong>Gốc trước</strong>, sau đó duyệt lần lượt các cây con từ trái sang phải.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Thăm gốc <code>a</code> (1).<br>' +
      '2. Duyệt toàn bộ cây con trái gốc <code>b</code>: <code>b</code> (2) $\\to$ <code>e</code> (3) $\\to$ <code>k</code> (4) $\\to$ <code>l</code> (5) $\\to$ <code>m</code> (6) $\\to$ <code>f</code> (7) $\\to$ <code>g</code> (8) $\\to$ <code>n</code> (9) $\\to$ <code>r</code> (10) $\\to$ <code>s</code> (11).<br>' +
      '3. Thăm cây con giữa <code>c</code> (12).<br>' +
      '4. Thăm gốc cây con phải <strong><code>d</code> (13)</strong>.<br>' +
      '<strong>Kết luận:</strong> Đỉnh $d$ đứng ở vị trí thứ <strong>13th</strong>.<br>' +
      '<strong>Loại trừ:</strong> <code>4th</code> là vị trí của <code>k</code>, <code>7th</code> là của <code>f</code>, <code>11th</code> là của <code>s</code>.'
  },
  {
    id: 'pt3_d01_008',
    stableId: 'PT3-D01-008',
    source: 'pt3-de01',
    isCoreBank: false,
    chapter: 10,
    topic: '10.5 Euler & Hamilton Paths',
    question:
      'Which of the following propositions is TRUE:<br>(i) If $Q_1$ has a Hamilton path, then $K_6$ has an Euler path<br>(ii) If $K_{3,2}$ has an Euler path, then $W_4$ has an Euler path',
    options: [
      'None of the other choices',
      '(i) only',
      'Both (i) and (ii)',
      '(ii) only'
    ],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 10.5, Theorems 1–2 & Definition 2, trang in 696–698 (PDF p.717–719); Section 10.2, Examples 5, 7, 8, 13, trang in 655–658 (PDF p.676–679)',
    explanation:
      '<strong>Kiến thức cần nhớ:</strong> Đa đồ thị liên thông có đường đi Euler khi và chỉ khi có $0$ hoặc $2$ đỉnh bậc lẻ. Phép kéo theo $P \\to Q$ sai khi $P$ Đúng và $Q$ Sai.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Xét mệnh đề (i): $Q_1$ là đoạn thẳng $2$ đỉnh nên có đường đi Hamilton (Đúng). $K_6$ có $6$ đỉnh đều bậc $5$ (lẻ) $\\Rightarrow$ không có đường đi Euler (Sai). Vậy (i) có dạng $\\text{Đúng} \\to \\text{Sai}$, nên (i) <strong>SAI</strong>.<br>' +
      '2. Xét mệnh đề (ii): $K_{3,2}$ có $3$ đỉnh bậc $2$ và $2$ đỉnh bậc $3$ (đúng $2$ đỉnh bậc lẻ) $\\Rightarrow$ có đường đi Euler (Đúng). $W_4$ có $1$ đỉnh tâm bậc $4$ và $4$ đỉnh vành bậc $3$ ($4$ đỉnh bậc lẻ) $\\Rightarrow$ không có đường đi Euler (Sai). Vậy (ii) có dạng $\\text{Đúng} \\to \\text{Sai}$, nên (ii) <strong>SAI</strong>.<br>' +
      '<strong>Kết luận:</strong> Cả (i) và (ii) đều sai $\\Rightarrow$ chọn <code>None of the other choices</code>.'
  },
  {
    id: 'pt3_d01_011',
    stableId: 'PT3-D01-011',
    source: 'pt3-de01',
    isCoreBank: false,
    chapter: 11,
    topic: '11.4 Spanning Trees',
    question:
      'What is the height of the spanning tree obtained from the complete bipartite graph $K_{4,3}$ by depth-first search, starting at a vertex of degree $4$?',
    options: ['4', 'None of the other choices', '5', '6', '3'],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 11.4, Depth-First Search & Algorithm 1, trang in 787–789 (PDF p.808–810); Section 11.1, trang in 753 (PDF p.774)',
    explanation:
      '<strong>Kiến thức cần nhớ:</strong> Trong $K_{4,3}$, tập $A$ có $4$ đỉnh (mỗi đỉnh bậc $3$) và tập $B$ có $3$ đỉnh (mỗi đỉnh bậc $4$). DFS đi luân phiên giữa hai tập để đạt đường đi sâu nhất.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Bắt đầu tại $b_0 \\in B$ (bậc $4$, độ sâu $0$).<br>' +
      '2. DFS đi qua: $b_0(0) \\to a_0(1) \\to b_1(2) \\to a_1(3) \\to b_2(4) \\to a_2(5)$.<br>' +
      '3. Khi tới $a_2$, toàn bộ $3$ đỉnh của tập $B$ đã được thăm nên DFS quay lui về $b_2$ và thăm nốt $a_3$ ở độ sâu $5$.<br>' +
      '<strong>Kết luận:</strong> Chiều cao cây khung là <strong>5</strong>.<br>' +
      '<strong>Loại trừ:</strong> <code>6</code> là nhầm với $n - 1 = 6$ (không thể nối hết $7$ đỉnh thành một đường đi đơn vì tập $B$ chỉ có $3$ đỉnh); <code>3</code> và <code>4</code> nhỏ hơn độ sâu tối đa thực tế.'
  },
  {
    id: 'pt3_d01_012',
    stableId: 'PT3-D01-012',
    source: 'pt3-de01',
    isCoreBank: false,
    chapter: 11,
    topic: '11.2 Applications of Trees',
    question:
      'Use Huffman coding to encode these symbols with given frequencies:<br><strong>A: 0.2, B: 0.1, C: 0.45, D: 0.15, E: 0.1</strong><br>What is the average number of bits required to encode a character?',
    options: ['2.20', '2.05', '2.25', '2.10'],
    answer: 3,
    rosenRef: 'Rosen 7th Ed., Section 11.2, Huffman Coding & Algorithm 2, trang in 763–764 (PDF p.784–785)',
    explanation:
      '<strong>Kiến thức cần nhớ:</strong> Thuật toán Huffman luôn gộp $2$ nút có tần suất nhỏ nhất hiện tại. Số bit trung bình là $\\sum p_i l_i$.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Gộp <code>B(0.1)</code> + <code>E(0.1)</code> = <code>BE(0.2)</code>.<br>' +
      '2. Gộp <code>D(0.15)</code> + <code>A(0.2)</code> = <code>DA(0.35)</code>.<br>' +
      '3. Gộp <code>BE(0.2)</code> + <code>DA(0.35)</code> = <code>BEDA(0.55)</code>.<br>' +
      '4. Gộp <code>C(0.45)</code> + <code>BEDA(0.55)</code> = <code>1.00</code>.<br>' +
      '5. Độ dài mã: <code>C</code> = $1$ bit; <code>A, B, D, E</code> đều = $3$ bit.<br>' +
      '6. Trung bình $= 0.45(1) + (0.20 + 0.10 + 0.15 + 0.10)(3) = 0.45 + 1.65 = 2.10$.<br>' +
      '<strong>Kết luận:</strong> Giá trị đúng là <strong>2.10</strong>.'
  },
  {
    id: 'pt3_d01_013',
    stableId: 'PT3-D01-013',
    source: 'pt3-de01',
    isCoreBank: false,
    chapter: 11,
    topic: '11.5 Minimum Spanning Trees',
    diagramId: 'pt3_d01_q13_prim',
    question:
      'Use Prim\'s algorithm to find the minimum spanning tree for the given weighted graph with the first edge $\\{A, C\\}$. Assume that the vertices are ordered alphabetically.',
    options: [
      '{A,C},{D,F},{B,E},{A,D},{A,B},{F,G}',
      '{A,C},{A,B},{B,E},{A,D},{D,F},{F,G}',
      '{A,C},{A,D},{A,B},{B,E},{D,F},{F,G}',
      '{A,C},{A,B},{A,D},{B,E},{D,F},{F,G}'
    ],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 11.5, Definition 1 & Algorithm 1 (Prim\'s Algorithm), trang in 798–799 (PDF p.819–820)',
    explanation:
      '<strong>Kiến thức cần nhớ:</strong> Thuật toán Prim ở mỗi bước chọn cạnh có trọng số nhỏ nhất nối giữa tập đỉnh trong cây và tập đỉnh ngoài cây; khi hòa trọng số, ưu tiên theo thứ tự bảng chữ cái.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Bắt đầu với cạnh <code>{A, C}</code> ($1$), tập đỉnh $T = \\{A, C\\}$.<br>' +
      '2. Cạnh nhỏ nhất nối ra ngoài có trọng số $2$: <code>{A, B}</code>, <code>{A, D}</code>, <code>{B, C}</code>, <code>{C, D}</code> $\\Rightarrow$ chọn <code>{A, B}</code> theo thứ tự chữ cái.<br>' +
      '3. Từ $T = \\{A, B, C\\}$, cạnh nhỏ nhất nối ra ngoài là <code>{B, E}</code> ($1$).<br>' +
      '4. Tiếp theo là <code>{A, D}</code> ($2$), rồi <code>{D, F}</code> ($1$), và cuối cùng <code>{F, G}</code> ($2$).<br>' +
      '<strong>Kết luận:</strong> Thứ tự đúng là <code>{A,C},{A,B},{B,E},{A,D},{D,F},{F,G}</code> (tổng trọng số $9$).<br>' +
      '<strong>Loại trừ:</strong> <code>{A,C},{D,F},...</code> sai vì <code>{D,F}</code> chưa nối với $T$; <code>{A,C},{A,D},...</code> sai vì <code>{A,B}</code> đứng trước <code>{A,D}</code>; <code>{A,C},{A,B},{A,D},...</code> sai vì ở bước 3 có <code>{B,E}</code> trọng số $1 < 2$.'
  },
  {
    id: 'pt3_d01_014',
    stableId: 'PT3-D01-014',
    source: 'pt3-de01',
    isCoreBank: false,
    chapter: 10,
    topic: '10.4 Connectivity',
    diagramId: 'pt3_d01_q14_scc',
    question: 'How many strongly connected components does this directed graph have?',
    options: ['4', '1', '2', '3'],
    answer: 3,
    rosenRef: 'Rosen 7th Ed., Section 10.4, Strongly Connected Components & Example 10, trang in 686 (PDF p.707)',
    explanation:
      '<strong>Kiến thức cần nhớ:</strong> Hai đỉnh thuộc cùng một thành phần liên thông mạnh (SCC) khi và chỉ khi có đường đi có hướng qua lại giữa chúng.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Các đỉnh <code>a, d, e</code> có đường đi hai chiều ($a \\leftrightarrow e$ và $e \\leftrightarrow d$) nên tạo thành $1$ SCC: $\\{a, d, e\\}$.<br>' +
      '2. Đỉnh <code>b</code> chỉ có cung đi vào ($a \\to b, c \\to b$), không có cung đi ra $\\Rightarrow$ tạo thành SCC riêng $\\{b\\}$.<br>' +
      '3. Đỉnh <code>c</code> chỉ nhận cung từ <code>d</code> ($d \\to c$) và đi ra <code>b</code> ($c \\to b$), không quay lại được <code>d</code> $\\Rightarrow$ tạo thành SCC riêng $\\{c\\}$.<br>' +
      '<strong>Kết luận:</strong> Đồ thị có <strong>3</strong> thành phần liên thông mạnh.'
  },
  {
    id: 'pt3_d01_015',
    stableId: 'PT3-D01-015',
    source: 'pt3-de01',
    isCoreBank: false,
    chapter: 10,
    topic: '10.4 Connectivity',
    diagramId: 'pt3_d01_q15_cut_edges',
    question: 'How many cut-edges in this graph?',
    options: ['0', '4', '5', '1', 'None of the other choices is correct'],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 10.4, Cut edges / Bridges & Example 7, trang in 683 (PDF p.704)',
    explanation:
      '<strong>Kiến thức cần nhớ:</strong> Một cạnh là cạnh cầu (cut-edge / bridge) khi và chỉ khi nó <strong>không</strong> nằm trên bất kỳ chu trình đơn nào của đồ thị.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Đồ thị liên thông gồm $8$ đỉnh và $8$ cạnh.<br>' +
      '2. $3$ cạnh tạo thành tam giác ở giữa nằm trên một chu trình nên khi xóa bất kỳ cạnh nào trong $3$ cạnh này, đồ thị vẫn liên thông.<br>' +
      '3. $5$ cạnh còn lại ($3$ cạnh nhánh đường đi bên trái và $2$ cạnh nhánh đường đi bên phải) đều không thuộc chu trình nào nên đều là cạnh cầu.<br>' +
      '<strong>Kết luận:</strong> Có <strong>5</strong> cạnh cầu.'
  }
];

export const PT3_DE02_NEW_QUESTIONS = [
  ...DE02_BATCH_01_QUESTIONS,
  ...DE02_BATCH_02_QUESTIONS,
  ...DE02_BATCH_03_QUESTIONS,
  ...DE02_BATCH_04_QUESTIONS,
  ...DE02_BATCH_05_QUESTIONS,
  ...DE02_BATCH_06_QUESTIONS,
  ...DE02_BATCH_07_QUESTIONS,
  ...DE02_BATCH_08_QUESTIONS,
  ...DE02_BATCH_09_QUESTIONS,
  ...DE02_BATCH_10_QUESTIONS,
  ...DE02_BATCH_11_QUESTIONS,
  ...DE02_BATCH_12_QUESTIONS
];

export const PT3_DE02_SLOTS = [
  ...DE02_BATCH_01_SLOTS,
  ...DE02_BATCH_02_SLOTS,
  ...DE02_BATCH_03_SLOTS,
  ...DE02_BATCH_04_SLOTS,
  ...DE02_BATCH_05_SLOTS,
  ...DE02_BATCH_06_SLOTS,
  ...DE02_BATCH_07_SLOTS,
  ...DE02_BATCH_08_SLOTS,
  ...DE02_BATCH_09_SLOTS,
  ...DE02_BATCH_10_SLOTS,
  ...DE02_BATCH_11_SLOTS,
  ...DE02_BATCH_12_SLOTS
];

export const PT3_NEW_QUESTIONS = [...PT3_DE01_NEW_QUESTIONS, ...PT3_DE02_NEW_QUESTIONS];

const PT3_DE01_SLOTS = [
  {
    slotNumber: 1,
    sourceKey: 'PT3-D01-001',
    status: 'ready',
    questionId: 'idx_1',
    rosenRef: 'Rosen 7th Ed., Section 11.1, Theorem 3 & Theorem 4(iii), trang in 752–753 (PDF p.773–774)'
  },
  {
    slotNumber: 2,
    sourceKey: 'PT3-D01-002',
    status: 'pending',
    label: 'Đang cập nhật',
    reason: 'Ảnh Cau_002.png chụp trùng Câu 1 (Q01.webp), thiếu ảnh gốc Câu 2.'
  },
  { slotNumber: 3, sourceKey: 'PT3-D01-003', status: 'ready', questionId: 'pt3_d01_003' },
  { slotNumber: 4, sourceKey: 'PT3-D01-004', status: 'ready', questionId: 'pt3_d01_004' },
  {
    slotNumber: 5,
    sourceKey: 'PT3-D01-005',
    status: 'ready',
    questionId: 'idx_5',
    rosenRef: 'Rosen 7th Ed., Section 10.2, Examples 5–7, Definition 6, Theorem 4, trang in 655–658 (PDF p.676–679)'
  },
  {
    slotNumber: 6,
    sourceKey: 'PT3-D01-006',
    status: 'ready',
    questionId: 'idx_6',
    rosenRef: 'Rosen 7th Ed., Section 11.2, Prefix Codes, trang in 762–763 (PDF p.783–784)'
  },
  {
    slotNumber: 7,
    sourceKey: 'PT3-D01-007',
    status: 'pending',
    label: 'Đang cập nhật',
    reason: 'Ảnh Cau_007.png bị lỗi @gdrive, thiếu nội dung đề và hình vẽ.'
  },
  { slotNumber: 8, sourceKey: 'PT3-D01-008', status: 'ready', questionId: 'pt3_d01_008' },
  {
    slotNumber: 9,
    sourceKey: 'PT3-D01-009',
    status: 'ready',
    questionId: 'idx_9',
    rosenRef: 'Rosen 7th Ed., Section 10.2, Theorem 1 (Handshaking) & Theorem 2, trang in 653 (PDF p.674)'
  },
  {
    slotNumber: 10,
    sourceKey: 'PT3-D01-010',
    status: 'ready',
    questionId: 'idx_10',
    rosenRef: 'Rosen 7th Ed., Section 10.3, Definition 1 (Graph Isomorphism), trang in 672 (PDF p.693)'
  },
  { slotNumber: 11, sourceKey: 'PT3-D01-011', status: 'ready', questionId: 'pt3_d01_011' },
  { slotNumber: 12, sourceKey: 'PT3-D01-012', status: 'ready', questionId: 'pt3_d01_012' },
  { slotNumber: 13, sourceKey: 'PT3-D01-013', status: 'ready', questionId: 'pt3_d01_013' },
  { slotNumber: 14, sourceKey: 'PT3-D01-014', status: 'ready', questionId: 'pt3_d01_014' },
  { slotNumber: 15, sourceKey: 'PT3-D01-015', status: 'ready', questionId: 'pt3_d01_015' }
];

const PT3_COMBINED_SLOTS = (() => {
  const seen = new Set();
  const combined = [];
  for (const s of [...PT3_DE01_SLOTS, ...PT3_DE02_SLOTS]) {
    if (s.status !== 'ready') continue;
    const key = String(s.questionId);
    if (seen.has(key)) continue;
    seen.add(key);
    combined.push({
      ...s,
      slotNumber: combined.length + 1
    });
  }
  return combined;
})();

export const PT3_EXAM_SETS = [
  {
    key: 'de_01',
    code: 'Đề 01',
    title: 'Đề 01 — MAD101 PT3 (SU 2025 #5094)',
    sourceTotal: 15,
    defaultMinutes: 30,
    status: 'ready',
    description:
      '13 câu đã xác minh từ ảnh đề gốc (giữ vị trí Câu 2 và Câu 7 ở trạng thái Đang cập nhật, không tính điểm).',
    slots: PT3_DE01_SLOTS
  },
  {
    key: 'de_02',
    code: 'Đề 02',
    title: 'Đề 02 — MAD101 PT3 (117 câu nguồn #5103)',
    sourceTotal: 117,
    defaultMinutes: 90,
    status: 'ready',
    description:
      'Đầy đủ 117/117 câu đã giải, kiểm chứng độc lập bằng Python & giáo trình Rosen 7th Ed. (gồm 108 câu mới và 9 câu tái sử dụng chuẩn hóa không trùng lặp).',
    slots: PT3_DE02_SLOTS
  },
  {
    key: 'pt3_all',
    code: 'Tổng hợp PT3',
    title: 'Tổng hợp Đề 01 + Đề 02 (121 câu không trùng lặp)',
    sourceTotal: PT3_COMBINED_SLOTS.length,
    defaultMinutes: 90,
    status: 'ready',
    description:
      'Luyện tập hoặc thi thử toàn bộ 121 câu đã xác minh của Đề 01 và Đề 02 (đã khử trùng lặp 9 câu giao nhau giữa hai đề và ngân hàng gốc).',
    slots: PT3_COMBINED_SLOTS
  }
];

export function buildPt3SetSession(
  setObj,
  bundle,
  {
    mode = 'practice',
    shuffleQuestions = false,
    shuffleOptions = false,
    minutes = null,
    nowMs = Date.now(),
    rng = Math.random
  } = {}
) {
  if (!setObj || !Array.isArray(setObj.slots)) return null;
  const readySlots = setObj.slots.filter(s => s.status === 'ready');
  const pendingSlots = setObj.slots
    .filter(s => s.status !== 'ready')
    .map(s => ({
      slotNumber: s.slotNumber,
      sourceKey: s.sourceKey,
      label: s.label || 'Đang cập nhật',
      reason: s.reason || ''
    }));

  const qLookup = bundle?.resolvedQuestionsById || bundle?.allQuestionsById;
  const enrichedQuestions = [];
  for (const slot of readySlots) {
    const baseQ = qLookup?.[String(slot.questionId)];
    if (!baseQ) continue;
    enrichedQuestions.push({
      ...baseQ,
      sourceKey: slot.sourceKey,
      sourceSlotNumber: slot.slotNumber,
      sourceOptionsOrder: Array.isArray(slot.sourceOptionsOrder) ? slot.sourceOptionsOrder : null,
      rosenRef: slot.rosenRef || baseQ.rosenRef || null
    });
  }

  if (enrichedQuestions.length === 0) return null;

  const ordered = shuffleQuestions ? shuffleArray(enrichedQuestions, rng) : enrichedQuestions;
  const questionIds = ordered.map(q => q.id);
  const questionSnapshots = Object.fromEntries(
    ordered.map(q => {
      const snap = buildShuffledQuestionSnapshot(q, { shuffleOptions: Boolean(shuffleOptions), rng });
      if (!shuffleOptions && Array.isArray(q.sourceOptionsOrder) && q.sourceOptionsOrder.length === q.options.length) {
        const mappedOptions = q.sourceOptionsOrder.map(i => q.options[i]);
        const mappedAnswer = q.sourceOptionsOrder.indexOf(q.answer);
        return [
          String(q.id),
          {
            ...snap,
            options: mappedOptions,
            answer: mappedAnswer >= 0 ? mappedAnswer : snap.answer,
            originalAnswer: q.answer,
            optionMap: [...q.sourceOptionsOrder],
            optionsShuffled: false
          }
        ];
      }
      return [String(q.id), snap];
    })
  );

  if (mode === 'exam') {
    const mins = Math.max(1, Number(minutes) || setObj.defaultMinutes || 30);
    const durationSeconds = mins * 60;
    return {
      schemaVersion: 2,
      subjectId: bundle.subjectId,
      moduleId: bundle.moduleId,
      scopeKey: bundle.scopeKey,
      bankId: bundle.bankId,
      bankVersion: bundle.bankVersion,
      kind: 'exam',
      attemptId: createAttemptId('pt3ex', nowMs, rng),
      modeKey: `pt3_${setObj.key}`,
      pt3SetKey: setObj.key,
      preserveSlotNumbers: !shuffleQuestions,
      pendingSlots,
      sourceTotal: setObj.sourceTotal,
      title: `${setObj.code} — Thi thử (${ordered.length} câu)`,
      shortBadge: `Thi ${setObj.code}`,
      questionIds,
      questionSnapshots,
      currentIndex: 0,
      answers: {},
      flags: {},
      durationSeconds,
      startedAt: nowMs,
      expiresAt: nowMs + durationSeconds * 1000
    };
  }

  return {
    schemaVersion: 2,
    subjectId: bundle.subjectId,
    moduleId: bundle.moduleId,
    scopeKey: bundle.scopeKey,
    bankId: bundle.bankId,
    bankVersion: bundle.bankVersion,
    kind: 'practice',
    source: 'pt3_set',
    pt3SetKey: setObj.key,
    preserveSlotNumbers: !shuffleQuestions,
    pendingSlots,
    sourceTotal: setObj.sourceTotal,
    attemptId: createAttemptId('pt3pr', nowMs, rng),
    topics: [],
    title: `${setObj.code} — Luyện tập (${ordered.length} câu)`,
    shortBadge: `${setObj.code} • ${ordered.length}c`,
    questionIds,
    questionSnapshots,
    currentIndex: 0,
    answers: {},
    checked: {},
    startedAt: nowMs
  };
}
