/**
 * Đề 02 — Lô 6 (Câu 051–060)
 */

export const DE02_BATCH_06_QUESTIONS = [
  {
    id: 'pt3_d02_051',
    stableId: 'PT3-D02-051',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    diagramId: 'pt3_d02_q051_tree',
    question: 'How many ancestors of the vertex $e$?',
    options: ['2', '3', '4', '1', 'None of the other choices is correct'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 11.1, Definition 2 (Ancestors), trang in 747–748 (PDF p.768–769)',
    explanation:
      '<strong>Dạng bài:</strong> Đếm số tổ tiên (ancestors) của một đỉnh trong cây có gốc.<br>' +
      '<strong>Kiến thức cần nhớ:</strong> Tổ tiên của đỉnh $v$ (khác gốc) là các đỉnh nằm trên đường đi từ gốc đến $v$, <strong>không tính chính $v$</strong>.<br>' +
      '<strong>Các bước giải:</strong> Đường đi từ gốc $a$ đến $e$ là $a \\to b \\to e$. Vậy $e$ có $2$ tổ tiên là $a$ và $b$.'
  },
  {
    id: 'pt3_d02_053',
    stableId: 'PT3-D02-053',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    diagramId: 'pt3_d02_q053_3ary',
    question: 'Which rooted trees are full $3$-ary?',
    options: ['(ii)', '(i) and (iii)', '(ii) and (iii)', '(i), (ii) and (iii)', 'None of the other choices is correct'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 11.1, Definition 3 (Full m-ary Tree), trang in 748 (PDF p.769)',
    explanation:
      '<strong>Dạng bài:</strong> Nhận diện cây tam phân đầy đủ (full $3$-ary tree).<br>' +
      '<strong>Kiến thức cần nhớ:</strong> Cây $m$-phân đầy đủ là cây có gốc mà <strong>mọi đỉnh trong</strong> (đỉnh có con) đều có <strong>đúng $m$ con</strong>.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '- Cây (i): Đỉnh $A$ chỉ có $1$ con ($B$), đỉnh $E$ có $2$ con ($F, G$) $\\Rightarrow$ không full $3$-ary.<br>' +
      '- Cây (ii): Gốc có $3$ con, mỗi con lại có đúng $3$ lá $\\Rightarrow$ mọi đỉnh trong đều có đúng $3$ con $\\Rightarrow$ <strong>full $3$-ary</strong>.<br>' +
      '- Cây (iii): Đỉnh $e, g, i$ chỉ có $2$ con, đỉnh $h$ chỉ có $1$ con $\\Rightarrow$ không full $3$-ary.'
  },
  {
    id: 'pt3_d02_054',
    stableId: 'PT3-D02-054',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    question: 'Find the maximum number of vertices in a binary tree of height $5$.',
    options: ['63', '65', '76', '83'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 11.1, Theorem 5 & Geometric Sum, trang in 754 (PDF p.775)',
    explanation:
      '<strong>Dạng bài:</strong> Số đỉnh tối đa của cây nhị phân có chiều cao $h$.<br>' +
      '<strong>Công thức:</strong> Cây $m$-phân có chiều cao $h$ chứa tối đa $1 + m + m^2 + \\dots + m^h = \\frac{m^{h+1}-1}{m-1}$ đỉnh. Với cây nhị phân ($m = 2$): $n_{\\max} = 2^{h+1} - 1$.<br>' +
      '<strong>Các bước giải:</strong> Với $h = 5$: $n_{\\max} = 2^{5+1} - 1 = 64 - 1 = 63$.'
  },
  {
    id: 'pt3_d02_055',
    stableId: 'PT3-D02-055',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    diagramId: 'pt3_d02_q051_tree',
    question: 'How many ancestors of the vertex $k$?',
    options: ['3', '4', '1', '0', 'None of the other choices is correct'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 11.1, Definition 2 (Ancestors), trang in 747–748 (PDF p.768–769)',
    explanation:
      '<strong>Dạng bài:</strong> Đếm số tổ tiên của đỉnh $k$.<br>' +
      '<strong>Các bước giải:</strong> Đường đi từ gốc $a$ đến $k$ là $a \\to b \\to e \\to k$. Không tính $k$, có <strong>3</strong> tổ tiên là $a, b, e$.'
  },
  {
    id: 'pt3_d02_056',
    stableId: 'PT3-D02-056',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    question: 'Find the least number of leaves of a balanced full binary tree of height $10$.',
    options: ['513', '234', '549', '365', 'None of the other choices is correct'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 11.1, Balanced m-ary Trees & Theorem 5, trang in 753–754 (PDF p.774–775)',
    explanation:
      '<strong>Dạng bài:</strong> Số lá ít nhất của cây nhị phân đầy đủ cân bằng chiều cao $h = 10$.<br>' +
      '<strong>Kiến thức cần nhớ:</strong> Cây chiều cao $h$ là cân bằng (balanced) nếu mọi lá đều ở mức $h$ hoặc $h - 1$.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Vì mọi lá chỉ ở mức $9$ hoặc $10$ và cây là nhị phân đầy đủ, nên các mức $0, 1, \\dots, 8$ đều phải kín $100\\%$ đỉnh trong. Do đó mức $9$ có đủ $2^9 = 512$ đỉnh.<br>' +
      '2. Để cây đạt chiều cao $10$ và ít lá nhất, ta chỉ cần cho đúng $1$ đỉnh ở mức $9$ sinh ra $2$ lá ở mức $10$; còn $511$ đỉnh còn lại ở mức $9$ đều là lá.<br>' +
      '3. Tổng số lá tối thiểu $= 511 + 2 = 513$ (tổng quát là $2^{h-1} + 1$).'
  },
  {
    id: 'pt3_d02_057',
    stableId: 'PT3-D02-057',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    diagramId: 'pt3_d02_q051_tree',
    question: 'How many leaves in this tree?',
    options: ['9', '8', '10', '13', 'None of the other choices is correct'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 11.1, Definition 2 (Leaves), trang in 748 (PDF p.769)',
    explanation:
      '<strong>Dạng bài:</strong> Đếm số lá (đỉnh không có con) trong cây có gốc.<br>' +
      '<strong>Các bước giải:</strong> Các đỉnh lá là: $i, n, k, h, g, d, f, l, m$. Tổng cộng có <strong>9</strong> lá (và $4$ đỉnh trong là $a, b, e, c$).'
  },
  {
    id: 'pt3_d02_058',
    stableId: 'PT3-D02-058',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.2 Applications of Trees',
    question: "Given the message 'weekend'. Encoding this message by a Huffman coding. How many bits are used to encode the letter 'e'?",
    options: ['1', '2', '3', '4'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 11.2, Huffman Coding & Algorithm 2, trang in 763–764 (PDF p.784–785)',
    explanation:
      '<strong>Dạng bài:</strong> Mã hóa Huffman cho xâu ký tự.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Đếm tần suất các ký tự trong <code>weekend</code> ($7$ chữ cái): <code>e: 3</code>, <code>w: 1</code>, <code>k: 1</code>, <code>n: 1</code>, <code>d: 1</code>.<br>' +
      '2. Gộp $2$ cặp tần suất $1$: $(w, k) \\to 2$ và $(n, d) \\to 2$.<br>' +
      '3. Bây giờ còn $3$ nút: $e(3)$, $wk(2)$, $nd(2)$. Gộp $2$ nút nhỏ nhất là $wk(2) + nd(2) = 4$.<br>' +
      '4. Cuối cùng gộp $e(3)$ với nút $4$ thành gốc $7$. Vì <code>e</code> nằm ngay dưới gốc nên độ dài mã của <code>e</code> là <strong>1</strong> bit.'
  },
  {
    id: 'pt3_d02_059',
    stableId: 'PT3-D02-059',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.2 Applications of Trees',
    question: 'Decode the message <code>110111010</code> encoded by the scheme<br><strong>f: 10, p: 110, t: 1110</strong>.',
    options: ['ptf', 'fpt', 'tpf', 'pft', 'None of the other choices is correct'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 11.2, Prefix Codes, trang in 762–763 (PDF p.783–784)',
    explanation:
      '<strong>Dạng bài:</strong> Giải mã chuỗi bit theo mã tiền tố.<br>' +
      '<strong>Các bước giải:</strong> Tách từ trái sang phải sao cho khớp duy nhất bảng mã:<br>' +
      '<code>110</code> (p) | <code>1110</code> (t) | <code>10</code> (f) $\\Rightarrow$ <strong>ptf</strong>.'
  },
  {
    id: 'pt3_d02_060',
    stableId: 'PT3-D02-060',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.2 Applications of Trees',
    question:
      'Give the coding scheme<br><strong>a: 001; b: 0001; e: 11; r: 0000; s: 0100; t: 011; x: 0101</strong>.<br>Find the word represented by <code>011110101011</code>.',
    options: ['test', 'text', 'tea', 'teat'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 11.2, Prefix Codes, trang in 762–763 (PDF p.783–784)',
    explanation:
      '<strong>Dạng bài:</strong> Giải mã chuỗi bit theo mã tiền tố.<br>' +
      '<strong>Các bước giải:</strong> Tách từ trái sang phải:<br>' +
      '<code>011</code> (t) | <code>11</code> (e) | <code>0101</code> (x) | <code>011</code> (t) $\\Rightarrow$ <strong>text</strong>.'
  }
];

export const DE02_BATCH_06_SLOTS = [
  { slotNumber: 51, sourceKey: 'PT3-D02-051', status: 'ready', questionId: 'pt3_d02_051' },
  {
    slotNumber: 52,
    sourceKey: 'PT3-D02-052',
    status: 'ready',
    questionId: 'idx_1',
    sourceOptionsOrder: [0, 4, 1, 3, 2],
    rosenRef: 'Rosen 7th Ed., Section 11.1, Theorem 3 & Theorem 4(i), trang in 752–753 (PDF p.773–774)'
  },
  { slotNumber: 53, sourceKey: 'PT3-D02-053', status: 'ready', questionId: 'pt3_d02_053' },
  { slotNumber: 54, sourceKey: 'PT3-D02-054', status: 'ready', questionId: 'pt3_d02_054' },
  { slotNumber: 55, sourceKey: 'PT3-D02-055', status: 'ready', questionId: 'pt3_d02_055' },
  { slotNumber: 56, sourceKey: 'PT3-D02-056', status: 'ready', questionId: 'pt3_d02_056' },
  { slotNumber: 57, sourceKey: 'PT3-D02-057', status: 'ready', questionId: 'pt3_d02_057' },
  { slotNumber: 58, sourceKey: 'PT3-D02-058', status: 'ready', questionId: 'pt3_d02_058' },
  { slotNumber: 59, sourceKey: 'PT3-D02-059', status: 'ready', questionId: 'pt3_d02_059' },
  { slotNumber: 60, sourceKey: 'PT3-D02-060', status: 'ready', questionId: 'pt3_d02_060' }
];
