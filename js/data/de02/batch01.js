/**
 * Đề 02 — Lô 1 (Câu 001–010)
 */

export const DE02_BATCH_01_QUESTIONS = [
  {
    id: 'pt3_d02_002',
    stableId: 'PT3-D02-002',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    question:
      'Which of the following sequences can be the degree sequence of a simple undirected graph?<br>(i) $3, 3, 3, 3, 3, 3$<br>(ii) $2, 3, 3, 5, 3, 6$<br>(iii) $0, 1, 1, 3, 4, 5$',
    options: ['(ii)', '(i) and (ii)', '(iii)', '(i)', 'None of the other choices is correct'],
    answer: 3,
    rosenRef: 'Rosen 7th Ed., Section 10.2, Theorem 1 (Handshaking) & Theorem 2, trang in 653 (PDF p.674)',
    explanation:
      '<strong>Dạng bài:</strong> Kiểm tra dãy bậc có tạo được đơn đồ thị vô hướng hay không.<br>' +
      '<strong>Kiến thức cần nhớ:</strong> Trong đơn đồ thị $n$ đỉnh: (1) Tổng bậc phải chẵn; (2) Bậc mỗi đỉnh tối đa là $n - 1$; (3) Có thể kiểm tra bằng thuật toán Havel–Hakimi.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Xét (i) $3, 3, 3, 3, 3, 3$ ($n=6$): Tổng bậc $= 18$ (chẵn), bậc tối đa $3 \\le 5$. Đồ thị $K_{3,3}$ (hoặc lăng trụ tam giác) thỏa mãn $\\Rightarrow$ <strong>Hợp lệ</strong>.<br>' +
      '2. Xét (ii) $2, 3, 3, 5, 3, 6$ ($n=6$): Có đỉnh bậc $6 > n - 1 = 5$ (và tổng bậc $= 22$, nhưng trong đơn đồ thị $6$ đỉnh không đỉnh nào có bậc $6$ vì không có khuyên và cạnh bội) $\\Rightarrow$ <strong>Loại</strong>.<br>' +
      '3. Xét (iii) $0, 1, 1, 3, 4, 5$ ($n=6$): Có $1$ đỉnh bậc $0$ (cô lập, không nối với ai) nên $5$ đỉnh còn lại tạo thành đồ thị $5$ đỉnh, bậc tối đa chỉ có thể là $4$, không thể có đỉnh bậc $5$ $\\Rightarrow$ <strong>Loại</strong>.<br>' +
      '<strong>Mẹo nhanh:</strong> Thấy $n = 6$ mà có bậc $6$, hoặc vừa có bậc $0$ vừa có bậc $n - 1$, thì loại ngay lập tức!'
  },
  {
    id: 'pt3_d02_003',
    stableId: 'PT3-D02-003',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    question:
      'The number of edges in a graph with $7$ vertices, $2$ of degree $4$, $1$ of degree $2$ and $4$ of degree $1$, is ________',
    options: ['6', '7', '8', '9', 'None of the other choices'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 10.2, Theorem 1 (The Handshaking Theorem), trang in 653 (PDF p.674)',
    explanation:
      '<strong>Dạng bài:</strong> Tính số cạnh từ bậc các đỉnh (Định lý Bắt tay).<br>' +
      '<strong>Công thức:</strong> $\\sum \\deg(v) = 2|E|$.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Tổng bậc $= 2 \\times 4 + 1 \\times 2 + 4 \\times 1 = 8 + 2 + 4 = 14$.<br>' +
      '2. Số cạnh $|E| = \\frac{14}{2} = 7$.<br>' +
      '<strong>Loại trừ:</strong> <code>6</code>, <code>8</code>, <code>9</code> không khớp công thức tổng bậc chia đôi.'
  },
  {
    id: 'pt3_d02_004',
    stableId: 'PT3-D02-004',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    question:
      'Let $G$ be a simple graph. The complementary graph of $G$ is the graph $G\'$ having the same set of vertices, and there is an edge connecting $u$ and $v$ in $G\'$ if and only if there is no edge connecting $u$ and $v$ in $G$.<br>If $G$ has $10$ vertices and $20$ edges, how many edges does $G\'$ have?',
    options: ['25', '20', '70', '45', 'None of the other choices is correct'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 10.2, Example 5 (Complete Graphs) & Complementary Graphs, trang in 655 (PDF p.676)',
    explanation:
      '<strong>Dạng bài:</strong> Số cạnh của đồ thị bù $G\'$.<br>' +
      '<strong>Công thức:</strong> Tổng số cạnh của đồ thị đầy đủ $K_n$ là $\\frac{n(n-1)}{2}$. Vì $G$ và $G\'$ bù nhau nên $|E(G)| + |E(G\')| = \\frac{n(n-1)}{2}$.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Với $n = 10$, số cạnh của $K_{10}$ là $\\frac{10 \\times 9}{2} = 45$.<br>' +
      '2. Số cạnh của $G\'$ là $45 - 20 = 25$.<br>' +
      '<strong>Loại trừ:</strong> <code>45</code> là tổng số cạnh của $K_{10}$ (quên trừ $20$); <code>20</code> và <code>70</code> sai công thức.'
  },
  {
    id: 'pt3_d02_005',
    stableId: 'PT3-D02-005',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    question: 'Which of the following is the sequence of degrees of a simple graph?',
    options: [
      '0, 2, 2, 2, 3',
      '1, 2, 3, 3',
      '2, 2, 3, 3, 3, 4',
      '1, 1, 2, 4',
      'None of the other choices is correct'
    ],
    answer: 4,
    rosenRef: 'Rosen 7th Ed., Section 10.2, Theorem 1 & Theorem 2, trang in 653 (PDF p.674)',
    explanation:
      '<strong>Dạng bài:</strong> Kiểm tra dãy bậc hợp lệ của đơn đồ thị.<br>' +
      '<strong>Mẹo làm nhanh:</strong> Kiểm tra tính chẵn lẻ của tổng bậc (hoặc đếm số bậc lẻ phải là số chẵn) và kiểm tra bậc lớn nhất $\\le n - 1$.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. <code>0, 2, 2, 2, 3</code>: Tổng bậc $= 9$ (lẻ) $\\Rightarrow$ Loại.<br>' +
      '2. <code>1, 2, 3, 3</code>: Tổng bậc $= 9$ (lẻ) $\\Rightarrow$ Loại.<br>' +
      '3. <code>2, 2, 3, 3, 3, 4</code>: Có $3$ số lẻ $\\Rightarrow$ tổng bậc $= 17$ (lẻ) $\\Rightarrow$ Loại.<br>' +
      '4. <code>1, 1, 2, 4</code>: Có $n = 4$ đỉnh nhưng có bậc $4 > n - 1 = 3$ $\\Rightarrow$ Loại.<br>' +
      '<strong>Kết luận:</strong> Không dãy nào hợp lệ $\\Rightarrow$ chọn <code>None of the other choices is correct</code>.'
  },
  {
    id: 'pt3_d02_006',
    stableId: 'PT3-D02-006',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    question: 'Let $G$ be a simple graph whose vertices all have degree $3$. If $G$ has $30$ edges, how many vertices does $G$ have?',
    options: ['20', '10', '80', '40', '60'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 10.2, Theorem 1 (The Handshaking Theorem), trang in 653 (PDF p.674)',
    explanation:
      '<strong>Dạng bài:</strong> Tìm số đỉnh của đồ thị đều (mọi đỉnh cùng bậc $k$).<br>' +
      '<strong>Công thức:</strong> $n \\cdot k = 2|E|$.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Mỗi đỉnh có bậc $k = 3$, số cạnh $|E| = 30$.<br>' +
      '2. Ta có $3n = 2 \\times 30 = 60 \\Rightarrow n = 20$ đỉnh.<br>' +
      '<strong>Loại trừ:</strong> <code>60</code> là tổng bậc $2|E|$ (quên chia $3$); <code>10</code> là $30/3$ (quên nhân $2$).'
  },
  {
    id: 'pt3_d02_007',
    stableId: 'PT3-D02-007',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    question:
      'Let $G$ be a simple graph. The complementary graph of $G$ is the simple graph $G\'$ having the same set of vertices, and there is an edge connecting $u$ and $v$ in $G\'$ if and only if there is no edge connecting $u$ and $v$ in $G$.<br>If $G$ has $v$ vertices and $e$ edges, how many edges does $G\'$ have?',
    options: [
      'None of the other choices is correct',
      '$e$',
      '$v(v-1)/2 - e + 1$',
      '$v(v-1)/2 - e$',
      '$v$'
    ],
    answer: 3,
    rosenRef: 'Rosen 7th Ed., Section 10.2, Example 5 (Complete Graphs), trang in 655 (PDF p.676)',
    explanation:
      '<strong>Dạng bài:</strong> Công thức tổng quát số cạnh của đồ thị bù $G\'$.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Số cạnh tối đa của đơn đồ thị $v$ đỉnh (tức $K_v$) là $\\binom{v}{2} = \\frac{v(v-1)}{2}$.<br>' +
      '2. Mỗi cặp đỉnh chỉ nằm trong $G$ hoặc trong $G\'$, nên số cạnh của $G\'$ là $\\frac{v(v-1)}{2} - e$.'
  },
  {
    id: 'pt3_d02_008',
    stableId: 'PT3-D02-008',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    question: 'Let $n > 3$, $n$ is odd. Which of the following graphs is bipartite?',
    options: ['$Q_n$', '$K_n$', '$C_n$', '$W_n$', 'None of the other choices is correct'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 10.2, Examples 5–8, Definition 6 & Theorem 4, trang in 655–657 (PDF p.676–678)',
    explanation:
      '<strong>Dạng bài:</strong> Nhận diện đồ thị hai phía (bipartite) trong các họ đồ thị đặc biệt.<br>' +
      '<strong>Kiến thức cần nhớ:</strong> Đồ thị là hai phía khi và chỉ khi <strong>không chứa chu trình độ dài lẻ</strong>.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. $Q_n$ (siêu lập phương $n$ chiều): luôn chia được $2^n$ đỉnh thành $2$ tập theo tính chẵn lẻ của số bit $1$ trong chuỗi nhị phân $\\Rightarrow$ <strong>luôn là đồ thị hai phía với mọi $n \\ge 1$</strong>.<br>' +
      '2. $K_n$ ($n > 3$) và $W_n$ ($n > 3$) đều chứa tam giác $C_3$ (chu trình lẻ) $\\Rightarrow$ không hai phía.<br>' +
      '3. $C_n$ với $n$ lẻ chính là chu trình độ dài lẻ $\\Rightarrow$ không hai phía.'
  },
  {
    id: 'pt3_d02_009',
    stableId: 'PT3-D02-009',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    question: 'How many vertices are needed to construct a graph with $6$ edges in which every vertex is of degree $3$?',
    options: ['3', '4', '5', '6', 'None of the other choices'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 10.2, Theorem 1 (The Handshaking Theorem), trang in 653 (PDF p.674)',
    explanation:
      '<strong>Dạng bài:</strong> Tìm số đỉnh khi biết số cạnh và bậc đều của các đỉnh.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Áp dụng Định lý Bắt tay: $3n = 2|E| = 2 \\times 6 = 12$.<br>' +
      '2. Suy ra $n = 12 / 3 = 4$ đỉnh (chính là đồ thị đầy đủ $K_4$).'
  },
  {
    id: 'pt3_d02_010',
    stableId: 'PT3-D02-010',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.3 Representations & Isomorphism',
    diagramId: 'pt3_d02_q010_adj',
    question:
      'What is the sum of the numbers in the second row of the adjacency matrix, in the order $a, b, c, d, e$, of the given graph?',
    options: ['1', '3', '2', '4'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 10.3, Adjacency Matrices, trang in 669–670 (PDF p.690–691)',
    explanation:
      '<strong>Dạng bài:</strong> Ma trận kề (Adjacency Matrix) của đồ thị vô hướng.<br>' +
      '<strong>Mẹo làm nhanh:</strong> Trong ma trận kề của đơn đồ thị vô hướng, tổng các số trên hàng ứng với đỉnh $v$ chính là <strong>bậc của đỉnh $v$</strong>.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Thứ tự đỉnh là $a, b, c, d, e$, nên hàng thứ $2$ ứng với đỉnh $b$.<br>' +
      '2. Quan sát hình, đỉnh $b$ nối với $3$ đỉnh là $a, c, d$ (hàng $2$ là $[1, 0, 1, 1, 0]$).<br>' +
      '3. Tổng các số ở hàng $2$ bằng $1 + 0 + 1 + 1 + 0 = 3$.'
  }
];

export const DE02_BATCH_01_SLOTS = [
  {
    slotNumber: 1,
    sourceKey: 'PT3-D02-001',
    status: 'ready',
    questionId: 'idx_9',
    sourceOptionsOrder: [2, 4, 3, 1, 5, 0],
    rosenRef: 'Rosen 7th Ed., Section 10.2, Theorem 1 & Theorem 2, trang in 653 (PDF p.674)'
  },
  { slotNumber: 2, sourceKey: 'PT3-D02-002', status: 'ready', questionId: 'pt3_d02_002' },
  { slotNumber: 3, sourceKey: 'PT3-D02-003', status: 'ready', questionId: 'pt3_d02_003' },
  { slotNumber: 4, sourceKey: 'PT3-D02-004', status: 'ready', questionId: 'pt3_d02_004' },
  { slotNumber: 5, sourceKey: 'PT3-D02-005', status: 'ready', questionId: 'pt3_d02_005' },
  { slotNumber: 6, sourceKey: 'PT3-D02-006', status: 'ready', questionId: 'pt3_d02_006' },
  { slotNumber: 7, sourceKey: 'PT3-D02-007', status: 'ready', questionId: 'pt3_d02_007' },
  { slotNumber: 8, sourceKey: 'PT3-D02-008', status: 'ready', questionId: 'pt3_d02_008' },
  { slotNumber: 9, sourceKey: 'PT3-D02-009', status: 'ready', questionId: 'pt3_d02_009' },
  { slotNumber: 10, sourceKey: 'PT3-D02-010', status: 'ready', questionId: 'pt3_d02_010' }
];
