import { DIAGRAMS } from './diagrams.js';
import { EXPANDED_QUESTIONS } from './expandedQuestions.js';

export const BANK_ID = 'fuflex-pt3';
export const BANK_VERSION = 1;

export const TOPICS = [
  {
    topic: '10.1–10.2 Terminology & Special Graphs',
    chapter: 10,
    code: '10.1–10.2',
    shortTitle: 'Thuật ngữ & Đồ thị đặc biệt'
  },
  {
    topic: '10.3 Representations & Isomorphism',
    chapter: 10,
    code: '10.3',
    shortTitle: 'Biểu diễn & Đẳng cấu đồ thị'
  },
  {
    topic: '10.4 Connectivity',
    chapter: 10,
    code: '10.4',
    shortTitle: 'Tính liên thông & Độ liên thông'
  },
  {
    topic: '10.5 Euler & Hamilton Paths',
    chapter: 10,
    code: '10.5',
    shortTitle: 'Đường đi & Chu trình Euler / Hamilton'
  },
  {
    topic: '10.6 Shortest-Path Problems',
    chapter: 10,
    code: '10.6',
    shortTitle: 'Đường đi ngắn nhất (Dijkstra)'
  },
  {
    topic: '10.7 Planar Graphs',
    chapter: 10,
    code: '10.7',
    shortTitle: 'Đồ thị phẳng & Công thức Euler'
  },
  {
    topic: '10.8 Graph Coloring',
    chapter: 10,
    code: '10.8',
    shortTitle: 'Tô màu đồ thị & Sắc số'
  },
  {
    topic: '11.1 Introduction to Trees',
    chapter: 11,
    code: '11.1',
    shortTitle: 'Đại cương về Cây & Cây m-phân'
  },
  {
    topic: '11.2 Applications of Trees',
    chapter: 11,
    code: '11.2',
    shortTitle: 'Ứng dụng cây (BST, Huffman, Cây quyết định)'
  },
  {
    topic: '11.3 Tree Traversal',
    chapter: 11,
    code: '11.3',
    shortTitle: 'Duyệt cây & Biểu thức Tiền/Hậu tố'
  },
  {
    topic: '11.4 Spanning Trees',
    chapter: 11,
    code: '11.4',
    shortTitle: 'Cây khung (BFS & DFS)'
  },
  {
    topic: '11.5 Minimum Spanning Trees',
    chapter: 11,
    code: '11.5',
    shortTitle: 'Cây khung nhỏ nhất (Prim & Kruskal)'
  }
];

export const TOPIC_ORDER = TOPICS.map(t => t.topic);
export const TOPIC_META_MAP = Object.fromEntries(TOPICS.map(t => [t.topic, t]));

/**
 * Ngân hàng 45 câu hỏi chuẩn PT3 MAD101 (Chương 10 & 11 — Rosen 7th Ed.)
 * Nguồn hoạt động: bộ FUFLEX (25 câu Chương 10, 20 câu Chương 11).
 */
