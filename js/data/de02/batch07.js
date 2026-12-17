/**
 * Đề 02 — Lô 7 (Câu 061–070)
 */

export const DE02_BATCH_07_QUESTIONS = [
  {
    id: 'pt3_d02_061',
    stableId: 'PT3-D02-061',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.2 Applications of Trees',
    question: 'Encode the message <strong>"KYAYKY"</strong> using Huffman coding, what is the length of the encoded message?',
    options: ['15', '12', '9', '6', 'None of the other choices is correct'],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 11.2, Algorithm 2 (Huffman Coding), trang in 763–764 (PDF p.784–785)',
    explanation:
      '<strong>Dạng bài:</strong> Tính tổng độ dài chuỗi bit sau khi mã hóa Huffman.<br>' +
      '<strong>Công thức:</strong> Tổng số bit $= \\sum (\\text{tần suất ký tự} \\times \\text{độ dài mã})$. <br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Đếm tần suất trong xâu <code>KYAYKY</code> ($6$ ký tự): <code>Y: 3</code>, <code>K: 2</code>, <code>A: 1</code>.<br>' +
      '2. Gộp $2$ ký tự có tần suất nhỏ nhất: $A(1) + K(2) = 3$.<br>' +
      '3. Gộp nút $3$ với $Y(3)$ thành gốc $6$.<br>' +
      '4. Độ dài mã thu được: <code>Y</code> dài $1$ bit (ví dụ <code>1</code>), <code>K</code> dài $2$ bit (<code>01</code>), <code>A</code> dài $2$ bit (<code>00</code>).<br>' +
      '5. Tổng độ dài bản mã $= 3 \\cdot 1 + 2 \\cdot 2 + 1 \\cdot 2 = 3 + 4 + 2 = 9$ bit.<br>' +
      '<strong>Mẹo làm nhanh:</strong> Tổng trọng số các nút trong của cây Huffman ($3 + 6 = 9$) chính bằng tổng số bit của toàn bộ thông điệp.<br>' +
      '<strong>Loại trừ:</strong> $6$ bit quá ngắn (chỉ $1$ bit/ký tự là không đủ phân biệt $3$ ký tự), $12$ và $15$ không phải cây tối ưu.'
  },
  {
    id: 'pt3_d02_062',
    stableId: 'PT3-D02-062',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.2 Applications of Trees',
    question:
      'Draw a binary search tree for the sentence <strong>\'The quick brown fox jumps over the lazy dog\'</strong>. How many comparisons are needed to locate the word <strong>\'lazy\'</strong>?',
    options: ['7', '6', '8', '5', '4'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 11.2, Algorithm 1 & Exercise 5, trang in 758–759, 769 (PDF p.779–780, 790)',
    explanation:
      '<strong>Dạng bài:</strong> Đếm số phép so sánh tìm kiếm từ trong cây nhị phân tìm kiếm (Binary Search Tree — BST).<br>' +
      '<strong>Kiến thức cần nhớ:</strong> Khi dựng BST theo thứ tự bảng chữ cái (không phân biệt hoa/thường), từ nhỏ hơn đi sang trái, lớn hơn đi sang phải; từ trùng lặp (<code>the</code>) không chèn thêm. Mỗi lần đối chiếu với $1$ nút trên đường đi tính là $1$ phép so sánh (tức <code>độ sâu + 1</code>).<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Chèn lần lượt: <code>the</code> (gốc) $\\to$ <code>quick</code> (trái <code>the</code>) $\\to$ <code>brown</code> (trái <code>quick</code>) $\\to$ <code>fox</code> (phải <code>brown</code>) $\\to$ <code>jumps</code> (phải <code>fox</code>) $\\to$ <code>over</code> (phải <code>jumps</code>) $\\to$ <code>the</code> (đã có ở gốc) $\\to$ <code>lazy</code> (trái <code>over</code>) $\\to$ <code>dog</code> (trái <code>fox</code>).<br>' +
      '2. Đường tìm từ <code>lazy</code>: <code>the</code> (1) $\\to$ <code>quick</code> (2) $\\to$ <code>brown</code> (3) $\\to$ <code>fox</code> (4) $\\to$ <code>jumps</code> (5) $\\to$ <code>over</code> (6) $\\to$ <code>lazy</code> (7, khớp).<br>' +
      'Vậy cần <strong>7</strong> phép so sánh.'
  },
  {
    id: 'pt3_d02_063',
    stableId: 'PT3-D02-063',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.2 Applications of Trees',
    question: 'Which of these codes is prefix code?',
    options: [
      'a: 101; b: 110; c: 10; d: 11',
      'a: 101; b: 100; c: 10; d: 11',
      'a: 101; b: 100; c: 110; d: 11',
      'a: 101; b: 100; c: 11; d: 111',
      'a: 101; b: 100; c: 01; d: 111'
    ],
    answer: 4,
    rosenRef: 'Rosen 7th Ed., Section 11.2, Prefix Codes, trang in 762–763 (PDF p.783–784)',
    explanation:
      '<strong>Dạng bài:</strong> Nhận diện bộ mã tiền tố (prefix code).<br>' +
      '<strong>Kiến thức cần nhớ:</strong> Một bộ mã là <em>prefix code</em> nếu <strong>không có từ mã nào là phần đầu (tiền tố) của một từ mã khác</strong>.<br>' +
      '<strong>Các bước kiểm tra từng bộ mã:</strong><br>' +
      '- <code>a: 101; b: 110; c: 10; d: 11</code>: Vi phạm vì <code>10</code> là đầu của <code>101</code> (và <code>11</code> là đầu của <code>110</code>).<br>' +
      '- <code>a: 101; b: 100; c: 10; d: 11</code>: Vi phạm vì <code>10</code> là đầu của <code>101</code> và <code>100</code>.<br>' +
      '- <code>a: 101; b: 100; c: 110; d: 11</code>: Vi phạm vì <code>11</code> là đầu của <code>110</code>.<br>' +
      '- <code>a: 101; b: 100; c: 11; d: 111</code>: Vi phạm vì <code>11</code> là đầu của <code>111</code>.<br>' +
      '- <code>a: 101; b: 100; c: 01; d: 111</code>: Không có chuỗi nào là tiền tố của chuỗi khác $\\Rightarrow$ <strong>hợp lệ</strong>.'
  },
  {
    id: 'pt3_d02_065',
    stableId: 'PT3-D02-065',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.2 Applications of Trees',
    question:
      'What is the average number of bits used to encode a letter when using Huffman coding to encode a message consisting of only the letters <strong>a, b, c, e, n</strong> with the corresponding frequencies <strong>0.1, 0.4, 0.2, 0.2, 0.1</strong>?',
    options: ['5', '2.2', 'None of the other choices is correct', '1.6', '2.6'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 11.2, Algorithm 2 (Huffman Coding), trang in 763–764 (PDF p.784–785)',
    explanation:
      '<strong>Dạng bài:</strong> Tính số bit trung bình mỗi ký tự của mã hóa Huffman.<br>' +
      '<strong>Công thức:</strong> $\\bar{L} = \\sum p_i \\cdot l_i$ (cũng bằng tổng trọng số các nút trong của cây Huffman).<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Sắp tăng dần tần suất: $a(0.1), n(0.1), c(0.2), e(0.2), b(0.4)$.<br>' +
      '2. Gộp $2$ nút nhỏ nhất: $a(0.1) + n(0.1) = 0.2$.<br>' +
      '3. Gộp $2$ nút nhỏ tiếp theo trong $\{0.2, 0.2, 0.2, 0.4\}$: $0.2 + 0.2 = 0.4$.<br>' +
      '4. Gộp $0.2 + 0.4 = 0.6$, rồi cuối cùng $0.6 + 0.4 = 1.0$.<br>' +
      '5. Tổng trọng số các nút trong $= 0.2 + 0.4 + 0.6 + 1.0 = 2.2$ bit/ký tự.<br>' +
      '<strong>Kiểm tra lại theo độ dài mã:</strong> Chẳng hạn $b:1\\text{ bit}, e:2, c:3, a:4, n:4 \\Rightarrow 0.4(1)+0.2(2)+0.2(3)+0.1(4)+0.1(4) = 2.2$ (dù gộp cặp đồng hạng nào thì kết quả vẫn là <strong>2.2</strong>).'
  },
  {
    id: 'pt3_d02_066',
    stableId: 'PT3-D02-066',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.2 Applications of Trees',
    question:
      'How many comparisons are needed to search for the word <strong>"hoa"</strong> in the binary search tree for the sentence <strong>"Canh le trang diem mot vai bong hoa"</strong>?',
    options: ['2', '6', '8', 'None of the other choices is correct', '4'],
    answer: 4,
    rosenRef: 'Rosen 7th Ed., Section 11.2, Algorithm 1, trang in 758–759 (PDF p.779–780)',
    explanation:
      '<strong>Dạng bài:</strong> Đếm số phép so sánh tìm kiếm từ trong cây nhị phân tìm kiếm (BST).<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Chèn lần lượt theo bảng chữ cái (không phân biệt hoa/thường):<br>' +
      '&nbsp;&nbsp;- <code>canh</code> làm gốc.<br>' +
      '&nbsp;&nbsp;- <code>le</code> $> $ <code>canh</code> $\\to$ con phải của <code>canh</code>.<br>' +
      '&nbsp;&nbsp;- <code>trang</code> $> $ <code>canh</code>, $> $ <code>le</code> $\\to$ con phải của <code>le</code>.<br>' +
      '&nbsp;&nbsp;- <code>diem</code> $> $ <code>canh</code>, $< $ <code>le</code> $\\to$ con trái của <code>le</code>.<br>' +
      '&nbsp;&nbsp;- <code>mot</code> $\\to$ con trái của <code>trang</code>; <code>vai</code> $\\to$ con phải của <code>trang</code>; <code>bong</code> $\\to$ con trái của <code>canh</code>.<br>' +
      '&nbsp;&nbsp;- <code>hoa</code> $> $ <code>canh</code>, $< $ <code>le</code>, $> $ <code>diem</code> $\\to$ con phải của <code>diem</code>.<br>' +
      '2. Đường tìm <code>"hoa"</code>: <code>canh</code> (1) $\\to$ <code>le</code> (2) $\\to$ <code>diem</code> (3) $\\to$ <code>hoa</code> (4, khớp).<br>' +
      'Vậy cần <strong>4</strong> phép so sánh.'
  },
  {
    id: 'pt3_d02_067',
    stableId: 'PT3-D02-067',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.2 Applications of Trees',
    question:
      'How many comparisons are used to locate or add the word <strong>"pear"</strong> in the binary search tree for the list <strong>banana, peach, apple, pear, coconut, mango, papaya</strong>?',
    options: ['4', '2', 'None of the other choices is correct', '3', '5'],
    answer: 3,
    rosenRef: 'Rosen 7th Ed., Section 11.2, Algorithm 1 & Exercises 1, 3(a), trang in 758–759, 769, S-72 (PDF p.779–780, 790, 1021)',
    explanation:
      '<strong>Dạng bài:</strong> Tìm kiếm trên cây nhị phân tìm kiếm (BST).<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Dựng BST từ danh sách: <code>banana</code> (gốc) $\\to$ <code>peach</code> (phải <code>banana</code>) $\\to$ <code>apple</code> (trái <code>banana</code>) $\\to$ <code>pear</code> (phải <code>peach</code>, vì <code>pear &gt; peach</code>). Các từ sau đó (<code>coconut, mango, papaya</code>) đi sang nhánh trái của <code>peach</code> nên không ảnh hưởng đến vị trí <code>pear</code>.<br>' +
      '2. Đường tìm <code>"pear"</code>: <code>banana</code> (1) $\\to$ <code>peach</code> (2) $\\to$ <code>pear</code> (3, khớp).<br>' +
      'Vậy cần <strong>3</strong> phép so sánh.'
  },
  {
    id: 'pt3_d02_068',
    stableId: 'PT3-D02-068',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.3 Tree Traversal',
    question: 'Find the value of the prefix notation:<br><code>+ ↑ - 3 1 2 * 3 + 1 5</code>',
    options: ['35', 'None of the other choices is correct', '-9', '22', '20'],
    answer: 3,
    rosenRef: 'Rosen 7th Ed., Section 11.3, Prefix Notation & Example 7, trang in 780–781 (PDF p.801–802)',
    explanation:
      '<strong>Dạng bài:</strong> Tính giá trị biểu thức tiền tố (Prefix / Polish notation).<br>' +
      '<strong>Quy tắc:</strong> Duyệt từ <strong>phải sang trái</strong>; khi gặp phép toán thì lấy $2$ toán hạng ngay bên phải để tính rồi thay kết quả lại vào biểu thức.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. <code>+ 1 5</code> $= 1 + 5 = 6 \\Rightarrow$ còn <code>+ ↑ - 3 1 2 * 3 6</code>.<br>' +
      '2. <code>* 3 6</code> $= 3 \\times 6 = 18 \\Rightarrow$ còn <code>+ ↑ - 3 1 2 18</code>.<br>' +
      '3. <code>- 3 1</code> $= 3 - 1 = 2 \\Rightarrow$ còn <code>+ ↑ 2 2 18</code>.<br>' +
      '4. <code>↑ 2 2</code> $= 2^2 = 4 \\Rightarrow$ còn <code>+ 4 18</code>.<br>' +
      '5. <code>+ 4 18</code> $= 4 + 18 = 22$.<br>' +
      '<strong>Mẹo kiểm tra nhanh:</strong> Đổi sang trung tố là $(3 - 1)^2 + 3 \\cdot (1 + 5) = 4 + 18 = 22$.'
  },
  {
    id: 'pt3_d02_070',
    stableId: 'PT3-D02-070',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.3 Tree Traversal',
    question:
      'Find the postfix notation for the expression $(x - y)^2 + x(y + 5)$:<br>' +
      '(i) <code>x y - 2 ↑ x y 5 + * +</code><br>' +
      '(ii) <code>+ ↑ - x y 2 * x + 5 y</code><br>' +
      '(iii) <code>x - y ↑ 2 + x * y + 5</code><br>' +
      '(iv) <code>+ ↑ - x y 2 * x + y 5</code>',
    options: ['None of the other choices is correct', '(i)', '(ii)', '(iii)', '(iv)'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 11.3, Postfix Notation & Example 8, trang in 781 (PDF p.802)',
    explanation:
      '<strong>Dạng bài:</strong> Chuyển biểu thức trung tố sang hậu tố (Postfix / Reverse Polish notation).<br>' +
      '<strong>Quy tắc:</strong> Đặt toán tử ngay <strong>sau</strong> hai toán hạng của nó (tương ứng duyệt cây biểu thức theo thứ tự sau — postorder).<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '- Cụm trái $(x - y)^2$: <code>x - y</code> thành <code>x y -</code>, nâng lũy thừa $2$ thành <code>x y - 2 ↑</code>.<br>' +
      '- Cụm phải $x(y + 5)$: <code>y + 5</code> thành <code>y 5 +</code>, nhân với $x$ thành <code>x y 5 + *</code>.<br>' +
      '- Cộng hai cụm lại: <code>x y - 2 ↑ x y 5 + * +</code>, khớp đúng với <strong>(i)</strong>.<br>' +
      '<strong>Loại trừ:</strong> (iv) là dạng tiền tố (prefix), (ii) là tiền tố bị đảo <code>5 y</code>, còn (iii) là trung tố thiếu ngoặc.'
  }
];

export const DE02_BATCH_07_SLOTS = [
  { slotNumber: 61, sourceKey: 'PT3-D02-061', status: 'ready', questionId: 'pt3_d02_061' },
  { slotNumber: 62, sourceKey: 'PT3-D02-062', status: 'ready', questionId: 'pt3_d02_062' },
  { slotNumber: 63, sourceKey: 'PT3-D02-063', status: 'ready', questionId: 'pt3_d02_063' },
  {
    slotNumber: 64,
    sourceKey: 'PT3-D02-064',
    status: 'ready',
    questionId: 'pt3_d01_012',
    sourceOptionsOrder: [0, 2, 3, 1],
    rosenRef: 'Rosen 7th Ed., Section 11.2, Algorithm 2 (Huffman Coding), trang in 763–764 (PDF p.784–785)'
  },
  { slotNumber: 65, sourceKey: 'PT3-D02-065', status: 'ready', questionId: 'pt3_d02_065' },
  { slotNumber: 66, sourceKey: 'PT3-D02-066', status: 'ready', questionId: 'pt3_d02_066' },
  { slotNumber: 67, sourceKey: 'PT3-D02-067', status: 'ready', questionId: 'pt3_d02_067' },
  { slotNumber: 68, sourceKey: 'PT3-D02-068', status: 'ready', questionId: 'pt3_d02_068' },
  {
    slotNumber: 69,
    sourceKey: 'PT3-D02-069',
    status: 'ready',
    questionId: 'pt3_d01_004',
    sourceOptionsOrder: [0, 4, 1, 2, 3],
    rosenRef: 'Rosen 7th Ed., Section 11.3, Preorder Traversal & Exercise 9, trang in 774–775, 783, S-73 (PDF p.795–796, 804, 1022)'
  },
  { slotNumber: 70, sourceKey: 'PT3-D02-070', status: 'ready', questionId: 'pt3_d02_070' }
];
