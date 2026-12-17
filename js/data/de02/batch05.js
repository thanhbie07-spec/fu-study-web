/**
 * Đề 02 — Lô 5 (Câu 041–050)
 */

export const DE02_BATCH_05_QUESTIONS = [
  {
    id: 'pt3_d02_041',
    stableId: 'PT3-D02-041',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.6 Shortest-Path Problems',
    diagramId: 'pt3_d01_q03_dijkstra',
    question: 'Find the first $3$ vertices when using Dijkstra\'s algorithm to find the shortest path from $A$ to $Z$.',
    options: ['A-B-E', 'A-B-C', 'A-B-D', 'A-B-Z', 'None of the other choices is correct'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 10.6, Algorithm 1 (Dijkstra\'s Algorithm), trang in 711–712 (PDF p.732–733)',
    explanation:
      '<strong>Dạng bài:</strong> Tìm $3$ đỉnh đầu tiên được cố định trong thuật toán Dijkstra.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Chọn <code>A</code> ($0$). Cập nhật: $L(B)=2, L(C)=9$.<br>' +
      '2. Chọn <code>B</code> ($2$). Cập nhật: $L(E)=2+3=5, L(D)=2+7=9, L(C)=9$.<br>' +
      '3. Trong $E(5), D(9), C(9)$, chọn <code>E</code> ($5$).<br>' +
      '<strong>Kết luận:</strong> Ba đỉnh đầu tiên là <code>A-B-E</code>.'
  },
  {
    id: 'pt3_d02_042',
    stableId: 'PT3-D02-042',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.6 Shortest-Path Problems',
    diagramId: 'pt3_d02_q042_dijk',
    question: 'What is the fourth vertex chosen when using Dijkstra\'s algorithm to find the shortest path from $A$ to $D$ in this weighted graph?',
    options: ['The vertex C', 'The vertex E', 'The vertex F', 'The vertex D'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 10.6, Algorithm 1 (Dijkstra\'s Algorithm), trang in 711–712 (PDF p.732–733)',
    explanation:
      '<strong>Dạng bài:</strong> Tìm đỉnh thứ $4$ được chọn bởi Dijkstra từ $A$ đến $D$.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Đỉnh 1: <code>A</code> ($0$). Cập nhật: $L(B)=7, L(F)=9, L(E)=14$.<br>' +
      '2. Đỉnh 2: <code>B</code> ($7$). Cập nhật: $L(C)=7+15=22$, $L(F)=\\min(9, 7+8)=9$.<br>' +
      '3. Đỉnh 3: <code>F</code> ($9$). Cập nhật: $L(E)=\\min(14, 9+2)=11$, $L(C)=\\min(22, 9+6)=15$.<br>' +
      '4. Đỉnh 4: Trong $E(11), C(15)$, chọn <strong><code>E</code></strong> ($11$).'
  },
  {
    id: 'pt3_d02_043',
    stableId: 'PT3-D02-043',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.6 Shortest-Path Problems',
    diagramId: 'pt3_d02_q043_dijk',
    question: 'Apply the Dijkstra algorithm to find the shortest path from $a$ to $f$. What are the first $3$ vertices chosen?',
    options: ['a, b, d', 'a, d, g', 'a, b, c', 'a, d, b', 'None of the other choices is correct'],
    answer: 3,
    rosenRef: 'Rosen 7th Ed., Section 10.6, Algorithm 1 (Dijkstra\'s Algorithm), trang in 711–712 (PDF p.732–733)',
    explanation:
      '<strong>Dạng bài:</strong> Tìm $3$ đỉnh đầu tiên được chọn bởi Dijkstra từ $a$ đến $f$.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Chọn <code>a</code> ($0$). Cập nhật: $L(d)=2, L(b)=4, L(c)=10$.<br>' +
      '2. Chọn <code>d</code> ($2$). Cập nhật: $L(b)=\\min(4, 2+8)=4, L(g)=2+3=5, L(e)=2+7=9$.<br>' +
      '3. Trong $b(4), g(5), e(9), c(10)$, chọn <code>b</code> ($4$).<br>' +
      '<strong>Kết luận:</strong> Ba đỉnh đầu tiên là <code>a, d, b</code>.'
  },
  {
    id: 'pt3_d02_044',
    stableId: 'PT3-D02-044',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.6 Shortest-Path Problems',
    diagramId: 'pt3_d02_q044_dijk',
    question: 'Apply the Dijkstra algorithm to find the shortest path from $A$ to $Z$. What is the next vertex chosen after $E$?',
    options: ['D', 'C', 'Z', 'None of the other choices is correct'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 10.6, Algorithm 1 (Dijkstra\'s Algorithm), trang in 711–712 (PDF p.732–733)',
    explanation:
      '<strong>Dạng bài:</strong> Tìm đỉnh được chọn ngay sau $E$ (chú ý cạnh $B-D = 5$).<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Chọn <code>A</code> ($0$): $L(B)=2, L(C)=9$.<br>' +
      '2. Chọn <code>B</code> ($2$): $L(E)=5, L(D)=2+5=7, L(C)=9$.<br>' +
      '3. Chọn <code>E</code> ($5$): $L(D)=\\min(7, 5+4)=7$, $L(C)=\\min(9, 5+3)=8$, $L(Z)=5+3=8$.<br>' +
      '4. Ngay sau $E$, trong $D(7), C(8), Z(8)$, đỉnh có nhãn nhỏ nhất là <strong><code>D</code></strong> ($7$).'
  },
  {
    id: 'pt3_d02_045',
    stableId: 'PT3-D02-045',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.6 Shortest-Path Problems',
    diagramId: 'pt3_d02_q045_dijk',
    question: 'Apply the Dijkstra algorithm to find the shortest path from $A$ to $Z$. What are the first $4$ vertices chosen?',
    options: ['A-B-C-E', 'A-B-E-Z', 'A-B-D-Z', 'A-B-C-D', 'None of the other choices is correct'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 10.6, Algorithm 1 (Dijkstra\'s Algorithm), trang in 711–712 (PDF p.732–733)',
    explanation:
      '<strong>Dạng bài:</strong> Tìm $4$ đỉnh đầu tiên được chọn bởi Dijkstra (chú ý $A-C=3, B-D=4$).<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Chọn <code>A</code> ($0$): $L(B)=2, L(C)=3$.<br>' +
      '2. Chọn <code>B</code> ($2$): $L(C)=3, L(E)=2+3=5, L(D)=2+4=6$.<br>' +
      '3. Chọn <code>C</code> ($3$): $L(E)=\\min(5, 3+3)=5$.<br>' +
      '4. Trong $E(5), D(6)$, chọn <code>E</code> ($5$).<br>' +
      '<strong>Kết luận:</strong> Thứ tự $4$ đỉnh đầu là <code>A-B-C-E</code>.'
  },
  {
    id: 'pt3_d02_046',
    stableId: 'PT3-D02-046',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.6 Shortest-Path Problems',
    diagramId: 'pt3_d02_q046_dijk',
    question: 'Find the length of the shortest path from $G$ to $M$.',
    options: ['6', '8', '7', '9', '5'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 10.6, Algorithm 1 (Dijkstra\'s Algorithm), trang in 711–712 (PDF p.732–733)',
    explanation:
      '<strong>Dạng bài:</strong> Tìm độ dài đường đi ngắn nhất từ $G$ đến $M$.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. $G(0) \\to H(1) \\to K(2) \\to I(3)$.<br>' +
      '2. Từ $I(3)$ đi thẳng theo cạnh $I-M$ (trọng số $3$) tới $M$ với tổng độ dài $3 + 3 = 6$.<br>' +
      '3. Các đường khác qua $L$ ($1+1+3+2=7$) hoặc qua $J$ ($3+2+3=8$) đều dài hơn.'
  },
  {
    id: 'pt3_d02_048',
    stableId: 'PT3-D02-048',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    question: 'How many non-isomorphic trees of $4$ vertices?',
    options: ['4', 'None of the other choices is correct', '3', '2', '1'],
    answer: 3,
    rosenRef: 'Rosen 7th Ed., Section 11.1, Definition 1 (Trees), trang in 746 (PDF p.767)',
    explanation:
      '<strong>Dạng bài:</strong> Đếm số cây không đẳng cấu có $4$ đỉnh.<br>' +
      '<strong>Các bước giải:</strong> Cây $4$ đỉnh luôn có $3$ cạnh và liên thông. Chỉ có $2$ cấu hình:<br>' +
      '1. Đường đi $P_4$ (dãy bậc $2, 2, 1, 1$).<br>' +
      '2. Hình sao $K_{1,3}$ (dãy bậc $3, 1, 1, 1$).'
  },
  {
    id: 'pt3_d02_049',
    stableId: 'PT3-D02-049',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    question: 'How many leaves does a full $6$-ary tree with $66$ edges have?',
    options: ['56', '66', '76', '50', '60'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 11.1, Theorem 2 & Theorem 4(i), trang in 752–753 (PDF p.773–774)',
    explanation:
      '<strong>Dạng bài:</strong> Tính số lá của cây $m$-phân đầy đủ khi biết số cạnh.<br>' +
      '<strong>Công thức:</strong> Cây có $e$ cạnh thì có $n = e + 1$ đỉnh. Số lá $l = \\frac{(m-1)n + 1}{m}$.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Số đỉnh $n = 66 + 1 = 67$.<br>' +
      '2. Với $m = 6$, số lá $l = \\frac{5 \\times 67 + 1}{6} = \\frac{336}{6} = 56$ (hoặc $i = \\frac{67-1}{6} = 11$, $l = 67 - 11 = 56$).'
  },
  {
    id: 'pt3_d02_050',
    stableId: 'PT3-D02-050',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    diagramId: 'pt3_d02_q050_trees',
    question: 'Which graphs are trees?',
    options: ['(i)', '(ii)', '(iii)', 'All of (i), (ii) and (iii)', 'None of the other choices is correct'],
    answer: 4,
    rosenRef: 'Rosen 7th Ed., Section 11.1, Definition 1 (Trees), trang in 746 (PDF p.767)',
    explanation:
      '<strong>Dạng bài:</strong> Nhận diện cây (đồ thị vô hướng liên thông và không có chu trình đơn).<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '- Hình (i): Có $1$ tam giác ở góc dưới-phải (chu trình) $\\Rightarrow$ không phải cây.<br>' +
      '- Hình (ii): Có $1$ cạnh rời ở góc dưới-phải nên không liên thông $\\Rightarrow$ không phải cây.<br>' +
      '- Hình (iii): Có cặp cạnh song song ở trên tạo thành chu trình độ dài $2$ $\\Rightarrow$ không phải cây.<br>' +
      '<strong>Kết luận:</strong> Không hình nào là cây $\\Rightarrow$ chọn <code>None of the other choices is correct</code>.'
  }
];

export const DE02_BATCH_05_SLOTS = [
  { slotNumber: 41, sourceKey: 'PT3-D02-041', status: 'ready', questionId: 'pt3_d02_041' },
  { slotNumber: 42, sourceKey: 'PT3-D02-042', status: 'ready', questionId: 'pt3_d02_042' },
  { slotNumber: 43, sourceKey: 'PT3-D02-043', status: 'ready', questionId: 'pt3_d02_043' },
  { slotNumber: 44, sourceKey: 'PT3-D02-044', status: 'ready', questionId: 'pt3_d02_044' },
  { slotNumber: 45, sourceKey: 'PT3-D02-045', status: 'ready', questionId: 'pt3_d02_045' },
  { slotNumber: 46, sourceKey: 'PT3-D02-046', status: 'ready', questionId: 'pt3_d02_046' },
  {
    slotNumber: 47,
    sourceKey: 'PT3-D02-047',
    status: 'ready',
    questionId: 'pt3_d01_003',
    sourceOptionsOrder: [4, 0, 2, 1, 3],
    rosenRef: 'Rosen 7th Ed., Section 10.6, Algorithm 1 (Dijkstra\'s Algorithm), trang in 711–712 (PDF p.732–733)'
  },
  { slotNumber: 48, sourceKey: 'PT3-D02-048', status: 'ready', questionId: 'pt3_d02_048' },
  { slotNumber: 49, sourceKey: 'PT3-D02-049', status: 'ready', questionId: 'pt3_d02_049' },
  { slotNumber: 50, sourceKey: 'PT3-D02-050', status: 'ready', questionId: 'pt3_d02_050' }
];
