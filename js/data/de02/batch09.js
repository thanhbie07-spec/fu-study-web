/**
 * Đề 02 — Lô 9 (Câu 081–090)
 */

export const DE02_BATCH_09_QUESTIONS = [
  {
    id: 'pt3_d02_081',
    stableId: 'PT3-D02-081',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.4 Spanning Trees',
    diagramId: 'pt3_d02_q081_dfs',
    question:
      'Using depth-first search to produce a spanning tree for the given simple graph, and assume that the vertices are ordered alphabetically. Choose the vertex $A$ as the root of this spanning tree. What is the spanning tree that we obtain?',
    options: ['(i)', '(ii)', '(iii)', '(iv)', 'None of the other choices is correct'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 11.4, Depth-First Search & Algorithm 1, trang in 787–789 (PDF p.808–810)',
    explanation:
      '<strong>Dạng bài:</strong> Tìm cây khung bằng thuật toán tìm kiếm theo chiều sâu (DFS).<br>' +
      '<strong>Quy tắc:</strong> Xuất phát từ $A$, tại mỗi đỉnh chọn đỉnh kề chưa thăm có thứ tự chữ cái nhỏ nhất để đi sâu; khi hết đường thì quay lui.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Từ $A$ (kề $B, C$): chọn $B$ $\\Rightarrow$ thêm cạnh $AB$.<br>' +
      '2. Từ $B$ (kề $D, E$ chưa thăm): chọn $D$ $\\Rightarrow$ thêm cạnh $BD$.<br>' +
      '3. Từ $D$ (kề $E, Z$ chưa thăm): chọn $E$ $\\Rightarrow$ thêm cạnh $DE$.<br>' +
      '4. Từ $E$ (kề $C, Z$ chưa thăm): chọn $C$ $\\Rightarrow$ thêm cạnh $CE$. Đỉnh $C$ không còn kề chưa thăm nên quay lui về $E$.<br>' +
      '5. Từ $E$ còn đỉnh $Z$ chưa thăm $\\Rightarrow$ thêm cạnh $EZ$.<br>' +
      'Tập cạnh thu được là $\{AB, BD, DE, CE, EZ\}$, khớp đúng với hình <strong>(i)</strong>.'
  },
  {
    id: 'pt3_d02_082',
    stableId: 'PT3-D02-082',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.4 Spanning Trees',
    diagramId: 'pt3_d02_q082_bfs',
    question:
      'If we do breadth-first search to build a spanning tree starting from <code>g</code>, what are the last 3 edges we will add to the tree?<br>' +
      'Assume that at each stage, if we have many choices, we will visit the vertices in <strong>reverse alphabetical order</strong> (e.g., visit <code>b</code> before <code>a</code>).',
    options: ['af, bc, de', 'de, cd, bf', 'af, bc, df', 'cd, bc, de', 'cd, bc, af'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 11.4, Breadth-First Search & Algorithm 2, trang in 790–791 (PDF p.811–812)',
    explanation:
      '<strong>Dạng bài:</strong> Tìm thứ tự cạnh được thêm bởi tìm kiếm theo chiều rộng (BFS) với quy tắc ưu tiên ngược bảng chữ cái.<br>' +
      '<strong>Các bước giải (dùng hàng đợi từ <code>g</code>):</strong><br>' +
      '1. Xét <code>g</code>: các đỉnh kề theo thứ tự ngược bảng chữ cái là <code>d, a</code> $\\Rightarrow$ thêm <code>dg</code>, <code>ag</code>. Hàng đợi: <code>[d, a]</code>.<br>' +
      '2. Lấy <code>d</code>: các đỉnh kề chưa thăm ngược bảng chữ cái là <code>f, e, c</code> $\\Rightarrow$ thêm <code>df</code>, <code>de</code>, <code>cd</code>. Hàng đợi: <code>[a, f, e, c]</code>.<br>' +
      '3. Lấy <code>a</code>: các đỉnh kề (<code>g, f, e, c</code>) đều đã thăm.<br>' +
      '4. Lấy <code>f</code>: còn <code>b</code> chưa thăm $\\Rightarrow$ thêm <code>bf</code>.<br>' +
      'Tổng cộng $6$ cạnh cho $7$ đỉnh: <code>dg, ag, df, de, cd, bf</code>. Vậy $3$ cạnh cuối cùng là <strong>de, cd, bf</strong>.'
  },
  {
    id: 'pt3_d02_083',
    stableId: 'PT3-D02-083',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.4 Spanning Trees',
    diagramId: 'pt3_d02_q083_k16',
    question: 'Find a spanning tree for $K_{1,6}$.',
    options: ['(i)', '(ii)', 'None of the choices is correct', '(iii)'],
    answer: 3,
    rosenRef: 'Rosen 7th Ed., Section 11.4, Definition 1 & Exercise 7(c), trang in 785–786, 795 (PDF p.806–807, 816)',
    explanation:
      '<strong>Dạng bài:</strong> Nhận diện cây khung của đồ thị hai phía đầy đủ $K_{1,6}$.<br>' +
      '<strong>Kiến thức cần nhớ:</strong> Đồ thị $K_{1,6}$ là đồ thị hình sao gồm $1$ đỉnh ở một phía nối với $6$ đỉnh ở phía còn lại ($7$ đỉnh, $6$ cạnh, không có chu trình).<br>' +
      '<strong>Các bước giải:</strong> Vì bản thân $K_{1,6}$ đã là một cây nên cây khung duy nhất của nó chính là chính nó — hình <strong>(iii)</strong>.<br>' +
      '<strong>Loại trừ:</strong> Hình (i) có $8$ đỉnh (sai số đỉnh); hình (ii) là cây $7$ đỉnh nhưng có đường đi dài $5$ không thể là đồ thị con của $K_{1,6}$.'
  },
  {
    id: 'pt3_d02_084',
    stableId: 'PT3-D02-084',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.4 Spanning Trees',
    diagramId: 'pt3_d02_q084_span',
    question: 'How many edges must be removed from the graph to get a spanning tree?',
    options: ['1', '2', '3', '4', 'None of the other choices is correct'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 11.4, Theorem 1 & Exercise 1, trang in 785–786, 795 (PDF p.806–807, 816)',
    explanation:
      '<strong>Dạng bài:</strong> Tính số cạnh cần bỏ đi để đồ thị liên thông trở thành cây khung.<br>' +
      '<strong>Công thức:</strong> Số cạnh cần bỏ $= m - (n - 1)$, với $n$ là số đỉnh và $m$ là số cạnh.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '- Đếm trên hình: có $n = 6$ đỉnh ($A, B, C, D, E, F$) và $m = 7$ cạnh ($AB, AC, AD, BC, BE, DE, DF$).<br>' +
      '- Mọi cây khung của đồ thị $6$ đỉnh có đúng $6 - 1 = 5$ cạnh.<br>' +
      '- Số cạnh phải bỏ $= 7 - 5 = 2$.'
  },
  {
    id: 'pt3_d02_085',
    stableId: 'PT3-D02-085',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.4 Spanning Trees',
    diagramId: 'pt3_d02_q085_noniso',
    question: 'How many <strong>non-isomorphic</strong> spanning trees does the following graph have?',
    options: ['2', '3', '4', '6', '7', '8'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 11.4, Spanning Trees & Section 10.3 Isomorphism, trang in 672–673, 785–786 (PDF p.693–694, 806–807)',
    explanation:
      '<strong>Dạng bài:</strong> Đếm số cây khung <em>không đẳng cấu</em> (non-isomorphic spanning trees).<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Đồ thị gồm $2$ hình vuông $C_4$ nối với nhau bởi cầu $de$ (cầu $de$ luôn phải giữ lại trong mọi cây khung).<br>' +
      '2. Để phá hết chu trình, ta phải bỏ đúng $1$ cạnh ở $C_4$ bên trái và $1$ cạnh ở $C_4$ bên phải.<br>' +
      '3. Ở mỗi $C_4$, nếu bỏ cạnh kề đầu cầu ($bd$ hoặc $cd$), phần đó duỗi thành đường thẳng nối tiếp cầu (đầu cầu có bậc $2$); nếu bỏ cạnh không kề đầu cầu ($ab$ hoặc $ac$), phần đó tạo nhánh rẽ tại đầu cầu (đầu cầu có bậc $3$).<br>' +
      '4. Do tính đối xứng trái–phải, chỉ có đúng <strong>3</strong> dạng cây khung không đẳng cấu:<br>' +
      '&nbsp;&nbsp;- <em>Thẳng – Thẳng</em>: đường đi $8$ đỉnh $P_8$ (không có đỉnh bậc $3$).<br>' +
      '&nbsp;&nbsp;- <em>Thẳng – Rẽ nhánh</em>: có đúng $1$ đỉnh bậc $3$.<br>' +
      '&nbsp;&nbsp;- <em>Rẽ nhánh – Rẽ nhánh</em>: có $2$ đỉnh bậc $3$ kề nhau.'
  },
  {
    id: 'pt3_d02_086',
    stableId: 'PT3-D02-086',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.4 Spanning Trees',
    diagramId: 'pt3_d02_q086_dfs',
    question:
      'Given a graph $G$ as shown below. What is the order of vertices traversed by Depth First Search algorithm from the vertex $a$? Assume that at each step, if there are more than one choice then the vertex is chosen in the alphabetical order.',
    options: ['a, b, c, e, g, h, d, f', 'a, b, c, e, f, d, g, h', 'a, b, c, d, e, f, g, h', 'a, b, c, d, e, g, f, h'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 11.4, Depth-First Search & Algorithm 1, trang in 787–789 (PDF p.808–810)',
    explanation:
      '<strong>Dạng bài:</strong> Xác định thứ tự duyệt đỉnh theo DFS (ưu tiên thứ tự chữ cái).<br>' +
      '<strong>Các bước giải (xuất phát từ $a$):</strong><br>' +
      '1. Thăm <code>a</code>; kề <code>b, c, d</code> $\\to$ chọn <code>b</code>.<br>' +
      '2. Thăm <code>b</code>; kề chưa thăm <code>c</code> $\\to$ chọn <code>c</code>.<br>' +
      '3. Thăm <code>c</code>; kề chưa thăm <code>e</code> $\\to$ chọn <code>e</code>.<br>' +
      '4. Thăm <code>e</code>; kề chưa thăm <code>f, g</code> $\\to$ chọn <code>f</code>.<br>' +
      '5. Thăm <code>f</code>; kề chưa thăm <code>d, g</code> $\\to$ chọn <code>d</code>.<br>' +
      '6. Thăm <code>d</code>; kề chưa thăm còn <code>g</code> $\\to$ chọn <code>g</code>.<br>' +
      '7. Thăm <code>g</code>; kề chưa thăm còn <code>h</code> $\\to$ chọn <code>h</code>.<br>' +
      'Thứ tự duyệt đầy đủ là <strong>a, b, c, e, f, d, g, h</strong>.'
  },
  {
    id: 'pt3_d02_087',
    stableId: 'PT3-D02-087',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.4 Spanning Trees',
    question:
      'What is the height of spanning tree obtained from $W_{100}$ by the Depth-first search, starting at the vertex of degree $100$?',
    options: ['99', '100', '1', '2', '0', 'None of the choices is correct'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 11.4, Exercise 19 (trang in 796 / PDF p.817) & Section 10.2 Example 7 (trang in 655 / PDF p.676)',
    explanation:
      '<strong>Dạng bài:</strong> Tìm chiều cao cây khung DFS của đồ thị bánh xe $W_n$.<br>' +
      '<strong>Kiến thức cần nhớ:</strong> Đồ thị bánh xe $W_{100}$ gồm $1$ đỉnh tâm bậc $100$ nối với $100$ đỉnh trên vòng ngoài $C_{100}$ (tổng cộng $101$ đỉnh).<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '- Khi chạy DFS từ đỉnh tâm (mức $0$), thuật toán bước ra một đỉnh $v_1$ trên vòng ngoài (mức $1$).<br>' +
      '- Do các đỉnh trên vòng ngoài nối tiếp nhau thành một vòng $C_{100}$, DFS sẽ đi sâu một mạch qua lần lượt $v_2, v_3, \\dots, v_{100}$ trước khi quay lui.<br>' +
      '- Cây khung thu được là một đường đi đơn $101$ đỉnh, có chiều cao đúng bằng <strong>100</strong>.<br>' +
      '<strong>Lưu ý bẫy:</strong> Nếu dùng <em>BFS</em> từ đỉnh tâm thì mọi đỉnh vòng ngoài đều cách tâm $1$ cạnh nên chiều cao mới là $1$.'
  },
  {
    id: 'pt3_d02_089',
    stableId: 'PT3-D02-089',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.5 Minimum Spanning Trees',
    diagramId: 'pt3_d02_q089_prim',
    question: "Using Prim's algorithm to find a minimal spanning tree. What is the list of edges chosen?",
    options: [
      'CE, BC, AB, EZ, DZ',
      'AB, BC, CE, BD, DZ',
      'CE, BC, AB, BD, DZ',
      'CE, BC, AB, DZ, EZ',
      'None of the other choices is correct'
    ],
    answer: 0,
    rosenRef: "Rosen 7th Ed., Section 11.5, Prim's Algorithm (Algorithm 1), trang in 798–800 (PDF p.819–821)",
    explanation:
      '<strong>Dạng bài:</strong> Tìm cây khung nhỏ nhất (MST) bằng thuật toán Prim.<br>' +
      '<strong>Các bước giải (theo Rosen Alg. 1, khởi đầu từ cạnh nhẹ nhất):</strong><br>' +
      '1. Cạnh nhỏ nhất toàn đồ thị là <code>CE</code> (trọng số $1$) $\\Rightarrow$ tập đỉnh $\{C, E\}$.<br>' +
      '2. Cạnh nhẹ nhất nối $\{C, E\}$ với đỉnh ngoài là <code>BC</code> ($2$) $\\Rightarrow$ tập đỉnh $\{B, C, E\}$.<br>' +
      '3. Cạnh nhẹ nhất nối $\{B, C, E\}$ với đỉnh ngoài là <code>AB</code> ($2$) $\\Rightarrow$ tập đỉnh $\{A, B, C, E\}$.<br>' +
      '4. Các cạnh nối $\{A, B, C, E\}$ ra ngoài ($D, Z$) gồm $BD(4), DE(4), EZ(3)$ $\\Rightarrow$ chọn <code>EZ</code> ($3$) $\\Rightarrow$ $\{A, B, C, E, Z\}$.<br>' +
      '5. Cuối cùng chọn <code>DZ</code> ($2$) để nối đỉnh $D$ (tổng trọng số $1+2+2+3+2=10$).<br>' +
      'Danh sách cạnh theo thứ tự là <strong>CE, BC, AB, EZ, DZ</strong>.'
  },
  {
    id: 'pt3_d02_090',
    stableId: 'PT3-D02-090',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.5 Minimum Spanning Trees',
    diagramId: 'pt3_d02_q090_mst',
    question: 'What is the total weight of the minimum spanning tree produced by the graph below?',
    options: ['20', 'None of the other choices is correct', '23', '18', '17'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 11.5, Minimum Spanning Trees (Algorithms 1 & 2), trang in 798–801 (PDF p.819–822)',
    explanation:
      '<strong>Dạng bài:</strong> Tính tổng trọng số của cây khung nhỏ nhất (MST).<br>' +
      '<strong>Các bước giải (áp dụng Kruskal cho $10$ đỉnh $\\Rightarrow$ cần $9$ cạnh):</strong><br>' +
      '1. Trọng số $1$: chọn <code>bf(1)</code>, <code>cd(1)</code>.<br>' +
      '2. Trọng số $2$: chọn <code>ab(2)</code>, <code>cg(2)</code>, <code>fj(2)</code>.<br>' +
      '3. Trọng số $3$: chọn <code>ae(3)</code>, <code>fg(3)</code>, <code>gh(3)</code>, <code>ij(3)</code> (bỏ <code>bc(3)</code> vì tạo chu trình <code>b-f-g-c-b</code>).<br>' +
      'Đã đủ $9$ cạnh nối cả $10$ đỉnh. Tổng trọng số $= 1 + 1 + 2 + 2 + 2 + 3 + 3 + 3 + 3 = 20$.'
  }
];

export const DE02_BATCH_09_SLOTS = [
  { slotNumber: 81, sourceKey: 'PT3-D02-081', status: 'ready', questionId: 'pt3_d02_081' },
  { slotNumber: 82, sourceKey: 'PT3-D02-082', status: 'ready', questionId: 'pt3_d02_082' },
  { slotNumber: 83, sourceKey: 'PT3-D02-083', status: 'ready', questionId: 'pt3_d02_083' },
  { slotNumber: 84, sourceKey: 'PT3-D02-084', status: 'ready', questionId: 'pt3_d02_084' },
  { slotNumber: 85, sourceKey: 'PT3-D02-085', status: 'ready', questionId: 'pt3_d02_085' },
  { slotNumber: 86, sourceKey: 'PT3-D02-086', status: 'ready', questionId: 'pt3_d02_086' },
  { slotNumber: 87, sourceKey: 'PT3-D02-087', status: 'ready', questionId: 'pt3_d02_087' },
  {
    slotNumber: 88,
    sourceKey: 'PT3-D02-088',
    status: 'ready',
    questionId: 'pt3_d01_013',
    sourceOptionsOrder: [1, 0, 3, 2],
    rosenRef: "Rosen 7th Ed., Section 11.5, Prim's Algorithm (Algorithm 1), trang in 798–800 (PDF p.819–821)"
  },
  { slotNumber: 89, sourceKey: 'PT3-D02-089', status: 'ready', questionId: 'pt3_d02_089' },
  { slotNumber: 90, sourceKey: 'PT3-D02-090', status: 'ready', questionId: 'pt3_d02_090' }
];
