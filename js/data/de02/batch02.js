/**
 * Đề 02 — Lô 2 (Câu 011–020)
 */

export const DE02_BATCH_02_QUESTIONS = [
  {
    id: 'pt3_d02_011',
    stableId: 'PT3-D02-011',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.3 Representations & Isomorphism',
    diagramId: 'pt3_d02_q011_iso',
    question: 'Are these two graphs isomorphic? If not, what is the reason?',
    options: [
      'Yes, they are isomorphic',
      'No, they are not isomorphic because they do not have the same number of edges',
      'No, they are not isomorphic because they do not have the same number of vertices of degree 4',
      'No, they are not isomorphic because they do not have the same number of simple circuits of length 3',
      'None of the other choices is correct'
    ],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 10.3, Definition 1 (Graph Isomorphism), trang in 672–673 (PDF p.693–694)',
    explanation:
      '<strong>Dạng bài:</strong> Kiểm tra đẳng cấu giữa hai đồ thị.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Cả hai đồ thị đều có $5$ đỉnh và $8$ cạnh.<br>' +
      '2. Đồ thị bên phải là bánh xe $W_4$: có $1$ đỉnh tâm bậc $4$ và $4$ đỉnh vành tạo thành chu trình $C_4$, mỗi đỉnh vành bậc $3$.<br>' +
      '3. Ở đồ thị bên trái: đỉnh góc dưới-trái nối với cả $4$ đỉnh còn lại nên có bậc $4$; $4$ đỉnh còn lại tạo thành một chu trình $4$ đỉnh và mỗi đỉnh có bậc $3$.<br>' +
      '4. Ánh xạ đỉnh bậc $4$ sang đỉnh tâm và $4$ đỉnh bậc $3$ theo thứ tự chu trình cho phép song ánh bảo toàn cạnh $\\Rightarrow$ Hai đồ thị <strong>đẳng cấu</strong> (<code>Yes, they are isomorphic</code>).'
  },
  {
    id: 'pt3_d02_012',
    stableId: 'PT3-D02-012',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.3 Representations & Isomorphism',
    question:
      'Fill in the blank:<br>The adjacent matrix of .... has .... 1s<br>(i) $W_n$, $2n$<br>(ii) $Q_n$, $2^n$<br>(iii) $K_n$, $n(n-1)$<br>(iv) $C_n$, $n$',
    options: ['(iii)', '(ii)', 'None of the other choices is correct', '(iv)', '(i)'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 10.3, Adjacency Matrices, trang in 669–670 (PDF p.690–691)',
    explanation:
      '<strong>Dạng bài:</strong> Đếm số phần tử $1$ trong ma trận kề của các đồ thị đặc biệt.<br>' +
      '<strong>Công thức:</strong> Với đơn đồ thị vô hướng có $|E|$ cạnh, mỗi cạnh tạo $2$ số $1$ đối xứng trong ma trận kề $\\Rightarrow$ số chữ số $1$ bằng $2|E|$.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. (i) $W_n$ có $2n$ cạnh $\\Rightarrow$ $4n$ số $1$ (sai).<br>' +
      '2. (ii) $Q_n$ có $n 2^{n-1}$ cạnh $\\Rightarrow$ $n 2^n$ số $1$ (sai).<br>' +
      '3. (iii) $K_n$ có $\\frac{n(n-1)}{2}$ cạnh $\\Rightarrow$ $2 \\cdot \\frac{n(n-1)}{2} = n(n-1)$ số $1$ (<strong>Đúng</strong>).<br>' +
      '4. (iv) $C_n$ có $n$ cạnh $\\Rightarrow$ $2n$ số $1$ (sai).'
  },
  {
    id: 'pt3_d02_013',
    stableId: 'PT3-D02-013',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.3 Representations & Isomorphism',
    question:
      'How many 0s are there in the adjacency matrix of the graph $K_{m,n}$?<br>(i) $mn$<br>(ii) $2mn$<br>(iii) $m^2 + n^2$<br>(iv) $m^2 + n^2 + mn$',
    options: ['(i)', '(ii)', '(iii)', '(iv)'],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 10.3, Adjacency Matrices, trang in 669–670 (PDF p.690–691); Section 10.2, Example 13, trang in 658 (PDF p.679)',
    explanation:
      '<strong>Dạng bài:</strong> Đếm số phần tử $0$ trong ma trận kề của $K_{m,n}$.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. $K_{m,n}$ có $m + n$ đỉnh nên ma trận kề kích thước $(m+n)\\times(m+n)$ có tổng cộng $(m+n)^2 = m^2 + 2mn + n^2$ phần tử.<br>' +
      '2. Số cạnh của $K_{m,n}$ là $mn$, nên số phần tử $1$ trong ma trận kề là $2mn$.<br>' +
      '3. Số phần tử $0$ là $(m^2 + 2mn + n^2) - 2mn = m^2 + n^2$ $\\Rightarrow$ <strong>(iii)</strong>.'
  },
  {
    id: 'pt3_d02_014',
    stableId: 'PT3-D02-014',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.3 Representations & Isomorphism',
    question: 'How many 1s are there in the incident matrix of the graph $K_3$?',
    options: ['6', '9', '3', 'None of the other choices is correct'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 10.3, Incidence Matrices, trang in 671 (PDF p.692)',
    explanation:
      '<strong>Dạng bài:</strong> Đếm số phần tử $1$ trong ma trận liên thuộc (Incidence Matrix).<br>' +
      '<strong>Kiến thức cần nhớ:</strong> Trong ma trận liên thuộc của đồ thị vô hướng không khuyên, mỗi cạnh ứng với $1$ cột có đúng $2$ số $1$ (tại $2$ đầu mút). Vậy tổng số chữ số $1$ bằng $2|E|$.<br>' +
      '<strong>Các bước giải:</strong> $K_3$ là tam giác có $3$ cạnh $\\Rightarrow$ số chữ số $1$ là $2 \\times 3 = 6$.'
  },
  {
    id: 'pt3_d02_015',
    stableId: 'PT3-D02-015',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.3 Representations & Isomorphism',
    diagramId: 'pt3_d02_q015_iso',
    question: 'Are these two graphs isomorphic? If not, what is the reason?',
    options: [
      'No, they are not isomorphic because the edge connecting the two vertices of degree 3 in the graph on the left is a cut edge, and the graph on the right does not have that property',
      'No, they are not isomorphic because the graph on the left is not connected, and the graph on the right is connected',
      'No, they are not isomorphic because they do not have the same number of simple circuits of length 3',
      'Yes, they are isomorphic',
      'None of the other choices is correct'
    ],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 10.3, Definition 1 & Graph Invariants, trang in 672–673 (PDF p.693–694); Section 10.4, Cut edges, trang in 683 (PDF p.704)',
    explanation:
      '<strong>Dạng bài:</strong> Dùng bất biến đồ thị (Graph Invariant) để chứng minh hai đồ thị không đẳng cấu.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Cả hai đồ thị đều liên thông, có $8$ đỉnh, $9$ cạnh, dãy bậc $(3,3,2,2,2,2,2,2)$ và đều có $0$ tam giác.<br>' +
      '2. Ở đồ thị bên trái, cạnh nối hai đỉnh bậc $3$ là <strong>cạnh cầu (cut-edge)</strong>: nếu xóa cạnh này, đồ thị tách làm $2$ chu trình $C_4$ rời nhau.<br>' +
      '3. Ở đồ thị bên phải, cạnh nối hai đỉnh bậc $3$ nằm trên một chu trình nên xóa nó đồ thị vẫn liên thông (không phải cạnh cầu).<br>' +
      '<strong>Kết luận:</strong> Hai đồ thị không đẳng cấu vì tính chất cầu của cạnh nối hai đỉnh bậc $3$ khác nhau.'
  },
  {
    id: 'pt3_d02_016',
    stableId: 'PT3-D02-016',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.3 Representations & Isomorphism',
    diagramId: 'pt3_d02_q016_adj',
    question: 'How many 1s are there in the adjacency matrix of the following graph?',
    options: ['5', '8', '10', '16'],
    answer: 3,
    rosenRef: 'Rosen 7th Ed., Section 10.3, Adjacency Matrices, trang in 669–670 (PDF p.690–691)',
    explanation:
      '<strong>Dạng bài:</strong> Đếm số chữ số $1$ trong ma trận kề từ hình vẽ.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Đếm số cạnh trên hình: $5$ cạnh vòng ngoài + $3$ đường chéo bên trong $= 8$ cạnh.<br>' +
      '2. Mỗi cạnh vô hướng đóng góp $2$ số $1$ trong ma trận kề $\\Rightarrow$ tổng số chữ số $1$ là $2 \\times 8 = 16$.'
  },
  {
    id: 'pt3_d02_017',
    stableId: 'PT3-D02-017',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.3 Representations & Isomorphism',
    diagramId: 'pt3_d02_q017_iso',
    question: 'Are these two graphs isomorphic? If not, what is the reason?',
    options: [
      'No, they are not isomorphic because they do not have the same number of simple circuits of length 3',
      'No, they are not isomorphic because they do not have the same number of edges',
      'No, they are not isomorphic because they do not have the same number of vertices of degree 4',
      'Yes, they are isomorphic',
      'None of the other choices is correct'
    ],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 10.3, Definition 1 & Graph Invariants, trang in 672–673 (PDF p.693–694)',
    explanation:
      '<strong>Dạng bài:</strong> Kiểm tra đẳng cấu bằng bất biến số chu trình độ dài $3$ (tam giác).<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Cả hai đồ thị đều có $8$ đỉnh, $16$ cạnh, mọi đỉnh đều bậc $4$.<br>' +
      '2. Đồ thị bên trái có các tam giác quanh vòng ngoài (chính xác $8$ chu trình đơn độ dài $3$).<br>' +
      '3. Đồ thị bên phải là đồ thị $2$-phía (chỉ nối đỉnh chẵn với đỉnh lẻ trên vòng $8$ đỉnh) nên có $0$ chu trình độ dài lẻ, tức <strong>$0$ tam giác</strong>.<br>' +
      '<strong>Kết luận:</strong> Không đẳng cấu vì số chu trình đơn độ dài $3$ khác nhau.'
  },
  {
    id: 'pt3_d02_018',
    stableId: 'PT3-D02-018',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.4 Connectivity',
    question:
      'Given an undirected multigraph with three vertices $A, B, C$ and the adjacency matrix (in that order of vertices):<div class="matrix-scroll"><pre class="matrix-pre">[ 0  3  1 ]\n[ 3  1  1 ]\n[ 1  1  1 ]</pre></div>How many paths of length $2$ from $B$ to $C$?',
    options: ['2', '4', '5', '7', 'None of the other choices is correct'],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 10.4, Theorem 2 (Counting Paths Using Adjacency Matrix), trang in 688–689 (PDF p.709–710)',
    explanation:
      '<strong>Dạng bài:</strong> Đếm số đường đi độ dài $r$ bằng lũy thừa ma trận kề $A^r$.<br>' +
      '<strong>Công thức:</strong> Số đường đi độ dài $2$ từ đỉnh $B$ (hàng $2$) đến đỉnh $C$ (cột $3$) là phần tử $(A^2)_{2,3}$, bằng tích vô hướng của hàng $2$ và cột $3$ của $A$.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '$(A^2)_{2,3} = 3 \\cdot 1 + 1 \\cdot 1 + 1 \\cdot 1 = 3 + 1 + 1 = 5$.'
  },
  {
    id: 'pt3_d02_019',
    stableId: 'PT3-D02-019',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.4 Connectivity',
    diagramId: 'pt3_d02_q019_paths',
    question: 'How many paths of length $3$ from $a$ to $d$?',
    options: ['5', '7', '8', 'None of the other choices is correct', '6'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 10.4, Theorem 2, trang in 688–689 (PDF p.709–710)',
    explanation:
      '<strong>Dạng bài:</strong> Đếm số đường đi (walks) độ dài $3$ từ $a$ đến $d$ (theo Rosen, "path" trong Theorem 2 cho phép lặp đỉnh/cạnh).<br>' +
      '<strong>Các bước giải:</strong> Liệt kê tất cả $7$ đường đi độ dài $3$ từ $a$ đến $d$ (lưu ý không có cạnh $c-e$):<br>' +
      '1. <code>a-b-a-d</code><br>' +
      '2. <code>a-b-c-d</code><br>' +
      '3. <code>a-b-e-d</code><br>' +
      '4. <code>a-d-a-d</code><br>' +
      '5. <code>a-d-c-d</code><br>' +
      '6. <code>a-d-e-d</code><br>' +
      '7. <code>a-e-a-d</code><br>' +
      '<strong>Kết luận:</strong> Có tất cả <strong>7</strong> đường đi độ dài $3$ từ $a$ đến $d$ (khớp $(A^3)_{a,d} = 7$).'
  },
  {
    id: 'pt3_d02_020',
    stableId: 'PT3-D02-020',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.4 Connectivity',
    diagramId: 'pt3_d02_q020_scc',
    question: 'How many vertices in the strongly connected component containing $A$?',
    options: ['6', '5', '4', '3', 'None of the other choices is correct'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 10.4, Strongly Connected Components, trang in 686 (PDF p.707)',
    explanation:
      '<strong>Dạng bài:</strong> Tìm kích thước thành phần liên thông mạnh (SCC) chứa đỉnh $A$.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Từ $A$ có thể đi tới đỉnh dưới-trái ($BL$) và đỉnh trên-phải ($UR$).<br>' +
      '2. Từ $BL$ đi lên trên-trái ($UL$) và đi sang dưới-phải ($BR$), đồng thời $BL$ đi thẳng tới đỉnh trên cùng ($T$).<br>' +
      '3. Mọi đỉnh còn lại ($UL, BR$) đều có cung đi về $A$; $T$ đi tới $UR$, $UR$ đi xuống $BR$, $BR$ đi về $A$.<br>' +
      '4. Như vậy mọi đỉnh đều đi tới được nhau theo chiều mũi tên $\\Rightarrow$ cả <strong>6</strong> đỉnh thuộc cùng $1$ SCC.'
  }
];

export const DE02_BATCH_02_SLOTS = [
  { slotNumber: 11, sourceKey: 'PT3-D02-011', status: 'ready', questionId: 'pt3_d02_011' },
  { slotNumber: 12, sourceKey: 'PT3-D02-012', status: 'ready', questionId: 'pt3_d02_012' },
  { slotNumber: 13, sourceKey: 'PT3-D02-013', status: 'ready', questionId: 'pt3_d02_013' },
  { slotNumber: 14, sourceKey: 'PT3-D02-014', status: 'ready', questionId: 'pt3_d02_014' },
  { slotNumber: 15, sourceKey: 'PT3-D02-015', status: 'ready', questionId: 'pt3_d02_015' },
  { slotNumber: 16, sourceKey: 'PT3-D02-016', status: 'ready', questionId: 'pt3_d02_016' },
  { slotNumber: 17, sourceKey: 'PT3-D02-017', status: 'ready', questionId: 'pt3_d02_017' },
  { slotNumber: 18, sourceKey: 'PT3-D02-018', status: 'ready', questionId: 'pt3_d02_018' },
  { slotNumber: 19, sourceKey: 'PT3-D02-019', status: 'ready', questionId: 'pt3_d02_019' },
  { slotNumber: 20, sourceKey: 'PT3-D02-020', status: 'ready', questionId: 'pt3_d02_020' }
];
