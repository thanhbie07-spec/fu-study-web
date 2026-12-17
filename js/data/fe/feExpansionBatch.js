/**
 * 30 câu hỏi tự luyện biên soạn theo giáo trình Rosen 7th Ed.
 * Chỉ bám sát các mục Rosen xuất hiện trong 2 đề gốc FE (FA26-521063 & SU26-B5).
 * Không bao giờ chèn vào 2 đề gốc FE.
 */

const BASE_EXPANSION = [
  // Chapter 1 (4)
  {
    id: 'fe_exp_01',
    chapter: 1,
    topic: '1.1 Propositional Logic',
    difficulty: 'easy',
    inspiredBy: 'FE-FA26-521063-Q02',
    question: 'What is the contrapositive of the conditional statement $\\neg p \\to q$?',
    options: ['$\\neg q \\to p$', '$q \\to \\neg p$', '$p \\to \\neg q$', '$\\neg q \\to \\neg p$'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 1.1, Definition 5 (Contrapositive), trang in 8 (PDF p.29)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>1.1 Propositional Logic</em> (Chương 1).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>1.1 Propositional Logic</code> (Chương 1 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Phản đảo (contrapositive) của $A \\to B$ là $\\neg B \\to \\neg A$.<br>Thay $A = \\neg p, B = q$ ta được $\\neg q \\to \\neg(\\neg p) \\equiv \\neg q \\to p$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>$\\neg q \\to p$</code>. Loại trừ các nhiễu: $q \\to \\neg p$ là đảo (converse); $p \\to \\neg q$ là nghịch đảo (inverse).<br><strong>⑤ Kết luận:</strong> Chọn <code>$\\neg q \\to p$</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Kiểm tra nhanh bằng bảng chân trị rút gọn hoặc thử 1 bộ giá trị phản ví dụ; với lượng từ, luôn kiểm tra miền giá trị ($\\mathbb{Z}$, $\\mathbb{R}$, người) và điều kiện phân biệt ($x \\ne y$) nếu cần.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 1.1, Definition 5 (Contrapositive), trang in 8 (PDF p.29)."
  },
  {
    id: 'fe_exp_02',
    chapter: 1,
    topic: '1.3 Propositional Equivalences',
    difficulty: 'medium',
    inspiredBy: 'FE-FA26-521063-Q01',
    question: 'Which proposition is logically equivalent to $\\neg(p \\lor (\\neg p \\land q))$?',
    options: ['$\\neg p \\lor \\neg q$', '$\\neg p \\land \\neg q$', '$p \\land \\neg q$', '$\\neg p \\land q$'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 1.3, Table 6 (Logical Equivalences), trang in 27 (PDF p.48)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>1.3 Propositional Equivalences</em> (Chương 1).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>1.3 Propositional Equivalences</code> (Chương 1 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Luật De Morgan và luật phân phối.<br>$\\neg(p \\lor (\\neg p \\land q)) \\equiv \\neg p \\land \\neg(\\neg p \\land q) \\equiv \\neg p \\land (p \\lor \\neg q) \\equiv (\\neg p \\land p) \\lor (\\neg p \\land \\neg q) \\equiv \\neg p \\land \\neg q$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>$\\neg p \\land \\neg q$</code>. Loại trừ các nhiễu: Các biểu thức còn lại khác bảng chân trị khi $p = \\text{F}, q = \\text{F}$.<br><strong>⑤ Kết luận:</strong> Chọn <code>$\\neg p \\land \\neg q$</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Kiểm tra nhanh bằng bảng chân trị rút gọn hoặc thử 1 bộ giá trị phản ví dụ; với lượng từ, luôn kiểm tra miền giá trị ($\\mathbb{Z}$, $\\mathbb{R}$, người) và điều kiện phân biệt ($x \\ne y$) nếu cần.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 1.3, Table 6 (Logical Equivalences), trang in 27 (PDF p.48)."
  },
  {
    id: 'fe_exp_03',
    chapter: 1,
    topic: '1.5 Nested Quantifiers',
    difficulty: 'medium',
    inspiredBy: 'FE-SU26-B5-Q06',
    question: 'What is the negation of $\\forall x \\exists y\\, (x + y = 0)$?',
    options: [
      '$\\exists x \\exists y\\, (x + y \\ne 0)$',
      '$\\forall x \\forall y\\, (x + y \\ne 0)$',
      '$\\exists x \\forall y\\, (x + y \\ne 0)$',
      '$\\neg \\exists x \\forall y\\, (x + y = 0)$'
    ],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 1.5, Negating Nested Quantifiers, trang in 63 (PDF p.84)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>1.5 Nested Quantifiers</em> (Chương 1).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>1.5 Nested Quantifiers</code> (Chương 1 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Đưa dấu phủ định qua từng lượng từ: $\\neg \\forall x \\equiv \\exists x \\neg$ và $\\neg \\exists y \\equiv \\forall y \\neg$.<br>$\\neg(\\forall x \\exists y\\, (x + y = 0)) \\equiv \\exists x \\forall y\\, (x + y \\ne 0)$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>$\\exists x \\forall y\\, (x + y \\ne 0)$</code>. Loại trừ các nhiễu: Hai lượng từ đầu đều phải đổi loại.<br><strong>⑤ Kết luận:</strong> Chọn <code>$\\exists x \\forall y\\, (x + y \\ne 0)$</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Kiểm tra nhanh bằng bảng chân trị rút gọn hoặc thử 1 bộ giá trị phản ví dụ; với lượng từ, luôn kiểm tra miền giá trị ($\\mathbb{Z}$, $\\mathbb{R}$, người) và điều kiện phân biệt ($x \\ne y$) nếu cần.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 1.5, Negating Nested Quantifiers, trang in 63 (PDF p.84)."
  },
  {
    id: 'fe_exp_04',
    chapter: 1,
    topic: '1.6 Rules of Inference',
    difficulty: 'easy',
    inspiredBy: 'FE-SU26-B5-Q08',
    question: 'From the premises $\\neg p \\lor q$ and $p$, which conclusion follows by Disjunctive Syllogism?',
    options: ['$\\neg q$', '$p \\land q$', '$\\neg p$', '$q$'],
    answer: 3,
    rosenRef: 'Rosen 7th Ed., Section 1.6, Table 1 (Rules of Inference), trang in 72 (PDF p.93)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>1.6 Rules of Inference</em> (Chương 1).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>1.6 Rules of Inference</code> (Chương 1 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Tam đoạn luận tuyển (Disjunctive Syllogism): từ $A \\lor B$ và $\\neg A$, suy ra $B$.<br>Với $A = \\neg p, B = q$, ta có $\\neg(\\neg p) \\equiv p$, nên từ $\\neg p \\lor q$ và $p$ suy ra $q$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>$q$</code>. Loại trừ các nhiễu: Không thể suy ra $\\neg q$ hay $\\neg p$.<br><strong>⑤ Kết luận:</strong> Chọn <code>$q$</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Kiểm tra nhanh bằng bảng chân trị rút gọn hoặc thử 1 bộ giá trị phản ví dụ; với lượng từ, luôn kiểm tra miền giá trị ($\\mathbb{Z}$, $\\mathbb{R}$, người) và điều kiện phân biệt ($x \\ne y$) nếu cần.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 1.6, Table 1 (Rules of Inference), trang in 72 (PDF p.93)."
  },

  // Chapter 2 (3)
  {
    id: 'fe_exp_05',
    chapter: 2,
    topic: '2.1 Sets',
    difficulty: 'easy',
    inspiredBy: 'FE-SU26-B5-Q09',
    question: 'What is the cardinality of $\\mathcal{P}(\\{1, 2, \\{1, 2\\}\\})$?',
    options: ['8', '4', '6', '16'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 2.1, Power Sets (Def. 8), trang in 121 (PDF p.142)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>2.1 Sets</em> (Chương 2).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>2.1 Sets</code> (Chương 2 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Tập có $n$ phần tử thì tập lũy thừa có $2^n$ phần tử.<br>Tập $\\{1, 2, \\{1, 2\\}\\}$ có $3$ phần tử phân biệt, nên $|\\mathcal{P}(S)| = 2^3 = 8$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>8</code>. Loại trừ các nhiễu: <code>4</code> là $2^2$, <code>16</code> là $2^4$.<br><strong>⑤ Kết luận:</strong> Chọn <code>8</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với chuỗi bit, đặt thẳng hàng các bit theo vị trí $1..n$; với hàm số, kiểm tra tính đơn ánh bằng phản ví dụ $f(a)=f(b)$ và toàn ánh bằng cách giải $f(x)=y$.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 2.1, Power Sets (Def. 8), trang in 121 (PDF p.142)."
  },
  {
    id: 'fe_exp_06',
    chapter: 2,
    topic: '2.2 Set Operations',
    difficulty: 'easy',
    inspiredBy: 'FE-SU26-B5-Q11',
    question: 'Let $A = \\{1, 2, 4, 5\\}$ and $B = \\{2, 3, 5, 6\\}$. What is $A \\oplus B$?',
    options: ['$\\{2, 5\\}$', '$\\{1, 3, 4, 6\\}$', '$\\{1, 2, 3, 4, 5, 6\\}$', '$\\{1, 4\\}$'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 2.2, Symmetric Difference (Exercise 30), trang in 137 (PDF p.158)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>2.2 Set Operations</em> (Chương 2).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>2.2 Set Operations</code> (Chương 2 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Hiệu đối xứng $A \\oplus B = (A - B) \\cup (B - A)$.<br>$A - B = \\{1, 4\\}$ và $B - A = \\{3, 6\\} \\implies A \\oplus B = \\{1, 3, 4, 6\\}$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>$\\{1, 3, 4, 6\\}$</code>. Loại trừ các nhiễu: $\\{2, 5\\}$ là giao $A \\cap B$.<br><strong>⑤ Kết luận:</strong> Chọn <code>$\\{1, 3, 4, 6\\}$</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với chuỗi bit, đặt thẳng hàng các bit theo vị trí $1..n$; với hàm số, kiểm tra tính đơn ánh bằng phản ví dụ $f(a)=f(b)$ và toàn ánh bằng cách giải $f(x)=y$.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 2.2, Symmetric Difference (Exercise 30), trang in 137 (PDF p.158)."
  },
  {
    id: 'fe_exp_07',
    chapter: 2,
    topic: '2.3 Functions',
    difficulty: 'medium',
    inspiredBy: 'FE-SU26-B5-Q12',
    question: 'Let $f: \\mathbb{R} \\to \\mathbb{R}$ be defined by $f(x) = 4x - 7$. What is $f^{-1}(9)$?',
    options: ['29', '2', '4', '16'],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 2.3, Inverse Functions (Def. 8), trang in 144 (PDF p.165)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>2.3 Functions</em> (Chương 2).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>2.3 Functions</code> (Chương 2 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>$f^{-1}(y) = x \\iff f(x) = y$.<br>Giải $4x - 7 = 9 \\implies 4x = 16 \\implies x = 4$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>4</code>. Loại trừ các nhiễu: <code>29</code> là $f(9) = 4(9) - 7$.<br><strong>⑤ Kết luận:</strong> Chọn <code>4</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với chuỗi bit, đặt thẳng hàng các bit theo vị trí $1..n$; với hàm số, kiểm tra tính đơn ánh bằng phản ví dụ $f(a)=f(b)$ và toàn ánh bằng cách giải $f(x)=y$.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 2.3, Inverse Functions (Def. 8), trang in 144 (PDF p.165)."
  },

  // Chapter 3 (3)
  {
    id: 'fe_exp_08',
    chapter: 3,
    topic: '3.1 Algorithms',
    difficulty: 'medium',
    inspiredBy: 'FE-FA26-521063-Q14',
    question: 'Using the greedy change-making algorithm with coins of $25, 10, 5, 1$ cents, what is the minimum number of coins to make $68$ cents?',
    options: ['5', '6', '8', '7'],
    answer: 3,
    rosenRef: 'Rosen 7th Ed., Section 3.1, Algorithm 6 (Greedy Change-Making), trang in 199 (PDF p.220)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>3.1 Algorithms</em> (Chương 3).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>3.1 Algorithms</code> (Chương 3 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Thuật toán tham lam chọn mệnh giá lớn nhất có thể ở mỗi bước.<br>$68 = 2 \\times 25 + 1 \\times 10 + 1 \\times 5 + 3 \\times 1 \\implies 2 + 1 + 1 + 3 = 7$ đồng xu.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>7</code>. Loại trừ các nhiễu: Không thể dùng ít hơn $7$ đồng với bộ mệnh giá chuẩn này.<br><strong>⑤ Kết luận:</strong> Chọn <code>7</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với Big-O của phân thức, chỉ giữ lại số hạng tăng trưởng mạnh nhất ở tử và mẫu; với thuật toán vòng lặp, đếm chính xác chỉ số đầu–cuối.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 3.1, Algorithm 6 (Greedy Change-Making), trang in 199 (PDF p.220)."
  },
  {
    id: 'fe_exp_09',
    chapter: 3,
    topic: '3.2 The Growth of Functions',
    difficulty: 'medium',
    inspiredBy: 'FE-SU26-B5-Q17',
    question: 'Which of the following functions is $O(n^2)$?',
    options: ['$5n^2 + 100n \\log n$', '$n^2 \\log n$', '$2^n$', '$n^3$'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 3.2, Theorem 1 & Big-O Estimates, trang in 207–210 (PDF p.228–231)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>3.2 The Growth of Functions</em> (Chương 3).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>3.2 The Growth of Functions</code> (Chương 3 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Tổng hai hàm $O(f)$ và $O(g)$ có bậc $O(\\max(f, g))$.<br>Vì $n \\log n = O(n^2)$, nên $5n^2 + 100n \\log n = O(n^2)$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>$5n^2 + 100n \\log n$</code>. Loại trừ các nhiễu: $n^2 \\log n$, $n^3$, và $2^n$ đều tăng nhanh hơn $n^2$.<br><strong>⑤ Kết luận:</strong> Chọn <code>$5n^2 + 100n \\log n$</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với Big-O của phân thức, chỉ giữ lại số hạng tăng trưởng mạnh nhất ở tử và mẫu; với thuật toán vòng lặp, đếm chính xác chỉ số đầu–cuối.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 3.2, Theorem 1 & Big-O Estimates, trang in 207–210 (PDF p.228–231)."
  },
  {
    id: 'fe_exp_10',
    chapter: 3,
    topic: '3.3 Complexity of Algorithms',
    difficulty: 'easy',
    inspiredBy: 'FE-SU26-B5-Q18',
    question: 'What is the worst-case time complexity of binary search on a sorted list of $n$ elements?',
    options: ['$O(n)$', '$O(\\log n)$', '$O(n \\log n)$', '$O(1)$'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 3.3, Example 4 (Complexity of Binary Search), trang in 221–222 (PDF p.242–243)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>3.3 Complexity of Algorithms</em> (Chương 3).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>3.3 Complexity of Algorithms</code> (Chương 3 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Mỗi bước tìm kiếm nhị phân giảm một nửa kích thước danh sách cần xét.<br>Số phép so sánh tối đa là $2 \\lceil \\log_2 n \\rceil + 2 = O(\\log n)$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>$O(\\log n)$</code>. Loại trừ các nhiễu: $O(n)$ là tìm kiếm tuyến tính.<br><strong>⑤ Kết luận:</strong> Chọn <code>$O(\\log n)$</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với Big-O của phân thức, chỉ giữ lại số hạng tăng trưởng mạnh nhất ở tử và mẫu; với thuật toán vòng lặp, đếm chính xác chỉ số đầu–cuối.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 3.3, Example 4 (Complexity of Binary Search), trang in 221–222 (PDF p.242–243)."
  },

  // Chapter 4 (4)
  {
    id: 'fe_exp_11',
    chapter: 4,
    topic: '4.1 Divisibility and Modular Arithmetic',
    difficulty: 'easy',
    inspiredBy: 'FE-SU26-B5-Q20',
    question: 'What is $(-23) \\bmod 6$?',
    options: ['5', '-5', '1', '4'],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 4.1, The Division Algorithm (Thm. 2), trang in 239 (PDF p.260)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>4.1 Divisibility and Modular Arithmetic</em> (Chương 4).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>4.1 Divisibility and Modular Arithmetic</code> (Chương 4 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Số dư $r = a \\bmod m$ luôn thỏa $0 \\le r < m$.<br>$-23 = 6 \\cdot (-4) + 1 \\implies (-23) \\bmod 6 = 1$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>1</code>. Loại trừ các nhiễu: <code>-5</code> sai vì số dư phải không âm; <code>5</code> là $23 \\bmod 6$.<br><strong>⑤ Kết luận:</strong> Chọn <code>1</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với đồng dư số âm $a \\bmod m$, luôn chọn số dư $r \\in [0, m-1]$; đổi cơ số $2 \\leftrightarrow 8$ gom đúng nhóm $3$ bit từ phải sang trái.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 4.1, The Division Algorithm (Thm. 2), trang in 239 (PDF p.260)."
  },
  {
    id: 'fe_exp_12',
    chapter: 4,
    topic: '4.2 Integer Representations and Algorithms',
    difficulty: 'easy',
    inspiredBy: 'FE-FA26-521063-Q23',
    question: 'Convert the binary number $(110110)_2$ to octal (base $8$).',
    options: ['$(56)_8$', '$(64)_8$', '$(66)_8$', '$(76)_8$'],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 4.2, Binary-Octal Conversion (Ex. 5), trang in 248 (PDF p.269)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>4.2 Integer Representations and Algorithms</em> (Chương 4).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>4.2 Integer Representations and Algorithms</code> (Chương 4 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Gom từng nhóm $3$ bit từ phải sang trái để đổi sang cơ số $8$.<br><code>110 110</code> $\\to$ <code>110</code> $= 6$, <code>110</code> $= 6 \\implies (66)_8$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>$(66)_8$</code>. Loại trừ các nhiễu: <code>101</code> mới là $5$, <code>100</code> mới là $4$.<br><strong>⑤ Kết luận:</strong> Chọn <code>$(66)_8$</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với đồng dư số âm $a \\bmod m$, luôn chọn số dư $r \\in [0, m-1]$; đổi cơ số $2 \\leftrightarrow 8$ gom đúng nhóm $3$ bit từ phải sang trái.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 4.2, Binary-Octal Conversion (Ex. 5), trang in 248 (PDF p.269)."
  },
  {
    id: 'fe_exp_13',
    chapter: 4,
    topic: '4.3 Primes and Greatest Common Divisors',
    difficulty: 'easy',
    inspiredBy: 'FE-FA26-521063-Q21',
    question: 'Use the Euclidean algorithm to find $\\gcd(252, 198)$.',
    options: ['9', '36', '6', '18'],
    answer: 3,
    rosenRef: 'Rosen 7th Ed., Section 4.3, Algorithm 1 (Euclidean Algorithm), trang in 269 (PDF p.290)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>4.3 Primes and Greatest Common Divisors</em> (Chương 4).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>4.3 Primes and Greatest Common Divisors</code> (Chương 4 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>$\\gcd(a, b) = \\gcd(b, a \\bmod b)$ cho đến khi số dư bằng $0$.<br>$252 = 1\\cdot 198 + 54$; $198 = 3\\cdot 54 + 36$; $54 = 1\\cdot 36 + 18$; $36 = 2\\cdot 18 + 0 \\implies \\gcd = 18$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>18</code>. Loại trừ các nhiễu: $36$ không chia hết $54$.<br><strong>⑤ Kết luận:</strong> Chọn <code>18</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với đồng dư số âm $a \\bmod m$, luôn chọn số dư $r \\in [0, m-1]$; đổi cơ số $2 \\leftrightarrow 8$ gom đúng nhóm $3$ bit từ phải sang trái.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 4.3, Algorithm 1 (Euclidean Algorithm), trang in 269 (PDF p.290)."
  },
  {
    id: 'fe_exp_14',
    chapter: 4,
    topic: '4.5 Applications of Congruences',
    difficulty: 'easy',
    inspiredBy: 'FE-FA26-521063-Q24',
    question: 'Using the hash function $h(k) = k \\bmod 13$, to which location is the key $k = 57$ mapped?',
    options: ['5', '4', '6', '7'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 4.5, Hashing Functions (Ex. 1), trang in 287 (PDF p.308)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>4.5 Applications of Congruences</em> (Chương 4).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>4.5 Applications of Congruences</code> (Chương 4 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Hàm băm chia lấy dư $h(k) = k \\bmod m$.<br>$57 = 4 \\cdot 13 + 5 \\implies h(57) = 5$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>5</code>. Loại trừ các nhiễu: $4$ là thương, không phải số dư.<br><strong>⑤ Kết luận:</strong> Chọn <code>5</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với đồng dư số âm $a \\bmod m$, luôn chọn số dư $r \\in [0, m-1]$; đổi cơ số $2 \\leftrightarrow 8$ gom đúng nhóm $3$ bit từ phải sang trái.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 4.5, Hashing Functions (Ex. 1), trang in 287 (PDF p.308)."
  },

  // Chapter 5 (3)
  {
    id: 'fe_exp_15',
    chapter: 5,
    topic: '5.1 Mathematical Induction',
    difficulty: 'easy',
    inspiredBy: 'FE-FA26-521063-Q25',
    question: 'What is the closed form for $\\sum_{k=1}^{n} (2k - 1)$?',
    options: ['$n(n+1)/2$', '$n^2$', '$n^2 + n$', '$2n^2 - 1$'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 5.1, Example 2, trang in 315 (PDF p.336)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>5.1 Mathematical Induction</em> (Chương 5).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>5.1 Mathematical Induction</code> (Chương 5 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Tổng $n$ số nguyên lẻ dương đầu tiên bằng $n^2$.<br>Kiểm tra $n = 1 \\implies 1 = 1^2$; $n = 2 \\implies 1 + 3 = 4 = 2^2$; quy nạp cho $n^2 + (2n + 1) = (n + 1)^2$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>$n^2$</code>. Loại trừ các nhiễu: $n(n+1)/2$ là tổng $1 + 2 + \\dots + n$.<br><strong>⑤ Kết luận:</strong> Chọn <code>$n^2$</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Chứng minh quy nạp luôn theo thứ tự: Cơ sở $\\to$ Giả thiết $\\to$ Mục tiêu $\\to$ Biến đổi $\\to$ Kết luận; trộn 2 danh sách độ dài $m, n$ cần tối đa $m+n-1$ phép so sánh.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 5.1, Example 2, trang in 315 (PDF p.336)."
  },
  {
    id: 'fe_exp_16',
    chapter: 5,
    topic: '5.3 Recursive Definitions and Structural Induction',
    difficulty: 'medium',
    inspiredBy: 'FE-SU26-B5-Q27',
    question: 'Suppose $f(0) = 2$ and $f(n + 1) = 3f(n) - 1$ for $n \\ge 0$. What is $f(3)$?',
    options: ['14', '40', '41', '13'],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 5.3, Recursively Defined Functions (Ex. 1), trang in 345 (PDF p.366)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>5.3 Recursive Definitions and Structural Induction</em> (Chương 5).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>5.3 Recursive Definitions and Structural Induction</code> (Chương 5 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Tính tuần tự từ $f(0)$ đến $f(3)$.<br>$f(1) = 3(2) - 1 = 5$; $f(2) = 3(5) - 1 = 14$; $f(3) = 3(14) - 1 = 41$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>41</code>. Loại trừ các nhiễu: <code>14</code> là $f(2)$.<br><strong>⑤ Kết luận:</strong> Chọn <code>41</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Chứng minh quy nạp luôn theo thứ tự: Cơ sở $\\to$ Giả thiết $\\to$ Mục tiêu $\\to$ Biến đổi $\\to$ Kết luận; trộn 2 danh sách độ dài $m, n$ cần tối đa $m+n-1$ phép so sánh.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 5.3, Recursively Defined Functions (Ex. 1), trang in 345 (PDF p.366)."
  },
  {
    id: 'fe_exp_17',
    chapter: 5,
    topic: '5.4 Recursive Algorithms',
    difficulty: 'medium',
    inspiredBy: 'FE-SU26-B5-Q29',
    question: 'In the worst case, how many comparisons are needed to merge two sorted lists of lengths $4$ and $5$ into one sorted list?',
    options: ['9', '7', '10', '8'],
    answer: 3,
    rosenRef: 'Rosen 7th Ed., Section 5.4, Lemma 1 (Merging Two Lists), trang in 369 (PDF p.390)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>5.4 Recursive Algorithms</em> (Chương 5).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>5.4 Recursive Algorithms</code> (Chương 5 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Theo Rosen Sec. 5.4, Lemma 1, trộn hai danh sách độ dài $m$ và $n$ cần tối đa $m + n - 1$ phép so sánh.<br>$4 + 5 - 1 = 8$ phép so sánh (khi mỗi danh sách chỉ còn phần tử cuối cùng để so sánh, phần tử còn lại không cần so sánh).<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>8</code>. Loại trừ các nhiễu: <code>9</code> là tổng độ dài $m + n$.<br><strong>⑤ Kết luận:</strong> Chọn <code>8</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Chứng minh quy nạp luôn theo thứ tự: Cơ sở $\\to$ Giả thiết $\\to$ Mục tiêu $\\to$ Biến đổi $\\to$ Kết luận; trộn 2 danh sách độ dài $m, n$ cần tối đa $m+n-1$ phép so sánh.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 5.4, Lemma 1 (Merging Two Lists), trang in 369 (PDF p.390)."
  },

  // Chapter 6 (2)
  {
    id: 'fe_exp_18',
    chapter: 6,
    topic: '6.1 The Basics of Counting',
    difficulty: 'easy',
    inspiredBy: 'FE-SU26-B5-Q31',
    question: 'How many positive integers not exceeding $100$ are divisible by $4$ or $6$?',
    options: ['33', '41', '25', '16'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 6.1, The Subtraction Rule (Ex. 18), trang in 393 (PDF p.414)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>6.1 The Basics of Counting</em> (Chương 6).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>6.1 The Basics of Counting</code> (Chương 6 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>$\\operatorname{lcm}(4, 6) = 12$. Áp dụng nguyên lý bù trừ.<br>$\\lfloor 100/4 \\rfloor + \\lfloor 100/6 \\rfloor - \\lfloor 100/12 \\rfloor = 25 + 16 - 8 = 33$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>33</code>. Loại trừ các nhiễu: <code>41</code> quên trừ bội của $12$.<br><strong>⑤ Kết luận:</strong> Chọn <code>33</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Phân biệt có thứ tự (chỉnh hợp $P(n,r)$) và không thứ tự (tổ hợp $C(n,r)$); với “hoặc”, áp dụng ngay nguyên lý bù trừ $|A \\cup B| = |A| + |B| - |A \\cap B|$.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 6.1, The Subtraction Rule (Ex. 18), trang in 393 (PDF p.414)."
  },
  {
    id: 'fe_exp_19',
    chapter: 6,
    topic: '6.3 Permutations and Combinations',
    difficulty: 'easy',
    inspiredBy: 'FE-SU26-B5-Q30',
    question: 'How many ways are there to choose a committee of $3$ people from $8$ people?',
    options: ['336', '56', '24', '112'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 6.3, Combinations (Thm. 2), trang in 410 (PDF p.431)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>6.3 Permutations and Combinations</em> (Chương 6).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>6.3 Permutations and Combinations</code> (Chương 6 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Chọn không phân biệt thứ tự dùng tổ hợp $C(n, r) = \\dfrac{n!}{r!(n-r)!}$.<br>$C(8, 3) = \\dfrac{8 \\cdot 7 \\cdot 6}{3 \\cdot 2 \\cdot 1} = 56$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>56</code>. Loại trừ các nhiễu: <code>336</code> là chỉnh hợp $P(8, 3)$ (có phân biệt thứ tự).<br><strong>⑤ Kết luận:</strong> Chọn <code>56</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Phân biệt có thứ tự (chỉnh hợp $P(n,r)$) và không thứ tự (tổ hợp $C(n,r)$); với “hoặc”, áp dụng ngay nguyên lý bù trừ $|A \\cup B| = |A| + |B| - |A \\cap B|$.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 6.3, Combinations (Thm. 2), trang in 410 (PDF p.431)."
  },

  // Chapter 8 (2)
  {
    id: 'fe_exp_20',
    chapter: 8,
    topic: '8.1 Applications of Recurrence Relations',
    difficulty: 'medium',
    inspiredBy: 'FE-SU26-B5-Q32',
    question: 'Suppose $a_n = 2a_{n-1} + a_{n-2}$ with $a_0 = 1$ and $a_1 = 2$. What is $a_3$?',
    options: ['5', '10', '12', '14'],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 8.1, Recurrence Relations, trang in 502 (PDF p.523)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>8.1 Applications of Recurrence Relations</em> (Chương 8).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>8.1 Applications of Recurrence Relations</code> (Chương 8 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Tính lần lượt $a_2$ rồi $a_3$.<br>$a_2 = 2(2) + 1 = 5$; $a_3 = 2(5) + 2 = 12$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>12</code>. Loại trừ các nhiễu: <code>5</code> là $a_2$.<br><strong>⑤ Kết luận:</strong> Chọn <code>12</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với hệ thức tuyến tính, tính tuần tự từng bước $f_k$; với Master Theorem $f(n)=af(n/b)+cn^d$, so sánh trực tiếp $a$ với $b^d$.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 8.1, Recurrence Relations, trang in 502 (PDF p.523)."
  },
  {
    id: 'fe_exp_21',
    chapter: 8,
    topic: '8.3 Divide-and-Conquer Algorithms and Recurrence Relations',
    difficulty: 'medium',
    inspiredBy: 'FE-SU26-B5-Q33',
    question: 'Using the Master Theorem, what is the best big-O estimate for $f(n) = 4f(n/2) + n^2$ (for $n$ a power of $2$)?',
    options: ['$O(n)$', '$O(n^2)$', '$O(n^4)$', '$O(n^2 \\log n)$'],
    answer: 3,
    rosenRef: 'Rosen 7th Ed., Section 8.3, Theorem 2 (Master Theorem), trang in 534 (PDF p.555)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>8.3 Divide-and-Conquer Algorithms and Recurrence Relations</em> (Chương 8).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>8.3 Divide-and-Conquer Algorithms and Recurrence Relations</code> (Chương 8 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Với $f(n) = a f(n/b) + c n^d$, khi $a = b^d$ thì $f(n) = O(n^d \\log n)$.<br>$a = 4, b = 2, d = 2 \\implies a = b^d = 4$, nên $f(n) = O(n^2 \\log n)$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>$O(n^2 \\log n)$</code>. Loại trừ các nhiễu: $O(n^2)$ chỉ đúng khi $a < b^d$.<br><strong>⑤ Kết luận:</strong> Chọn <code>$O(n^2 \\log n)$</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với hệ thức tuyến tính, tính tuần tự từng bước $f_k$; với Master Theorem $f(n)=af(n/b)+cn^d$, so sánh trực tiếp $a$ với $b^d$.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 8.3, Theorem 2 (Master Theorem), trang in 534 (PDF p.555)."
  },

  // Chapter 10 (5)
  {
    id: 'fe_exp_22',
    chapter: 10,
    topic: '10.2 Graph Terminology and Special Types of Graphs',
    difficulty: 'easy',
    inspiredBy: 'FE-FA26-521063-Q35',
    question: 'How many edges does the complete bipartite graph $K_{4,5}$ have?',
    options: ['20', '9', '40', '10'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 10.2, Complete Bipartite Graphs (Ex. 9), trang in 657 (PDF p.678)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>10.2 Graph Terminology and Special Types of Graphs</em> (Chương 10).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>10.2 Graph Terminology and Special Types of Graphs</code> (Chương 10 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Mỗi đỉnh bên tập $m$ nối với tất cả $n$ đỉnh bên tập kia.<br>Số cạnh của $K_{4,5}$ là $4 \\times 5 = 20$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>20</code>. Loại trừ các nhiễu: <code>9</code> là số đỉnh ($4 + 5$).<br><strong>⑤ Kết luận:</strong> Chọn <code>20</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Kiểm tra bậc đỉnh đầu tiên (tổng bậc $= 2|E|$ chẵn); đồ thị liên thông có chu trình Euler $\\iff$ mọi đỉnh bậc chẵn, có đường đi Euler $\\iff$ có đúng $0$ hoặc $2$ đỉnh bậc lẻ.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 10.2, Complete Bipartite Graphs (Ex. 9), trang in 657 (PDF p.678)."
  },
  {
    id: 'fe_exp_23',
    chapter: 10,
    topic: '10.3 Representing Graphs and Graph Isomorphism',
    difficulty: 'medium',
    inspiredBy: 'FE-SU26-B5-Q36',
    question: 'How many $1$s are there in the adjacency matrix of the complete graph $K_6$?',
    options: ['15', '30', '36', '25'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 10.3, Adjacency Matrices (Def. 1), trang in 669 (PDF p.690)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>10.3 Representing Graphs and Graph Isomorphism</em> (Chương 10).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>10.3 Representing Graphs and Graph Isomorphism</code> (Chương 10 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Ma trận kề của đồ thị đơn vô hướng $K_n$ có $0$ trên đường chéo chính và $1$ ở mọi vị trí khác.<br>$K_6$ có $6 \\times 6 = 36$ phần tử, trừ $6$ số $0$ trên đường chéo chính còn $30$ số $1$ (bằng $2|E| = 2 \\times 15$).<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>30</code>. Loại trừ các nhiễu: <code>15</code> là số cạnh, không phải số phần tử $1$ trong ma trận.<br><strong>⑤ Kết luận:</strong> Chọn <code>30</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Kiểm tra bậc đỉnh đầu tiên (tổng bậc $= 2|E|$ chẵn); đồ thị liên thông có chu trình Euler $\\iff$ mọi đỉnh bậc chẵn, có đường đi Euler $\\iff$ có đúng $0$ hoặc $2$ đỉnh bậc lẻ.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 10.3, Adjacency Matrices (Def. 1), trang in 669 (PDF p.690)."
  },
  {
    id: 'fe_exp_24',
    chapter: 10,
    topic: '10.4 Connectivity',
    difficulty: 'medium',
    inspiredBy: 'FE-FA26-521063-Q38',
    question: 'In a strongly connected directed graph with $n \\ge 2$ vertices, how many strongly connected components are there?',
    options: ['$n$', '$2$', '$1$', '$0$'],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 10.4, Strongly Connected Components, trang in 686 (PDF p.707)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>10.4 Connectivity</em> (Chương 10).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>10.4 Connectivity</code> (Chương 10 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Đồ thị có hướng liên thông mạnh nghĩa là mọi cặp đỉnh đều có đường đi hai chiều tới nhau.<br>Toàn bộ đồ thị tạo thành đúng <code>1</code> thành phần liên thông mạnh duy nhất.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>$1$</code>. Loại trừ các nhiễu: $n$ chỉ xảy ra khi không có chu trình có hướng nào.<br><strong>⑤ Kết luận:</strong> Chọn <code>$1$</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Kiểm tra bậc đỉnh đầu tiên (tổng bậc $= 2|E|$ chẵn); đồ thị liên thông có chu trình Euler $\\iff$ mọi đỉnh bậc chẵn, có đường đi Euler $\\iff$ có đúng $0$ hoặc $2$ đỉnh bậc lẻ.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 10.4, Strongly Connected Components, trang in 686 (PDF p.707)."
  },
  {
    id: 'fe_exp_25',
    chapter: 10,
    topic: '10.5 Euler and Hamilton Paths',
    difficulty: 'easy',
    inspiredBy: 'FE-SU26-B5-Q41',
    question: 'For which values of $n \\ge 2$ does the complete graph $K_n$ have an Euler circuit?',
    options: ['All even $n$', 'All $n \\ge 3$', 'Only $n = 3$', 'All odd $n \\ge 3$'],
    answer: 3,
    rosenRef: 'Rosen 7th Ed., Section 10.5, Theorem 1 (Euler Circuits), trang in 696 (PDF p.717)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>10.5 Euler and Hamilton Paths</em> (Chương 10).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>10.5 Euler and Hamilton Paths</code> (Chương 10 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>$K_n$ liên thông và mọi đỉnh đều có bậc $n - 1$.<br>Để mọi đỉnh có bậc chẵn thì $n - 1$ phải chẵn, tức $n$ lẻ ($n \\ge 3$).<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>All odd $n \\ge 3$</code>. Loại trừ các nhiễu: Khi $n$ chẵn, mọi đỉnh đều có bậc lẻ $n - 1$.<br><strong>⑤ Kết luận:</strong> Chọn <code>All odd $n \\ge 3$</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Kiểm tra bậc đỉnh đầu tiên (tổng bậc $= 2|E|$ chẵn); đồ thị liên thông có chu trình Euler $\\iff$ mọi đỉnh bậc chẵn, có đường đi Euler $\\iff$ có đúng $0$ hoặc $2$ đỉnh bậc lẻ.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 10.5, Theorem 1 (Euler Circuits), trang in 696 (PDF p.717)."
  },
  {
    id: 'fe_exp_26',
    chapter: 10,
    topic: '10.6 Shortest-Path Problems',
    difficulty: 'easy',
    inspiredBy: 'FE-FA26-521063-Q42',
    question: 'Dijkstra’s algorithm is guaranteed to find shortest paths in a weighted graph provided that all edge weights are:',
    options: ['Non-negative', 'Distinct', 'Integers', 'Less than 100'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 10.6, Algorithm 1 (Dijkstra\'s Algorithm), trang in 710–712 (PDF p.731–733) — chứng minh cho trọng số dương, tổng quát đúng với mọi trọng số không âm',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>10.6 Shortest-Path Problems</em> (Chương 10).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>10.6 Shortest-Path Problems</code> (Chương 10 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Tính đúng đắn của thuật toán Dijkstra dựa trên giả thiết các trọng số cạnh đều không âm ($w \\ge 0$).<br>Khi có trọng số âm, nhãn của đỉnh đã cố định có thể không còn là ngắn nhất.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>Non-negative</code>. Loại trừ các nhiễu: Trọng số không cần phân biệt hay là số nguyên.<br><strong>⑤ Kết luận:</strong> Chọn <code>Non-negative</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Kiểm tra bậc đỉnh đầu tiên (tổng bậc $= 2|E|$ chẵn); đồ thị liên thông có chu trình Euler $\\iff$ mọi đỉnh bậc chẵn, có đường đi Euler $\\iff$ có đúng $0$ hoặc $2$ đỉnh bậc lẻ.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 10.6, Algorithm 1 (Dijkstra's Algorithm), trang in 710–712 (PDF p.731–733) — chứng minh cho trọng số dương, tổng quát đúng với mọi trọng số không âm."
  },

  // Chapter 11 (4)
  {
    id: 'fe_exp_27',
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    difficulty: 'easy',
    inspiredBy: 'FE-FA26-521063-Q44',
    question: 'How many edges does a tree with $15$ vertices have?',
    options: ['15', '14', '16', '13'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 11.1, Theorem 2 (Tree with n-1 edges), trang in 752 (PDF p.773)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>11.1 Introduction to Trees</em> (Chương 11).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>11.1 Introduction to Trees</code> (Chương 11 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Một cây có $n$ đỉnh luôn có đúng $n - 1$ cạnh.<br>$15 - 1 = 14$ cạnh.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>14</code>. Loại trừ các nhiễu: $15$ cạnh sẽ tạo ít nhất $1$ chu trình.<br><strong>⑤ Kết luận:</strong> Chọn <code>14</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Cây $n$ đỉnh luôn có $n-1$ cạnh; cây $m$-phân đầy đủ thỏa $v = mi + 1$ và $l = (m-1)i + 1$; mã tiền tố không cho phép từ mã này là đầu của từ mã khác.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 11.1, Theorem 2 (Tree with n-1 edges), trang in 752 (PDF p.773)."
  },
  {
    id: 'fe_exp_28',
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    difficulty: 'medium',
    inspiredBy: 'FE-SU26-B5-Q45',
    question: 'In a full binary tree with $8$ internal vertices, how many leaves are there?',
    options: ['7', '8', '9', '16'],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 11.1, Theorem 4 (Full m-ary Trees), trang in 752 (PDF p.773)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>11.1 Introduction to Trees</em> (Chương 11).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>11.1 Introduction to Trees</code> (Chương 11 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Cây $m$-phân đầy đủ có $i$ đỉnh trong thì có $l = (m - 1)i + 1$ lá.<br>Với cây nhị phân đầy đủ ($m = 2$) và $i = 8$: $l = (2 - 1)\\cdot 8 + 1 = 9$ lá.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>9</code>. Loại trừ các nhiễu: <code>16</code> là $2i$, không phải số lá.<br><strong>⑤ Kết luận:</strong> Chọn <code>9</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Cây $n$ đỉnh luôn có $n-1$ cạnh; cây $m$-phân đầy đủ thỏa $v = mi + 1$ và $l = (m-1)i + 1$; mã tiền tố không cho phép từ mã này là đầu của từ mã khác.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 11.1, Theorem 4 (Full m-ary Trees), trang in 752 (PDF p.773)."
  },
  {
    id: 'fe_exp_29',
    chapter: 11,
    topic: '11.3 Tree Traversal',
    difficulty: 'easy',
    inspiredBy: 'FE-FA26-521063-Q48',
    question: 'In which order does postorder traversal visit a rooted tree?',
    options: [
      'Root, then children left-to-right',
      'Left subtree, root, right subtree',
      'Level by level from top to bottom',
      'Children left-to-right, then root'
    ],
    answer: 3,
    rosenRef: 'Rosen 7th Ed., Section 11.3, Algorithm 3 (Postorder Traversal), trang in 777 (PDF p.798)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>11.3 Tree Traversal</em> (Chương 11).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>11.3 Tree Traversal</code> (Chương 11 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Duyệt hậu thứ tự (Postorder) thăm toàn bộ các cây con từ trái sang phải trước, rồi mới thăm gốc sau cùng.<br>Đáp ứng đúng định nghĩa: “Children left-to-right, then root”.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>Children left-to-right, then root</code>. Loại trừ các nhiễu: “Root, then children” là preorder; “Left, root, right” là inorder.<br><strong>⑤ Kết luận:</strong> Chọn <code>Children left-to-right, then root</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Cây $n$ đỉnh luôn có $n-1$ cạnh; cây $m$-phân đầy đủ thỏa $v = mi + 1$ và $l = (m-1)i + 1$; mã tiền tố không cho phép từ mã này là đầu của từ mã khác.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 11.3, Algorithm 3 (Postorder Traversal), trang in 777 (PDF p.798)."
  },
  {
    id: 'fe_exp_30',
    chapter: 11,
    topic: '11.5 Minimum Spanning Trees',
    difficulty: 'easy',
    inspiredBy: 'FE-SU26-B5-Q50',
    question: 'How many edges are in a minimum spanning tree of a connected weighted graph with $11$ vertices and $25$ edges?',
    options: ['10', '11', '24', '14'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 11.5, Minimum Spanning Trees, trang in 796–800 (PDF p.817–821)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>11.5 Minimum Spanning Trees</em> (Chương 11).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>11.5 Minimum Spanning Trees</code> (Chương 11 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Cây khung nhỏ nhất vẫn là một cây khung của đồ thị $n$ đỉnh, nên luôn có đúng $n - 1$ cạnh.<br>$11 - 1 = 10$ cạnh.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>10</code>. Loại trừ các nhiễu: <code>14</code> ($25 - 11$) hay <code>24</code> không phải số cạnh của cây khung.<br><strong>⑤ Kết luận:</strong> Chọn <code>10</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Cây $n$ đỉnh luôn có $n-1$ cạnh; cây $m$-phân đầy đủ thỏa $v = mi + 1$ và $l = (m-1)i + 1$; mã tiền tố không cho phép từ mã này là đầu của từ mã khác.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 11.5, Minimum Spanning Trees, trang in 796–800 (PDF p.817–821)."
  }
];

export const FE_EXPANSION_QUESTIONS = BASE_EXPANSION.map((q) => ({
  ...q,
  stableId: `FE-EXP-${q.id.replace('fe_exp_', '').padStart(2, '0')}`,
  examCode: 'ROSEN-EXP',
  sourceNumber: null,
  sourceImage: null,
  origin: 'self_authored',
  originLabel: 'Tự luyện – biên soạn theo Rosen',
  isCoreBank: false,
  questionType: 'single',
  diagramId: null,
  cropImage: null,
  sourceAnswer: null,
  verifiedAnswer: q.answer,
  answerDiscrepancy: null,
  verificationStatus: 'verified',
  lockOptionOrder: false
}));
