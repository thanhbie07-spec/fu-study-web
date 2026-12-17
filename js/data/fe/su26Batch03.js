/**
 * Đề SU26 B5 FE — Lô 3 (Q21–Q30)
 */

export const SU26_BATCH_03_QUESTIONS = [
  {
    id: 'fe_su26_q21',
    stableId: 'FE-SU26-B5-Q21',
    examCode: 'SU26-B5',
    sourceNumber: 21,
    sourceImage: './assets/fe/sources/su26_b5/Q21.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 4,
    topic: '4.3 Primes and Greatest Common Divisors',
    difficulty: 'medium',
    diagramId: null,
    cropImage: null,
    question:
      'Let $a, b$ be integers such that<br>$$\\gcd(a, b) = 5^2 \\cdot 13^5 \\cdot 11^2 \\quad \\text{and} \\quad \\operatorname{lcm}(a, b) = 2^5 \\cdot 5^4 \\cdot 11^{13} \\cdot 13^7.$$<br>Choose correct statements:<br>(i) $a = 2^5 \\cdot 5^4 \\cdot 11^{13} \\cdot 13^5$ and $b = 5^2 \\cdot 11^2 \\cdot 13^7$<br>(ii) $a = 2^5 \\cdot 5^4 \\cdot 11^{13}$ and $b = 5^2 \\cdot 11^2 \\cdot 13^7$<br>(iii) $a = 2^5 \\cdot 5^2 \\cdot 11^2 \\cdot 13^5$ and $b = 5^4 \\cdot 11^{13} \\cdot 13^7$',
    options: [
      'Only ( i)',
      'Only (ii)',
      'Only (iii)',
      '(i) and (ii)',
      '(i) and (iii)'
    ],
    sourceAnswer: null,
    verifiedAnswer: 4,
    answer: 4,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 4.3, GCD and LCM via Prime Factorizations (Ex. 14 & Thm. 5), trang in 265–266 (PDF p.286–287)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>4.3 Primes and Greatest Common Divisors</em> (Chương 4).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>4.3 Primes and Greatest Common Divisors</code> (Chương 4 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Với mỗi thừa số nguyên tố $p$, số mũ trong $\\gcd(a,b)$ là $\\min(\\alpha, \\beta)$ và trong $\\operatorname{lcm}(a,b)$ là $\\max(\\alpha, \\beta)$.<br><br>1. <code>(i)</code>: $\\min$ mũ của $(2,5,11,13)$ là $(0,2,2,5)$, $\\max$ là $(5,4,13,7)$ $\\Rightarrow$ đúng.<br>2. <code>(ii)</code>: $a$ thiếu $13^5$ nên $\\min$ mũ của $13$ bằng $0 \\ne 5$ $\\Rightarrow$ sai.<br>3. <code>(iii)</code>: $\\min$ là $(0,2,2,5)$, $\\max$ là $(5,4,13,7)$ $\\Rightarrow$ đúng.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>(i) and (iii)</code>. Loại trừ các nhiễu: Chọn <code>(i) and (iii)</code>.<br><strong>⑤ Kết luận:</strong> Chọn <code>(i) and (iii)</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với đồng dư số âm $a \\bmod m$, luôn chọn số dư $r \\in [0, m-1]$; đổi cơ số $2 \\leftrightarrow 8$ gom đúng nhóm $3$ bit từ phải sang trái.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 4.3, GCD and LCM via Prime Factorizations (Ex. 14 & Thm. 5), trang in 265–266 (PDF p.286–287)."
  },
  {
    id: 'fe_su26_q22',
    stableId: 'FE-SU26-B5-Q22',
    examCode: 'SU26-B5',
    sourceNumber: 22,
    sourceImage: './assets/fe/sources/su26_b5/Q22.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 4,
    topic: '4.3 Primes and Greatest Common Divisors',
    difficulty: 'easy',
    diagramId: null,
    cropImage: null,
    question:
      'If the product of two integers is $2^6 3^7 5^2 7^3$ and their greatest common divisor is $2^2 3^3 5$, then their least common multiple is _________',
    options: [
      '3,333,960',
      '2,222,640',
      '3,111,696',
      '1,968,300',
      'None of the other choices'
    ],
    sourceAnswer: null,
    verifiedAnswer: 1,
    answer: 1,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 4.3, Theorem 5 (ab = gcd(a,b) · lcm(a,b)), trang in 266 (PDF p.287)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>4.3 Primes and Greatest Common Divisors</em> (Chương 4).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>4.3 Primes and Greatest Common Divisors</code> (Chương 4 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>$a \\cdot b = \\gcd(a, b) \\cdot \\operatorname{lcm}(a, b)$.<br>$\\operatorname{lcm}(a, b) = \\dfrac{2^6 3^7 5^2 7^3}{2^2 3^3 5} = 2^4 \\cdot 3^4 \\cdot 5 \\cdot 7^3 = 16 \\cdot 81 \\cdot 5 \\cdot 343 = 2{,}222{,}640$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>2,222,640</code>. Loại trừ các nhiễu: Các số còn lại không chia hết đúng cho $2^4 \\cdot 3^4 \\cdot 5 \\cdot 7^3$.<br><strong>⑤ Kết luận:</strong> Chọn <code>2,222,640</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với đồng dư số âm $a \\bmod m$, luôn chọn số dư $r \\in [0, m-1]$; đổi cơ số $2 \\leftrightarrow 8$ gom đúng nhóm $3$ bit từ phải sang trái.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 4.3, Theorem 5 (ab = gcd(a,b) · lcm(a,b)), trang in 266 (PDF p.287)."
  },
  {
    id: 'fe_su26_q23',
    stableId: 'FE-SU26-B5-Q23',
    examCode: 'SU26-B5',
    sourceNumber: 23,
    sourceImage: './assets/fe/sources/su26_b5/Q23.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 4,
    topic: '4.2 Integer Representations and Algorithms',
    difficulty: 'easy',
    diagramId: null,
    cropImage: null,
    question:
      'Find the product of $a = (1110)_2$ and $b = (1011)_2$.',
    options: [
      '10011010',
      '11001001',
      '10001110',
      '11110000',
      'None of the other choices is correct'
    ],
    sourceAnswer: null,
    verifiedAnswer: 0,
    answer: 0,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 4.2, Algorithm 3 (Multiplying Integers), trang in 251 (PDF p.272)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>4.2 Integer Representations and Algorithms</em> (Chương 4).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>4.2 Integer Representations and Algorithms</code> (Chương 4 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Có thể nhân nhị phân trực tiếp hoặc đổi sang hệ thập phân rồi đổi ngược lại.<br>$a = (1110)_2 = 14$, $b = (1011)_2 = 11$, tích $14 \\times 11 = 154 = 128 + 16 + 8 + 2 = (10011010)_2$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>10011010</code>. Loại trừ các nhiễu: Bit cuối phải là $0$ ($14$ chẵn) và $154 > 128$ nên loại các giá trị nhỏ hơn.<br><strong>⑤ Kết luận:</strong> Chọn <code>10011010</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với đồng dư số âm $a \\bmod m$, luôn chọn số dư $r \\in [0, m-1]$; đổi cơ số $2 \\leftrightarrow 8$ gom đúng nhóm $3$ bit từ phải sang trái.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 4.2, Algorithm 3 (Multiplying Integers), trang in 251 (PDF p.272)."
  },
  {
    id: 'fe_su26_q24',
    stableId: 'FE-SU26-B5-Q24',
    examCode: 'SU26-B5',
    sourceNumber: 24,
    sourceImage: './assets/fe/sources/su26_b5/Q24.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 4,
    topic: '4.2 Integer Representations and Algorithms',
    difficulty: 'easy',
    diagramId: null,
    cropImage: null,
    question:
      'Convert $(122)_3$ to base $7$ expansion.<br>(i) $(65)_7$<br>(ii) $(233)_7$<br>(iii) $(23)_7$<br>(iv) $(17)_7$',
    options: [
      '(ii)',
      '(i)',
      'None of the other choices is correct',
      '(iv)',
      '(iii)'
    ],
    sourceAnswer: null,
    verifiedAnswer: 4,
    answer: 4,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 4.2, Theorem 1 & Algorithm 1 (Base b Expansions), trang in 245–248 (PDF p.266–269)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>4.2 Integer Representations and Algorithms</em> (Chương 4).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>4.2 Integer Representations and Algorithms</code> (Chương 4 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Đổi từ cơ số $3$ sang cơ số $10$, rồi chia liên tiếp cho $7$ lấy số dư.<br>$(122)_3 = 1 \\cdot 3^2 + 2 \\cdot 3 + 2 = 17_{10}$. Chia cho $7$: $17 = 2 \\cdot 7 + 3 \\implies (23)_7$, khớp với <code>(iii)</code>.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>(iii)</code>. Loại trừ các nhiễu: <code>(iv)</code> ($(17)_7$) là nhầm $17$ ở hệ thập phân thành hệ $7$ (chữ số $7$ không hợp lệ trong cơ số $7$).<br><strong>⑤ Kết luận:</strong> Chọn <code>(iii)</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với đồng dư số âm $a \\bmod m$, luôn chọn số dư $r \\in [0, m-1]$; đổi cơ số $2 \\leftrightarrow 8$ gom đúng nhóm $3$ bit từ phải sang trái.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 4.2, Theorem 1 & Algorithm 1 (Base b Expansions), trang in 245–248 (PDF p.266–269)."
  },
  {
    id: 'fe_su26_q25',
    stableId: 'FE-SU26-B5-Q25',
    examCode: 'SU26-B5',
    sourceNumber: 25,
    sourceImage: './assets/fe/sources/su26_b5/Q25.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 5,
    topic: '5.1 Mathematical Induction',
    difficulty: 'easy',
    diagramId: null,
    cropImage: null,
    question:
      'Find the correct order of steps of a proof by induction method for the problem:<br><em>“Prove that for all positive integers $n$ we have $n^3 + 2n$ is divisible by $3$”.</em><br>1. Indeed, $(k+1)^3 + 2(k+1) = (k^3 + 2k) + 3(k^2 + 3k + 1)$ is divisible by $3$ by inductive hypothesis.<br>2. Assume $k^3 + 2k$ is divisible by $3$ for some positive integer $k$.<br>3. If $n = 1$ then $1^3 + 2(1) = 3$ is divisible by $3$.<br>4. We need to show that $(k+1)^3 + 2(k+1)$ is divisible by $3$.<br>5. Therefore, $n^3 + 2n$ is divisible by $3$ for all positive integer $n$.',
    options: [
      '3, 4, 2, 1, 5',
      '3, 2, 4, 1, 5',
      '1, 3, 2, 5, 4',
      '1, 2, 3, 4, 5',
      'None of the other choices is correct'
    ],
    sourceAnswer: null,
    verifiedAnswer: 1,
    answer: 1,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 5.1, Principle of Mathematical Induction (Ex. 5), trang in 313–319 (PDF p.334–340)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>5.1 Mathematical Induction</em> (Chương 5).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>5.1 Mathematical Induction</code> (Chương 5 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Trình tự chứng minh quy nạp gồm: Bước cơ sở $\\to$ Giả thiết quy nạp $\\to$ Mục tiêu quy nạp $\\to$ Biến đổi chứng minh $\\to$ Kết luận.<br>Thứ tự đúng là <code>3, 2, 4, 1, 5</code> (Ghi chú: ảnh gốc in nhầm hệ số $3(k^2+3k+1)$ ở bước 1 thay vì $3(k^2+k+1)$, không ảnh hưởng đến thứ tự các bước).<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>3, 2, 4, 1, 5</code>. Loại trừ các nhiễu: <code>3, 4, 2, 1, 5</code> đặt mục tiêu trước giả thiết quy nạp.<br><strong>⑤ Kết luận:</strong> Chọn <code>3, 2, 4, 1, 5</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Chứng minh quy nạp luôn theo thứ tự: Cơ sở $\\to$ Giả thiết $\\to$ Mục tiêu $\\to$ Biến đổi $\\to$ Kết luận; trộn 2 danh sách độ dài $m, n$ cần tối đa $m+n-1$ phép so sánh.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 5.1, Principle of Mathematical Induction (Ex. 5), trang in 313–319 (PDF p.334–340)."
  },
  {
    id: 'fe_su26_q26',
    stableId: 'FE-SU26-B5-Q26',
    examCode: 'SU26-B5',
    sourceNumber: 26,
    sourceImage: './assets/fe/sources/su26_b5/Q26.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 5,
    topic: '5.3 Recursive Definitions and Structural Induction',
    difficulty: 'easy',
    diagramId: null,
    cropImage: null,
    question:
      'Let $S$ be the subset of the set of ordered pairs of integers defined recursively by<br><strong>Basis step:</strong> $(0, 0) \\in S$.<br><strong>Recursive step:</strong> If $(a, b) \\in S$, then $(a + 2, b + 3) \\in S$ and $(a + 3, b + 2) \\in S$.<br>Which element is in $S$?',
    options: [
      '(7, 8)',
      '(6, 7)',
      '(8, 9)',
      '(5, 10)'
    ],
    sourceAnswer: null,
    verifiedAnswer: 0,
    answer: 0,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 5.3, Recursively Defined Sets (Ex. 6), trang in 349–351 (PDF p.370–372)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>5.3 Recursive Definitions and Structural Induction</em> (Chương 5).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>5.3 Recursive Definitions and Structural Induction</code> (Chương 5 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Mọi cặp $(a, b) \\in S$ đều có dạng $u(2,3) + v(3,2)$ với $u, v \\ge 0$ nguyên, nên $a + b = 5(u + v) \\equiv 0 \\pmod 5$.<br>Từ $(0, 0) \\to (2, 3) \\to (4, 6) \\to (7, 8) \\in S$ (ứng với $u = 2, v = 1$).<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>(7, 8)</code>. Loại trừ các nhiễu: <code>(6, 7)</code> ($6+7=13$) và <code>(8, 9)</code> ($8+9=17$) không chia hết cho $5$; <code>(5, 10)</code> giải hệ cho $u = 4, v = -1 < 0$ (loại).<br><strong>⑤ Kết luận:</strong> Chọn <code>(7, 8)</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Chứng minh quy nạp luôn theo thứ tự: Cơ sở $\\to$ Giả thiết $\\to$ Mục tiêu $\\to$ Biến đổi $\\to$ Kết luận; trộn 2 danh sách độ dài $m, n$ cần tối đa $m+n-1$ phép so sánh.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 5.3, Recursively Defined Sets (Ex. 6), trang in 349–351 (PDF p.370–372)."
  },
  {
    id: 'fe_su26_q27',
    stableId: 'FE-SU26-B5-Q27',
    examCode: 'SU26-B5',
    sourceNumber: 27,
    sourceImage: './assets/fe/sources/su26_b5/Q27.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 5,
    topic: '5.3 Recursive Definitions and Structural Induction',
    difficulty: 'easy',
    diagramId: null,
    cropImage: null,
    question:
      'Find a recursive relation for the sequence $\\{a_n = n^2 + n\\},\\ n = 1, 2, \\dots$<br>(i) $a_1 = 2,\\ a_n = a_{n-1} + 2n - 2,\\ \\forall n \\ge 2$<br>(ii) $a_1 = 2,\\ a_n = a_{n-1} + 2n,\\ \\forall n \\ge 2$<br>(iii) $a_n = a_{n-1} + 2n - 2,\\ \\forall n \\ge 2$<br>(iv) $a_n = a_{n-1} + 2n,\\ \\forall n \\ge 2$',
    options: [
      '(i)',
      '(ii)',
      '(iii)',
      '(iv)',
      'None of the other choices is correct'
    ],
    sourceAnswer: null,
    verifiedAnswer: 1,
    answer: 1,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 5.3, Recursively Defined Functions (Ex. 1–2), trang in 345–347 (PDF p.366–368)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>5.3 Recursive Definitions and Structural Induction</em> (Chương 5).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>5.3 Recursive Definitions and Structural Induction</code> (Chương 5 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Một hệ thức truy hồi đầy đủ phải có cả điều kiện đầu ($a_1$) và công thức truy hồi.<br>$a_1 = 1^2 + 1 = 2$, và $a_n - a_{n-1} = (n^2 + n) - [(n-1)^2 + (n-1)] = 2n \\implies a_n = a_{n-1} + 2n$ với $n \\ge 2$, khớp với <code>(ii)</code>.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>(ii)</code>. Loại trừ các nhiễu: <code>(iv)</code> thiếu điều kiện đầu $a_1 = 2$; <code>(i)</code> và <code>(iii)</code> sai hiệu số.<br><strong>⑤ Kết luận:</strong> Chọn <code>(ii)</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Chứng minh quy nạp luôn theo thứ tự: Cơ sở $\\to$ Giả thiết $\\to$ Mục tiêu $\\to$ Biến đổi $\\to$ Kết luận; trộn 2 danh sách độ dài $m, n$ cần tối đa $m+n-1$ phép so sánh.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 5.3, Recursively Defined Functions (Ex. 1–2), trang in 345–347 (PDF p.366–368)."
  },
  {
    id: 'fe_su26_q28',
    stableId: 'FE-SU26-B5-Q28',
    examCode: 'SU26-B5',
    sourceNumber: 28,
    sourceImage: './assets/fe/sources/su26_b5/Q28.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 5,
    topic: '5.4 Recursive Algorithms',
    difficulty: 'hard',
    diagramId: null,
    cropImage: null,
    question:
      'Which of the following statements are <strong>TRUE</strong>?<br>(i) An algorithm is called recursive if it solves a problem by reducing it to an instance of the same problem.<br>(ii) The value of a recursively defined function can be obtained by a recursive algorithm.<br>(iii) If a problem can be solved utilizing solutions to smaller versions of the same problem, and the smaller versions reduce to easily solvable cases, then one can use a recursive algorithm to solve that problem.',
    options: [
      'all of them',
      '(i) and (ii) only',
      '(i) and (iii) only',
      '(ii) and (iii) only',
      'none of them'
    ],
    sourceAnswer: null,
    verifiedAnswer: 3,
    answer: 3,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 5.4, Definition 1 (Recursive Algorithm), trang in 361 (PDF p.382)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>5.4 Recursive Algorithms</em> (Chương 5).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>5.4 Recursive Algorithms</code> (Chương 5 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Theo Rosen Sec. 5.4, Def. 1 (trang in 361): “An algorithm is called recursive if it solves a problem by reducing it to an instance of the same problem <em>with smaller input</em>.”<br>Phát biểu <code>(i)</code> bỏ sót cụm “with smaller input” nên không đủ điều kiện dừng (sai). Cả <code>(ii)</code> và <code>(iii)</code> đều đúng.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>(ii) and (iii) only</code>. Loại trừ các nhiễu: Loại các phương án chứa <code>(i)</code>.<br><strong>⑤ Kết luận:</strong> Chọn <code>(ii) and (iii) only</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Chứng minh quy nạp luôn theo thứ tự: Cơ sở $\\to$ Giả thiết $\\to$ Mục tiêu $\\to$ Biến đổi $\\to$ Kết luận; trộn 2 danh sách độ dài $m, n$ cần tối đa $m+n-1$ phép so sánh.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 5.4, Definition 1 (Recursive Algorithm), trang in 361 (PDF p.382)."
  },
  {
    id: 'fe_su26_q29',
    stableId: 'FE-SU26-B5-Q29',
    examCode: 'SU26-B5',
    sourceNumber: 29,
    sourceImage: './assets/fe/sources/su26_b5/Q29.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 5,
    topic: '5.4 Recursive Algorithms',
    difficulty: 'medium',
    diagramId: null,
    cropImage: null,
    question:
      'How many comparisons are needed to merge two ordered lists: <code>[1, 3, 5, 7, 9]</code> and <code>[2, 6]</code> to an increasingly ordered list?',
    options: [
      '5',
      '6',
      '7',
      '8',
      '9'
    ],
    sourceAnswer: null,
    verifiedAnswer: 0,
    answer: 0,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 5.4, Algorithm 10 (Merging Two Lists) & Ex. 8 / Lemma 1, trang in 367–369 (PDF p.388–390)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>5.4 Recursive Algorithms</em> (Chương 5).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>5.4 Recursive Algorithms</code> (Chương 5 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Thuật toán trộn (merge) so sánh phần tử đầu của hai danh sách cho đến khi một danh sách rỗng, rồi nối phần còn lại.<br>Lần lượt so sánh: $1<2$ (chọn 1), $3>2$ (chọn 2), $3<6$ (chọn 3), $5<6$ (chọn 5), $7>6$ (chọn 6). Danh sách thứ hai rỗng nên nối $7, 9$ không cần so sánh thêm $\\Rightarrow$ <code>5</code> phép so sánh.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>5</code>. Loại trừ các nhiễu: <code>6</code> ($m+n-1=6$) là số phép so sánh tối đa trong trường hợp xấu nhất.<br><strong>⑤ Kết luận:</strong> Chọn <code>5</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Chứng minh quy nạp luôn theo thứ tự: Cơ sở $\\to$ Giả thiết $\\to$ Mục tiêu $\\to$ Biến đổi $\\to$ Kết luận; trộn 2 danh sách độ dài $m, n$ cần tối đa $m+n-1$ phép so sánh.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 5.4, Algorithm 10 (Merging Two Lists) & Ex. 8 / Lemma 1, trang in 367–369 (PDF p.388–390)."
  },
  {
    id: 'fe_su26_q30',
    stableId: 'FE-SU26-B5-Q30',
    examCode: 'SU26-B5',
    sourceNumber: 30,
    sourceImage: './assets/fe/sources/su26_b5/Q30.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 6,
    topic: '6.3 Permutations and Combinations',
    difficulty: 'easy',
    diagramId: null,
    cropImage: null,
    question:
      'A soccer tournament has $20$ teams. Each team plays each other twice (first leg and second leg). How many games are there in the tournament?',
    options: [
      '40',
      '400',
      '380',
      '190',
      'None of the other choices is correct'
    ],
    sourceAnswer: null,
    verifiedAnswer: 2,
    answer: 2,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 6.3, Permutations (Thm. 1), trang in 407–408 (PDF p.428–429)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>6.3 Permutations and Combinations</em> (Chương 6).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>6.3 Permutations and Combinations</code> (Chương 6 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Mỗi cặp 2 đội khác nhau đấu 2 trận (lượt đi và lượt về), tương ứng chỉnh hợp $P(20, 2)$.<br>$P(20, 2) = 20 \\times 19 = 380$ trận.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>380</code>. Loại trừ các nhiễu: <code>190</code> là $C(20, 2)$ (chỉ tính 1 lượt); <code>400</code> là $20^2$ (tính cả đội tự đấu với chính mình).<br><strong>⑤ Kết luận:</strong> Chọn <code>380</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Phân biệt có thứ tự (chỉnh hợp $P(n,r)$) và không thứ tự (tổ hợp $C(n,r)$); với “hoặc”, áp dụng ngay nguyên lý bù trừ $|A \\cup B| = |A| + |B| - |A \\cap B|$.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 6.3, Permutations (Thm. 1), trang in 407–408 (PDF p.428–429)."
  }
];

export const SU26_BATCH_03_SLOTS = SU26_BATCH_03_QUESTIONS.map((q) => ({
  slotNumber: q.sourceNumber,
  sourceKey: q.stableId,
  sourceImage: q.sourceImage,
  sourceAnswer: null,
  status: 'ready',
  questionId: q.id
}));
