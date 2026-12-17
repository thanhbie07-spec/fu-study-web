/**
 * Đề 02 — Lô 8 (Câu 071–080)
 */

export const DE02_BATCH_08_QUESTIONS = [
  {
    id: 'pt3_d02_071',
    stableId: 'PT3-D02-071',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.3 Tree Traversal',
    question: 'What is the value of the following postfix expression?<br><code>3 2 * 2 ↑ 5 3 - 8 4 / * -</code>',
    options: ['18', '32', '22', '16', 'None of the choices is correct'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 11.3, Postfix Notation & Example 9, trang in 781 (PDF p.802)',
    explanation:
      '<strong>Dạng bài:</strong> Tính giá trị biểu thức hậu tố (Postfix / Reverse Polish notation).<br>' +
      '<strong>Quy tắc:</strong> Duyệt từ <strong>trái sang phải</strong>; gặp toán tử thì áp dụng lên $2$ toán hạng đứng ngay trước nó (toán hạng trước là số bị trừ / số bị chia).<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. <code>3 2 *</code> $= 3 \\times 2 = 6 \\Rightarrow$ còn <code>6 2 ↑ 5 3 - 8 4 / * -</code>.<br>' +
      '2. <code>6 2 ↑</code> $= 6^2 = 36 \\Rightarrow$ còn <code>36 5 3 - 8 4 / * -</code>.<br>' +
      '3. <code>5 3 -</code> $= 5 - 3 = 2 \\Rightarrow$ còn <code>36 2 8 4 / * -</code>.<br>' +
      '4. <code>8 4 /</code> $= 8 / 4 = 2 \\Rightarrow$ còn <code>36 2 2 * -</code>.<br>' +
      '5. <code>2 2 *</code> $= 4 \\Rightarrow$ còn <code>36 4 -</code> $= 36 - 4 = 32$.'
  },
  {
    id: 'pt3_d02_072',
    stableId: 'PT3-D02-072',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.3 Tree Traversal',
    question: 'Find the value of the prefix notation:<br><code>* + 1 + 3 ↑ 3 + 1 1 6</code>',
    options: ['48', '180', '78', '396', 'None of the other choices is correct'],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 11.3, Prefix Notation & Example 7, trang in 780–781 (PDF p.801–802)',
    explanation:
      '<strong>Dạng bài:</strong> Tính giá trị biểu thức tiền tố (Prefix).<br>' +
      '<strong>Các bước giải (duyệt từ phải sang trái):</strong><br>' +
      '1. <code>+ 1 1</code> $= 2 \\Rightarrow$ còn <code>* + 1 + 3 ↑ 3 2 6</code>.<br>' +
      '2. <code>↑ 3 2</code> $= 3^2 = 9 \\Rightarrow$ còn <code>* + 1 + 3 9 6</code>.<br>' +
      '3. <code>+ 3 9</code> $= 12 \\Rightarrow$ còn <code>* + 1 12 6</code>.<br>' +
      '4. <code>+ 1 12</code> $= 13 \\Rightarrow$ còn <code>* 13 6</code>.<br>' +
      '5. <code>* 13 6</code> $= 78$.'
  },
  {
    id: 'pt3_d02_073',
    stableId: 'PT3-D02-073',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.3 Tree Traversal',
    question: 'Compute the value of the postfix notation:<br><code>3 1 - 2 ↑ 3 1 5 + * +</code>',
    options: ['12', '-6', '34', '22', 'None of the other choices is correct'],
    answer: 3,
    rosenRef: 'Rosen 7th Ed., Section 11.3, Postfix Notation & Example 9, trang in 781 (PDF p.802)',
    explanation:
      '<strong>Dạng bài:</strong> Tính giá trị biểu thức hậu tố (Postfix).<br>' +
      '<strong>Các bước giải (duyệt từ trái sang phải):</strong><br>' +
      '1. <code>3 1 -</code> $= 2 \\Rightarrow$ còn <code>2 2 ↑ 3 1 5 + * +</code>.<br>' +
      '2. <code>2 2 ↑</code> $= 4 \\Rightarrow$ còn <code>4 3 1 5 + * +</code>.<br>' +
      '3. <code>1 5 +</code> $= 6 \\Rightarrow$ còn <code>4 3 6 * +</code>.<br>' +
      '4. <code>3 6 *</code> $= 18 \\Rightarrow$ còn <code>4 18 +</code> $= 22$.'
  },
  {
    id: 'pt3_d02_074',
    stableId: 'PT3-D02-074',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.3 Tree Traversal',
    question: 'Find the prefix notation for the expression:<br><code>a/b + (c - d)*e</code>',
    options: ['/ a b + c d - e *', 'None of the other choices is correct', '+ / a b * - c d e', 'a b / c d - e * +'],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 11.3, Prefix Notation & Example 6, trang in 780 (PDF p.801)',
    explanation:
      '<strong>Dạng bài:</strong> Chuyển biểu thức trung tố sang tiền tố (Prefix).<br>' +
      '<strong>Quy tắc:</strong> Đặt toán tử ngay <strong>trước</strong> hai toán hạng của nó (duyệt cây biểu thức theo preorder).<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '- Nhánh trái <code>a / b</code> $\\to$ <code>/ a b</code>.<br>' +
      '- Nhánh phải <code>(c - d) * e</code>: hiệu <code>c - d</code> $\\to$ <code>- c d</code>, rồi nhân với <code>e</code> $\\to$ <code>* - c d e</code>.<br>' +
      '- Phép cộng ngoài cùng $\\to$ <code>+ / a b * - c d e</code>.<br>' +
      '<strong>Loại trừ:</strong> <code>a b / c d - e * +</code> là dạng hậu tố (postfix), không phải tiền tố.'
  },
  {
    id: 'pt3_d02_075',
    stableId: 'PT3-D02-075',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.3 Tree Traversal',
    question: 'Given the prefix notation:<br><code>- * 2 - x a + 4 y</code><br>Find the corresponding infix notation.',
    options: ['2*x - a - 4 + y', '2 - x*a + 4 - y', 'None of the other choices is correct', '2 - x*a - 4 + y'],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 11.3, Infix Form & Figure 11, trang in 780 (PDF p.801)',
    explanation:
      '<strong>Dạng bài:</strong> Chuyển biểu thức tiền tố (Prefix) về trung tố (Infix).<br>' +
      '<strong>Các bước giải (từ phải sang trái):</strong><br>' +
      '1. <code>+ 4 y</code> $\\to$ <code>(4 + y)</code>.<br>' +
      '2. <code>- x a</code> $\\to$ <code>(x - a)</code>.<br>' +
      '3. <code>* 2 (x - a)</code> $\\to$ <code>(2*(x - a))</code>.<br>' +
      '4. <code>- (2*(x - a)) (4 + y)</code> $\\to$ <code>2*(x - a) - (4 + y)</code> $= 2x - 2a - 4 - y$.<br>' +
      '<strong>Kiểm tra:</strong> Theo Rosen 11.3, biểu thức trung tố phải có ngoặc đúng thứ tự phép toán. Ba biểu thức không ngoặc còn lại đều sai (thử với $x=5, a=1, y=2$: giá trị đúng là $2$, còn ba chuỗi kia cho $7, -1, -5$). Vậy chọn <strong>None of the other choices is correct</strong>.'
  },
  {
    id: 'pt3_d02_076',
    stableId: 'PT3-D02-076',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.3 Tree Traversal',
    question: 'Find the value of the prefix expression:<br><code>+ - ↑ 3 2 ↑ 2 3 / 6 - 4 2</code>',
    options: ['4', '3', '5', '6', '7'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 11.3, Prefix Notation & Example 7, trang in 780–781 (PDF p.801–802)',
    explanation:
      '<strong>Dạng bài:</strong> Tính giá trị biểu thức tiền tố (Prefix).<br>' +
      '<strong>Các bước giải (từ phải sang trái):</strong><br>' +
      '1. <code>- 4 2</code> $= 2 \\Rightarrow$ còn <code>+ - ↑ 3 2 ↑ 2 3 / 6 2</code>.<br>' +
      '2. <code>/ 6 2</code> $= 3 \\Rightarrow$ còn <code>+ - ↑ 3 2 ↑ 2 3 3</code>.<br>' +
      '3. <code>↑ 2 3</code> $= 2^3 = 8 \\Rightarrow$ còn <code>+ - ↑ 3 2 8 3</code>.<br>' +
      '4. <code>↑ 3 2</code> $= 3^2 = 9 \\Rightarrow$ còn <code>+ - 9 8 3</code>.<br>' +
      '5. <code>- 9 8</code> $= 1 \\Rightarrow$ <code>+ 1 3</code> $= 4$.'
  },
  {
    id: 'pt3_d02_077',
    stableId: 'PT3-D02-077',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.3 Tree Traversal',
    question: 'Find the value of the postfix expression:<br><code>3 2 ↑ 6 + 5 4 - - 3 2 1 + + -</code>',
    options: ['8', '12', '7', '23', '16'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 11.3, Postfix Notation & Example 9, trang in 781 (PDF p.802)',
    explanation:
      '<strong>Dạng bài:</strong> Tính giá trị biểu thức hậu tố (Postfix).<br>' +
      '<strong>Các bước giải (từ trái sang phải):</strong><br>' +
      '1. <code>3 2 ↑</code> $= 3^2 = 9 \\Rightarrow$ <code>9 6 +</code> $= 15$.<br>' +
      '2. <code>5 4 -</code> $= 1 \\Rightarrow$ <code>15 1 -</code> $= 14$.<br>' +
      '3. <code>2 1 +</code> $= 3 \\Rightarrow$ <code>3 3 +</code> $= 6$.<br>' +
      '4. Cuối cùng <code>14 6 -</code> $= 14 - 6 = 8$.'
  },
  {
    id: 'pt3_d02_078',
    stableId: 'PT3-D02-078',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.4 Spanning Trees',
    question: 'How many edges must be removed from the graph $Q_3$ to produce a spanning tree?',
    options: ['3', '4', '5', '6', '7', 'None of the other choices is correct'],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 11.4, Theorem 1 & Exercise 1 (trang in 785–786, 795 / PDF p.806–807, 816); Section 10.2 Example 8 (trang in 655 / PDF p.676)',
    explanation:
      '<strong>Dạng bài:</strong> Đếm số cạnh cần bỏ để thu được cây khung (spanning tree).<br>' +
      '<strong>Công thức:</strong> Với đồ thị liên thông có $n$ đỉnh và $m$ cạnh, mọi cây khung đều có đúng $n - 1$ cạnh, nên số cạnh phải bỏ là $m - (n - 1)$.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Đồ thị lập phương $Q_3$ có $n = 2^3 = 8$ đỉnh, mỗi đỉnh có bậc $3$.<br>' +
      '2. Số cạnh của $Q_3$ là $m = \\frac{8 \\times 3}{2} = 12$ (tổng quát $Q_k$ có $k \\cdot 2^{k-1}$ cạnh).<br>' +
      '3. Cây khung của $Q_3$ có $8 - 1 = 7$ cạnh $\\Rightarrow$ cần bỏ $12 - 7 = 5$ cạnh.'
  },
  {
    id: 'pt3_d02_080',
    stableId: 'PT3-D02-080',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.4 Spanning Trees',
    question: 'How many different spanning trees does the graph $C_n$ have?',
    options: ['1', '$n - 1$', '$n$', 'None of the other choices is correct'],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 11.4, Definition 1 & Theorem 1, trang in 785–786 (PDF p.806–807)',
    explanation:
      '<strong>Dạng bài:</strong> Đếm số cây khung phân biệt của đồ thị vòng $C_n$.<br>' +
      '<strong>Kiến thức cần nhớ:</strong> Đồ thị vòng $C_n$ ($n \\ge 3$) có $n$ đỉnh và $n$ cạnh tạo thành đúng $1$ chu trình đơn.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '- Một cây khung trên $n$ đỉnh phải có đúng $n - 1$ cạnh, liên thông và không có chu trình.<br>' +
      '- Vì $C_n$ chỉ có $n$ cạnh, việc tạo cây khung tương đương chọn bỏ đi đúng $1$ cạnh bất kỳ để phá chu trình.<br>' +
      '- Bỏ mỗi cạnh khác nhau cho một cây khung khác nhau $\\Rightarrow$ có $\\binom{n}{1} = n$ cây khung.'
  }
];

export const DE02_BATCH_08_SLOTS = [
  { slotNumber: 71, sourceKey: 'PT3-D02-071', status: 'ready', questionId: 'pt3_d02_071' },
  { slotNumber: 72, sourceKey: 'PT3-D02-072', status: 'ready', questionId: 'pt3_d02_072' },
  { slotNumber: 73, sourceKey: 'PT3-D02-073', status: 'ready', questionId: 'pt3_d02_073' },
  { slotNumber: 74, sourceKey: 'PT3-D02-074', status: 'ready', questionId: 'pt3_d02_074' },
  { slotNumber: 75, sourceKey: 'PT3-D02-075', status: 'ready', questionId: 'pt3_d02_075' },
  { slotNumber: 76, sourceKey: 'PT3-D02-076', status: 'ready', questionId: 'pt3_d02_076' },
  { slotNumber: 77, sourceKey: 'PT3-D02-077', status: 'ready', questionId: 'pt3_d02_077' },
  { slotNumber: 78, sourceKey: 'PT3-D02-078', status: 'ready', questionId: 'pt3_d02_078' },
  {
    slotNumber: 79,
    sourceKey: 'PT3-D02-079',
    status: 'ready',
    questionId: 'pt3_d01_011',
    sourceOptionsOrder: [4, 0, 2, 3, 1],
    rosenRef: 'Rosen 7th Ed., Section 11.4, Depth-First Search & Exercise 21, trang in 787–790, 796 (PDF p.808–811, 817)'
  },
  { slotNumber: 80, sourceKey: 'PT3-D02-080', status: 'ready', questionId: 'pt3_d02_080' }
];