export const QUESTION_BANK = [
  // =========================================================================
  // NHÓM 10.1 – 10.2: TERMINOLOGY & SPECIAL GRAPHS (6 CÂU)
  // =========================================================================
  {
    id: 1,
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    question: 'How many edges does a graph have if its degree sequence is $4, 3, 3, 2, 2$?',
    options: ['6', '7', '8', '14'],
    answer: 1,
    explanation:
      'Áp dụng Định lý Bắt tay (Handshaking Theorem - Theorem 1, Section 10.2): Tổng bậc của tất cả các đỉnh trong một đồ thị vô hướng bằng hai lần số cạnh: $\\sum \\deg(v) = 2|E|$.<br>Ta có tổng bậc $= 4 + 3 + 3 + 2 + 2 = 14$.<br>Suy ra số cạnh $|E| = 14 / 2 = 7$.'
  },
  {
    id: 2,
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    question:
      'In a directed graph $G$ with $6$ vertices, the in-degrees of the vertices are $1, 2, 2, 3, 1, 0$. If the out-degrees of the first five vertices are $2, 1, 3, 1, 1$, what is the out-degree of the sixth vertex?',
    options: ['0', '1', '2', '3'],
    answer: 1,
    explanation:
      'Theo Theorem 3 (Section 10.2), trong mọi đồ thị có hướng, tổng bán bậc vào (in-degree) bằng tổng bán bậc ra (out-degree) và bằng số cạnh $|E|$:<br>$\\sum \\deg^-(v) = \\sum \\deg^+(v) = |E|$.<br>Tổng in-degree $= 1 + 2 + 2 + 3 + 1 + 0 = 9$.<br>Tổng out-degree của $5$ đỉnh đầu $= 2 + 1 + 3 + 1 + 1 = 8$.<br>Vậy out-degree của đỉnh thứ $6$ là $9 - 8 = 1$.'
  },
  {
    id: 3,
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    question: 'Which of the following degree sequences CANNOT represent a simple graph?',
    options: [
      '$3, 3, 3, 3$',
      '$4, 3, 2, 2, 1$',
      '$5, 4, 3, 2, 1, 0$',
      '$3, 2, 2, 1$'
    ],
    answer: 2,
    explanation:
      'Xét dãy <strong>$5, 4, 3, 2, 1, 0$</strong> có $n = 6$ đỉnh:<br>- Đỉnh đầu tiên có bậc bằng $5$, nghĩa là trong đơn đồ thị (simple graph — không có khuyên, không có cạnh bội), đỉnh này phải nối với tất cả $5$ đỉnh còn lại.<br>- Điều này mâu thuẫn với sự tồn tại của đỉnh cô lập có bậc bằng $0$ ở cuối dãy.<br>- Ngoài ra có thể kiểm tra bằng thuật toán Havel-Hakimi: bỏ $5$ và trừ $1$ ở $5$ số tiếp theo ta được $3, 2, 1, 0, -1$ (vô lý vì có bậc âm).'
  },
  {
    id: 4,
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    question: 'How many edges are there in the $n$-dimensional hypercube graph $Q_n$ when $n = 5$?',
    options: ['32', '64', '80', '160'],
    answer: 2,
    explanation:
      'Đồ thị siêu khối $Q_n$ ($n$-cube) có:<br>- Số đỉnh: $2^n$. Với $n = 5$, số đỉnh là $2^5 = 32$.<br>- Mỗi đỉnh được biểu diễn bằng chuỗi nhị phân độ dài $n$ và kề với đúng $n$ đỉnh khác (khác nhau đúng $1$ bit), nên đồ thị $Q_n$ là đồ thị $n$-đều ($n$-regular).<br>- Áp dụng định lý bắt tay: Số cạnh $|E| = \\frac{n \\cdot 2^n}{2} = n \\cdot 2^{n-1}$.<br>Với $n = 5$: $|E| = 5 \\times 2^4 = 5 \\times 16 = 80$.'
  },
  {
    id: 5,
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    question: 'For which values of $n \\ge 3$ is the wheel graph $W_n$ a bipartite graph?',
    options: [
      'All even $n \\ge 4$',
      'All odd $n \\ge 3$',
      'Only $n = 3$',
      'No values of $n \\ge 3$'
    ],
    answer: 3,
    explanation:
      'Theo Theorem 4 (Section 10.2), một đồ thị đơn là đồ thị hai phía (bipartite) khi và chỉ khi nó <strong>không chứa chu trình độ dài lẻ</strong>.<br>Đồ thị bánh xe $W_n$ ($n \\ge 3$) được tạo thành bằng cách nối một đỉnh trung tâm với tất cả $n$ đỉnh của chu trình $C_n$. Do đó, $W_n$ luôn chứa các hình tam giác (chu trình độ dài $3$ — là số lẻ) tạo bởi đỉnh tâm và $2$ đỉnh kề nhau trên vành ngoài. Vì vậy, $W_n$ <strong>không bao giờ</strong> là đồ thị hai phía với mọi $n \\ge 3$.'
  },
  {
    id: 6,
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    question: 'Which of the following graphs is bipartite?',
    options: ['$K_4$', '$C_7$', '$Q_4$', '$W_4$'],
    answer: 2,
    explanation:
      '- $K_4$ có chu trình độ dài $3$ (lẻ) $\\rightarrow$ không hai phía.<br>- $C_7$ là chu trình độ dài $7$ (lẻ) $\\rightarrow$ không hai phía.<br>- $W_4$ chứa tam giác (chu trình độ dài $3$) $\\rightarrow$ không hai phía.<br>- $Q_4$ (siêu khối $4$ chiều): mọi đồ thị siêu khối $Q_n$ ($n \\ge 1$) đều là đồ thị hai phía vì có thể chia tập đỉnh thành $2$ nhóm: nhóm các chuỗi bit có số lượng bit $1$ chẵn và nhóm có số lượng bit $1$ lẻ.'
  },

  // =========================================================================
  // NHÓM 10.3: REPRESENTATIONS & ISOMORPHISM (4 CÂU)
  // =========================================================================
  {
    id: 7,
    chapter: 10,
    topic: '10.3 Representations & Isomorphism',
    question:
      'Consider the incidence matrix $M$ of an undirected graph $G$ where rows represent vertices and columns represent edges:<div class="matrix-scroll"><pre class="matrix-pre">    e1 e2 e3 e4\nv1 [ 1  0  1  1 ]\nv2 [ 1  1  0  0 ]\nv3 [ 0  1  1  0 ]</pre></div>Which statement about $G$ is TRUE?',
    options: [
      '$G$ is a simple graph with $4$ edges.',
      '$e_4$ is a loop at vertex $v_1$.',
      '$e_1$ and $e_3$ are multiple edges between $v_1$ and $v_3$.',
      'Vertex $v_2$ has degree $3$.'
    ],
    answer: 1,
    explanation:
      'Trong ma trận liên thuộc (Incidence Matrix) của đồ thị vô hướng:<br>- Mỗi cột tương ứng với một cạnh.<br>- Cột $e_1$ có hai số $1$ ở $v_1, v_2 \\Rightarrow e_1$ nối $v_1$ và $v_2$.<br>- Cột $e_2$ nối $v_2$ và $v_3$.<br>- Cột $e_3$ nối $v_1$ và $v_3$.<br>- Cột $e_4$ chỉ có duy nhất một số $1$ ở hàng $v_1$ (và các hàng khác bằng $0$) $\\Rightarrow e_4$ là một <strong>khuyên (loop)</strong> tại đỉnh $v_1$. Vì có khuyên nên $G$ không phải đơn đồ thị.'
  },
  {
    id: 8,
    chapter: 10,
    topic: '10.3 Representations & Isomorphism',
    question:
      'Let $A$ be the adjacency matrix of a simple graph $G$ with vertices $\\{v_1, v_2, v_3, v_4\\}$. If the entry at row $2$, column $3$ of $A^3$ is $5$, what does this number represent?',
    options: [
      'The shortest path length between $v_2$ and $v_3$ is $5$.',
      'There are $5$ simple paths of length $3$ between $v_2$ and $v_3$.',
      'There are $5$ walks (paths) of length $3$ from $v_2$ to $v_3$.',
      'The sum of degrees of $v_2$ and $v_3$ is $5$.'
    ],
    answer: 2,
    explanation:
      'Theo Theorem 2 (Section 10.3): Cho $G$ là đồ thị có ma trận kề $A$. Số đường đi (walks/paths trong định nghĩa của Rosen cho phép lặp đỉnh/cạnh) độ dài $r$ từ đỉnh $v_i$ đến đỉnh $v_j$ chính là phần tử nằm ở hàng $i$, cột $j$ của lũy thừa ma trận $A^r$.<br>Lưu ý: Đây là tổng số đường đi (walks), <strong>không nhất thiết là đường đi đơn (simple paths)</strong>.'
  },
  {
    id: 9,
    chapter: 10,
    topic: '10.3 Representations & Isomorphism',
    question: 'How many non-isomorphic simple graphs are there with $4$ vertices and $3$ edges?',
    options: ['2', '3', '4', '6'],
    answer: 1,
    explanation:
      'Xét các đơn đồ thị có $v = 4$ đỉnh và $e = 3$ cạnh (tổng bậc bằng $2e = 6$):<br>1. Dãy bậc $(2, 2, 2, 0)$: Một chu trình tam giác $C_3$ và $1$ đỉnh cô lập.<br>2. Dãy bậc $(2, 2, 1, 1)$: Một đường đi đơn độ dài $3$ ($P_4$).<br>3. Dãy bậc $(3, 1, 1, 1)$: Một đồ thị hình sao $K_{1,3}$ ($1$ đỉnh tâm nối với $3$ lá).<br>Cả $3$ đồ thị này có dãy bậc khác nhau nên đôi một không đẳng cấu. Vậy có tất cả <strong>$3$</strong> đồ thị.'
  },
  {
    id: 10,
    chapter: 10,
    topic: '10.3 Representations & Isomorphism',
    question: 'Which of the following is NOT a graph invariant (a property preserved under graph isomorphism)?',
    options: [
      'The number of vertices and edges',
      'The degree sequence sorted in non-increasing order',
      'The number of simple circuits of length $4$',
      'The specific labeling of vertices in the adjacency matrix'
    ],
    answer: 3,
    explanation:
      'Bất biến đồ thị (Graph Invariant) là các tính chất không thay đổi qua phép đẳng cấu (đổi tên/đánh số lại các đỉnh), bao gồm: số đỉnh, số cạnh, dãy bậc, số chu trình đơn độ dài $k$, tính liên thông, tính hai phía...<br>Trong khi đó, <strong>cách gán nhãn cụ thể của các đỉnh</strong> trong ma trận kề sẽ thay đổi khi ta hoán vị thứ tự các đỉnh.'
  },

  // =========================================================================
  // NHÓM 10.4: CONNECTIVITY (4 CÂU)
  // =========================================================================
  {
    id: 11,
    chapter: 10,
    topic: '10.4 Connectivity',
    question: 'In the connected undirected graph $G$ shown below, how many cut-edges (bridges) does $G$ have?',
    diagramId: 'bridges_ag',
    options: ['1', '2', '3', '4'],
    answer: 1,
    explanation:
      'Một cạnh là <strong>cạnh cắt / cầu (cut-edge / bridge)</strong> khi và chỉ khi nó không nằm trên bất kỳ chu trình đơn nào (xóa nó làm tăng số thành phần liên thông của đồ thị).<br>- Các cạnh thuộc tam giác $\\{a,b,c\\}$ và $\\{e,f,g\\}$ đều nằm trên chu trình nên không phải là cầu.<br>- Hai cạnh <strong>$(c, d)$</strong> và <strong>$(d, e)$</strong> nếu bị xóa sẽ tách đồ thị thành $2$ phần rời nhau.<br>Vậy đồ thị có <strong>$2$</strong> cạnh cắt.'
  },
  {
    id: 12,
    chapter: 10,
    topic: '10.4 Connectivity',
    question: 'How many strongly connected components (SCCs) does the following directed graph have?',
    diagramId: 'scc_ae',
    options: ['1', '2', '3', '5'],
    answer: 1,
    explanation:
      'Thành phần liên thông mạnh (SCC) là đồ thị con liên thông mạnh cực đại (mọi cặp đỉnh $u, v$ trong cùng SCC đều có đường đi có hướng từ $u \\to v$ và $v \\to u$).<br>- Nhóm 1: $\\{a, b, c\\}$ tạo thành chu trình có hướng $a \\to b \\to c \\to a$ nên đi qua lại được với nhau.<br>- Nhóm 2: $\\{d, e\\}$ có cung $d \\to e$ và $e \\to d$ nên đi qua lại được với nhau.<br>- Cung $(b, d)$ chỉ đi một chiều từ nhóm 1 sang nhóm 2 (không có đường quay về).<br>Vậy có tất cả <strong>$2$</strong> thành phần liên thông mạnh.'
  },
  {
    id: 13,
    chapter: 10,
    topic: '10.4 Connectivity',
    question:
      'What are the vertex connectivity $\\kappa(K_{3,5})$ and edge connectivity $\\lambda(K_{3,5})$ of the complete bipartite graph $K_{3,5}$?',
    options: [
      '$\\kappa = 3, \\lambda = 3$',
      '$\\kappa = 3, \\lambda = 5$',
      '$\\kappa = 5, \\lambda = 5$',
      '$\\kappa = 2, \\lambda = 3$'
    ],
    answer: 0,
    explanation:
      'Đối với đồ thị hai phía đầy đủ $K_{m,n}$ (với $m \\le n$):<br>- Bậc nhỏ nhất của đồ thị là $\\min_{v} \\deg(v) = m = 3$.<br>- Ta luôn có bất đẳng thức cơ bản: $\\kappa(G) \\le \\lambda(G) \\le \\min_{v \\in V} \\deg(v)$.<br>- Nếu xóa toàn bộ $m = 3$ đỉnh của tập thứ nhất, $5$ đỉnh còn lại bị cô lập hoàn toàn, nên $\\kappa(K_{3,5}) = 3$.<br>- Suy ra $3 \\le \\lambda(K_{3,5}) \\le 3 \\Rightarrow \\lambda(K_{3,5}) = 3$.'
  },
  {
    id: 14,
    chapter: 10,
    topic: '10.4 Connectivity',
    question: 'Which of the following graphs has a cut-vertex (articulation point)?',
    options: ['$C_6$', '$K_5$', '$W_5$', '$P_5$ (path graph with $5$ vertices)'],
    answer: 3,
    explanation:
      '- $C_6, K_5, W_5$ đều là các đồ thị $2$-liên thông (xóa $1$ đỉnh bất kỳ thì đồ thị còn lại vẫn liên thông).<br>- Đồ thị đường đi $P_5$ ($v_1 - v_2 - v_3 - v_4 - v_5$) có $3$ đỉnh cắt là $v_2, v_3, v_4$, vì khi xóa một trong các đỉnh này, đồ thị sẽ bị ngắt thành $2$ thành phần liên thông.'
  },

  // =========================================================================
  // NHÓM 10.5: EULER & HAMILTON PATHS (4 CÂU)
  // =========================================================================
  {
    id: 15,
    chapter: 10,
    topic: '10.5 Euler & Hamilton Paths',
    question: 'For which values of $m$ and $n$ does the complete bipartite graph $K_{m,n}$ have an Euler circuit?',
    options: [
      'Both $m$ and $n$ are even',
      'Both $m$ and $n$ are odd',
      'At least one of $m$ or $n$ is even',
      '$m = n$'
    ],
    answer: 0,
    explanation:
      'Theo Theorem 1 (Section 10.5): Một đa đồ thị liên thông có <strong>chu trình Euler (Euler circuit)</strong> khi và chỉ khi <strong>mọi đỉnh đều có bậc chẵn</strong>.<br>Trong đồ thị hai phía đầy đủ $K_{m,n}$ ($m, n \\ge 1$), $m$ đỉnh bên trái đều có bậc bằng $n$, và $n$ đỉnh bên phải đều có bậc bằng $m$.<br>Để tất cả các đỉnh đều có bậc chẵn thì <strong>cả $m$ và $n$ đều phải là số chẵn</strong>.'
  },
  {
    id: 16,
    chapter: 10,
    topic: '10.5 Euler & Hamilton Paths',
    question: 'A connected multigraph has $8$ vertices with degrees $2, 2, 3, 3, 4, 4, 4, 6$. Which statement is TRUE?',
    options: [
      'The graph has an Euler circuit.',
      'The graph has an Euler path, but not an Euler circuit.',
      'The graph has neither an Euler circuit nor an Euler path.',
      'The graph must have a Hamilton circuit.'
    ],
    answer: 1,
    explanation:
      'Theo Theorem 2 (Section 10.5): Một đa đồ thị liên thông có <strong>đường đi Euler (Euler path)</strong> nhưng không có chu trình Euler khi và chỉ khi nó có <strong>đúng $2$ đỉnh bậc lẻ</strong>.<br>Trong dãy bậc trên, có đúng $2$ đỉnh bậc lẻ (bậc $3$ và bậc $3$), các đỉnh còn lại đều bậc chẵn. Vậy đồ thị có đường đi Euler nhưng không có chu trình Euler.'
  },
  {
    id: 17,
    chapter: 10,
    topic: '10.5 Euler & Hamilton Paths',
    question: 'Which of the following graphs does NOT have a Hamilton circuit?',
    options: ['$K_5$', '$Q_3$', '$K_{3,4}$', '$W_4$'],
    answer: 2,
    explanation:
      'Một chu trình Hamilton phải đi qua mọi đỉnh đúng một lần rồi quay về đỉnh xuất phát. Trong đồ thị hai phía $K_{m,n}$, một chu trình phải đi luân phiên giữa hai tập đỉnh (Trái $\\to$ Phải $\\to$ Trái $\\dots$), do đó chu trình Hamilton chỉ tồn tại khi $m = n \\ge 2$.<br>Với $K_{3,4}$, vì $3 \\ne 4$ nên không thể tồn tại chu trình Hamilton (chỉ có đường đi Hamilton vì $|3 - 4| = 1$).'
  },
  {
    id: 18,
    chapter: 10,
    topic: '10.5 Euler & Hamilton Paths',
    question:
      "Let $G$ be a simple graph with $n = 8$ vertices. By Dirac's Theorem, what is the minimum degree required for every vertex to guarantee that $G$ has a Hamilton circuit?",
    options: ['3', '4', '5', '7'],
    answer: 1,
    explanation:
      "Theo <strong>Định lý Dirac (Dirac's Theorem - Theorem 3, Section 10.5)</strong>: Nếu $G$ là đơn đồ thị có $n \\ge 3$ đỉnh sao cho bậc của mọi đỉnh trong $G$ đều lớn hơn hoặc bằng $\\frac{n}{2}$, thì $G$ có chu trình Hamilton.<br>Với $n = 8$, điều kiện là $\\deg(v) \\ge \\frac{8}{2} = 4$."
  },

  // =========================================================================
  // NHÓM 10.6: SHORTEST-PATH PROBLEMS (2 CÂU)
  // =========================================================================
  {
    id: 19,
    chapter: 10,
    topic: '10.6 Shortest-Path Problems',
    question:
      "Using Dijkstra's algorithm to find the shortest path from vertex 'a' to vertex 'z' in the weighted graph below, what is the length of the shortest path?",
    diagramId: 'dijkstra_az',
    options: ['9', '10', '11', '12'],
    answer: 1,
    explanation:
      'Chạy thuật toán Dijkstra từ đỉnh $a$:<br>- Khởi tạo: $L(a)=0$, các đỉnh khác $\\infty$.<br>- Chọn $a$ ($0$): cập nhật $L(b)=4$, $L(c)=2$.<br>- Chọn $c$ ($2$): cập nhật $L(b) = \\min(4, 2+1) = 3$; $L(d) = 2+8 = 10$; $L(e) = 2+10 = 12$.<br>- Chọn $b$ ($3$): cập nhật $L(d) = \\min(10, 3+5) = 8$.<br>- Chọn $d$ ($8$): cập nhật $L(z) = 8+2 = 10$.<br>- Chọn $z$ ($10$): kết thúc! Đường đi ngắn nhất là $a \\to c \\to b \\to d \\to z$ với tổng trọng số $2 + 1 + 5 + 2 = 10$.'
  },
  {
    id: 20,
    chapter: 10,
    topic: '10.6 Shortest-Path Problems',
    question:
      "Using Dijkstra's algorithm starting at vertex 'a' to find the shortest path to vertex 'z' in the weighted graph below (breaking ties alphabetically if any), in what order are the vertices added to the set $S$ of distinguished vertices until 'z' is reached?",
    diagramId: 'dijkstra_az',
    options: ['a, b, c, d, z', 'a, c, b, d, z', 'a, c, d, b, z', 'a, c, b, d, e, z'],
    answer: 1,
    explanation:
      'Theo từng bước chọn đỉnh có nhãn nhỏ nhất trong tập chưa xét của thuật toán Dijkstra:<br>1. $a$ (nhãn $0$)<br>2. $c$ (nhãn $2$)<br>3. $b$ (nhãn $3$, sau khi được cập nhật qua $c$)<br>4. $d$ (nhãn $8$, sau khi được cập nhật qua $b$)<br>5. $z$ (nhãn $10$, nhỏ hơn nhãn của $e$ là $12$ nên $z$ được chọn trước và thuật toán dừng).<br>Thứ tự là: <strong>a, c, b, d, z</strong>.'
  },

  // =========================================================================
  // NHÓM 10.7: PLANAR GRAPHS (3 CÂU)
  // =========================================================================
  {
    id: 21,
    chapter: 10,
    topic: '10.7 Planar Graphs',
    question:
      'A connected planar simple graph has $20$ vertices, each of degree $3$. Into how many regions does a representation of this planar graph split the plane?',
    options: ['10', '12', '22', '32'],
    answer: 1,
    explanation:
      '- Số đỉnh $v = 20$, mỗi đỉnh bậc $3 \\Rightarrow$ Tổng bậc $= 20 \\times 3 = 60$.<br>- Theo định lý bắt tay, số cạnh $e = 60 / 2 = 30$.<br>- Áp dụng <strong>Công thức Euler cho đồ thị phẳng liên thông (Theorem 1, Section 10.7)</strong>: $r = e - v + 2$.<br>- Thay số: $r = 30 - 20 + 2 = 12$ miền (regions).'
  },
  {
    id: 22,
    chapter: 10,
    topic: '10.7 Planar Graphs',
    question:
      'A planar simple graph has $15$ vertices, $22$ edges, and $3$ connected components. How many regions are there in a planar representation of this graph?',
    options: ['9', '10', '11', '12'],
    answer: 2,
    explanation:
      'Công thức Euler mở rộng cho đồ thị phẳng có $c$ thành phần liên thông là:<br>$$r = e - v + c + 1$$<br>Thay $e = 22$, $v = 15$, $c = 3$ vào công thức:<br>$$r = 22 - 15 + 3 + 1 = 11$$ miền.'
  },
  {
    id: 23,
    chapter: 10,
    topic: '10.7 Planar Graphs',
    question:
      'Which of the following is the strongest upper bound on the number of edges $e$ of a connected planar simple graph with $v \\ge 3$ vertices and NO circuits of length $3$ (e.g., a bipartite planar graph)?',
    options: [
      '$e \\le 3v - 6$',
      '$e \\le 2v - 4$',
      '$e \\le 2v - 3$',
      '$e \\le 3v - 4$'
    ],
    answer: 1,
    explanation:
      'Theo Corollary 3 (Section 10.7): Nếu $G$ là đơn đồ thị phẳng liên thông với $v \\ge 3$ đỉnh và <strong>không có chu trình độ dài $3$</strong> (mọi miền đều có bậc ít nhất là $4$), thì $2e \\ge 4r \\Rightarrow r \\le e/2$.<br>Thay vào công thức Euler $r = e - v + 2$, ta được $e - v + 2 \\le e/2 \\iff e/2 \\le v - 2 \\iff \\mathbf{e \\le 2v - 4}$.<br>(Định lý này thường dùng để chứng minh $K_{3,3}$ không phẳng vì $9 > 2(6) - 4 = 8$).'
  },

  // =========================================================================
  // NHÓM 10.8: GRAPH COLORING (2 CÂU)
  // =========================================================================
  {
    id: 24,
    chapter: 10,
    topic: '10.8 Graph Coloring',
    question: 'What is the chromatic number $\\chi(W_7)$ of the wheel graph $W_7$ (which has $8$ vertices in total)?',
    options: ['2', '3', '4', '7'],
    answer: 2,
    explanation:
      'Đồ thị bánh xe $W_n$ gồm chu trình $C_n$ bên ngoài và $1$ đỉnh trung tâm nối với tất cả $n$ đỉnh đó:<br>- Khi $n$ chẵn: $\\chi(C_n) = 2$, thêm đỉnh tâm cần thêm $1$ màu $\\Rightarrow \\chi(W_n) = 3$.<br>- Khi $n$ lẻ ($n = 7$): $\\chi(C_7) = 3$, thêm đỉnh tâm nối với cả chu trình nên cần thêm $1$ màu thứ tư $\\Rightarrow \\chi(W_7) = 3 + 1 = 4$.'
  },
  {
    id: 25,
    chapter: 10,
    topic: '10.8 Graph Coloring',
    question:
      'Six final exams (Math, Physics, Chemistry, Biology, CS, English) must be scheduled so that no student has two exams at the same time. The pairs of courses with common students are: (Math, Physics), (Math, CS), (Physics, Chemistry), (Physics, CS), (Chemistry, Biology), (CS, English), (Biology, English). What is the minimum number of time slots needed?',
    options: ['2', '3', '4', '5'],
    answer: 1,
    explanation:
      'Mô hình hóa bằng bài toán tô màu đồ thị (mỗi môn là $1$ đỉnh, cặp môn trùng lịch là $1$ cạnh):<br>- Ta thấy có tam giác $\\{\\text{Math}, \\text{Physics}, \\text{CS}\\}$ nên sắc số $\\chi(G) \\ge 3$.<br>- Thử tô bằng $3$ màu ($1, 2, 3$):<br>  + Math = Màu 1<br>  + Physics = Màu 2 (kề Math)<br>  + CS = Màu 3 (kề Math, Physics)<br>  + Chemistry = Màu 1 (kề Physics)<br>  + Biology = Màu 2 (kề Chemistry)<br>  + English = Màu 1 (kề CS=3 và Biology=2).<br>Tất cả các cạnh đều có $2$ đầu mút khác màu. Vậy cần tối thiểu <strong>$3$</strong> ca thi.'
  },

  // =========================================================================
  // NHÓM 11.1: INTRODUCTION TO TREES (5 CÂU)
  // =========================================================================
  {
    id: 26,
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    question:
      'A forest (an acyclic undirected graph) has $35$ vertices and $29$ edges. How many connected components (trees) are in this forest?',
    options: ['5', '6', '7', '29'],
    answer: 1,
    explanation:
      'Một cây có $v_i$ đỉnh thì có $v_i - 1$ cạnh.<br>Một rừng (forest) gồm $c$ cây thành phần sẽ có tổng số cạnh là:<br>$$e = v - c \\implies c = v - e$$<br>Thay số: $c = 35 - 29 = 6$ cây (thành phần liên thông).'
  },
  {
    id: 27,
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    question: 'A full $4$-ary tree has $100$ internal vertices. How many leaves does this tree have?',
    options: ['25', '300', '301', '401'],
    answer: 2,
    explanation:
      'Theo Theorem 4 (Section 11.1): Một cây $m$-phân đầy đủ (full $m$-ary tree) có $i$ đỉnh trong (internal vertices) sẽ có:<br>- Tổng số đỉnh: $n = mi + 1$<br>- Số lá (leaves): $l = (m - 1)i + 1$<br>Với $m = 4$ và $i = 100$: số lá $l = (4 - 1) \\times 100 + 1 = 301$.'
  },
  {
    id: 28,
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    question: 'A full $3$-ary tree has $85$ vertices in total. How many internal vertices and how many leaves does it have?',
    options: [
      '$28$ internal vertices and $57$ leaves',
      '$29$ internal vertices and $56$ leaves',
      '$27$ internal vertices and $58$ leaves',
      '$30$ internal vertices and $55$ leaves'
    ],
    answer: 0,
    explanation:
      'Áp dụng công thức của Theorem 4 (Section 11.1) với $m = 3$ và tổng số đỉnh $n = 85$:<br>- Số đỉnh trong: $i = \\frac{n - 1}{m} = \\frac{85 - 1}{3} = \\frac{84}{3} = 28$.<br>- Số lá: $l = n - i = 85 - 28 = 57$ (hoặc $l = (3 - 1) \\times 28 + 1 = 57$).'
  },
  {
    id: 29,
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    question: 'What is the minimum height of a $3$-ary tree that has $100$ leaves?',
    options: ['4', '5', '6', '34'],
    answer: 1,
    explanation:
      'Theo Theorem 5 & Corollary 1 (Section 11.1): Một cây $m$-phân chiều cao $h$ có tối đa $m^h$ lá ($l \\le m^h$).<br>Do đó, chiều cao tối thiểu của cây $m$-phân có $l$ lá là $h \\ge \\lceil \\log_m l \\rceil$.<br>Với $m = 3$ và $l = 100$: ta có $3^4 = 81 < 100 \\le 3^5 = 243$.<br>Vậy chiều cao tối thiểu là $h = \\lceil \\log_3 100 \\rceil = 5$.'
  },
  {
    id: 30,
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    question:
      'Suppose $1000$ people enter a single-elimination tennis tournament (each match eliminates one player, and the tournament ends when one champion remains). How many matches are played in total?',
    options: ['500', '999', '1000', '1001'],
    answer: 1,
    explanation:
      'Mỗi trận đấu loại trực tiếp (single-elimination) loại đúng $1$ người chơi. Để từ $1000$ người tìm ra $1$ nhà vô địch duy nhất thì cần loại $999$ người.<br>Về mặt lý thuyết cây: đây là cây nhị phân đầy đủ (full binary tree, $m = 2$) có $l = 1000$ lá (người chơi ban đầu) và mỗi đỉnh trong là $1$ trận đấu $\\Rightarrow i = \\frac{l - 1}{m - 1} = \\frac{1000 - 1}{2 - 1} = 999$ trận.'
  },

  // =========================================================================
  // NHÓM 11.2: APPLICATIONS OF TREES (5 CÂU)
  // =========================================================================
  {
    id: 31,
    chapter: 11,
    topic: '11.2 Applications of Trees',
    question:
      "Suppose we construct a Binary Search Tree (BST) by inserting the following words in alphabetical order: 'apple', 'banana', 'cherry', 'date', 'elderberry', 'fig'. How many comparisons are needed to search for 'fig' in this BST?",
    options: ['3', '4', '5', '6'],
    answer: 3,
    explanation:
      "Vì các từ được chèn theo thứ tự tăng dần bảng chữ cái ('apple' < 'banana' < 'cherry' < 'date' < 'elderberry' < 'fig'), cây BST bị suy biến thành một nhánh lệch phải hoàn toàn:<br>'apple' (gốc) $\\to$ 'banana' $\\to$ 'cherry' $\\to$ 'date' $\\to$ 'elderberry' $\\to$ 'fig'.<br>Để tìm từ 'fig' ở mức sâu nhất, ta phải thực hiện phép so sánh tại tất cả <strong>$6$</strong> đỉnh dọc theo đường đi từ gốc đến lá."
  },
  {
    id: 32,
    chapter: 11,
    topic: '11.2 Applications of Trees',
    question:
      "Using the prefix code: A: 00, E: 01, T: 10, S: 110, N: 111. What word is decoded from the bit string '110011111000'?",
    options: ['SENTA', 'SENTS', 'STENA', 'SETA'],
    answer: 0,
    explanation:
      'Vì đây là mã tiền tố (prefix code — không có từ mã nào là phần đầu của từ mã khác), ta giải mã duy nhất từ trái sang phải:<br>- <strong>110</strong> $\\to$ S<br>- <strong>01</strong> $\\to$ E<br>- <strong>111</strong> $\\to$ N<br>- <strong>10</strong> $\\to$ T<br>- <strong>00</strong> $\\to$ A<br>Kết quả ghép lại là từ: <strong>SENTA</strong>.'
  },
  {
    id: 33,
    chapter: 11,
    topic: '11.2 Applications of Trees',
    question:
      'Consider the symbols with frequencies: A: $0.40$, B: $0.25$, C: $0.20$, D: $0.15$. Using Huffman coding, what is the average number of bits required to encode a symbol?',
    options: ['1.85', '1.95', '2.00', '2.15'],
    answer: 1,
    explanation:
      'Xây dựng cây Huffman (gộp $2$ nút có tần suất nhỏ nhất ở mỗi bước):<br>1. Gộp D ($0.15$) và C ($0.20$) $\\to$ nút CD ($0.35$).<br>2. Gộp B ($0.25$) và CD ($0.35$) $\\to$ nút BCD ($0.60$).<br>3. Gộp A ($0.40$) và BCD ($0.60$) $\\to$ gốc ABCD ($1.00$).<br>Độ dài mã của từng ký tự:<br>- A: $1$ bit ($0.40 \\times 1$)<br>- B: $2$ bits ($0.25 \\times 2$)<br>- C: $3$ bits ($0.20 \\times 3$)<br>- D: $3$ bits ($0.15 \\times 3$)<br>Số bit trung bình $= 0.40(1) + 0.25(2) + 0.20(3) + 0.15(3) = 0.40 + 0.50 + 0.60 + 0.45 = 1.95$ bits.'
  },
  {
    id: 34,
    chapter: 11,
    topic: '11.2 Applications of Trees',
    question:
      'According to the decision tree lower bound theorem, what is the minimum number of comparisons required in the worst case to sort $5$ distinct elements?',
    options: ['5', '7', '8', '10'],
    answer: 1,
    explanation:
      'Theo Theorem 1 (Section 11.2): Một thuật toán sắp xếp dựa trên phép so sánh đối với $n$ phần tử phải phân biệt được $n!$ hoán vị khác nhau (tương ứng $n!$ lá trên cây quyết định nhị phân).<br>Do đó số phép so sánh tối thiểu trong trường hợp xấu nhất là $\\lceil \\log_2(n!) \\rceil$.<br>Với $n = 5$: $5! = 120$. Ta có $2^6 = 64 < 120 \\le 2^7 = 128$.<br>Vậy cần tối thiểu $\\lceil \\log_2(120) \\rceil = 7$ phép so sánh.'
  },
  {
    id: 35,
    chapter: 11,
    topic: '11.2 Applications of Trees',
    question:
      'You have $27$ coins that look identical, but one coin is counterfeit and is known to be lighter than the others. Using a balance scale, what is the minimum number of weighings needed to guarantee finding the counterfeit coin?',
    options: ['3', '4', '5', '9'],
    answer: 0,
    explanation:
      'Mỗi lần cân bằng cân đĩa (balance scale) cho $3$ kết quả có thể xảy ra: đĩa trái nhẹ hơn, đĩa phải nhẹ hơn, hoặc hai đĩa bằng nhau (cây quyết định $3$-phân / ternary decision tree).<br>Với $k$ lần cân, ta phân biệt được tối đa $3^k$ trường hợp.<br>Vì có $27$ đồng xu (biết trước đồng giả nhẹ hơn), ta cần $3^k \\ge 27 = 3^3 \\implies k = 3$ lần cân (chia làm $3$ nhóm, mỗi nhóm $9$ đồng).'
  },

  // =========================================================================
  // NHÓM 11.3: TREE TRAVERSAL (4 CÂU)
  // =========================================================================
  {
    id: 36,
    chapter: 11,
    topic: '11.3 Tree Traversal',
    question: 'In what order are the vertices of the ordered rooted tree below visited using a POSTORDER traversal?',
    diagramId: 'ordered_tree_ag',
    options: [
      'a, b, d, e, c, f, g',
      'd, b, e, a, f, c, g',
      'd, e, b, f, g, c, a',
      'd, e, f, g, b, c, a'
    ],
    answer: 2,
    explanation:
      'Quy tắc duyệt <strong>Hậu thứ tự (Postorder)</strong>: Duyệt cây con trái $\\to$ Duyệt cây con phải $\\to$ Thăm nút gốc (Left - Right - Root):<br>- Cây con trái gốc $b$: thăm $d$, thăm $e$, thăm $b$ $\\Rightarrow (d, e, b)$.<br>- Cây con phải gốc $c$: thăm $f$, thăm $g$, thăm $c$ $\\Rightarrow (f, g, c)$.<br>- Cuối cùng thăm gốc $a$.<br>Kết quả: <strong>d, e, b, f, g, c, a</strong>.'
  },
  {
    id: 37,
    chapter: 11,
    topic: '11.3 Tree Traversal',
    question: 'In what order are the vertices of the ordered rooted tree below visited using an INORDER traversal?',
    diagramId: 'ordered_tree_ag',
    options: [
      'a, b, d, e, c, f, g',
      'd, b, e, a, f, c, g',
      'd, e, b, a, f, g, c',
      'b, d, e, a, c, f, g'
    ],
    answer: 1,
    explanation:
      'Quy tắc duyệt <strong>Trung thứ tự (Inorder)</strong>: Cây con trái $\\to$ Gốc $\\to$ Cây con phải (Left - Root - Right):<br>- Nhánh trái gốc $b$: $d \\to b \\to e$.<br>- Gốc chính: $a$.<br>- Nhánh phải gốc $c$: $f \\to c \\to g$.<br>Kết quả: <strong>d, b, e, a, f, c, g</strong>.'
  },
  {
    id: 38,
    chapter: 11,
    topic: '11.3 Tree Traversal',
    question: 'What is the value of the prefix (Polish) expression: <code>+ - * 2 3 5 / 8 4</code> ?',
    options: ['3', '5', '7', '9'],
    answer: 0,
    explanation:
      'Để tính biểu thức tiền tố (Prefix), ta quét từ phải sang trái (hoặc nhóm từng toán tử với $2$ toán hạng ngay sau nó):<br>- <code>* 2 3</code> $= 2 \\times 3 = 6$<br>- Thay vào biểu thức: <code>+ - 6 5 / 8 4</code><br>- <code>- 6 5</code> $= 6 - 5 = 1$<br>- <code>/ 8 4</code> $= 8 / 4 = 2$<br>- Thay vào biểu thức: <code>+ 1 2</code> $= 1 + 2 = 3$.'
  },
  {
    id: 39,
    chapter: 11,
    topic: '11.3 Tree Traversal',
    question: 'What is the value of the postfix (Reverse Polish) expression: <code>7 2 3 * - 4 ^ 9 3 / +</code> ?',
    options: ['4', '19', '28', '67'],
    answer: 0,
    explanation:
      'Tính biểu thức hậu tố (Postfix) từ trái sang phải sử dụng ngăn xếp (Stack):<br>- <code>2 3 *</code> $\\to 2 \\times 3 = 6$<br>- <code>7 6 -</code> $\\to 7 - 6 = 1$<br>- <code>1 4 ^</code> $\\to 1^4 = 1$<br>- <code>9 3 /</code> $\\to 9 / 3 = 3$<br>- <code>1 3 +</code> $\\to 1 + 3 = 4$.'
  },

  // =========================================================================
  // NHÓM 11.4: SPANNING TREES (3 CÂU)
  // =========================================================================
  {
    id: 40,
    chapter: 11,
    topic: '11.4 Spanning Trees',
    question: 'What is the height of a spanning tree of the complete bipartite graph $K_{4,5}$ produced by Breadth-First Search (BFS)?',
    options: ['1', '2', '3', '8'],
    answer: 1,
    explanation:
      'Xét đồ thị hai phía đầy đủ $K_{4,5}$ (tập $A$ có $4$ đỉnh, tập $B$ có $5$ đỉnh):<br>- Giả sử BFS bắt đầu từ $1$ đỉnh $u \\in A$ (mức $0$).<br>- Ở mức $1$: BFS thăm tất cả $5$ đỉnh thuộc tập $B$ (vì $u$ nối với mọi đỉnh ở $B$).<br>- Ở mức $2$: Từ đỉnh đầu tiên của $B$, BFS thăm nốt $3$ đỉnh còn lại của tập $A$.<br>Tất cả $9$ đỉnh đều đã được thăm và cây khung BFS có chiều cao đúng bằng <strong>$2$</strong> (tương tự nếu bắt đầu từ $B$, chiều cao cũng bằng $2$).'
  },
  {
    id: 41,
    chapter: 11,
    topic: '11.4 Spanning Trees',
    question:
      'What is the height of a spanning tree of the complete bipartite graph $K_{4,5}$ produced by Depth-First Search (DFS) when starting at a vertex in the part of size $4$?',
    options: ['2', '4', '7', '8'],
    answer: 2,
    explanation:
      'DFS đi sâu nhất có thể trước khi quay lui, tạo thành một đường đi đơn (path) luân phiên giữa hai tập $A$ ($4$ đỉnh) và $B$ ($5$ đỉnh):<br>Bắt đầu từ $a_1 \\in A$ (mức $0$):<br>$a_1 \\to b_1 \\to a_2 \\to b_2 \\to a_3 \\to b_3 \\to a_4 \\to b_4$.<br>Tại $b_4$, toàn bộ $4$ đỉnh của $A$ đã được thăm hết nên DFS quay lui về $a_4$ và thăm nốt $b_5$ (ở mức $7$).<br>Đường đi dài nhất từ gốc $a_1$ đến $b_4$ (và $b_5$) có độ dài là <strong>$7$</strong> cạnh. Vậy chiều cao cây khung DFS là $7$.'
  },
  {
    id: 42,
    chapter: 11,
    topic: '11.4 Spanning Trees',
    question: 'What is the height of a spanning tree of the $n$-cube graph $Q_4$ produced by Breadth-First Search (BFS)?',
    options: ['3', '4', '8', '15'],
    answer: 1,
    explanation:
      "Trong đồ thị siêu khối $Q_4$, mỗi đỉnh là một chuỗi nhị phân $4$ bit. Khoảng cách ngắn nhất giữa hai đỉnh bằng số bit khác nhau giữa chúng (khoảng cách Hamming).<br>Khi chạy BFS từ đỉnh gốc <code>0000</code> (mức $0$):<br>- Mức $1$: các đỉnh có đúng $1$ bit '1' ($4$ đỉnh).<br>- Mức $2$: các đỉnh có đúng $2$ bit '1' ($6$ đỉnh).<br>- Mức $3$: các đỉnh có đúng $3$ bit '1' ($4$ đỉnh).<br>- Mức $4$: đỉnh <code>1111</code> có $4$ bit '1' ($1$ đỉnh).<br>Vậy chiều cao cây khung BFS của $Q_n$ luôn bằng $n = 4$."
  },

  // =========================================================================
  // NHÓM 11.5: MINIMUM SPANNING TREES (3 CÂU)
  // =========================================================================
  {
    id: 43,
    chapter: 11,
    topic: '11.5 Minimum Spanning Trees',
    question: 'What is the total weight of a Minimum Spanning Tree (MST) for the weighted graph below?',
    diagramId: 'mst_ae',
    options: ['8', '9', '10', '11'],
    answer: 1,
    explanation:
      'Đồ thị có $v = 5$ đỉnh nên cây khung nhỏ nhất (MST) có $5 - 1 = 4$ cạnh. Áp dụng thuật toán Kruskal (chọn cạnh từ nhỏ đến lớn không tạo chu trình):<br>1. Chọn cạnh $\\{b, c\\}$ trọng số <strong>$1$</strong>.<br>2. Chọn cạnh $\\{a, b\\}$ trọng số <strong>$2$</strong>.<br>3. Chọn cạnh $\\{d, e\\}$ trọng số <strong>$2$</strong>.<br>(Bỏ qua $\\{a, c\\}$ trọng số $3$ vì tạo chu trình $a-b-c$).<br>4. Chọn cạnh $\\{b, d\\}$ trọng số <strong>$4$</strong>.<br>Tổng trọng số MST $= 1 + 2 + 2 + 4 = 9$.'
  },
  {
    id: 44,
    chapter: 11,
    topic: '11.5 Minimum Spanning Trees',
    question:
      "Using Prim's algorithm starting at vertex 'a' on the weighted graph below (breaking ties alphabetically), in what order are the edges added to the Minimum Spanning Tree?",
    diagramId: 'mst_ae',
    options: [
      '$\\{a,b\\}, \\{b,c\\}, \\{b,d\\}, \\{d,e\\}$',
      '$\\{b,c\\}, \\{a,b\\}, \\{d,e\\}, \\{b,d\\}$',
      '$\\{a,b\\}, \\{a,c\\}, \\{b,d\\}, \\{d,e\\}$',
      '$\\{a,b\\}, \\{b,c\\}, \\{c,e\\}, \\{d,e\\}$'
    ],
    answer: 0,
    explanation:
      'Thuật toán <strong>Prim</strong> bắt đầu từ đỉnh gốc <code>a</code> (chỉ chọn cạnh nối giữa tập đỉnh đã thăm và chưa thăm):<br>1. Tập đỉnh đã thăm $T = \\{a\\}$: các cạnh kề là $\\{a,b\\}(2), \\{a,c\\}(3) \\Rightarrow$ chọn <strong>$\\{a, b\\}$</strong> (trọng số $2$).<br>2. $T = \\{a, b\\}$: cạnh nhỏ nhất nối ra ngoài là <strong>$\\{b, c\\}$</strong> (trọng số $1$).<br>3. $T = \\{a, b, c\\}$: các cạnh nối ra ngoài là $\\{b,d\\}(4), \\{c,e\\}(5), \\{b,e\\}(6) \\Rightarrow$ chọn <strong>$\\{b, d\\}$</strong> (trọng số $4$).<br>4. $T = \\{a, b, c, d\\}$: cạnh nhỏ nhất nối tới $e$ là <strong>$\\{d, e\\}$</strong> (trọng số $2$).<br>Thứ tự các cạnh được thêm vào theo Prim: <strong>$\\{a,b\\}, \\{b,c\\}, \\{b,d\\}, \\{d,e\\}$</strong>.'
  },
  {
    id: 45,
    chapter: 11,
    topic: '11.5 Minimum Spanning Trees',
    question:
      "Which of the following statements about Kruskal's algorithm and Prim's algorithm for finding a Minimum Spanning Tree (MST) is FALSE?",
    options: [
      'Both algorithms are greedy algorithms that always produce an optimal MST on connected weighted graphs.',
      'If all edge weights in a connected graph are distinct, the Minimum Spanning Tree is unique.',
      "In Kruskal's algorithm, the intermediate subgraph formed during execution is always connected.",
      'Both algorithms add exactly $n - 1$ edges to form the spanning tree of a graph with $n$ vertices.'
    ],
    answer: 2,
    explanation:
      '<strong>Phát biểu sai là Kruskal luôn duy trì tính liên thông.</strong> Kruskal xét các cạnh theo trọng số tăng dần và bỏ qua cạnh tạo chu trình. Các cạnh đã chọn có thể tạo thành một rừng gồm nhiều thành phần rời nhau. Prim luôn mở rộng một cây liên thông.<br>Trên đồ thị vô hướng liên thông có trọng số, cả hai thuật toán đều tham lam và tìm được cây khung nhỏ nhất gồm $n - 1$ cạnh. Nếu trọng số các cạnh đôi một khác nhau thì cây khung nhỏ nhất là duy nhất.'
  }
];

