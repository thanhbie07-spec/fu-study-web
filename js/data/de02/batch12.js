/**
 * Đề 02 — Lô 12 (Câu 111–117)
 */

export const DE02_BATCH_12_QUESTIONS = [
  {
    id: 'pt3_d02_112',
    stableId: 'PT3-D02-112',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.2 Applications of Trees',
    question: 'Find the length of the bit string obtained by using Huffman coding to encode the message <strong>"AILILI"</strong>.',
    options: ['6', '12', '9', 'None of the other choices is correct', '15'],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 11.2, Algorithm 2 (Huffman Coding), trang in 763–764 (PDF p.784–785)',
    explanation:
      '<strong>Dạng bài:</strong> Tính độ dài chuỗi bit sau khi mã hóa Huffman.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Tần suất trong xâu <code>AILILI</code> ($6$ ký tự): <code>I: 3</code>, <code>L: 2</code>, <code>A: 1</code>.<br>' +
      '2. Gộp $2$ ký tự nhỏ nhất: $A(1) + L(2) = 3$, rồi gộp với $I(3) = 6$.<br>' +
      '3. Độ dài mã: <code>I</code> dài $1$ bit, <code>L</code> dài $2$ bit, <code>A</code> dài $2$ bit.<br>' +
      '4. Tổng số bit $= 3\\cdot 1 + 2\\cdot 2 + 1\\cdot 2 = 3 + 4 + 2 = 9$ bit.'
  },
  {
    id: 'pt3_d02_113',
    stableId: 'PT3-D02-113',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.2 Applications of Trees',
    question:
      'To encode a message in which there are $9$ distinct characters $\{a, b, c, d, e, f, g, h, i\}$, we want to use a coding scheme where the $8$ characters are encoded as:<br>' +
      '<strong>a: 000, b: 111, c: 010, d: 011, e: 100, f: 101, g: 110, h: 001</strong><br>' +
      'For this coding scheme to be a prefix code, which of the following strings can be used for the character <strong>"i"</strong>?',
    options: ['None of the other choices is correct', '0110001', '1100010', '11100011'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 11.2, Prefix Codes, trang in 762–763 (PDF p.783–784)',
    explanation:
      '<strong>Dạng bài:</strong> Kiểm tra khả năng mở rộng mã tiền tố.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '- Tám ký tự <code>a..h</code> đã dùng trọn <strong>cả $2^3 = 8$ chuỗi bit độ dài $3$</strong> (<code>000, 001, 010, 011, 100, 101, 110, 111</code>), tức cây nhị phân đầy đủ mức $3$ đã kín hết lá.<br>' +
      '- Do đó <strong>không thể</strong> thêm bất kỳ từ mã nào nữa mà vẫn giữ tính tiền tố (<code>0110001</code> mở đầu bằng <code>011</code> của <code>d</code>; <code>1100010</code> mở đầu bằng <code>110</code> của <code>g</code>; <code>11100011</code> mở đầu bằng <code>111</code> của <code>b</code>).<br>' +
      'Vậy chọn <strong>None of the other choices is correct</strong>.'
  },
  {
    id: 'pt3_d02_114',
    stableId: 'PT3-D02-114',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.3 Tree Traversal',
    question: 'Find the prefix notation of the expression:<br><code>(x + x*y) + (x/y)</code>',
    options: ['+ + x * x y / x y', '+ x / + * x y x y', 'x x y * x + y / +', 'None of the other choices is correct', 'x x y * + x y / +'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 11.3, Prefix Notation & Exercise 17(b), trang in 780, 784, S-73 (PDF p.801, 805, 1022)',
    explanation:
      '<strong>Dạng bài:</strong> Chuyển biểu thức trung tố sang tiền tố (Prefix).<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '- Nhánh trái <code>x + (x*y)</code>: <code>x*y</code> thành <code>* x y</code>, cộng với <code>x</code> thành <code>+ x * x y</code>.<br>' +
      '- Nhánh phải <code>x / y</code> thành <code>/ x y</code>.<br>' +
      '- Phép cộng ngoài cùng đặt lên đầu: <code>+ + x * x y / x y</code>.<br>' +
      '<em>Lưu ý:</em> <code>x x y * + x y / +</code> là dạng hậu tố (postfix), không phải tiền tố.'
  },
  {
    id: 'pt3_d02_115',
    stableId: 'PT3-D02-115',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.3 Tree Traversal',
    diagramId: 'pt3_d02_q115_inorder',
    question: 'Find the inorder traversal of the tree.',
    options: [
      'e - h - c - n - s - y - t - m - a',
      'e - c - h - a - n - m - s - t - y',
      'e - c - h - n - m - s - t - y - a',
      'a - c - e - h - m - n - t - s - y',
      'None of the other choices is correct'
    ],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 11.3, Inorder Traversal (Algorithm 2), trang in 775–779 (PDF p.796–800)',
    explanation:
      '<strong>Dạng bài:</strong> Duyệt cây nhị phân theo thứ tự giữa (Inorder: <strong>Trái $\\to$ Gốc $\\to$ Phải</strong>).<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '- Nhánh trái của $a$ (gốc $c$): <code>e</code> $\\to$ <code>c</code> $\\to$ <code>h</code>.<br>' +
      '- Thăm gốc: <code>a</code>.<br>' +
      '- Nhánh phải của $a$ (gốc $m$): nhánh trái <code>n</code> $\\to$ gốc <code>m</code> $\\to$ nhánh phải (gốc $t$): <code>s</code> $\\to$ <code>t</code> $\\to$ <code>y</code>.<br>' +
      'Kết quả: <strong>e - c - h - a - n - m - s - t - y</strong>.'
  },
  {
    id: 'pt3_d02_116',
    stableId: 'PT3-D02-116',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.4 Spanning Trees',
    question:
      'What is the height of spanning tree obtained from $W_{100}$ by the Breadth-first search, starting at the vertex of degree $100$?',
    options: ['99', '100', '1', '2', '0', 'None of the choices is correct'],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 11.4, Breadth-First Search & Exercise 19, trang in 790–791, 796 (PDF p.811–812, 817)',
    explanation:
      '<strong>Dạng bài:</strong> Tìm chiều cao cây khung BFS của đồ thị bánh xe $W_n$.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '- Trong $W_{100}$, đỉnh tâm bậc $100$ kề trực tiếp với toàn bộ $100$ đỉnh vòng ngoài.<br>' +
      '- Khi chạy BFS từ đỉnh tâm (mức $0$), mọi đỉnh vòng ngoài đều được thăm ngay ở bước đầu tiên (mức $1$), tạo thành cây sao $K_{1,100}$ có chiều cao bằng <strong>1</strong>.'
  },
  {
    id: 'pt3_d02_117',
    stableId: 'PT3-D02-117',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.4 Spanning Trees',
    question: 'How many edges must be removed from a connected graph with $5$ vertices and $8$ edges to produce a spanning tree?',
    options: ['3', '4', '5', '6'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 11.4, Theorem 1 & Exercise 1, trang in 785–786, 795 (PDF p.806–807, 816)',
    explanation:
      '<strong>Dạng bài:</strong> Tính số cạnh cần bỏ để thu được cây khung.<br>' +
      '<strong>Công thức:</strong> Số cạnh phải bỏ $= m - (n - 1)$.<br>' +
      '<strong>Áp dụng ($n=5, m=8$):</strong> $8 - (5 - 1) = 4$ cạnh.'
  }
];

export const DE02_BATCH_12_SLOTS = [
  {
    slotNumber: 111,
    sourceKey: 'PT3-D02-111',
    status: 'ready',
    questionId: 'idx_6',
    sourceOptionsOrder: [2, 1, 4, 3, 0],
    rosenRef: 'Rosen 7th Ed., Section 11.2, Prefix Codes, trang in 762–763 (PDF p.783–784)'
  },
  { slotNumber: 112, sourceKey: 'PT3-D02-112', status: 'ready', questionId: 'pt3_d02_112' },
  { slotNumber: 113, sourceKey: 'PT3-D02-113', status: 'ready', questionId: 'pt3_d02_113' },
  { slotNumber: 114, sourceKey: 'PT3-D02-114', status: 'ready', questionId: 'pt3_d02_114' },
  { slotNumber: 115, sourceKey: 'PT3-D02-115', status: 'ready', questionId: 'pt3_d02_115' },
  { slotNumber: 116, sourceKey: 'PT3-D02-116', status: 'ready', questionId: 'pt3_d02_116' },
  { slotNumber: 117, sourceKey: 'PT3-D02-117', status: 'ready', questionId: 'pt3_d02_117' }
];
