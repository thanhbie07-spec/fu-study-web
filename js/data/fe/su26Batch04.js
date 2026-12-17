/**
 * Đề SU26 B5 FE — Lô 4 (Q31–Q40)
 */

export const SU26_BATCH_04_QUESTIONS = [
  {
    id: 'fe_su26_q31',
    stableId: 'FE-SU26-B5-Q31',
    examCode: 'SU26-B5',
    sourceNumber: 31,
    sourceImage: './assets/fe/sources/su26_b5/Q31.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 6,
    topic: '6.1 The Basics of Counting',
    difficulty: 'easy',
    diagramId: null,
    cropImage: null,
    question:
      'How many positive integers not exceeding $200$ are divisible by $2$ or $3$?',
    options: [
      '133',
      '135',
      '153',
      'None of the other choices is correct',
      '166'
    ],
    sourceAnswer: null,
    verifiedAnswer: 0,
    answer: 0,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 6.1, The Subtraction Rule (Ex. 18), trang in 393 (PDF p.414)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>6.1 The Basics of Counting</em> (Chương 6).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>6.1 The Basics of Counting</code> (Chương 6 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Nguyên lý bù trừ cho hai tập: $|A \\cup B| = |A| + |B| - |A \\cap B|$.<br>$\\lfloor 200/2 \\rfloor + \\lfloor 200/3 \\rfloor - \\lfloor 200/6 \\rfloor = 100 + 66 - 33 = 133$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>133</code>. Loại trừ các nhiễu: <code>166</code> quên trừ bội của $6$ ($100 + 66$).<br><strong>⑤ Kết luận:</strong> Chọn <code>133</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Phân biệt có thứ tự (chỉnh hợp $P(n,r)$) và không thứ tự (tổ hợp $C(n,r)$); với “hoặc”, áp dụng ngay nguyên lý bù trừ $|A \\cup B| = |A| + |B| - |A \\cap B|$.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 6.1, The Subtraction Rule (Ex. 18), trang in 393 (PDF p.414)."
  },
  {
    id: 'fe_su26_q32',
    stableId: 'FE-SU26-B5-Q32',
    examCode: 'SU26-B5',
    sourceNumber: 32,
    sourceImage: './assets/fe/sources/su26_b5/Q32.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 8,
    topic: '8.1 Applications of Recurrence Relations',
    difficulty: 'medium',
    diagramId: null,
    cropImage: null,
    question:
      'Suppose that the number of ways to solve an $n$-piece puzzle satisfies the recurrence relation<br>$$f_n = f_{n-2} + n f_{n-3}$$<br>with the initial conditions<br>$$f_1 = 1,\\ f_2 = 2,\\ f_3 = 3.$$<br>How many ways are there to solve a $6$-piece puzzle of this kind?',
    options: [
      '15',
      '18',
      '21',
      '24',
      'None of the other choices is correct'
    ],
    sourceAnswer: null,
    verifiedAnswer: 3,
    answer: 3,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 8.1, Applications of Recurrence Relations, trang in 502–504 (PDF p.523–525)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>8.1 Applications of Recurrence Relations</em> (Chương 8).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>8.1 Applications of Recurrence Relations</code> (Chương 8 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Thay lần lượt $n = 4, 5, 6$ vào hệ thức truy hồi.<br><br>1. $f_4 = f_2 + 4 f_1 = 2 + 4(1) = 6$.<br>2. $f_5 = f_3 + 5 f_2 = 3 + 5(2) = 13$.<br>3. $f_6 = f_4 + 6 f_3 = 6 + 6(3) = 24$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>24</code>. Loại trừ các nhiễu: Các giá trị khác tính sai hệ số $n$ hoặc cộng nhầm chỉ số.<br><strong>⑤ Kết luận:</strong> Chọn <code>24</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với hệ thức tuyến tính, tính tuần tự từng bước $f_k$; với Master Theorem $f(n)=af(n/b)+cn^d$, so sánh trực tiếp $a$ với $b^d$.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 8.1, Applications of Recurrence Relations, trang in 502–504 (PDF p.523–525)."
  },
  {
    id: 'fe_su26_q33',
    stableId: 'FE-SU26-B5-Q33',
    examCode: 'SU26-B5',
    sourceNumber: 33,
    sourceImage: './assets/fe/sources/su26_b5/Q33.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 8,
    topic: '8.3 Divide-and-Conquer Algorithms and Recurrence Relations',
    difficulty: 'medium',
    diagramId: null,
    cropImage: null,
    question:
      'Suppose that<br>$$f(n) = f(n/5) + 2n^3 \\quad \\text{when } n \\text{ is a positive integer divisible by } 5.$$<br>Give the best big-O estimate for $f(n)$ if $f$ is an increasing function.<br>(i) $O(n^5)$<br>(ii) $O(n^3)$<br>(iii) $O(n^3 \\log n)$<br>(iv) $O(n^{\\log_2 5})$<br>(v) $O(n^{\\log_2 3})$',
    options: [
      '(i)',
      '(ii)',
      '(iii)',
      '(iv)',
      '(v)'
    ],
    sourceAnswer: null,
    verifiedAnswer: 1,
    answer: 1,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 8.3, Theorem 2 (Master Theorem), trang in 534 (PDF p.555)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>8.3 Divide-and-Conquer Algorithms and Recurrence Relations</em> (Chương 8).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>8.3 Divide-and-Conquer Algorithms and Recurrence Relations</code> (Chương 8 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Định lý Master cho $f(n) = a f(n/b) + c n^d$: nếu $a < b^d$ thì $f(n) = O(n^d)$.<br>Ở đây $a = 1, b = 5, d = 3$. Vì $a = 1 < 5^3 = 125$, nên $f(n)$ là $O(n^3)$, tức <code>(ii)</code>.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>(ii)</code>. Loại trừ các nhiễu: <code>(iii)</code> ($O(n^3 \\log n)$) chỉ xảy ra khi $a = b^d$.<br><strong>⑤ Kết luận:</strong> Chọn <code>(ii)</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Với hệ thức tuyến tính, tính tuần tự từng bước $f_k$; với Master Theorem $f(n)=af(n/b)+cn^d$, so sánh trực tiếp $a$ với $b^d$.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 8.3, Theorem 2 (Master Theorem), trang in 534 (PDF p.555)."
  },
  {
    id: 'fe_su26_q34',
    stableId: 'FE-SU26-B5-Q34',
    examCode: 'SU26-B5',
    sourceNumber: 34,
    sourceImage: './assets/fe/sources/su26_b5/Q34.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 10,
    topic: '10.2 Graph Terminology and Special Types of Graphs',
    difficulty: 'easy',
    diagramId: null,
    cropImage: null,
    question:
      'For $n = 4$, which of the following special graphs is bipartite?',
    options: [
      '$W_n$',
      '$C_n$',
      '$K_n$',
      'None of the other choices is correct'
    ],
    sourceAnswer: null,
    verifiedAnswer: 1,
    answer: 1,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 10.2, Bipartite Graphs (Ex. 9–11 & Thm. 4), trang in 657–659 (PDF p.678–680)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>10.2 Graph Terminology and Special Types of Graphs</em> (Chương 10).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>10.2 Graph Terminology and Special Types of Graphs</code> (Chương 10 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Đồ thị là hai phía (bipartite) khi và chỉ khi không chứa chu trình độ dài lẻ.<br>Với $n = 4$, chu trình $C_4$ có độ dài chẵn ($4$) nên là đồ thị hai phía.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>$C_n$</code>. Loại trừ các nhiễu: $W_4$ và $K_4$ đều chứa tam giác ($C_3$) nên không phải đồ thị hai phía.<br><strong>⑤ Kết luận:</strong> Chọn <code>$C_n$</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Kiểm tra bậc đỉnh đầu tiên (tổng bậc $= 2|E|$ chẵn); đồ thị liên thông có chu trình Euler $\\iff$ mọi đỉnh bậc chẵn, có đường đi Euler $\\iff$ có đúng $0$ hoặc $2$ đỉnh bậc lẻ.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 10.2, Bipartite Graphs (Ex. 9–11 & Thm. 4), trang in 657–659 (PDF p.678–680)."
  },
  {
    id: 'fe_su26_q35',
    stableId: 'FE-SU26-B5-Q35',
    examCode: 'SU26-B5',
    sourceNumber: 35,
    sourceImage: './assets/fe/sources/su26_b5/Q35.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 10,
    topic: '10.2 Graph Terminology and Special Types of Graphs',
    difficulty: 'medium',
    diagramId: 'fe_su26_q35_digraph',
    cropImage: null,
    question:
      'Find the in-degree and out-degree of vertex $e$ in the following directed graph.',
    options: [
      '2;2',
      '3;2',
      '2;3',
      '3;3'
    ],
    sourceAnswer: null,
    verifiedAnswer: 3,
    answer: 3,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 10.2, Definition 4 (In-Degree and Out-Degree), trang in 654 (PDF p.675)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>10.2 Graph Terminology and Special Types of Graphs</em> (Chương 10).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>10.2 Graph Terminology and Special Types of Graphs</code> (Chương 10 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Mỗi khuyên (self-loop) tại đỉnh $e$ đóng góp $+1$ vào cả bậc vào $\\deg^-(e)$ và bậc ra $\\deg^+(e)$.<br><br>1. Cung đi vào $e$: $(a, e)$, $(d, e)$, và khuyên $(e, e) \\implies \\deg^-(e) = 3$.<br>2. Cung đi ra từ $e$: $(e, a)$, $(e, d)$, và khuyên $(e, e) \\implies \\deg^+(e) = 3$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>3;3</code>. Loại trừ các nhiễu: <code>2;2</code> quên đếm khuyên tại $e$.<br><strong>⑤ Kết luận:</strong> Chọn <code>3;3</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Kiểm tra bậc đỉnh đầu tiên (tổng bậc $= 2|E|$ chẵn); đồ thị liên thông có chu trình Euler $\\iff$ mọi đỉnh bậc chẵn, có đường đi Euler $\\iff$ có đúng $0$ hoặc $2$ đỉnh bậc lẻ.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 10.2, Definition 4 (In-Degree and Out-Degree), trang in 654 (PDF p.675)."
  },
  {
    id: 'fe_su26_q36',
    stableId: 'FE-SU26-B5-Q36',
    examCode: 'SU26-B5',
    sourceNumber: 36,
    sourceImage: './assets/fe/sources/su26_b5/Q36.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 10,
    topic: '10.3 Representing Graphs and Graph Isomorphism',
    difficulty: 'medium',
    diagramId: null,
    cropImage: null,
    question:
      'How many $0$s are there in the adjacency matrix of the graph $K_{m,n}$?<br>(i) $mn$<br>(ii) $2mn$<br>(iii) $m^2 + n^2$<br>(iv) $m^2 + n^2 + mn$',
    options: [
      '(i)',
      '(ii)',
      '(iii)',
      '(iv)'
    ],
    sourceAnswer: null,
    verifiedAnswer: 2,
    answer: 2,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 10.3, Adjacency Matrices, trang in 670–671 (PDF p.691–692)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>10.3 Representing Graphs and Graph Isomorphism</em> (Chương 10).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>10.3 Representing Graphs and Graph Isomorphism</code> (Chương 10 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Ma trận kề của $K_{m,n}$ có kích thước $(m+n) \\times (m+n)$ với $2mn$ số $1$ ứng với $mn$ cạnh.<br>Số lượng số $0$ bằng $(m + n)^2 - 2mn = m^2 + n^2$, khớp với <code>(iii)</code>.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>(iii)</code>. Loại trừ các nhiễu: <code>(ii)</code> ($2mn$) là số lượng số $1$.<br><strong>⑤ Kết luận:</strong> Chọn <code>(iii)</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Kiểm tra bậc đỉnh đầu tiên (tổng bậc $= 2|E|$ chẵn); đồ thị liên thông có chu trình Euler $\\iff$ mọi đỉnh bậc chẵn, có đường đi Euler $\\iff$ có đúng $0$ hoặc $2$ đỉnh bậc lẻ.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 10.3, Adjacency Matrices, trang in 670–671 (PDF p.691–692)."
  },
  {
    id: 'fe_su26_q37',
    stableId: 'FE-SU26-B5-Q37',
    examCode: 'SU26-B5',
    sourceNumber: 37,
    sourceImage: './assets/fe/sources/su26_b5/Q37.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 10,
    topic: '10.3 Representing Graphs and Graph Isomorphism',
    difficulty: 'easy',
    diagramId: 'fe_su26_q37_inc',
    cropImage: null,
    question:
      'Let $M$ be the incidence matrix of the given graph with the rows indexed by $v_1, v_2, v_3, v_4$, and the columns indexed by $e_1, e_2, e_3, e_4, e_5$. What is the sum of the entries in the fourth row of $M$?',
    options: [
      '3',
      '1',
      '2',
      '0'
    ],
    sourceAnswer: null,
    verifiedAnswer: 0,
    answer: 0,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 10.3, Incidence Matrices (Ex. 6–7), trang in 671 (PDF p.692)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>10.3 Representing Graphs and Graph Isomorphism</em> (Chương 10).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>10.3 Representing Graphs and Graph Isomorphism</code> (Chương 10 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Trong ma trận liên thuộc (incidence matrix), tổng các phần tử trên hàng $v_i$ bằng bậc của đỉnh $v_i$.<br>Hàng thứ 4 ứng với đỉnh $v_4$, liên thuộc với $3$ cạnh là $e_2, e_3, e_5$ (hàng $v_4$ là $[0, 1, 1, 0, 1]$), nên tổng bằng <code>3</code>.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>3</code>. Loại trừ các nhiễu: <code>2</code> là bậc của $v_2$ và $v_3$.<br><strong>⑤ Kết luận:</strong> Chọn <code>3</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Kiểm tra bậc đỉnh đầu tiên (tổng bậc $= 2|E|$ chẵn); đồ thị liên thông có chu trình Euler $\\iff$ mọi đỉnh bậc chẵn, có đường đi Euler $\\iff$ có đúng $0$ hoặc $2$ đỉnh bậc lẻ.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 10.3, Incidence Matrices (Ex. 6–7), trang in 671 (PDF p.692)."
  },
  {
    id: 'fe_su26_q38',
    stableId: 'FE-SU26-B5-Q38',
    examCode: 'SU26-B5',
    sourceNumber: 38,
    sourceImage: './assets/fe/sources/su26_b5/Q38.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 10,
    topic: '10.4 Connectivity',
    difficulty: 'medium',
    diagramId: null,
    cropImage: null,
    question:
      'Let $u, v$ be two vertices on different sides of the bipartite graph $K_{2,2}$. How many paths of length $3$ from $u$ to $v$?',
    options: [
      '4',
      '2',
      '0',
      '8',
      'None of the other choices is correct'
    ],
    sourceAnswer: null,
    verifiedAnswer: 0,
    answer: 0,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 10.4, Counting Paths Between Vertices (Thm. 2), trang in 688–689 (PDF p.709–710)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>10.4 Connectivity</em> (Chương 10).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>10.4 Connectivity</code> (Chương 10 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Từ $u$ có $2$ cách đi sang phía bên kia của $K_{2,2}$, tiếp theo có $2$ cách quay lại phía chứa $u$, và cuối cùng có $1$ cách đi tới $v \\implies 2 \\times 2 \\times 1 = 4$ đường đi (walk) độ dài $3$ (cũng chính là phần tử $(u,v)$ trong $A^3$).<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>4</code>. Loại trừ các nhiễu: <code>2</code> là số bước ở một lượt hoặc nhầm với số đỉnh mỗi phía; còn đường đi đơn (simple path) độ dài $3$ từ $u$ đến $v$ chỉ có $1$ đường duy nhất.<br><strong>⑤ Kết luận:</strong> Chọn <code>4</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Kiểm tra bậc đỉnh đầu tiên (tổng bậc $= 2|E|$ chẵn); đồ thị liên thông có chu trình Euler $\\iff$ mọi đỉnh bậc chẵn, có đường đi Euler $\\iff$ có đúng $0$ hoặc $2$ đỉnh bậc lẻ.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 10.4, Counting Paths Between Vertices (Thm. 2), trang in 688–689 (PDF p.709–710)."
  },
  {
    id: 'fe_su26_q39',
    stableId: 'FE-SU26-B5-Q39',
    examCode: 'SU26-B5',
    sourceNumber: 39,
    sourceImage: './assets/fe/sources/su26_b5/Q39.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 10,
    topic: '10.4 Connectivity',
    difficulty: 'medium',
    diagramId: 'fe_su26_q39_scc',
    cropImage: null,
    question:
      'How many vertices in the strongly connected component containing $A$?',
    options: [
      '4',
      '3',
      '2',
      '1',
      'None of the other choices is correct'
    ],
    sourceAnswer: null,
    verifiedAnswer: 1,
    answer: 1,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 10.4, Connectedness in Directed Graphs (Def. 4–5 & SCC), trang in 686 (PDF p.707)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>10.4 Connectivity</em> (Chương 10).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>10.4 Connectivity</code> (Chương 10 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Thành phần liên thông mạnh (SCC) chứa $A$ gồm tất cả các đỉnh có đường đi có hướng qua lại hai chiều với $A$.<br>Gọi $v_4$ là đỉnh dưới-trái và $v_5$ là đỉnh dưới-giữa. Có chu trình có hướng $A \\to v_5 \\to v_4 \\to A$ nên 3 đỉnh $\\{A, v_4, v_5\\}$ đi tới nhau được. Các cạnh nối sang 3 đỉnh còn lại đều chỉ đi một chiều ra ngoài nên không quay lại được $A$. Vậy SCC chứa $A$ có <code>3</code> đỉnh.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>3</code>. Loại trừ các nhiễu: <code>1</code> sai vì bỏ sót chu trình $A \\to v_5 \\to v_4 \\to A$.<br><strong>⑤ Kết luận:</strong> Chọn <code>3</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Kiểm tra bậc đỉnh đầu tiên (tổng bậc $= 2|E|$ chẵn); đồ thị liên thông có chu trình Euler $\\iff$ mọi đỉnh bậc chẵn, có đường đi Euler $\\iff$ có đúng $0$ hoặc $2$ đỉnh bậc lẻ.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 10.4, Connectedness in Directed Graphs (Def. 4–5 & SCC), trang in 686 (PDF p.707)."
  },
  {
    id: 'fe_su26_q40',
    stableId: 'FE-SU26-B5-Q40',
    examCode: 'SU26-B5',
    sourceNumber: 40,
    sourceImage: './assets/fe/sources/su26_b5/Q40.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 10,
    topic: '10.5 Euler and Hamilton Paths',
    difficulty: 'medium',
    diagramId: 'fe_su26_q40_euler4',
    cropImage: null,
    question:
      'Given $4$ graphs. How many graphs that have Euler circuits?',
    options: [
      '2',
      '3',
      '4',
      '1',
      '0'
    ],
    sourceAnswer: null,
    verifiedAnswer: 0,
    answer: 0,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 10.5, Theorem 1 (Euler Circuits), trang in 696 (PDF p.717)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>10.5 Euler and Hamilton Paths</em> (Chương 10).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>10.5 Euler and Hamilton Paths</code> (Chương 10 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Đa đồ thị liên thông có chu trình Euler khi và chỉ khi <strong>mọi đỉnh đều có bậc chẵn</strong>.<br><br>1. $G_1$ (trên-trái): 6 đỉnh có bậc $(2, 2, 2, 2, 2, 4)$ đều chẵn $\\Rightarrow$ <strong>Có</strong>.<br>2. $G_2$ (trên-phải): có 2 đỉnh bậc $3$ (lẻ) $\\Rightarrow$ Không.<br>3. $G_3$ (dưới-trái): có 2 đỉnh bậc $3$ (lẻ) $\\Rightarrow$ Không.<br>4. $G_4$ (dưới-phải): 6 đỉnh đỏ có bậc $(2, 2, 2, 2, 4, 4)$ đều chẵn $\\Rightarrow$ <strong>Có</strong>.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>2</code>. Loại trừ các nhiễu: Có đúng <code>2</code> đồ thị ($G_1$ và $G_4$) có chu trình Euler.<br><strong>⑤ Kết luận:</strong> Chọn <code>2</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Kiểm tra bậc đỉnh đầu tiên (tổng bậc $= 2|E|$ chẵn); đồ thị liên thông có chu trình Euler $\\iff$ mọi đỉnh bậc chẵn, có đường đi Euler $\\iff$ có đúng $0$ hoặc $2$ đỉnh bậc lẻ.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 10.5, Theorem 1 (Euler Circuits), trang in 696 (PDF p.717)."
  }
];

export const SU26_BATCH_04_SLOTS = SU26_BATCH_04_QUESTIONS.map((q) => ({
  slotNumber: q.sourceNumber,
  sourceKey: q.stableId,
  sourceImage: q.sourceImage,
  sourceAnswer: null,
  status: 'ready',
  questionId: q.id
}));