export const CORE_QUESTION_BANK = QUESTION_BANK;
export const ALL_QUESTIONS = [...QUESTION_BANK, ...EXPANDED_QUESTIONS];
export const ALL_QUESTIONS_BY_ID = Object.fromEntries(ALL_QUESTIONS.map(q => [String(q.id), q]));
export const QUESTIONS_BY_ID = ALL_QUESTIONS_BY_ID;

export function validateQuestionBank() {
  const errors = [];
  if (QUESTION_BANK.length !== 45) {
    errors.push(`Expected 45 core questions, got ${QUESTION_BANK.length}`);
  }
  const seenIds = new Set();
  let ch10Count = 0;
  let ch11Count = 0;

  for (const q of QUESTION_BANK) {
    if (seenIds.has(q.id)) errors.push(`Duplicate id ${q.id}`);
    seenIds.add(q.id);
    if (q.chapter === 10) ch10Count++;
    else if (q.chapter === 11) ch11Count++;
    else errors.push(`Invalid chapter ${q.chapter} on id ${q.id}`);
  }

  if (ch10Count !== 25) errors.push(`Expected 25 core Ch.10 questions, got ${ch10Count}`);
  if (ch11Count !== 20) errors.push(`Expected 20 core Ch.11 questions, got ${ch11Count}`);

  const seenAll = new Set();
  for (const q of ALL_QUESTIONS) {
    const key = String(q.id);
    if (seenAll.has(key)) errors.push(`Duplicate all-bank id ${key}`);
    seenAll.add(key);

    if (!TOPIC_META_MAP[q.topic]) errors.push(`Unknown topic '${q.topic}' on id ${q.id}`);
    if (!Array.isArray(q.options) || q.options.length < 2) errors.push(`Invalid options on id ${q.id}`);
    if (typeof q.answer !== 'number' || q.answer < 0 || q.answer >= q.options.length) {
      errors.push(`Invalid answer index on id ${q.id}`);
    }
    if (!q.explanation || !q.explanation.trim()) errors.push(`Missing explanation on id ${q.id}`);
    if (q.diagramId && !DIAGRAMS[q.diagramId]) errors.push(`Missing diagram '${q.diagramId}' on id ${q.id}`);
  }

  return { valid: errors.length === 0, errors };
}
