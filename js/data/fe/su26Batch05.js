/**
 * Đề SU26 B5 FE — Lô 5 (Q41–Q50)
 */

export const SU26_BATCH_05_QUESTIONS = [
  {
    id: 'fe_su26_q41',
    stableId: 'FE-SU26-B5-Q41',
    examCode: 'SU26-B5',
    sourceNumber: 41,
    sourceImage: './assets/fe/sources/su26_b5/Q41.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 10,
    topic: '10.5 Euler and Hamilton Paths',
    difficulty: 'easy',
    diagramId: null,
    cropImage: null,
    question:
      'Consider the graph $Q_4$. Choose the correct answer.',
    options: [
      'It has an Euler circuit.',
      'It does not have Euler circuits but it has an Euler path.',
      'It has no Euler paths'
    ],
    sourceAnswer: null,
    verifiedAnswer: 0,
    answer: 0,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 10.5, Theorem 1, trang in 696 (PDF p.717); Section 10.2, Ex. 8 (Q_n), trang in 656 (PDF p.677)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>10.5 Euler and Hamilton Paths</em> (Chương 10).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>10.5 Euler and Hamilton Paths</code> (Chương 10 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Đồ thị siêu lập phương $Q_n$ liên thông và mọi đỉnh đều có bậc $n$.<br>$Q_4$ có $16$ đỉnh, mỗi đỉnh đều có bậc $4$ (chẵn) nên $Q_4$ có chu trình Euler.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>It has an Euler circuit.</code>. Loại trừ các nhiễu: Không có đỉnh bậc lẻ nên loại hai kết luận còn lại.<br><strong>⑤ Kết luận:</strong> Chọn <code>It has an Euler circuit.</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Kiểm tra bậc đỉnh đầu tiên (tổng bậc $= 2|E|$ chẵn); đồ thị liên thông có chu trình Euler $\\iff$ mọi đỉnh bậc chẵn, có đường đi Euler $\\iff$ có đúng $0$ hoặc $2$ đỉnh bậc lẻ.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 10.5, Theorem 1, trang in 696 (PDF p.717); Section 10.2, Ex. 8 (Q_n), trang in 656 (PDF p.677)."
  },
  {
    id: 'fe_su26_q42',
    stableId: 'FE-SU26-B5-Q42',
    examCode: 'SU26-B5',
    sourceNumber: 42,
    sourceImage: './assets/fe/sources/su26_b5/Q42.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 10,
    topic: '10.6 Shortest-Path Problems',
    difficulty: 'medium',
    diagramId: 'fe_su26_q42_dijk',
    cropImage: null,
    question:
      'What is the shortest path from vertex $A$ to vertex $G$ in the given weighted graph?',
    options: [
      'A → D → E → G',
      'A → B → E → G',
      'A → C → F → G',
      'A → D → C → F → G'
    ],
    sourceAnswer: null,
    verifiedAnswer: 0,
    answer: 0,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 10.6, Algorithm 1 (Dijkstra’s Algorithm), trang in 711–712 (PDF p.732–733)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>10.6 Shortest-Path Problems</em> (Chương 10).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>10.6 Shortest-Path Problems</code> (Chương 10 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Đường đi ngắn nhất có tổng trọng số các cạnh nhỏ nhất.<br>Đường đi <code>A → D → E → G</code> có tổng trọng số $1 + 3 + 2 = 6$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>A → D → E → G</code>. Loại trừ các nhiễu: <code>A → B → E → G</code> bằng $2 + 3 + 2 = 7$; <code>A → C → F → G</code> bằng $4 + 5 + 3 = 12$; <code>A → D → C → F → G</code> bằng $1 + 6 + 5 + 3 = 15$.<br><strong>⑤ Kết luận:</strong> Chọn <code>A → D → E → G</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Kiểm tra bậc đỉnh đầu tiên (tổng bậc $= 2|E|$ chẵn); đồ thị liên thông có chu trình Euler $\\iff$ mọi đỉnh bậc chẵn, có đường đi Euler $\\iff$ có đúng $0$ hoặc $2$ đỉnh bậc lẻ.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 10.6, Algorithm 1 (Dijkstra’s Algorithm), trang in 711–712 (PDF p.732–733)."
  },
  {
    id: 'fe_su26_q43',
    stableId: 'FE-SU26-B5-Q43',
    examCode: 'SU26-B5',
    sourceNumber: 43,
    sourceImage: './assets/fe/sources/su26_b5/Q43.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    difficulty: 'easy',
    diagramId: 'fe_su26_q43_tree',
    cropImage: null,
    question:
      'How many ancestors of the vertex $e$?',
    options: [
      '2',
      '3',
      '4',
      '1',
      'None of the other choices is correct'
    ],
    sourceAnswer: null,
    verifiedAnswer: 0,
    answer: 0,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 11.1, Definition 2 (Rooted Trees — Ancestors), trang in 747 (PDF p.768)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>11.1 Introduction to Trees</em> (Chương 11).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>11.1 Introduction to Trees</code> (Chương 11 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Tổ tiên (ancestors) của đỉnh $v$ là các đỉnh nằm trên đường đi duy nhất từ gốc đến $v$, <strong>không tính</strong> chính $v$.<br>Đường đi từ gốc $a$ đến $e$ là $a \\to b \\to e \\implies$ có <code>2</code> tổ tiên là $a$ và $b$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>2</code>. Loại trừ các nhiễu: <code>3</code> là số con của $e$ ($i, n, k$); <code>1</code> chỉ tính cha $b$.<br><strong>⑤ Kết luận:</strong> Chọn <code>2</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Cây $n$ đỉnh luôn có $n-1$ cạnh; cây $m$-phân đầy đủ thỏa $v = mi + 1$ và $l = (m-1)i + 1$; mã tiền tố không cho phép từ mã này là đầu của từ mã khác.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 11.1, Definition 2 (Rooted Trees — Ancestors), trang in 747 (PDF p.768)."
  },
  {
    id: 'fe_su26_q44',
    stableId: 'FE-SU26-B5-Q44',
    examCode: 'SU26-B5',
    sourceNumber: 44,
    sourceImage: './assets/fe/sources/su26_b5/Q44.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    difficulty: 'easy',
    diagramId: 'fe_su26_q44_trees3',
    cropImage: null,
    question:
      'Which graphs are trees?',
    options: [
      '(i)',
      '(ii)',
      '(iii)',
      'All of (i), (ii) and (iii)',
      'None of the other choices is correct'
    ],
    sourceAnswer: null,
    verifiedAnswer: 0,
    answer: 0,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 11.1, Definition 1 (Trees), trang in 746 (PDF p.767)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>11.1 Introduction to Trees</em> (Chương 11).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>11.1 Introduction to Trees</code> (Chương 11 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Cây là đồ thị vô hướng <strong>liên thông</strong> và <strong>không có chu trình</strong>.<br>Hình <code>(i)</code> có $7$ đỉnh, $6$ cạnh, liên thông và không có chu trình nên là cây.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>(i)</code>. Loại trừ các nhiễu: <code>(ii)</code> có cạnh song song tạo chu trình độ dài $2$; <code>(iii)</code> không liên thông (có 2 đỉnh tách rời ở góc dưới-phải).<br><strong>⑤ Kết luận:</strong> Chọn <code>(i)</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Cây $n$ đỉnh luôn có $n-1$ cạnh; cây $m$-phân đầy đủ thỏa $v = mi + 1$ và $l = (m-1)i + 1$; mã tiền tố không cho phép từ mã này là đầu của từ mã khác.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 11.1, Definition 1 (Trees), trang in 746 (PDF p.767)."
  },
  {
    id: 'fe_su26_q45',
    stableId: 'FE-SU26-B5-Q45',
    examCode: 'SU26-B5',
    sourceNumber: 45,
    sourceImage: './assets/fe/sources/su26_b5/Q45.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 11,
    topic: '11.2 Applications of Trees',
    difficulty: 'medium',
    diagramId: null,
    cropImage: null,
    question:
      'To encode a message in which there are $9$ distinct characters $\\{a, b, c, d, e, f, g, h, i\\}$, we want to use a coding scheme where the $8$ characters $a, b, c, d, e, f, g, h$ are encoded as<br><code>a: 000, b: 111, c: 010, d: 011, e: 100, f: 101, g: 110, h: 001</code><br>For this coding scheme to be a prefix code, which of the following strings can be used for the character “i”?',
    options: [
      'None of the other choices is correct',
      '0110001',
      '1100010',
      '11100011'
    ],
    sourceAnswer: null,
    verifiedAnswer: 0,
    answer: 0,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 11.2, Prefix Codes, trang in 763 (PDF p.784)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>11.2 Applications of Trees</em> (Chương 11).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>11.2 Applications of Trees</code> (Chương 11 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Trong mã tiền tố (prefix code), không có từ mã nào được phép là tiền tố (phần đầu) của một từ mã khác.<br>Cả $2^3 = 8$ chuỗi nhị phân độ dài $3$ đều đã được dùng cho $a..h$. Mọi chuỗi dài hơn đều bắt đầu bằng một trong $8$ từ mã này (cụ thể <code>0110001</code> bắt đầu bằng <code>011</code> của $d$, <code>1100010</code> bắt đầu bằng <code>110</code> của $g$, <code>11100011</code> bắt đầu bằng <code>111</code> của $b$).<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>None of the other choices is correct</code>. Loại trừ các nhiễu: Không chuỗi nào dùng được $\\Rightarrow$ <code>None of the other choices is correct</code>.<br><strong>⑤ Kết luận:</strong> Chọn <code>None of the other choices is correct</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Cây $n$ đỉnh luôn có $n-1$ cạnh; cây $m$-phân đầy đủ thỏa $v = mi + 1$ và $l = (m-1)i + 1$; mã tiền tố không cho phép từ mã này là đầu của từ mã khác.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 11.2, Prefix Codes, trang in 763 (PDF p.784)."
  },
  {
    id: 'fe_su26_q46',
    stableId: 'FE-SU26-B5-Q46',
    examCode: 'SU26-B5',
    sourceNumber: 46,
    sourceImage: './assets/fe/sources/su26_b5/Q46.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 11,
    topic: '11.2 Applications of Trees',
    difficulty: 'easy',
    diagramId: null,
    cropImage: null,
    question:
      'There are $5$ coins among which there is a conterfeit coin that is heavier than the others. With a balance scale, how many weighings are needed to determine the conterfeit coin?',
    options: [
      '2',
      '1',
      '3',
      '4',
      'None of the other choices is correct'
    ],
    sourceAnswer: null,
    verifiedAnswer: 0,
    answer: 0,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 11.2, Decision Trees (Counterfeit Coin, Ex. 3 / Fig. 3), trang in 761 (PDF p.782)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>11.2 Applications of Trees</em> (Chương 11).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>11.2 Applications of Trees</code> (Chương 11 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Mỗi lần cân thăng bằng phân nhánh tối đa $3$ trường hợp (trái nặng, phải nặng, bằng nhau), nên cây quyết định cần ít nhất $\\lceil \\log_3 5 \\rceil = 2$ lần cân.<br>Lần 1 đặt 2 đồng lên mỗi đĩa (chừa 1 đồng ngoài). Nếu bằng nhau thì đồng ngoài là giả; nếu lệch thì lấy 2 đồng bên nặng cân 1-1 ở lần 2 để tìm đồng nặng hơn.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>2</code>. Loại trừ các nhiễu: <code>1</code> lần cân chỉ phân biệt được tối đa $3$ đồng.<br><strong>⑤ Kết luận:</strong> Chọn <code>2</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Cây $n$ đỉnh luôn có $n-1$ cạnh; cây $m$-phân đầy đủ thỏa $v = mi + 1$ và $l = (m-1)i + 1$; mã tiền tố không cho phép từ mã này là đầu của từ mã khác.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 11.2, Decision Trees (Counterfeit Coin, Ex. 3 / Fig. 3), trang in 761 (PDF p.782)."
  },
  {
    id: 'fe_su26_q48',
    stableId: 'FE-SU26-B5-Q48',
    examCode: 'SU26-B5',
    sourceNumber: 48,
    sourceImage: './assets/fe/sources/su26_b5/Q48.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 11,
    topic: '11.3 Tree Traversal',
    difficulty: 'medium',
    diagramId: 'fe_su26_q48_preorder',
    cropImage: null,
    question:
      'If using preorder traversal to visit the vertices of the given rooted tree, what is the position of vertex <strong>d</strong>?',
    options: [
      '4th',
      '7th',
      '11th',
      '13th',
      'None of the choices is correct'
    ],
    sourceAnswer: null,
    verifiedAnswer: 3,
    answer: 3,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 11.3, Preorder Traversal (Def. 1 & Ex. 2 / Fig. 4–5), trang in 773–775 (PDF p.794–796)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>11.3 Tree Traversal</em> (Chương 11).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>11.3 Tree Traversal</code> (Chương 11 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Duyệt tiền thứ tự (Preorder) thăm <strong>Gốc trước</strong>, sau đó duyệt lần lượt các cây con từ trái sang phải.<br>Thứ tự thăm: <code>a</code>(1) $\\to$ <code>b</code>(2) $\\to$ <code>e</code>(3) $\\to$ <code>k</code>(4) $\\to$ <code>l</code>(5) $\\to$ <code>m</code>(6) $\\to$ <code>f</code>(7) $\\to$ <code>g</code>(8) $\\to$ <code>n</code>(9) $\\to$ <code>r</code>(10) $\\to$ <code>s</code>(11) $\\to$ <code>c</code>(12) $\\to$ <strong><code>d</code>(13)</strong>.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>13th</code>. Loại trừ các nhiễu: <code>4th</code> là của <code>k</code>, <code>7th</code> là của <code>f</code>, <code>11th</code> là của <code>s</code>.<br><strong>⑤ Kết luận:</strong> Chọn <code>13th</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Cây $n$ đỉnh luôn có $n-1$ cạnh; cây $m$-phân đầy đủ thỏa $v = mi + 1$ và $l = (m-1)i + 1$; mã tiền tố không cho phép từ mã này là đầu của từ mã khác.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 11.3, Preorder Traversal (Def. 1 & Ex. 2 / Fig. 4–5), trang in 773–775 (PDF p.794–796)."
  },
  {
    id: 'fe_su26_q49',
    stableId: 'FE-SU26-B5-Q49',
    examCode: 'SU26-B5',
    sourceNumber: 49,
    sourceImage: './assets/fe/sources/su26_b5/Q49.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 11,
    topic: '11.4 Spanning Trees',
    difficulty: 'easy',
    diagramId: 'fe_su26_q49_span',
    cropImage: null,
    question:
      'How many edges must be removed from the graph to get a spanning tree?',
    options: [
      '9',
      '12',
      '10',
      '11',
      '7',
      'None of the choices is correct'
    ],
    sourceAnswer: null,
    verifiedAnswer: 4,
    answer: 4,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 11.4, Spanning Trees, trang in 785–786 (PDF p.806–807); Section 11.1, Thm. 2, trang in 752 (PDF p.773)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>11.4 Spanning Trees</em> (Chương 11).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>11.4 Spanning Trees</code> (Chương 11 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Một cây khung của đồ thị liên thông $n$ đỉnh luôn có đúng $n - 1$ cạnh.<br>Đồ thị có $n = 14$ đỉnh ($a..n$) và $m = 20$ cạnh. Cây khung cần $14 - 1 = 13$ cạnh, nên số cạnh phải bỏ đi là $20 - 13 = 7$.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>7</code>. Loại trừ các nhiễu: Các số lớn hơn $7$ sẽ làm đồ thị mất tính liên thông.<br><strong>⑤ Kết luận:</strong> Chọn <code>7</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Cây $n$ đỉnh luôn có $n-1$ cạnh; cây $m$-phân đầy đủ thỏa $v = mi + 1$ và $l = (m-1)i + 1$; mã tiền tố không cho phép từ mã này là đầu của từ mã khác.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 11.4, Spanning Trees, trang in 785–786 (PDF p.806–807); Section 11.1, Thm. 2, trang in 752 (PDF p.773)."
  },
  {
    id: 'fe_su26_q50',
    stableId: 'FE-SU26-B5-Q50',
    examCode: 'SU26-B5',
    sourceNumber: 50,
    sourceImage: './assets/fe/sources/su26_b5/Q50.webp',
    origin: 'official',
    originLabel: null,
    isCoreBank: true,
    questionType: 'single',
    chapter: 11,
    topic: '11.5 Minimum Spanning Trees',
    difficulty: 'hard',
    diagramId: 'fe_su26_q50_mst',
    cropImage: null,
    question:
      'If we use the Kruskal algorithm to find a minimum tree, what are the <strong>seventh</strong> and <strong>eighth</strong> edges (in correct order) added?<br>We always assume that an edge is written with two endpoints following the alphabet order (which means we write edge “ad” instead of “da”). We suppose that at each stage, if we have many choices, we will choose in <strong>reverse</strong> dictionary order. For example, if we have to choose between edges ‘bc’, ‘de’, ‘az’, we will choose ‘de’ first.',
    options: [
      'gh, bc',
      'gh, bd',
      'bc, be',
      'bc, fi'
    ],
    sourceAnswer: null,
    verifiedAnswer: 0,
    answer: 0,
    answerDiscrepancy: null,
    verificationStatus: 'verified',
    lockOptionOrder: false,
    rosenRef: 'Rosen 7th Ed., Section 11.5, Algorithm 2 (Kruskal’s Algorithm), trang in 799–800 (PDF p.820–821)',
    explanation:
      "<strong>① Nhận diện dạng bài:</strong> Bài toán thuộc chủ đề <em>11.5 Minimum Spanning Trees</em> (Chương 11).<br><strong>② Kiến thức cần nhớ:</strong> Chủ đề <code>11.5 Minimum Spanning Trees</code> (Chương 11 — Rosen 7th Ed.). Cần nắm vững định nghĩa, điều kiện áp dụng và quy tắc tính trong mục này.<br><strong>③ Giải từng bước:</strong><br>Thuật toán Kruskal chọn lần lượt cạnh trọng số nhỏ nhất không tạo chu trình; khi bằng trọng số thì ưu tiên thứ tự từ điển <strong>ngược</strong>.<br>Cây khung có $9 - 1 = 8$ cạnh, lần lượt được thêm:<br>1. <code>ef</code> (1)<br>2. <code>hi</code> (2)<br>3. <code>ad</code> (2)<br>4. <code>eh</code> (3)<br>5. <code>cf</code> (3)<br>6. <code>bd</code> (3)<br>7. <code>gh</code> (4) — <strong>cạnh thứ 7</strong> (bỏ <code>fi</code>, <code>fh</code> vì tạo chu trình)<br>8. <code>bc</code> (4) — <strong>cạnh thứ 8</strong>.<br><strong>④ Phân tích đáp án:</strong> Giá trị đúng là <code>gh, bc</code>. Loại trừ các nhiễu: <code>fi</code> tạo chu trình <code>f-i-h-e-f</code>; <code>bd</code> là cạnh thứ 6.<br><strong>⑤ Kết luận:</strong> Chọn <code>gh, bc</code>.<br><strong>⑥ Mẹo làm nhanh:</strong> Cây $n$ đỉnh luôn có $n-1$ cạnh; cây $m$-phân đầy đủ thỏa $v = mi + 1$ và $l = (m-1)i + 1$; mã tiền tố không cho phép từ mã này là đầu của từ mã khác.<br><strong>⑦ Nguồn tham khảo:</strong> Rosen 7th Ed., Section 11.5, Algorithm 2 (Kruskal’s Algorithm), trang in 799–800 (PDF p.820–821)."
  }
];

export const SU26_BATCH_05_SLOTS = [
  ...SU26_BATCH_05_QUESTIONS.slice(0, 6).map((q) => ({
    slotNumber: q.sourceNumber,
    sourceKey: q.stableId,
    sourceImage: q.sourceImage,
    sourceAnswer: null,
    status: 'ready',
    questionId: q.id
  })),
  {
    slotNumber: 47,
    sourceKey: 'FE-SU26-B5-Q47',
    sourceImage: './assets/fe/sources/su26_b5/Q47.webp',
    sourceAnswer: null,
    status: 'pending',
    auditStatus: 'AMBIGUOUS',
    label: 'Gây tranh cãi (Ambiguous)',
    chapter: 11,
    topic: '11.3 Tree Traversal',
    reason:
      'Ảnh nguồn SU26 không in khóa đáp án. Rosen 7th Ed. Sec. 11.3 (in 780 / PDF p.801) gọi chuỗi duyệt inorder bỏ ngoặc là “infix expression” → (i), nhưng ngay câu sau định nghĩa “infix form” phải có ngoặc đầy đủ (((x - y) ↑ 2) + (x * (y + 5))) → None of the other choices is correct. Do tồn tại hai cách hiểu hợp lý theo chính giáo trình Rosen, tạm loại khỏi mẫu số điểm.'
  },
  ...SU26_BATCH_05_QUESTIONS.slice(6).map((q) => ({
    slotNumber: q.sourceNumber,
    sourceKey: q.stableId,
    sourceImage: q.sourceImage,
    sourceAnswer: null,
    status: 'ready',
    questionId: q.id
  }))
];
