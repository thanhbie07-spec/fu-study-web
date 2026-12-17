/**
 * Đề 02 — Lô 11 (Câu 101–110)
 */

export const DE02_BATCH_11_QUESTIONS = [
  {
    id: 'pt3_d02_101',
    stableId: 'PT3-D02-101',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.4 Connectivity',
    diagramId: 'pt3_d02_q101_cc',
    question: 'How many connected components in the graph?',
    options: ['3', '0', '1', '2', '13', 'None of the other choices is correct'],
    answer: 3,
    rosenRef: 'Rosen 7th Ed., Section 10.4, Connected Components, trang in 681–682 (PDF p.702–703)',
    explanation:
      '<strong>Dạng bài:</strong> Đếm số thành phần liên thông (connected components) của đồ thị.<br>' +
      '<strong>Lưu ý quan trọng:</strong> Trong hình vẽ đồ thị phẳng/không phẳng, những chỗ hai cạnh cắt nhau mà <strong>không có chấm tròn đỉnh</strong> thì không phải là đỉnh giao nhau.<br>' +
      '<strong>Các bước đếm:</strong><br>' +
      '- <em>Thành phần 1</em> ($8$ đỉnh): hình vuông ngoài ($4$ đỉnh) nối với hình vuông trong ($4$ đỉnh) qua cạnh chéo ở góc trên bên phải.<br>' +
      '- <em>Thành phần 2</em> ($5$ đỉnh): hình thoi xoay $45^\\circ$ ($4$ đỉnh) nối với $1$ đỉnh nằm chính giữa tâm.<br>' +
      'Hai phần này không có cạnh nào nối với nhau $\\Rightarrow$ đồ thị có đúng <strong>2</strong> thành phần liên thông.'
  },
  {
    id: 'pt3_d02_102',
    stableId: 'PT3-D02-102',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.4 Connectivity',
    question: 'How many paths of length $3$ between two different vertices in the graph $K_4$?',
    options: ['5', '9', '3', '7', 'None of the other choices is correct'],
    answer: 3,
    rosenRef: 'Rosen 7th Ed., Section 10.4, Theorem 2 (Counting Paths Between Vertices), trang in 688–689 (PDF p.709–710)',
    explanation:
      '<strong>Dạng bài:</strong> Đếm số đường đi (walk) độ dài $r$ giữa hai đỉnh phân biệt trong đồ thị.<br>' +
      '<strong>Công thức (Rosen 10.4, Định lý 2):</strong> Số đường đi độ dài $r$ từ đỉnh $i$ đến đỉnh $j$ bằng phần tử $(A^r)_{ij}$, với $A$ là ma trận kề.<br>' +
      '<strong>Cách giải nhanh cho $K_4$:</strong><br>' +
      '1. Ma trận kề $A$ của $K_4$ có $0$ trên đường chéo và $1$ ở mọi vị trí $i \\neq j$.<br>' +
      '2. $A^2$ có phần tử đường chéo bằng $3$ và ngoài đường chéo bằng $2$.<br>' +
      '3. Với $u \\neq v$: $(A^3)_{uv} = \\sum_k (A^2)_{uk} A_{kv} = (A^2)_{uv}\\cdot 0 + (A^2)_{uu}\\cdot 1 + \\sum_{k \\notin \\{u,v\\}} (A^2)_{uk}\\cdot 1 = 3 + 2 + 2 = 7$.<br>' +
      '<em>Kiểm tra trực tiếp:</em> Đường đi $u \\to x \\to y \\to v$ ($x \\neq u, y \\neq x, y \\neq v$): nếu $x = v$ thì $y$ có $3$ lựa chọn; nếu $x \\notin \\{u, v\\}$ ($2$ lựa chọn) thì $y$ có $2$ lựa chọn $\\Rightarrow 3 + 2 \\cdot 2 = 7$.'
  },
  {
    id: 'pt3_d02_103',
    stableId: 'PT3-D02-103',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.6 Shortest-Path Problems',
    diagramId: 'pt3_d02_q103_dijk',
    question: 'Find the length of the shortest path from $A$ to $F$.',
    options: ['6', '7', '8', '9', '5'],
    answer: 0,
    rosenRef: "Rosen 7th Ed., Section 10.6, Dijkstra's Algorithm (Algorithm 1), trang in 711–712 (PDF p.732–733)",
    explanation:
      '<strong>Dạng bài:</strong> Tìm độ dài đường đi ngắn nhất bằng thuật toán Dijkstra.<br>' +
      '<strong>Các bước giải (từ $A$ đến $F$):</strong><br>' +
      '- Khởi tạo: $d(A)=0$.<br>' +
      '- Từ $A$: $d(E)=1$, $d(B)=2$. Chọn $E$ ($1$).<br>' +
      '- Từ $E$: $d(B)=\\min(2, 1+1)=2$, $d(C)=1+3=4$, $d(D)=1+5=6$. Chọn $B$ ($2$).<br>' +
      '- Từ $B$: $d(C)=\\min(4, 2+3)=4$. Chọn $C$ ($4$).<br>' +
      '- Từ $C$: $d(F)=4+2=6$, $d(D)=\\min(6, 4+4)=6$. Chọn $F$ ($6$).<br>' +
      'Đường đi ngắn nhất là <code>A - E - C - F</code> có độ dài $1 + 3 + 2 = 6$.'
  },
  {
    id: 'pt3_d02_104',
    stableId: 'PT3-D02-104',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.6 Shortest-Path Problems',
    diagramId: 'pt3_d02_q104_dijk',
    question: 'Find the length of the shortest path from $a$ to $z$.',
    options: ['None of the other choices is correct', '9', '8', '13', '11'],
    answer: 3,
    rosenRef: "Rosen 7th Ed., Section 10.6, Dijkstra's Algorithm (Algorithm 1), trang in 711–712 (PDF p.732–733)",
    explanation:
      '<strong>Dạng bài:</strong> Tìm độ dài đường đi ngắn nhất bằng thuật toán Dijkstra.<br>' +
      '<strong>Các bước giải (từ $a$ đến $z$):</strong><br>' +
      '1. $d(a)=0$, $d(b)=3$, $d(c)=7$. Chọn $b$ ($3$).<br>' +
      '2. Từ $b$: $d(c)=\\min(7, 3+2)=5$, $d(d)=3+6=9$. Chọn $c$ ($5$).<br>' +
      '3. Từ $c$: $d(d)=\\min(9, 5+1)=6$, $d(e)=5+6=11$. Chọn $d$ ($6$).<br>' +
      '4. Từ $d$: $d(e)=\\min(11, 6+2)=8$, $d(z)=6+8=14$. Chọn $e$ ($8$).<br>' +
      '5. Từ $e$: $d(z)=\\min(14, 8+5)=13$.<br>' +
      'Đường đi ngắn nhất là <code>a - b - c - d - e - z</code> có độ dài $3 + 2 + 1 + 2 + 5 = 13$.'
  },
  {
    id: 'pt3_d02_105',
    stableId: 'PT3-D02-105',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.6 Shortest-Path Problems',
    diagramId: 'pt3_d02_q105_dijk',
    question: 'How many shortest paths are there from $B$ to $G$?',
    options: ['1', '2', '3', '4'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 10.6, Shortest-Path Problems & Algorithm 1, trang in 710–712 (PDF p.731–733)',
    explanation:
      '<strong>Dạng bài:</strong> Đếm số đường đi ngắn nhất giữa hai đỉnh.<br>' +
      '<strong>Các bước giải (Dijkstra từ $B$):</strong><br>' +
      '- $d(B)=0$, $d(E)=5$, $d(C)=6$, $d(D)=7$.<br>' +
      '- $d(F) = \\min(d(E)+3, d(C)+5, d(D)+6) = \\min(8, 11, 13) = 8$ (qua <code>B - E - F</code>).<br>' +
      '- $d(G) = \\min(d(D)+8, d(F)+7) = \\min(7+8, 8+7) = 15$.<br>' +
      'Có đúng <strong>2</strong> đường đi ngắn nhất cùng đạt độ dài $15$: <code>B - D - G</code> ($7+8=15$) và <code>B - E - F - G</code> ($5+3+7=15$).'
  },
  {
    id: 'pt3_d02_106',
    stableId: 'PT3-D02-106',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    question: 'Find the maximum number of internal vertices of a full $3$-ary tree of height $3$.',
    options: ['13', '17', '19', '21'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 11.1, Theorems 3–5, trang in 752–754 (PDF p.773–775)',
    explanation:
      '<strong>Dạng bài:</strong> Tìm số đỉnh trong tối đa của cây $m$-phân đầy đủ có chiều cao $h$.<br>' +
      '<strong>Công thức:</strong> Cây $m$-phân chiều cao $h$ có tối đa $m^k$ đỉnh ở mức $k$. Vì các đỉnh ở mức $h$ đều là lá, đỉnh trong chỉ có thể nằm ở các mức $0, 1, \\dots, h - 1$.<br>' +
      'Số đỉnh trong tối đa $= \\sum_{k=0}^{h-1} m^k = \\frac{m^h - 1}{m - 1}$.<br>' +
      '<strong>Áp dụng ($m=3, h=3$):</strong> $3^0 + 3^1 + 3^2 = 1 + 3 + 9 = 13$.'
  },
  {
    id: 'pt3_d02_107',
    stableId: 'PT3-D02-107',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    diagramId: 'pt3_d02_q107_trees',
    question: 'Which graphs are trees?',
    options: ['(i)', '(ii)', '(iii)', 'All of (i), (ii) and (iii)', 'None of the other choices is correct'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 11.1, Definition 1 (Trees), trang in 746 (PDF p.767)',
    explanation:
      '<strong>Dạng bài:</strong> Nhận diện cây (tree).<br>' +
      '<strong>Định nghĩa:</strong> Cây là một đồ thị vô hướng <strong>liên thông</strong> và <strong>không có chu trình đơn</strong>.<br>' +
      '<strong>Kiểm tra từng hình:</strong><br>' +
      '- <strong>(i)</strong>: Có $7$ đỉnh, $6$ cạnh, liên thông và không chu trình $\\Rightarrow$ <strong>là cây</strong>.<br>' +
      '- <strong>(ii)</strong>: Có cạnh song song ở cạnh trên cùng (tạo chu trình độ dài $2$) $\\Rightarrow$ không phải cây.<br>' +
      '- <strong>(iii)</strong>: Không liên thông (có $2$ thành phần rời nhau) $\\Rightarrow$ không phải cây.'
  },
  {
    id: 'pt3_d02_108',
    stableId: 'PT3-D02-108',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    diagramId: 'pt3_d02_q051_tree',
    question: 'How many ancestors of the vertex $d$?',
    options: ['1', '0', '2', '3', 'None of the other choices is correct'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 11.1, Definition 2 (Ancestors), trang in 747–748 (PDF p.768–769)',
    explanation:
      '<strong>Dạng bài:</strong> Đếm số tổ tiên (ancestors) của một đỉnh trong cây có gốc.<br>' +
      '<strong>Các bước giải:</strong> Đường đi từ gốc $a$ đến đỉnh $d$ chỉ gồm $a \\to d$. Không tính chính $d$, đỉnh $d$ có duy nhất <strong>1</strong> tổ tiên là $a$.'
  },
  {
    id: 'pt3_d02_109',
    stableId: 'PT3-D02-109',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    question: 'Find the least number of leaves in a balanced full $4$-ary tree of height $3$.',
    options: ['19', '20', '15', '17', 'None of the other choices is correct'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 11.1, Balanced m-ary Trees & Theorem 5, trang in 753–754 (PDF p.774–775)',
    explanation:
      '<strong>Dạng bài:</strong> Tìm số lá ít nhất của cây $m$-phân đầy đủ cân bằng.<br>' +
      '<strong>Kiến thức cần nhớ:</strong> Cây cân bằng chiều cao $h$ có mọi lá nằm ở mức $h - 1$ hoặc $h$, nên các mức $0, 1, \\dots, h - 1$ đều phải đầy đỉnh.<br>' +
      '<strong>Các bước giải ($m=4, h=3$):</strong><br>' +
      '1. Mức $2$ có đủ $4^2 = 16$ đỉnh.<br>' +
      '2. Để cây đạt chiều cao $3$, ít nhất $1$ đỉnh ở mức $2$ phải là đỉnh trong (sinh ra $4$ lá ở mức $3$).<br>' +
      '3. Khi đó $16 - 1 = 15$ đỉnh còn lại ở mức $2$ là lá.<br>' +
      '4. Tổng số lá ít nhất $= 15 + 4 = 19$ (công thức nhanh: $m^{h-1} - 1 + m$).'
  },
  {
    id: 'pt3_d02_110',
    stableId: 'PT3-D02-110',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.2 Applications of Trees',
    diagramId: 'pt3_d02_q110_prefix',
    question: 'Given a prefix code represented by the binary tree, decode the message <code>010111011</code>.',
    options: ['sure', 'fun', 'sun', 'fur', 'None of the other choices is correct'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 11.2, Prefix Codes, trang in 762–763 (PDF p.783–784)',
    explanation:
      '<strong>Dạng bài:</strong> Giải mã chuỗi bit bằng cây mã tiền tố.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Đọc từ mã từ gốc đến từng lá: <code>e: 00</code>, <code>f: 010</code>, <code>n: 011</code>, <code>r: 10</code>, <code>s: 110</code>, <code>u: 111</code>.<br>' +
      '2. Tách chuỗi <code>010111011</code> từ trái sang phải: <code>010</code> (f) | <code>111</code> (u) | <code>011</code> (n) $\\Rightarrow$ <strong>fun</strong>.'
  }
];

export const DE02_BATCH_11_SLOTS = [
  { slotNumber: 101, sourceKey: 'PT3-D02-101', status: 'ready', questionId: 'pt3_d02_101' },
  { slotNumber: 102, sourceKey: 'PT3-D02-102', status: 'ready', questionId: 'pt3_d02_102' },
  { slotNumber: 103, sourceKey: 'PT3-D02-103', status: 'ready', questionId: 'pt3_d02_103' },
  { slotNumber: 104, sourceKey: 'PT3-D02-104', status: 'ready', questionId: 'pt3_d02_104' },
  { slotNumber: 105, sourceKey: 'PT3-D02-105', status: 'ready', questionId: 'pt3_d02_105' },
  { slotNumber: 106, sourceKey: 'PT3-D02-106', status: 'ready', questionId: 'pt3_d02_106' },
  { slotNumber: 107, sourceKey: 'PT3-D02-107', status: 'ready', questionId: 'pt3_d02_107' },
  { slotNumber: 108, sourceKey: 'PT3-D02-108', status: 'ready', questionId: 'pt3_d02_108' },
  { slotNumber: 109, sourceKey: 'PT3-D02-109', status: 'ready', questionId: 'pt3_d02_109' },
  { slotNumber: 110, sourceKey: 'PT3-D02-110', status: 'ready', questionId: 'pt3_d02_110' }
];
