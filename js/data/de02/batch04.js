/**
 * Đề 02 — Lô 4 (Câu 031–040)
 */

export const DE02_BATCH_04_QUESTIONS = [
  {
    id: 'pt3_d02_031',
    stableId: 'PT3-D02-031',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.5 Euler & Hamilton Paths',
    diagramId: 'pt3_d02_q031_euler',
    question: 'Choose the correct statement.',
    options: [
      'The graph does not have Euler paths',
      'The graph has Euler circuits',
      'The graph has Euler paths',
      'The graph has Euler paths but not Euler circuits'
    ],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 10.5, Theorems 1 & 2, trang in 696–697 (PDF p.717–718)',
    explanation:
      '<strong>Dạng bài:</strong> Xét tính chất Euler của đồ thị bằng cách đếm đỉnh bậc lẻ.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Đồ thị gồm $3$ chu trình rời nhau được nối thêm bởi $3$ đoạn thẳng: góc trên-phải nối vào hình vuông trong, góc dưới-phải hình vuông trong nối vào tâm, tâm nối sang đỉnh trái hình thoi.<br>' +
      '2. Có $4$ đỉnh có bậc $3$ (bậc lẻ) là các đầu mút bậc $1$ cộng thêm $2$ bậc từ chu trình.<br>' +
      '3. Vì số đỉnh bậc lẻ là $4 \\notin \\{0, 2\\}$, đồ thị <strong>không</strong> có đường đi Euler.'
  },
  {
    id: 'pt3_d02_032',
    stableId: 'PT3-D02-032',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.5 Euler & Hamilton Paths',
    question:
      'Let $S$ be the set of all graphs with degree sequence $[2, 2, 2, 2, 2, 2]$. Which of the following is TRUE:<br>(i) $\\exists G \\in S : G$ has an Euler circuit<br>(ii) $\\exists G \\in S : G$ has an Euler path, but no Euler circuits<br>(iii) $\\forall G \\in S : G$ has no Euler paths',
    options: ['(i)', '(ii)', '(iii)', 'None of the other choices'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 10.5, Theorem 1, trang in 696 (PDF p.717)',
    explanation:
      '<strong>Dạng bài:</strong> Mệnh đề lượng từ với tập đồ thị có cùng dãy bậc $[2,2,2,2,2,2]$.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Chu trình $C_6$ thuộc $S$, liên thông và mọi đỉnh bậc $2$ (chẵn) nên có chu trình Euler $\\Rightarrow$ <strong>(i) ĐÚNG</strong>.<br>' +
      '2. Mọi đồ thị trong $S$ đều có $0$ đỉnh bậc lẻ nên không thể có đường đi Euler mà không có chu trình Euler $\\Rightarrow$ (ii) sai; và (iii) sai vì $C_6$ có chu trình/đường đi Euler.'
  },
  {
    id: 'pt3_d02_033',
    stableId: 'PT3-D02-033',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.5 Euler & Hamilton Paths',
    question:
      'Let $S$ be the set of all directed graphs with the sequence of (out-degree, in-degree): $[(2, 2), (2, 2), (2, 1), (2, 3)]$. Which of the following is TRUE:<br>(i) $\\forall G \\in S : G$ has no Euler paths<br>(ii) $\\exists G \\in S : G$ has an Euler circuit<br>(iii) $\\exists G \\in S : G$ has an Euler path, but no Euler circuits',
    options: ['(i)', '(ii)', '(iii)', 'None of the other choices'],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 10.5, Euler Paths and Circuits in Directed Graphs, trang in 697, 703 (PDF p.718, 724)',
    explanation:
      '<strong>Dạng bài:</strong> Điều kiện đường đi / chu trình Euler trên đồ thị có hướng.<br>' +
      '<strong>Kiến thức cần nhớ:</strong> Đồ thị có hướng liên thông yếu có đường đi Euler (không phải chu trình) khi và chỉ khi có đúng $1$ đỉnh $\\deg^+ - \\deg^- = 1$ (điểm đầu), đúng $1$ đỉnh $\\deg^- - \\deg^+ = 1$ (điểm cuối), và mọi đỉnh còn lại $\\deg^+ = \\deg^-$.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Bốn đỉnh có hiệu $(\\deg^+ - \\deg^-)$ lần lượt là $0, 0, +1, -1$.<br>' +
      '2. Có thể dựng đơn đồ thị có hướng liên thông yếu thỏa mãn dãy bậc này $\\Rightarrow$ đồ thị đó có đường đi Euler nhưng không có chu trình Euler $\\Rightarrow$ <strong>(iii) ĐÚNG</strong>.'
  },
  {
    id: 'pt3_d02_034',
    stableId: 'PT3-D02-034',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.5 Euler & Hamilton Paths',
    question:
      'Which of the following propositions is TRUE:<br>(i) If $K_{1,2}$ has a Hamilton path, then $K_2$ has an Hamilton circuit<br>(ii) If $W_4$ has a Hamilton path, then $K_{4,3}$ has an Euler path<br>(iii) If $K_{4,5}$ has an Euler path, then $Q_3$ has a Hamilton circuit',
    options: ['(i)', '(ii)', '(iii)', 'None of the other choices'],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 10.5, Theorems 1–2 & Definition 2, trang in 696–698 (PDF p.717–719)',
    explanation:
      '<strong>Dạng bài:</strong> Đánh giá chân trị của phép kéo theo $P \\to Q$.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Xét (i): $K_{1,2}$ ($P_3$) có đường đi Hamilton (Đúng); $K_2$ chỉ có $2$ đỉnh nên không có chu trình đơn (Sai) $\\Rightarrow$ Đúng $\\to$ Sai = <strong>Sai</strong>.<br>' +
      '2. Xét (ii): $W_4$ có đường đi Hamilton (Đúng); $K_{4,3}$ có $4$ đỉnh bậc $3$ và $3$ đỉnh bậc $4$ ($4$ đỉnh bậc lẻ $\\ne 0, 2$) nên không có đường đi Euler (Sai) $\\Rightarrow$ Đúng $\\to$ Sai = <strong>Sai</strong>.<br>' +
      '3. Xét (iii): $K_{4,5}$ có $4$ đỉnh bậc $5$ và $5$ đỉnh bậc $4$ ($4$ đỉnh bậc lẻ) nên không có đường đi Euler (Sai); $Q_3$ có chu trình Hamilton (Đúng) $\\Rightarrow$ Sai $\\to$ Đúng = <strong>ĐÚNG</strong>.'
  },
  {
    id: 'pt3_d02_035',
    stableId: 'PT3-D02-035',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.5 Euler & Hamilton Paths',
    question: 'For what values of $n$ does the graph $Q_n$ have Hamilton circuits?',
    options: ['$n$ is even', '$n$ is odd', 'no values of $n$', '$n > 1$', 'None of the other choices is correct'],
    answer: 3,
    rosenRef: 'Rosen 7th Ed., Section 10.5, Hamilton Circuits & Gray Codes, trang in 698–701 (PDF p.719–722)',
    explanation:
      '<strong>Dạng bài:</strong> Chu trình Hamilton trên siêu lập phương $Q_n$.<br>' +
      '<strong>Kiến thức cần nhớ:</strong> Với $n = 1$, $Q_1 \\cong K_2$ chỉ có $2$ đỉnh nên không có chu trình Hamilton. Với mọi $n \\ge 2$ (tức $n > 1$), mã Gray (Gray code) cho phép tạo một chu trình Hamilton đi qua tất cả $2^n$ đỉnh của $Q_n$.'
  },
  {
    id: 'pt3_d02_036',
    stableId: 'PT3-D02-036',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.5 Euler & Hamilton Paths',
    diagramId: 'pt3_d02_q036_euler',
    question: 'Choose an Euler circuit of the graph.',
    options: [
      'The graph has no Euler circuits',
      'd-e-f-b-e-i-j-f-c-a-d-h-g-c-a-d',
      'a-d-e-b-f-e-d-c-f-j-i-e-d-h-g-c-a',
      'a-d-e-b-f-j-i-e-f-c-d-h-g-c-a',
      'None of the other choices is correct'
    ],
    answer: 3,
    rosenRef: 'Rosen 7th Ed., Section 10.5, Theorem 1 & Algorithm 1, trang in 696 (PDF p.717)',
    explanation:
      '<strong>Dạng bài:</strong> Kiểm tra chu trình Euler hợp lệ trên đồ thị $14$ cạnh.<br>' +
      '<strong>Mẹo làm nhanh:</strong> Một chu trình Euler phải đi qua <strong>đúng $|E| = 14$ cạnh</strong> (tức có $15$ đỉnh trong chuỗi), không lặp cạnh nào.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '- Đồ thị có mọi đỉnh bậc chẵn ($2$ hoặc $4$) nên có chu trình Euler.<br>' +
      '- Chuỗi <code>d-e-f-...-a-d</code> có $16$ đỉnh ($15$ cạnh, lặp cạnh $a-d$) $\\Rightarrow$ loại.<br>' +
      '- Chuỗi <code>a-d-e-b-f-e-d-...</code> có $17$ đỉnh ($16$ cạnh, lặp $d-e$) $\\Rightarrow$ loại.<br>' +
      '- Chuỗi <code>a-d-e-b-f-j-i-e-f-c-d-h-g-c-a</code> có đúng $15$ đỉnh ($14$ cạnh phân biệt), khép kín tại $a$ $\\Rightarrow$ <strong>Hợp lệ</strong>.'
  },
  {
    id: 'pt3_d02_037',
    stableId: 'PT3-D02-037',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.5 Euler & Hamilton Paths',
    diagramId: 'pt3_d02_q037_ham',
    question: 'Choose the correct statement about the graph.',
    options: [
      'It has a Hamilton circuit',
      'It does not have Hamilton paths',
      'It has a Hamilton path but does not have Hamilton circuits',
      'None of the choices is correct'
    ],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 10.5, Definition 2 (Hamilton Paths and Circuits), trang in 698 (PDF p.719)',
    explanation:
      '<strong>Dạng bài:</strong> Nhận diện đường đi / chu trình Hamilton.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Đồ thị gồm $2$ tam giác nối với nhau qua đúng $1$ cạnh cầu ở giữa.<br>' +
      '2. Để đi qua mọi đỉnh của cả hai tam giác, ta có thể đi hết $3$ đỉnh tam giác trái $\\to$ qua cầu $\\to$ đi hết $3$ đỉnh tam giác phải (có đường đi Hamilton).<br>' +
      '3. Tuy nhiên, không thể quay về đỉnh xuất phát mà không đi qua lại cạnh cầu và đỉnh nối $\\Rightarrow$ <strong>không có chu trình Hamilton</strong>.'
  },
  {
    id: 'pt3_d02_038',
    stableId: 'PT3-D02-038',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.6 Shortest-Path Problems',
    diagramId: 'pt3_d02_q038_dijk',
    question: 'What is the shortest path between $G$ and $A$?',
    options: ['G-D-B-A', 'G-F-C-A', 'G-E-A', 'G-B-A'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 10.6, Algorithm 1 (Dijkstra\'s Algorithm), trang in 711–712 (PDF p.732–733)',
    explanation:
      '<strong>Dạng bài:</strong> Tìm đường đi ngắn nhất từ $G$ đến $A$ bằng thuật toán Dijkstra.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Từ $G$: $d(F) = 7$, $d(D) = 8$.<br>' +
      '2. Từ $F(7)$: $d(E) = 7 + 3 = 10$, $d(C) = 7 + 5 = 12$.<br>' +
      '3. Từ $D(8)$: $d(B) = 8 + 7 = 15$.<br>' +
      '4. Từ $E(10)$: $d(B) = \\min(15, 10 + 5) = 15$, $d(C) = \\min(12, 10 + 6) = 12$.<br>' +
      '5. Từ $C(12)$: $d(A) = 12 + 8 = 20$ (qua <code>G-F-C-A</code>).<br>' +
      '<strong>Loại trừ:</strong> <code>G-D-B-A</code> dài $8+7+8=23$; <code>G-E-A</code> và <code>G-B-A</code> không có cạnh trực tiếp.'
  },
  {
    id: 'pt3_d02_039',
    stableId: 'PT3-D02-039',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.6 Shortest-Path Problems',
    diagramId: 'pt3_d02_q039_dijk',
    question: 'Apply the Dijkstra algorithm to find the shortest path from $A$ to $Z$. How many vertices are NOT chosen?',
    options: ['1', '2', '3', '4', 'None of the other choices is correct'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 10.6, Algorithm 1 (Dijkstra\'s Algorithm), trang in 711–712 (PDF p.732–733)',
    explanation:
      '<strong>Dạng bài:</strong> Theo dõi số đỉnh chưa được cố định khi Dijkstra dừng tại $Z$ (chú ý cạnh $A-C = 7$).<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Chọn <code>A</code> ($0$). Cập nhật: $L(B)=2, L(C)=7$.<br>' +
      '2. Chọn <code>B</code> ($2$). Cập nhật: $L(E)=5, L(D)=9, L(C)=7$.<br>' +
      '3. Chọn <code>E</code> ($5$). Cập nhật: $L(Z)=8, L(D)=9, L(C)=7$.<br>' +
      '4. Chọn <code>C</code> ($7$).<br>' +
      '5. Chọn <code>Z</code> ($8$) $\\Rightarrow$ Thuật toán dừng.<br>' +
      '<strong>Kết luận:</strong> Có $5$ đỉnh được chọn ($A, B, E, C, Z$), chỉ còn <strong>1</strong> đỉnh là $D$ không được chọn.'
  },
  {
    id: 'pt3_d02_040',
    stableId: 'PT3-D02-040',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.6 Shortest-Path Problems',
    diagramId: 'pt3_d02_q040_dijk',
    question: 'Apply the Dijkstra algorithm to find the shortest path from $a$ to $z$. What are the first $4$ vertices chosen?',
    options: ['a, d, b, c', 'a, d, e, z', 'a, b, d, c', 'a, b, c, z', 'None of the other choices is correct'],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 10.6, Algorithm 1 & Example 2, trang in 712 (PDF p.733)',
    explanation:
      '<strong>Dạng bài:</strong> Tìm thứ tự $4$ đỉnh đầu tiên được chọn trong thuật toán Dijkstra.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '1. Chọn <code>a</code> ($0$). Cập nhật: $L(b)=3, L(d)=5$.<br>' +
      '2. Chọn <code>b</code> ($3$). Cập nhật: $L(d)=\\min(5, 3+1)=4, L(c)=3+6=9$.<br>' +
      '3. Chọn <code>d</code> ($4$). Cập nhật: $L(c)=\\min(9, 4+1)=5, L(e)=4+2=6$.<br>' +
      '4. Trong các đỉnh chưa thăm ($c:5, e:6$), chọn <code>c</code> ($5$).<br>' +
      '<strong>Kết luận:</strong> Bốn đỉnh đầu tiên là <code>a, b, d, c</code>.'
  }
];

export const DE02_BATCH_04_SLOTS = [
  { slotNumber: 31, sourceKey: 'PT3-D02-031', status: 'ready', questionId: 'pt3_d02_031' },
  { slotNumber: 32, sourceKey: 'PT3-D02-032', status: 'ready', questionId: 'pt3_d02_032' },
  { slotNumber: 33, sourceKey: 'PT3-D02-033', status: 'ready', questionId: 'pt3_d02_033' },
  { slotNumber: 34, sourceKey: 'PT3-D02-034', status: 'ready', questionId: 'pt3_d02_034' },
  { slotNumber: 35, sourceKey: 'PT3-D02-035', status: 'ready', questionId: 'pt3_d02_035' },
  { slotNumber: 36, sourceKey: 'PT3-D02-036', status: 'ready', questionId: 'pt3_d02_036' },
  { slotNumber: 37, sourceKey: 'PT3-D02-037', status: 'ready', questionId: 'pt3_d02_037' },
  { slotNumber: 38, sourceKey: 'PT3-D02-038', status: 'ready', questionId: 'pt3_d02_038' },
  { slotNumber: 39, sourceKey: 'PT3-D02-039', status: 'ready', questionId: 'pt3_d02_039' },
  { slotNumber: 40, sourceKey: 'PT3-D02-040', status: 'ready', questionId: 'pt3_d02_040' }
];
