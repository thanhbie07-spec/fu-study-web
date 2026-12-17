/**
 * 34 câu hỏi đã kiểm duyệt và chuẩn hóa từ Web_on_thi/index.html.
 * Sử dụng ID ổn định dạng 'idx_*' để không xung đột với ID 1..45 của bộ FUFLEX.
 */

export const EXPANDED_QUESTIONS = [
  {
    id: 'idx_1',
    stableId: 'idx:1',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    question: 'How many leaves in a full binary tree with $61$ vertices?',
    options: ['None of the other choices is correct', '61', '60', '30', '31'],
    answer: 4,
    explanation:
      'Theo Định lý 4 (Mục 11.1, Rosen): Một cây $m$-phân đầy đủ có $n$ đỉnh thì số lá là $l = \\frac{(m - 1)n + 1}{m}$. Với cây nhị phân đầy đủ ($m = 2$) và $n = 61$: $l = \\frac{61 + 1}{2} = 31$ lá.'
  },
  {
    id: 'idx_2',
    stableId: 'idx:2',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 10,
    topic: '10.3 Representations & Isomorphism',
    question:
      'Let $G$ be an undirected graph of four vertices $A, B, C, D$ with the incidence matrix:<div class="matrix-scroll"><pre class="matrix-pre">[ 1  0  1  1  0  0 ]\n[ 1  1  1  0  0  1 ]\n[ 0  1  0  1  0  0 ]\n[ 0  0  0  0  1  0 ]</pre></div>Which of the following statements is true?',
    options: ['G is a multigraph.', 'G is a simple graph.', 'G has loops.', 'G has no multiple edges.'],
    answer: 2,
    explanation:
      'Trong ma trận liên thuộc của đồ thị vô hướng, mỗi cột ứng với $1$ cạnh. Cột $5$ và cột $6$ chỉ có đúng một phần tử bằng $1$ (tương ứng khuyên tại $D$ và $B$), nên $G$ có khuyên (loops). Theo Rosen (Table 1, Mục 10.1), multigraph không cho phép có khuyên (đồ thị có khuyên là pseudograph), và cột $1, 3$ là cạnh bội giữa $A$ và $B$.'
  },
  {
    id: 'idx_4',
    stableId: 'idx:4',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 11,
    topic: '11.3 Tree Traversal',
    diagramId: 'idx_preorder_tree_d',
    question: 'If using preorder traversal to visit the vertices of the given rooted tree, what is the position of vertex $d$?',
    options: ['4th', '11th', '13th', 'None of the other choices is correct', '7th'],
    answer: 3,
    explanation:
      'Duyệt tiền thứ tự (Preorder: Gốc $\\to$ Cây con trái sang phải): $1:a, 2:b, 3:e, 4:k, 5:l, 6:f, 7:m, 8:g, 9:c, 10:d$. Đỉnh $d$ ở vị trí thứ $10$, nên đáp án là None of the other choices is correct.'
  },
  {
    id: 'idx_5',
    stableId: 'idx:5',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    question:
      'Find all bipartite graphs in the list: $K_4, W_4, C_4, K_{3,4}$<br>(i) $K_4, W_4$ &nbsp;&nbsp; (ii) $W_4, C_4$ &nbsp;&nbsp; (iii) $C_4, K_{3,4}$',
    options: ['(ii)', '(iii)', 'None of the other choices is correct', '(i)'],
    answer: 1,
    explanation:
      'Một đơn đồ thị là hai phía khi và chỉ khi không chứa chu trình độ dài lẻ. $K_4$ và $W_4$ chứa tam giác $C_3$ nên không hai phía; $C_4$ và $K_{3,4}$ đều hai phía. Chọn (iii).'
  },
  {
    id: 'idx_6',
    stableId: 'idx:6',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 11,
    topic: '11.2 Applications of Trees',
    question:
      'To encode a message consisting of only the letters $\\{a, b, i, n, s, t\\}$, we want to use the prefix coding scheme:<br><strong>a: 10, b: 01, i: 001, n: 110, s: 1111, t: (to be determined)</strong><br>Which of the following bit strings could be used to encode the letter $t$?',
    options: ['1', '111', '0001', 'None of the other choices is correct', '100'],
    answer: 2,
    explanation:
      'Mã tiền tố không cho phép từ mã nào là phần đầu của từ mã khác. Loại <code>1</code> (tiền tố của 10), <code>111</code> (tiền tố của 1111), <code>100</code> (chứa tiền tố 10). Chuỗi <code>0001</code> hợp lệ.'
  },
  {
    id: 'idx_7',
    stableId: 'idx:7',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 10,
    topic: '10.4 Connectivity',
    diagramId: 'idx_cut_vertices_graph',
    question: 'How many cut vertices (articulation points) does the given connected graph have?',
    options: ['5', '2', '4', '3', '6'],
    answer: 1,
    explanation:
      'Xóa đỉnh $C$ hoặc đỉnh $D$ sẽ làm đồ thị tách thành $2$ thành phần liên thông; xóa $A, B, E, F$ đồ thị vẫn liên thông. Vậy có $2$ đỉnh cắt.'
  },
  {
    id: 'idx_8',
    stableId: 'idx:8',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 10,
    topic: '10.5 Euler & Hamilton Paths',
    question:
      'Which of the following propositions is TRUE:<br>(i) If $Q_3$ has a Hamilton path, then $K_5$ has an Euler path.<br>(ii) If $K_{3,3}$ has an Euler path, then $W_5$ has an Euler path.',
    options: ['None of the other choices', '(i) only', 'Both (i) and (ii)', '(ii) only'],
    answer: 2,
    explanation:
      '(i): $Q_3$ có đường đi Hamilton (Đúng) và $K_5$ có mọi đỉnh bậc $4$ chẵn nên có chu trình/đường đi Euler (Đúng) $\\Rightarrow$ Đúng.<br>(ii): $K_{3,3}$ có $6$ đỉnh bậc lẻ nên không có đường đi Euler (giả thiết Sai) $\\Rightarrow$ phép kéo theo luôn Đúng. Vậy cả (i) và (ii) đều đúng.'
  },
  {
    id: 'idx_9',
    stableId: 'idx:9',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    question:
      'Given a simple graph with $5$ vertices. The degrees of $4$ vertices are $1, 3, 3, 4$. Which of the following numbers could be the degree of the fifth vertex?',
    options: ['1 and 3', '3', '1', 'None of the other choices is correct', '2', '5'],
    answer: 1,
    explanation:
      'Tổng bậc $1+3+3+4+d$ chẵn $\\Rightarrow d$ lẻ và $d \\le 4 \\Rightarrow d \\in \\{1, 3\\}$. Thử Havel–Hakimi: $(4,3,3,1,1) \\to (2,2,0,0) \\to (1,-1,0)$ (loại); $(4,3,3,3,1) \\to (2,2,2,0) \\to (1,1,0) \\to (0,0)$ (hợp lệ). Vậy $d = 3$.'
  },
  {
    id: 'idx_10',
    stableId: 'idx:10',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 10,
    topic: '10.3 Representations & Isomorphism',
    question: 'How many non-isomorphic simple graphs are there with $5$ vertices and $3$ edges?',
    options: ['1', '2', 'None of the other choices is correct', '4', '3'],
    answer: 3,
    explanation:
      'Các dãy bậc hợp lệ: $(2,2,2,0,0)$, $(3,1,1,1,0)$, $(2,2,1,1,0)$, $(2,1,1,1,1)$. Tổng cộng có $4$ đồ thị không đẳng cấu.'
  },
  {
    id: 'idx_11',
    stableId: 'idx:11',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 11,
    topic: '11.4 Spanning Trees',
    question:
      'What is the height of the spanning tree obtained from the complete bipartite graph $K_{4,5}$ by depth-first search, starting at a vertex of degree $4$?',
    options: ['4', 'None of the other choices', '5', '6', '3'],
    answer: 1,
    explanation:
      'Đỉnh bậc $4$ nằm trong tập có $5$ đỉnh. DFS đi luân phiên giữa tập $5$ đỉnh và tập $4$ đỉnh qua tất cả $9$ đỉnh, tạo đường đi dài $8$ cạnh. Chiều cao là $8$ $\\Rightarrow$ None of the other choices.'
  },
  {
    id: 'idx_12',
    stableId: 'idx:12',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 11,
    topic: '11.2 Applications of Trees',
    question:
      'Use Huffman coding to encode these symbols with given frequencies: <strong>A: 0.25, B: 0.15, C: 0.30, D: 0.20, E: 0.10</strong>. What is the average number of bits required to encode a character?',
    options: ['2.20', '2.05', '2.25', '2.10', '1.95'],
    answer: 2,
    explanation:
      'Gộp $E(0.10)+B(0.15)=0.25$; $D(0.20)+A(0.25)=0.45$; $EB(0.25)+C(0.30)=0.55$; $0.45+0.55=1.00$. Độ dài: $A,D,C=2$; $B,E=3$. Trung bình $= 0.25(2)+0.20(2)+0.30(2)+0.15(3)+0.10(3) = 2.25$.'
  },
  {
    id: 'idx_13',
    stableId: 'idx:13',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 11,
    topic: '11.5 Minimum Spanning Trees',
    diagramId: 'idx_prim_mst_ac',
    question:
      "Use Prim's algorithm to find the minimum spanning tree for the given weighted graph with the first edge $\\{A, C\\}$. Assume that the vertices are ordered alphabetically.",
    options: [
      '$\\{A,C\\}, \\{D,F\\}, \\{B,E\\}, \\{A,D\\}, \\{A,B\\}, \\{F,G\\}$',
      '$\\{A,C\\}, \\{A,B\\}, \\{B,E\\}, \\{A,D\\}, \\{D,F\\}, \\{F,G\\}$',
      '$\\{A,C\\}, \\{A,D\\}, \\{A,B\\}, \\{B,E\\}, \\{D,F\\}, \\{F,G\\}$',
      '$\\{A,C\\}, \\{B,E\\}, \\{A,D\\}, \\{A,B\\}, \\{D,F\\}, \\{F,G\\}$'
    ],
    answer: 1,
    explanation:
      'Bắt đầu từ $\\{A, C\\}$ (2). Cạnh nhỏ nhất nối ra ngoài là trọng số $2$: chọn $\\{A, B\\}$ theo thứ tự chữ cái. Tiếp theo chọn $\\{B, E\\}(1)$, $\\{A, D\\}(2)$, $\\{D, F\\}(1)$, $\\{F, G\\}(2)$.'
  },
  {
    id: 'idx_14',
    stableId: 'idx:14',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 10,
    topic: '10.4 Connectivity',
    diagramId: 'idx_scc_directed',
    question: 'How many strongly connected components does this directed graph have?',
    options: ['4', '1', '2', '3'],
    answer: 3,
    explanation:
      'Có $3$ thành phần liên thông mạnh: $\\{a, d, e\\}$ (vì $a \\leftrightarrow e$ và $e \\leftrightarrow d$), $\\{b\\}$, và $\\{c\\}$.'
  },
  {
    id: 'idx_16',
    stableId: 'idx:16',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    question:
      'Which type of graph model is best suited to represent a road network with one-way streets where multiple lanes between the same two intersections are represented as distinct edges, and no road loops back to the same intersection?',
    options: ['Simple directed graph', 'Directed multigraph', 'Pseudograph', 'Simple undirected graph'],
    answer: 1,
    explanation:
      'Đường một chiều cần cạnh có hướng, nhiều làn đường giữa $2$ giao lộ cần cạnh bội, và không có khuyên $\\Rightarrow$ Directed multigraph.'
  },
  {
    id: 'idx_17',
    stableId: 'idx:17',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    question: 'In a Niche Overlap Graph used in ecology to model competition between species, what do the vertices and edges represent?',
    options: [
      'Vertices are food sources; edges connect shared predators',
      'Vertices are species; an undirected edge connects two species if they compete for a food source',
      'Vertices are species; a directed edge from $u$ to $v$ means $u$ eats $v$',
      'Vertices are habitats; edges represent migration paths'
    ],
    answer: 1,
    explanation:
      'Theo Mục 10.1 (Rosen), đồ thị chồng lấn ổ sinh thái là đồ thị vô hướng có đỉnh là các loài và cạnh nối hai loài cạnh tranh cùng nguồn thức ăn.'
  },
  {
    id: 'idx_18',
    stableId: 'idx:18',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    question: 'How many edges does a $5$-regular simple graph with $12$ vertices have?',
    options: ['60', '30', '24', '17', '36'],
    answer: 1,
    explanation: 'Áp dụng định lý bắt tay: $2|E| = 12 \\times 5 = 60 \\Rightarrow |E| = 30$.'
  },
  {
    id: 'idx_19',
    stableId: 'idx:19',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    question: 'How many vertices and edges does the $n$-dimensional hypercube graph $Q_4$ have?',
    options: [
      '$16$ vertices and $32$ edges',
      '$8$ vertices and $12$ edges',
      '$16$ vertices and $64$ edges',
      '$32$ vertices and $80$ edges'
    ],
    answer: 0,
    explanation: '$Q_4$ có $2^4 = 16$ đỉnh và $4 \\cdot 2^{4-1} = 32$ cạnh.'
  },
  {
    id: 'idx_20',
    stableId: 'idx:20',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    question: 'How many edges are there in the wheel graph $W_7$?',
    options: ['7', '8', '14', '16', '21'],
    answer: 2,
    explanation: '$W_n$ có $2n$ cạnh ($n$ cạnh vành ngoài và $n$ cạnh nối tâm). Với $n=7$: $2 \\times 7 = 14$ cạnh.'
  },
  {
    id: 'idx_21',
    stableId: 'idx:21',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    question:
      'In a directed graph $G$ with $6$ vertices, the in-degrees of the vertices are $1, 2, 2, 3, 0$, and $x$. If the sum of out-degrees of all vertices is $11$, what is the value of $x$?',
    options: ['2', '3', '4', '1', '0'],
    answer: 1,
    explanation: 'Tổng bán bậc vào bằng tổng bán bậc ra: $1 + 2 + 2 + 3 + 0 + x = 11 \\Rightarrow x = 3$.'
  },
  {
    id: 'idx_25',
    stableId: 'idx:25',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 10,
    topic: '10.5 Euler & Hamilton Paths',
    question: 'For which values of $n \\ge 3$ does the wheel graph $W_n$ have an Euler path (but not an Euler circuit)?',
    options: [
      'No values of $n \\ge 3$',
      'All odd integers $n \\ge 3$',
      'All even integers $n \\ge 4$',
      'Only $n = 3$'
    ],
    answer: 0,
    explanation:
      'Trong $W_n$ ($n \\ge 3$), tất cả $n$ đỉnh trên vành ngoài đều có bậc $3$ (lẻ), tức có ít nhất $3$ đỉnh bậc lẻ nên không thể có đường đi Euler.'
  },
  {
    id: 'idx_27',
    stableId: 'idx:27',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 10,
    topic: '10.6 Shortest-Path Problems',
    question:
      "What is the worst-case time complexity of Dijkstra's algorithm to find the shortest path between two vertices in a simple connected weighted graph with $n$ vertices (using standard adjacency matrix representation)?",
    options: ['$O(n)$', '$O(n \\log n)$', '$O(n^2)$', '$O(2^n)$'],
    answer: 2,
    explanation: 'Theo Theorem 2 (Mục 10.6, Rosen), cài đặt Dijkstra cơ bản với ma trận kề có độ phức tạp $O(n^2)$.'
  },
  {
    id: 'idx_29',
    stableId: 'idx:29',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 10,
    topic: '10.7 Planar Graphs',
    question: 'Which of the following graphs is PLANAR?',
    options: ['$K_5$', '$K_{3,3}$', '$Q_3$ (3-cube)', 'Petersen graph'],
    answer: 2,
    explanation: '$Q_3$ vẽ phẳng được (hình vuông nhỏ nằm trong hình vuông lớn nối $4$ góc). $K_5, K_{3,3}$ và Petersen đều không phẳng.'
  },
  {
    id: 'idx_31',
    stableId: 'idx:31',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 10,
    topic: '10.8 Graph Coloring',
    question: 'What is the chromatic number $\\chi(W_6)$ of the wheel graph $W_6$?',
    options: ['2', '3', '4', '5', '6'],
    answer: 1,
    explanation: '$C_6$ có $6$ chẵn nên cần $2$ màu; đỉnh tâm nối cả $6$ đỉnh nên cần thêm màu thứ $3 \\Rightarrow \\chi(W_6) = 3$.'
  },
  {
    id: 'idx_32',
    stableId: 'idx:32',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 10,
    topic: '10.8 Graph Coloring',
    question: 'What is the chromatic number $\\chi(K_{m,n})$ for any positive integers $m, n \\ge 1$?',
    options: ['2', '$\\min(m, n)$', '$\\max(m, n)$', '$m + n$'],
    answer: 0,
    explanation: 'Mọi đồ thị hai phía đầy đủ $K_{m,n}$ ($m,n \\ge 1$) có ít nhất $1$ cạnh và tô được bằng đúng $2$ màu.'
  },
  {
    id: 'idx_33',
    stableId: 'idx:33',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 10,
    topic: '10.8 Graph Coloring',
    question: 'According to the Four Color Theorem, what is the maximum chromatic number of any planar graph?',
    options: ['3', '4', '5', '6'],
    answer: 1,
    explanation: 'Định lý Bốn Màu khẳng định $\\chi(G) \\le 4$ với mọi đồ thị phẳng.'
  },
  {
    id: 'idx_34',
    stableId: 'idx:34',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    question:
      'A forest (a graph with no simple circuits) has $42$ vertices and $35$ edges. How many connected components (trees) does this forest have?',
    options: ['6', '7', '8', '35', '1'],
    answer: 1,
    explanation: 'Số cây $c = v - e = 42 - 35 = 7$.'
  },
  {
    id: 'idx_35',
    stableId: 'idx:35',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    question: 'How many internal vertices does a full $3$-ary tree with $100$ leaves have?',
    options: ['33', '49', '50', '99', 'None of the other choices is correct'],
    answer: 4,
    explanation: '$i = \\frac{l - 1}{m - 1} = \\frac{100 - 1}{3 - 1} = 49.5$ không nguyên $\\Rightarrow$ không tồn tại cây $3$-phân đầy đủ có $100$ lá.'
  },
  {
    id: 'idx_36',
    stableId: 'idx:36',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    question: 'What is the maximum number of leaves in a binary tree of height $h = 5$?',
    options: ['16', '31', '32', '63', '64'],
    answer: 2,
    explanation: 'Cây nhị phân chiều cao $h=5$ có tối đa $2^5 = 32$ lá.'
  },
  {
    id: 'idx_37',
    stableId: 'idx:37',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 11,
    topic: '11.2 Applications of Trees',
    question:
      'When building a Binary Search Tree (BST) by inserting the keys <strong>5, 2, 8, 1, 4, 7, 9</strong> in that exact order into an initially empty tree, which key is the right child of $2$?',
    options: ['1', '4', '5', '7', '8'],
    answer: 1,
    explanation: '$5$ làm gốc; $2$ là con trái của $5$; $8$ là con phải của $5$; $1$ là con trái của $2$; $4$ ($<5$ và $>2$) là con phải của $2$.'
  },
  {
    id: 'idx_38',
    stableId: 'idx:38',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 11,
    topic: '11.2 Applications of Trees',
    question: 'Using the prefix code <strong>e: 0, a: 10, t: 110, n: 111</strong>, what word is decoded from the bit string <strong>110101110</strong>?',
    options: ['neat', 'tane', 'tent', 'teen'],
    answer: 1,
    explanation: 'Giải mã từ trái sang phải: <code>110</code> $\\to$ t; <code>10</code> $\\to$ a; <code>111</code> $\\to$ n; <code>0</code> $\\to$ e $\\Rightarrow$ <strong>tane</strong>.'
  },
  {
    id: 'idx_42',
    stableId: 'idx:42',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 11,
    topic: '11.4 Spanning Trees',
    question: 'How many non-isomorphic spanning trees does the cycle graph $C_5$ have?',
    options: ['1', '3', '4', '5', '10'],
    answer: 0,
    explanation: 'Bỏ $1$ cạnh bất kỳ của $C_5$ đều thu được đường đi $P_5$, nên chỉ có duy nhất $1$ cây khung không đẳng cấu.'
  },
  {
    id: 'idx_43',
    stableId: 'idx:43',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 11,
    topic: '11.5 Minimum Spanning Trees',
    diagramId: 'idx_kruskal_graph',
    question: "Use Kruskal's algorithm to find the total weight of a minimum spanning tree for the given weighted graph.",
    options: ['12', '13', '14', '15', '16'],
    answer: 1,
    explanation: 'Chọn $5$ cạnh nhỏ nhất không tạo chu trình: $\\{B,E\\}(1) + \\{B,C\\}(2) + \\{A,D\\}(3) + \\{C,F\\}(3) + \\{A,B\\}(4) = 13$ (có thể chọn $\\{A,E\\}(4)$ thay cho $\\{A,B\\}(4)$ vẫn cho tổng trọng số $13$).'
  },
  {
    id: 'idx_44',
    stableId: 'idx:44',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 11,
    topic: '11.5 Minimum Spanning Trees',
    question:
      'If a connected weighted graph $G$ has $n$ vertices and all edge weights are distinct (no two edges have the same weight), how many minimum spanning trees does $G$ have?',
    options: [
      'Always a unique ($1$) minimum spanning tree',
      'At least $2$ minimum spanning trees',
      '$n - 1$ minimum spanning trees',
      'It depends on whether $G$ is planar'
    ],
    answer: 0,
    explanation: 'Khi trọng số các cạnh đôi một phân biệt, cây khung nhỏ nhất (MST) của đồ thị liên thông là duy nhất.'
  },
  {
    id: 'idx_45',
    stableId: 'idx:45',
    source: 'index-legacy',
    isCoreBank: false,
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    question: 'Which of the following conditions is NOT equivalent to stating that an undirected simple graph $G$ with $n \\ge 1$ vertices is a tree?',
    options: [
      '$G$ is connected and has $n - 1$ edges',
      '$G$ has no simple circuits and has $n - 1$ edges',
      'Every pair of distinct vertices in $G$ is connected by a unique simple path',
      'Every vertex in $G$ has degree at least $2$'
    ],
    answer: 3,
    explanation: 'Với $n=1$ đỉnh duy nhất có bậc $0$; với $n \\ge 2$ mọi cây luôn có ít nhất $2$ lá (bậc $1$). Do đó "mọi đỉnh có bậc $\\ge 2$" là sai.'
  }
];
