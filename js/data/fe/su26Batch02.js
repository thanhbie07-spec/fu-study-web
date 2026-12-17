/**
 * Đề SU26 B5 FE — Lô 2 (Q11–Q20)
 */

export const SU26_BATCH_02_QUESTIONS = [
  {
    id: 'fe_su26_q11',
    stableId: 'FE-SU26-B5-Q11',
    examCode: 'SU26-B5',
    sourceNumber: 11,
    sourceImage: './assets/fe/sources/su26_b5/Q11.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 2,
    topic: '2.2 Set Operations',
    difficulty: 'easy',
    diagramId: null,
    cropImage: null,
    question:
      'Given that the bit string representations for the subsets $A$ and $B$ are <code>11 0000 1100</code> and <code>11 0011 0010</code>. What is the bit string representation for the set $A \\oplus B$?',
    options: [
      '00 0011 1110',
      '11 0000 1101',
      '11 0011 1110',
      '00 1100 0001'
    ],
    sourceAnswer: null,
    verifiedAnswer: 0,
    answer: 0,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 2.2, Computer Representation of Sets & Symmetric Difference (Ex. 19), trang in 134–136 (PDF p.155–157)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>2.2 Set Operations</em> (Chương 2).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>2.2 Set Operations</code> (Chương 2 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Hiệu đối xứng $A \\oplus B$ tương ứng phép XOR từng bit giữa hai chuỗi bit.<br><code>11 0000 1100</code> $\\oplus$ <code>11 0011 0010</code> = <code>00 0011 1110</code>.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>00 0011 1110</code>. Loại trừ các nhiễu: <code>11 0011 1110</code> là phép OR ($A \\cup B$); <code>00 1100 0001</code> là phép XNOR.<br><strong>⑤ Kết luận:</strong> Chọn <code>00 0011 1110</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với chuỗi bit, đặt thẳng hàng các bit theo vị trí $1..n$; với hàm số, kiểm tra tính đơn ánh bằng phản ví dụ $f(a)=f(b)$ và toàn ánh bằng cách giải $f(x)=y$.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 2.2, Computer Representation of Sets & Symmetric Difference (Ex. 19), trang in 134–136 (PDF p.155–157)."
  },
  {
    id: 'fe_su26_q12',
    stableId: 'FE-SU26-B5-Q12',
    examCode: 'SU26-B5',
    sourceNumber: 12,
    sourceImage: './assets/fe/sources/su26_b5/Q12.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 2,
    topic: '2.3 Functions',
    difficulty: 'easy',
    diagramId: null,
    cropImage: null,
    question:
      'Find the composite function $(f \\circ g)(x) = f(g(x))$ given that $f(x) = 2x$ and $g(x) = x^2$.<br>(i) $2x^2$<br>(ii) $x^2$<br>(iii) $4x^2$<br>(iv) $3x^2$',
    options: [
      '(iv)',
      'None of the other choices is correct',
      '(iii)',
      '(ii)',
      '(i)'
    ],
    sourceAnswer: null,
    verifiedAnswer: 4,
    answer: 4,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 2.3, Composition of Functions (Def. 9 & Ex. 22), trang in 145 (PDF p.166)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>2.3 Functions</em> (Chương 2).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>2.3 Functions</code> (Chương 2 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Hàm hợp $(f \\circ g)(x) = f(g(x))$.<br>Thay $g(x) = x^2$ vào $f$: $(f \\circ g)(x) = f(x^2) = 2x^2$, khớp với <code>(i)</code>.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>(i)</code>. Loại trừ các nhiễu: <code>(iii)</code> ($4x^2$) là kết quả của $(g \\circ f)(x) = g(2x) = (2x)^2$.<br><strong>⑤ Kết luận:</strong> Chọn <code>(i)</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với chuỗi bit, đặt thẳng hàng các bit theo vị trí $1..n$; với hàm số, kiểm tra tính đơn ánh bằng phản ví dụ $f(a)=f(b)$ và toàn ánh bằng cách giải $f(x)=y$.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 2.3, Composition of Functions (Def. 9 & Ex. 22), trang in 145 (PDF p.166)."
  },
  {
    id: 'fe_su26_q13',
    stableId: 'FE-SU26-B5-Q13',
    examCode: 'SU26-B5',
    sourceNumber: 13,
    sourceImage: './assets/fe/sources/su26_b5/Q13.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 2,
    topic: '2.3 Functions',
    difficulty: 'medium',
    diagramId: null,
    cropImage: null,
    question:
      'Let $f$ be the function from $\\mathbf{N}$ to $\\mathbf{N}$ such that $f(x) = [x/2]$. Which of the following statements is true?',
    options: [
      'f is onto but not one-to-one',
      'f is one-to-one but not onto',
      'f is a bijection',
      'f is neither one-to-one nor onto'
    ],
    sourceAnswer: null,
    verifiedAnswer: 0,
    answer: 0,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 2.3, One-to-One, Onto & Floor Function (Def. 5, 7, 10), trang in 141–150 (PDF p.162–171)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>2.3 Functions</em> (Chương 2).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>2.3 Functions</code> (Chương 2 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Theo quy ước của Rosen, $\\mathbf{N} = \\{0, 1, 2, \\dots\\}$ và $[x/2] = \\lfloor x/2 \\rfloor$.<br><br>1. $f(0) = \\lfloor 0 \\rfloor = 0$ và $f(1) = \\lfloor 0.5 \\rfloor = 0$ nên $f$ <strong>không đơn ánh</strong> (not one-to-one).<br>2. Với mọi $y \\in \\mathbf{N}$, chọn $x = 2y \\in \\mathbf{N}$ thì $f(2y) = y$, nên $f$ <strong>toàn ánh</strong> (onto).<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>f is onto but not one-to-one</code>. Loại trừ các nhiễu: Không đơn ánh nên không thể là song ánh (bijection).<br><strong>⑤ Kết luận:</strong> Chọn <code>f is onto but not one-to-one</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với chuỗi bit, đặt thẳng hàng các bit theo vị trí $1..n$; với hàm số, kiểm tra tính đơn ánh bằng phản ví dụ $f(a)=f(b)$ và toàn ánh bằng cách giải $f(x)=y$.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 2.3, One-to-One, Onto & Floor Function (Def. 5, 7, 10), trang in 141–150 (PDF p.162–171)."
  },
  {
    id: 'fe_su26_q14',
    stableId: 'FE-SU26-B5-Q14',
    examCode: 'SU26-B5',
    sourceNumber: 14,
    sourceImage: './assets/fe/sources/su26_b5/Q14.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 2,
    topic: '2.4 Sequences and Summations',
    difficulty: 'easy',
    diagramId: null,
    cropImage: null,
    question:
      'Given sequence number $1;\\ 2;\\ 3;\\ 4;\\ 5;\\ \\dots;\\ 24;\\ 25$. How many digits are there in total?',
    options: [
      '40',
      '42',
      '39',
      '43',
      '41'
    ],
    sourceAnswer: null,
    verifiedAnswer: 4,
    answer: 4,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 2.4, Sequences and Summations, trang in 156–162 (PDF p.177–183)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>2.4 Sequences and Summations</em> (Chương 2).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>2.4 Sequences and Summations</code> (Chương 2 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Đếm tách nhóm các số có 1 chữ số và 2 chữ số.<br><br>1. Từ $1$ đến $9$: có $9$ số $\\times 1 = 9$ chữ số.<br>2. Từ $10$ đến $25$: có $25 - 10 + 1 = 16$ số $\\times 2 = 32$ chữ số.<br>3. Tổng cộng: $9 + 32 = 41$ chữ số.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>41</code>. Loại trừ các nhiễu: <code>39</code> hay <code>40</code> là lỗi tính sai số phần tử đoạn $[10, 25]$ ($25-10=15$).<br><strong>⑤ Kết luận:</strong> Chọn <code>41</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với chuỗi bit, đặt thẳng hàng các bit theo vị trí $1..n$; với hàm số, kiểm tra tính đơn ánh bằng phản ví dụ $f(a)=f(b)$ và toàn ánh bằng cách giải $f(x)=y$.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 2.4, Sequences and Summations, trang in 156–162 (PDF p.177–183)."
  },
  {
    id: 'fe_su26_q15',
    stableId: 'FE-SU26-B5-Q15',
    examCode: 'SU26-B5',
    sourceNumber: 15,
    sourceImage: './assets/fe/sources/su26_b5/Q15.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 3,
    topic: '3.1 Algorithms',
    difficulty: 'easy',
    diagramId: null,
    cropImage: null,
    question:
      'Given the algorithm to find the maximum element of a list. If the input is the sequence $4, 1, 5, 2, 3, 9, 7$, then all the values of the variable <code>Max</code> are __________<pre style="background:var(--surface-alt); padding:10px 12px; border:1px solid var(--border); border-radius:8px; overflow-x:auto; font-family:\'JetBrains Mono\',monospace; font-size:13px; margin:8px 0;">Procedure Max (a₁, a₂, ..., aₙ: integers)\n  Max := a₁\n  for i := 2 to n do\n    if Max &lt; aᵢ then Max := aᵢ</pre>',
    options: [
      '4, 1, 5, 9',
      '4, 5, 9, 7',
      '1, 4, 5, 2, 9, 7',
      '4, 5, 9'
    ],
    sourceAnswer: null,
    verifiedAnswer: 3,
    answer: 3,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 3.1, Algorithm 1 (Finding the Maximum Element), trang in 193 (PDF p.214)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>3.1 Algorithms</em> (Chương 3).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>3.1 Algorithms</code> (Chương 3 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Thuật toán chỉ gán lại <code>Max</code> khi gặp phần tử lớn hơn hẳn giá trị hiện tại.<br>Khởi tạo <code>Max = 4</code>; gặp $1$ (bỏ qua); gặp $5 > 4 \\implies$ <code>Max = 5</code>; gặp $2, 3$ (bỏ qua); gặp $9 > 5 \\implies$ <code>Max = 9</code>; gặp $7$ (bỏ qua). Tập các giá trị là <code>4, 5, 9</code>.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>4, 5, 9</code>. Loại trừ các nhiễu: <code>4, 1, 5, 9</code> sai vì $1 < 4$; <code>4, 5, 9, 7</code> sai vì $7 < 9$.<br><strong>⑤ Kết luận:</strong> Chọn <code>4, 5, 9</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với Big-O của phân thức, chỉ giữ lại số hạng tăng trưởng mạnh nhất ở tử và mẫu; với thuật toán vòng lặp, đếm chính xác chỉ số đầu–cuối.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 3.1, Algorithm 1 (Finding the Maximum Element), trang in 193 (PDF p.214)."
  },
  {
    id: 'fe_su26_q16',
    stableId: 'FE-SU26-B5-Q16',
    examCode: 'SU26-B5',
    sourceNumber: 16,
    sourceImage: './assets/fe/sources/su26_b5/Q16.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 3,
    topic: '3.1 Algorithms',
    difficulty: 'medium',
    diagramId: null,
    cropImage: null,
    question:
      'Given the Binary search algorithm. If input $= 2, 4, 5, 7, 8, 9, 10, 13$ and $x = 11$, after the second time of dividing into sublists, the sublist to be considered is __<pre style="background:var(--surface-alt); padding:10px 12px; border:1px solid var(--border); border-radius:8px; overflow-x:auto; font-family:\'JetBrains Mono\',monospace; font-size:13px; margin:8px 0;">procedure Binarysearch(a₁ &lt; a₂ &lt; ... &lt; aₙ, x: integer)\n  i := 1\n  j := n\n  while (i &lt; j)\n    m := ⌊(i + j)/2⌋\n    if x &gt; aₘ then i := m + 1\n    else j := m\n  if x = aᵢ then location := i\n  else location := 0</pre>',
    options: [
      '10, 13',
      '9, 10, 13',
      '9, 10',
      '10'
    ],
    sourceAnswer: null,
    verifiedAnswer: 0,
    answer: 0,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 3.1, Algorithm 3 (The Binary Search Algorithm), trang in 195 (PDF p.216)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>3.1 Algorithms</em> (Chương 3).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>3.1 Algorithms</code> (Chương 3 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Chỉ số bắt đầu từ $1$ ($n = 8$, $i = 1, j = 8$).<br><br>1. Lần chia 1: $m = \\lfloor (1+8)/2 \\rfloor = 4$, $a_4 = 7 < 11 \\implies i := 5, j = 8$ (danh sách con <code>8, 9, 10, 13</code>).<br>2. Lần chia 2: $m = \\lfloor (5+8)/2 \\rfloor = 6$, $a_6 = 9 < 11 \\implies i := 7, j = 8$ (danh sách con <code>10, 13</code>).<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>10, 13</code>. Loại trừ các nhiễu: <code>9, 10, 13</code> sai vì $a_6 = 9$ bị loại khi $11 > 9$.<br><strong>⑤ Kết luận:</strong> Chọn <code>10, 13</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với Big-O của phân thức, chỉ giữ lại số hạng tăng trưởng mạnh nhất ở tử và mẫu; với thuật toán vòng lặp, đếm chính xác chỉ số đầu–cuối.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 3.1, Algorithm 3 (The Binary Search Algorithm), trang in 195 (PDF p.216)."
  },
  {
    id: 'fe_su26_q17',
    stableId: 'FE-SU26-B5-Q17',
    examCode: 'SU26-B5',
    sourceNumber: 17,
    sourceImage: './assets/fe/sources/su26_b5/Q17.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 3,
    topic: '3.2 The Growth of Functions',
    difficulty: 'medium',
    diagramId: null,
    cropImage: null,
    question:
      'Find the smallest integer $n$ such that the following function is $O(x^n)$.<br>$$\\frac{x^5 \\log x - x^4 + \\log^{10} x}{x \\log^2 x - 1}$$',
    options: [
      '3',
      '4',
      '7',
      '8',
      'None of the other choices is correct'
    ],
    sourceAnswer: null,
    verifiedAnswer: 1,
    answer: 1,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 3.2, Big-O Notation (Def. 1 & Thm. 1–3), trang in 204–212 (PDF p.225–233)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>3.2 The Growth of Functions</em> (Chương 3).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>3.2 The Growth of Functions</code> (Chương 3 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Lấy tỉ lệ các số hạng trội nhất ở tử và mẫu khi $x \\to \\infty$.<br><br>1. Số hạng trội ở tử là $x^5 \\log x$, ở mẫu là $x \\log^2 x$, nên hàm tăng trưởng cùng bậc $\\dfrac{x^4}{\\log x}$.<br>2. Vì $\\dfrac{x^4}{\\log x} \\le x^4$ khi $x$ đủ lớn nên hàm là $O(x^4)$; nhưng $\\lim_{x\\to\\infty} \\dfrac{x^4/\\log x}{x^3} = \\infty$ nên không thể là $O(x^3)$. Vậy số nguyên nhỏ nhất là <code>4</code>.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>4</code>. Loại trừ các nhiễu: <code>3</code> quá nhỏ (không chặn trên được $x^4/\\log x$).<br><strong>⑤ Kết luận:</strong> Chọn <code>4</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với Big-O của phân thức, chỉ giữ lại số hạng tăng trưởng mạnh nhất ở tử và mẫu; với thuật toán vòng lặp, đếm chính xác chỉ số đầu–cuối.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 3.2, Big-O Notation (Def. 1 & Thm. 1–3), trang in 204–212 (PDF p.225–233)."
  },
  {
    id: 'fe_su26_q18',
    stableId: 'FE-SU26-B5-Q18',
    examCode: 'SU26-B5',
    sourceNumber: 18,
    sourceImage: './assets/fe/sources/su26_b5/Q18.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 3,
    topic: '3.3 Complexity of Algorithms',
    difficulty: 'easy',
    diagramId: null,
    cropImage: null,
    question:
      'Given the algorithm<pre style="background:var(--surface-alt); padding:10px 12px; border:1px solid var(--border); border-radius:8px; overflow-x:auto; font-family:\'JetBrains Mono\',monospace; font-size:13px; margin:8px 0;">Procedure NMT(a₁₁, a₁₂, ..., aₙₙ, b₁₁, b₁₂, ..., bₙₙ : integer)\n  for i := 1 to n do\n    for j := 1 to n do\n      cᵢⱼ := 0;\n  for i := 1 to n do\n    for j := 1 to n do\n      for k := 1 to n do\n        cᵢⱼ := cᵢⱼ + aᵢₖ * bₖⱼ;</pre>If $n = 5$, how many multiplications are required?',
    options: [
      '125',
      '250',
      '5',
      '25',
      '1'
    ],
    sourceAnswer: null,
    verifiedAnswer: 0,
    answer: 0,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 3.3, Example 6 (Complexity of Matrix Multiplication), trang in 222–223 (PDF p.243–244)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>3.3 Complexity of Algorithms</em> (Chương 3).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>3.3 Complexity of Algorithms</code> (Chương 3 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Nhân hai ma trận vuông cấp $n$ dùng $n^3$ phép nhân và $n^3$ phép cộng.<br>Ba vòng lặp lồng nhau <code>i, j, k</code> từ $1$ đến $n = 5$, mỗi bước thực hiện $1$ phép nhân <code>aᵢₖ * bₖⱼ</code> $\\Rightarrow 5^3 = 125$ phép nhân.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>125</code>. Loại trừ các nhiễu: <code>250</code> là tổng cả phép nhân và phép cộng ($2n^3$).<br><strong>⑤ Kết luận:</strong> Chọn <code>125</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với Big-O của phân thức, chỉ giữ lại số hạng tăng trưởng mạnh nhất ở tử và mẫu; với thuật toán vòng lặp, đếm chính xác chỉ số đầu–cuối.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 3.3, Example 6 (Complexity of Matrix Multiplication), trang in 222–223 (PDF p.243–244)."
  },
  {
    id: 'fe_su26_q19',
    stableId: 'FE-SU26-B5-Q19',
    examCode: 'SU26-B5',
    sourceNumber: 19,
    sourceImage: './assets/fe/sources/su26_b5/Q19.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 4,
    topic: '4.5 Applications of Congruences',
    difficulty: 'easy',
    diagramId: null,
    cropImage: null,
    question:
      'Let $\\{x_n\\}$ be a sequence of pseudorandom numbers such that<br>$$x_0 = 2, \\qquad x_{n+1} = 3x_n \\bmod 11 \\quad \\text{for } n \\ge 0.$$<br>Find the least positive integer $k$ such that $x_k = x_0$.',
    options: [
      '2',
      '4',
      '5',
      '10',
      'None of the other choices is correct'
    ],
    sourceAnswer: null,
    verifiedAnswer: 2,
    answer: 2,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 4.5, Pseudorandom Numbers (Ex. 2), trang in 288–289 (PDF p.309–310)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>4.5 Applications of Congruences</em> (Chương 4).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>4.5 Applications of Congruences</code> (Chương 4 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Tính tuần tự $x_{n+1} = 3x_n \\bmod 11$ cho đến khi quay lại $x_0 = 2$.<br>$x_1 = 6$, $x_2 = 18 \\bmod 11 = 7$, $x_3 = 21 \\bmod 11 = 10$, $x_4 = 30 \\bmod 11 = 8$, $x_5 = 24 \\bmod 11 = 2 = x_0$. Vậy $k = 5$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>5</code>. Loại trừ các nhiễu: <code>10</code> là chu kỳ gấp đôi ($x_{10} = 2$), không phải số nguyên dương nhỏ nhất.<br><strong>⑤ Kết luận:</strong> Chọn <code>5</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với đồng dư số âm $a \\bmod m$, luôn chọn số dư $r \\in [0, m-1]$; đổi cơ số $2 \\leftrightarrow 8$ gom đúng nhóm $3$ bit từ phải sang trái.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 4.5, Pseudorandom Numbers (Ex. 2), trang in 288–289 (PDF p.309–310)."
  },
  {
    id: 'fe_su26_q20',
    stableId: 'FE-SU26-B5-Q20',
    examCode: 'SU26-B5',
    sourceNumber: 20,
    sourceImage: './assets/fe/sources/su26_b5/Q20.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 4,
    topic: '4.1 Divisibility and Modular Arithmetic',
    difficulty: 'easy',
    diagramId: null,
    cropImage: null,
    question:
      'Let $a = 137 \\operatorname{div} 31$ and $b = -137 \\operatorname{div} 31$. Find $a + b$.',
    options: [
      '-1',
      '4',
      '0',
      '-2',
      '3'
    ],
    sourceAnswer: null,
    verifiedAnswer: 0,
    answer: 0,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 4.1, The Division Algorithm (Thm. 2 & Def. 2), trang in 239 (PDF p.260)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>4.1 Divisibility and Modular Arithmetic</em> (Chương 4).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>4.1 Divisibility and Modular Arithmetic</code> (Chương 4 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Trong thuật toán chia $n = d q + r$, số dư phải thỏa $0 \\le r < d$, và $q = n \\operatorname{div} d = \\lfloor n/d \\rfloor$.<br><br>1. $137 = 31 \\cdot 4 + 13 \\implies a = 4$.<br>2. $-137 = 31 \\cdot (-5) + 18 \\implies b = -5$.<br>3. $a + b = 4 + (-5) = -1$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>-1</code>. Loại trừ các nhiễu: <code>0</code> là lỗi thường gặp khi lấy $b = -4$ (làm số dư âm $-13$).<br><strong>⑤ Kết luận:</strong> Chọn <code>-1</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với đồng dư số âm $a \\bmod m$, luôn chọn số dư $r \\in [0, m-1]$; đổi cơ số $2 \\leftrightarrow 8$ gom đúng nhóm $3$ bit từ phải sang trái.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 4.1, The Division Algorithm (Thm. 2 & Def. 2), trang in 239 (PDF p.260)."
  }
];

export const SU26_BATCH_02_SLOTS = SU26_BATCH_02_QUESTIONS.map((q) => ({
  slotNumber: q.sourceNumber,
  sourceKey: q.stableId,
  sourceImage: q.sourceImage,
  sourceAnswer: null,
  status: 'ready',
  questionId: q.id
}));
