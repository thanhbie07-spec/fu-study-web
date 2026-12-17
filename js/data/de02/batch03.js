/**
 * Đề 02 — Lô 3 (Câu 021–030)
 */

export const DE02_BATCH_03_QUESTIONS = [
  {
    id: 'pt3_d02_021',
    stableId: 'PT3-D02-021',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.4 Connectivity',
    diagramId: 'pt3_d02_q021_scc',
    question: 'How many vertices in the strongly connected component containing $A$?',
    options: ['4', '3', '2', '1', 'None of the other choices is correct'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 10.4, Strongly Connected Components, trang in 686 (PDF p.707)',
    explanation:
      '<strong>Dạng bài:</strong> Tìm kích thước thành phần liên thông mạnh (SCC) chứa đỉnh $A$.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Từ $A$ đi xuống đỉnh dưới-giữa ($BM$), từ $BM$ đi sang dưới-trái ($BL$), từ $BL$ đi lên về $A$ $\\Rightarrow$ $\{A, BM, BL\}$ tạo thành một chu trình có hướng.<br>' +
      '2. Ba đỉnh còn lại ở cột giữa-trên và cột phải chỉ nhận cung đi vào từ $\{A, BM, BL\}$ chứ không có cung quay ngược lại phía trái.<br>' +
      '<strong>Kết luận:</strong> SCC chứa $A$ gồm <strong>3</strong> đỉnh.'
  },
  {
    id: 'pt3_d02_023',
    stableId: 'PT3-D02-023',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.4 Connectivity',
    question:
      'Let $u, v$ be two vertices on different sides of the bipartite graph $K_{2,2}$. How many paths of length $3$ from $u$ to $v$?',
    options: ['4', '2', '0', '8', 'None of the other choices is correct'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 10.4, Theorem 2, trang in 688–689 (PDF p.709–710)',
    explanation:
      '<strong>Dạng bài:</strong> Đếm số đường đi (walks) độ dài $3$ trên $K_{2,2}$ (tức $C_4$).<br>' +
      '<strong>Các bước giải:</strong> Gọi hai phía là $\\{u, u\'\\}$ và $\\{v, v\'\\}$. Để đi từ $u$ sang $v$ trong $3$ bước:<br>' +
      '- Bước 1: từ $u$ sang phía kia có $2$ cách ($v$ hoặc $v\'$).<br>' +
      '- Bước 2: quay lại phía đầu có $2$ cách ($u$ hoặc $u\'$).<br>' +
      '- Bước 3: đi thẳng tới $v$ chỉ có $1$ cách.<br>' +
      'Tổng số đường đi độ dài $3$ là $2 \\times 2 \\times 1 = 4$.'
  },
  {
    id: 'pt3_d02_024',
    stableId: 'PT3-D02-024',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.4 Connectivity',
    diagramId: 'pt3_d02_q024_cuts',
    question: 'How many cut vertices and cut edges in this graph?',
    options: ['2 and 2', '1 and 1', '2 and 1', '3 and 2', '1 and 3'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 10.4, Cut Vertices, Cut Edges & Example 7, trang in 683 (PDF p.704)',
    explanation:
      '<strong>Dạng bài:</strong> Đếm đỉnh cắt (cut vertices) và cạnh cầu (cut edges).<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Đồ thị gồm $1$ chu trình $6$ đỉnh nối tại đỉnh trên-phải với một nhánh đường đi dài $2$ cạnh (qua đỉnh giữa-trái rồi xuống đỉnh dưới-trái).<br>' +
      '2. Hai cạnh trên nhánh đường đi này không nằm trên chu trình nào nên cả $2$ đều là <strong>cạnh cầu</strong>.<br>' +
      '3. Đỉnh trên-phải (nối chu trình với nhánh) và đỉnh giữa-trái (nối với đỉnh treo dưới-trái) khi xóa sẽ làm đồ thị mất liên thông $\\Rightarrow$ có <strong>2 đỉnh cắt</strong>.<br>' +
      '<strong>Kết luận:</strong> Có <strong>2 and 2</strong> (2 đỉnh cắt và 2 cạnh cầu).'
  },
  {
    id: 'pt3_d02_025',
    stableId: 'PT3-D02-025',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.4 Connectivity',
    diagramId: 'pt3_d02_q025_cutedges',
    question: 'Find the TOTAL number of cut-edges in the two graphs.',
    options: ['0', '1', '2', '3', '4', 'None of the other choices is correct'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 10.4, Cut Edges / Bridges, trang in 683 (PDF p.704)',
    explanation:
      '<strong>Dạng bài:</strong> Đếm tổng số cạnh cầu trong hai đồ thị $X$ và $Y$.<br>' +
      '<strong>Kiến thức cần nhớ:</strong> Một cạnh là cạnh cầu khi và chỉ khi nó <strong>không</strong> thuộc chu trình đơn nào.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Đồ thị $X$ là một chu trình đơn $5$ đỉnh ($C_5$) nên mọi cạnh đều nằm trên chu trình $\\Rightarrow$ $0$ cạnh cầu.<br>' +
      '2. Đồ thị $Y$ gồm $2$ tam giác chung đỉnh giữa; mọi cạnh của $Y$ đều nằm trên một tam giác $\\Rightarrow$ $0$ cạnh cầu (lưu ý: đỉnh giữa là đỉnh cắt, nhưng đề hỏi <em>cut-edges</em>).<br>' +
      '<strong>Kết luận:</strong> Tổng số cạnh cầu là $0 + 0 = 0$.'
  },
  {
    id: 'pt3_d02_026',
    stableId: 'PT3-D02-026',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.4 Connectivity',
    question:
      'Let $u, v$ be two vertices of the graph $K_{2,2}$, one on each side. How many paths of length $4$ between $u$ and $v$?',
    options: ['0', '2', '4', '8', 'None of the other choices is correct'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 10.4, Theorem 2, trang in 688–689 (PDF p.709–710); Section 10.2, Definition 6, trang in 656 (PDF p.677)',
    explanation:
      '<strong>Dạng bài:</strong> Đường đi độ dài chẵn giữa hai đỉnh khác phía của đồ thị hai phía.<br>' +
      '<strong>Mẹo làm nhanh:</strong> Trong đồ thị hai phía, mỗi bước đi luôn chuyển từ phía này sang phía kia. Vì vậy:<br>' +
      '- Độ dài lẻ $\\to$ luôn kết thúc ở <strong>phía đối diện</strong>.<br>' +
      '- Độ dài chẵn ($4$) $\\to$ luôn kết thúc ở <strong>cùng phía</strong> với $u$.<br>' +
      'Vì $u$ và $v$ nằm ở hai phía khác nhau nên không có đường đi độ dài $4$ nào từ $u$ đến $v$ $\\Rightarrow$ <strong>0</strong>.'
  },
  {
    id: 'pt3_d02_027',
    stableId: 'PT3-D02-027',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.4 Connectivity',
    diagramId: 'pt3_d02_q027_scc',
    question: 'How many strongly connected components are there in this graph?',
    options: ['5', '4', '3', '2', '1'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 10.4, Strongly Connected Components, trang in 686 (PDF p.707)',
    explanation:
      '<strong>Dạng bài:</strong> Đếm số thành phần liên thông mạnh (SCC) của đồ thị có hướng.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. $8$ đỉnh vòng ngoài tạo thành một chu trình có hướng khép kín nên cùng thuộc $1$ SCC.<br>' +
      '2. $4$ đỉnh bên trong chỉ nhận cung đi vào từ vòng ngoài, không có cung đi ra vòng ngoài; giữa $4$ đỉnh trong chỉ có $2$ cung một chiều rời nhau nên không tạo chu trình.<br>' +
      '3. Vậy $4$ đỉnh trong tạo thành $4$ SCC đơn lẻ.<br>' +
      '<strong>Kết luận:</strong> Tổng cộng có $1 + 4 = 5$ SCC.'
  },
  {
    id: 'pt3_d02_028',
    stableId: 'PT3-D02-028',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.5 Euler & Hamilton Paths',
    question:
      'Given a simple graph $G$ with the adjacency matrix:<div class="matrix-scroll"><pre class="matrix-pre">[ 0  1  0  0  1 ]\n[ 1  0  1  0  1 ]\n[ 0  1  0  1  0 ]\n[ 0  0  1  0  1 ]\n[ 1  1  0  1  0 ]</pre></div>Choose the correct statement.',
    options: [
      'None of the other choices is correct',
      'G does not have Euler paths',
      'G has Euler paths but no Euler circuits',
      'G has Euler circuits'
    ],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 10.5, Theorems 1 & 2, trang in 696–697 (PDF p.717–718)',
    explanation:
      '<strong>Dạng bài:</strong> Xét đường đi / chu trình Euler từ ma trận kề.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Tính tổng từng hàng để tìm bậc các đỉnh: $\\deg = (2, 3, 2, 2, 3)$.<br>' +
      '2. Đồ thị liên thông (có đường đi $v_1 - v_2 - v_3 - v_4 - v_5$) và có <strong>đúng $2$ đỉnh bậc lẻ</strong> ($v_2, v_5$).<br>' +
      '3. Theo Theorem 2 (Sec. 10.5), $G$ có đường đi Euler nhưng <strong>không</strong> có chu trình Euler.'
  },
  {
    id: 'pt3_d02_029',
    stableId: 'PT3-D02-029',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.5 Euler & Hamilton Paths',
    question: 'Find all values of $m$ and $n$ such that the complete bipartite graph $K_{m,n}$ has Hamilton circuits.',
    options: [
      'None of the other choices is correct',
      '$m = n$ and $m \\ge 2$',
      '$m = n$ and $m \\ge 3$',
      '$m > n$ and $n \\ge 2$',
      '$m > n$ and $n \\ge 3$'
    ],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 10.5, Hamilton Circuits, trang in 698–701 (PDF p.719–722)',
    explanation:
      '<strong>Dạng bài:</strong> Điều kiện để $K_{m,n}$ có chu trình Hamilton.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Một chu trình Hamilton đi luân phiên giữa hai tập đỉnh nên số đỉnh hai phía phải bằng nhau: $m = n$.<br>' +
      '2. Để tạo được chu trình đơn (độ dài $\\ge 3$ trong đơn đồ thị), tổng số đỉnh $2m \\ge 4 \\Rightarrow m \\ge 2$ (với $m = n = 2$, $K_{2,2} \\cong C_4$ có chu trình Hamilton).<br>' +
      '<strong>Kết luận:</strong> $m = n$ và $m \\ge 2$.'
  },
  {
    id: 'pt3_d02_030',
    stableId: 'PT3-D02-030',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.5 Euler & Hamilton Paths',
    question: 'Which graph has NO Euler circuits?<br>(i) $W_4$ &nbsp;&nbsp; (ii) $Q_4$ &nbsp;&nbsp; (iii) $C_4$ &nbsp;&nbsp; (iv) $K_5$',
    options: ['(i)', '(ii)', '(iii)', '(iv)'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 10.5, Theorem 1, trang in 696 (PDF p.717)',
    explanation:
      '<strong>Dạng bài:</strong> Kiểm tra điều kiện chu trình Euler (mọi đỉnh đều bậc chẵn).<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '- $W_4$ có $4$ đỉnh vành bậc $3$ (lẻ) $\\Rightarrow$ <strong>không</strong> có chu trình Euler.<br>' +
      '- $Q_4$ (mọi đỉnh bậc $4$), $C_4$ (mọi đỉnh bậc $2$), $K_5$ (mọi đỉnh bậc $4$) đều có mọi đỉnh bậc chẵn nên đều có chu trình Euler.'
  }
];

export const DE02_BATCH_03_SLOTS = [
  { slotNumber: 21, sourceKey: 'PT3-D02-021', status: 'ready', questionId: 'pt3_d02_021' },
  {
    slotNumber: 22,
    sourceKey: 'PT3-D02-022',
    status: 'ready',
    questionId: 'pt3_d01_015',
    rosenRef: 'Rosen 7th Ed., Section 10.4, Cut edges / Bridges & Example 7, trang in 683 (PDF p.704)'
  },
  { slotNumber: 23, sourceKey: 'PT3-D02-023', status: 'ready', questionId: 'pt3_d02_023' },
  { slotNumber: 24, sourceKey: 'PT3-D02-024', status: 'ready', questionId: 'pt3_d02_024' },
  { slotNumber: 25, sourceKey: 'PT3-D02-025', status: 'ready', questionId: 'pt3_d02_025' },
  { slotNumber: 26, sourceKey: 'PT3-D02-026', status: 'ready', questionId: 'pt3_d02_026' },
  { slotNumber: 27, sourceKey: 'PT3-D02-027', status: 'ready', questionId: 'pt3_d02_027' },
  { slotNumber: 28, sourceKey: 'PT3-D02-028', status: 'ready', questionId: 'pt3_d02_028' },
  { slotNumber: 29, sourceKey: 'PT3-D02-029', status: 'ready', questionId: 'pt3_d02_029' },
  { slotNumber: 30, sourceKey: 'PT3-D02-030', status: 'ready', questionId: 'pt3_d02_030' }
];
