import { FE_TOPICS } from './feExams.js';

/**
 * 24 câu hỏi vận dụng và suy luận nhiều bước (V5.5 P1).
 * Chỉ bám sát các chủ đề đã có trong feExams.js / feLessons.js / notebook.js.
 * KHÔNG gắn thuộc tính `photo` để giữ nguyên bộ lọc "Chỉ câu soạn theo vở" = 40 câu.
 * KHÔNG gắn nhãn đề gốc; không bịa số trang PDF hay số ảnh nguồn.
 * Toàn bộ đề/lựa chọn tiếng Anh, lời giải từng bước + bẫy tiếng Việt, không khóa trộn.
 */
const rows = [
  [
    'fe_v55_01', '5.1', 'medium', 'induct_base_step',
    'To prove by strong induction that every postage amount $n \\ge 12$ cents can be formed using only 4-cent and 5-cent stamps, using the step "$n$ follows from $n - 4$", what is the minimum set of base cases required?',
    ['12 only', '12, 13, 14', '12, 13, 14, 15', '12, 13, 14, 15, 16'],
    2,
    '<strong>Các bước giải:</strong><br>1. Bước quy nạp dùng $P(k-3)$ (tức thêm một tem 4 cent vào số tiền $n-4$) để suy ra $P(k+1)$.<br>2. Để mọi $n \\ge 16$ đều lùi được về một trường hợp cơ sở bằng cách trừ 4 liên tiếp, ta cần kiểm tra đủ 4 số nguyên liên tiếp đầu tiên: 12, 13, 14, 15.<br>3. Kiểm tra nhanh: $12=3\\times 4$, $13=2\\times 4+5$, $14=4+2\\times 5$, $15=3\\times 5$.<br><strong>Bẫy cần tránh:</strong> Chỉ kiểm tra $n=12$ là thiếu vì $13, 14, 15$ không thể suy ra bằng cách cộng 4 từ 12.'
  ],
  [
    'fe_v55_02', '5.1', 'hard', 'induct_flaw',
    'A famous faulty induction proof claims that all horses in any finite set of $n \\ge 1$ horses have the same color by splitting a set of $k+1$ horses into the first $k$ and the last $k$ horses. Where does the inductive step $P(k) \\to P(k+1)$ actually fail?',
    [
      'At the base case $n = 1$',
      'At $k = 1$, because the first 1 horse and the last 1 horse do not overlap',
      'At $k = 2$, because three horses cannot be split into two pairs',
      'It fails only for infinite sets of horses'
    ],
    1,
    '<strong>Các bước giải:</strong><br>1. Với $n=1$, một con ngựa duy nhất đương nhiên cùng màu với chính nó nên cơ sở $P(1)$ đúng.<br>2. Với $k=1$ (tập có 2 con ngựa $\\{h_1, h_2\\}$), hai tập con là $\\{h_1\\}$ và $\\{h_2\\}$ hoàn toàn rời nhau, không có con ngựa chung để bắc cầu tính cùng màu.<br>3. Với $k \\ge 2$, giao của $k$ con đầu và $k$ con cuối luôn khác rỗng nên lập luận bắc cầu mới hợp lệ.<br><strong>Bẫy cần tránh:</strong> Nhầm tưởng trường hợp cơ sở $n=1$ sai hoặc quy nạp luôn đúng khi mệnh đề đúng với mọi $k \\ge 2$.'
  ],
  [
    'fe_v55_03', '5.3', 'medium', 'struct_inv',
    'A set $S \\subseteq \\mathbb{Z}^2$ is defined recursively: $(1, 2) \\in S$; if $(a, b) \\in S$, then $(a + 2, b + 3) \\in S$ and $(a + 4, b + 6) \\in S$. Which ordered pair can belong to $S$?',
    ['(5, 9)', '(7, 11)', '(6, 10)', '(9, 12)'],
    1,
    '<strong>Các bước giải:</strong><br>1. Tính bất biến tuyến tính $I(a,b) = 3a - 2b$ tại phần tử cơ sở: $I(1,2) = 3(1) - 2(2) = -1$.<br>2. Cả hai quy tắc dựng đều cộng $(2t, 3t)$ với $t \\in \\{1, 2\\}$, làm thay đổi $I$ một lượng $3(2t) - 2(3t) = 0$.<br>3. Kiểm tra từng cặp: $(5,9) \\to 15-18=-3$; $(7,11) \\to 21-22=-1$; $(6,10) \\to 18-20=-2$; $(9,12) \\to 27-24=3$.<br>4. Hơn nữa $(7,11) = (1,2) + 3(2,3)$ nên chắc chắn sinh được.<br><strong>Bẫy cần tránh:</strong> Chỉ kiểm tra tính chẵn lẻ của $a, b$ mà bỏ qua tỷ lệ gia tăng cố định $\\Delta a / \\Delta b = 2/3$.'
  ],
  [
    'fe_v55_04', '5.4', 'hard', 'rec_calls',
    'Consider the recursive function $T(n)$: if $n \\le 1$ return $1$; otherwise return $T(n - 1) + T(n - 2)$. How many total calls to $T$ (including the initial call) are executed to compute $T(5)$?',
    ['8', '13', '15', '21'],
    2,
    '<strong>Các bước giải:</strong><br>1. Gọi $C(n)$ là tổng số lần gọi hàm $T(n)$. Ta có $C(0)=1$, $C(1)=1$ và $C(n) = 1 + C(n-1) + C(n-2)$ với $n \\ge 2$.<br>2. Tính lần lượt: $C(2)=1+1+1=3$, $C(3)=1+3+1=5$, $C(4)=1+5+3=9$, $C(5)=1+9+5=15$.<br><strong>Bẫy cần tránh:</strong> Giá trị trả về $T(5)=8$, còn số lần gọi phải cộng thêm 1 cho chính lời gọi cha ở mỗi nút trong ($2T(5)-1=15$).'
  ],
  [
    'fe_v55_05', '8.1', 'hard', 'bitstring_avoid',
    'How many binary strings of length 6 start with $0$ and contain NO consecutive pair $11$?',
    ['8', '13', '21', '12'],
    1,
    '<strong>Các bước giải:</strong><br>1. Gọi $a_n$ là số chuỗi nhị phân độ dài $n$ không chứa $11$. Ta có $a_1=2$, $a_2=3$ và $a_n = a_{n-1} + a_{n-2}$.<br>2. Chuỗi dài 6 bắt đầu bằng $0$ còn lại 5 bit tùy ý miễn không có $11$, nên số cách đúng bằng $a_5$.<br>3. Tính: $a_3=5$, $a_4=8$, $a_5=13$.<br><strong>Bẫy cần tránh:</strong> Quên cố định bit đầu là $0$ rồi lấy $a_6=21$, hoặc nhầm $a_1=1$ thay vì $a_1=2$.'
  ],
  [
    'fe_v55_06', '8.1', 'hard', 'bitstring_run',
    'How many binary strings of length 5 contain the substring $00$ at least once?',
    ['13', '16', '19', '20'],
    2,
    '<strong>Các bước giải:</strong><br>1. Tổng số chuỗi nhị phân độ dài 5 là $2^5 = 32$.<br>2. Đếm phần bù: số chuỗi độ dài 5 KHÔNG chứa $00$ thỏa $a_n = a_{n-1} + a_{n-2}$ với $a_1=2, a_2=3 \\Rightarrow a_3=5, a_4=8, a_5=13$.<br>3. Vậy số chuỗi chứa ít nhất một cụm $00$ là $32 - 13 = 19$.<br><strong>Bẫy cần tránh:</strong> Trả về 13 (số chuỗi tránh $00$) thay vì lấy phần bù $32 - 13$.'
  ],
  [
    'fe_v55_07', '8.3', 'medium', 'master_case1',
    'Using the Master Theorem for $T(n) = 9T(n/3) + n$ (with $T(1) = 1$), what is the tight asymptotic bound for $T(n)$?',
    ['$\\Theta(n)$', '$\\Theta(n \\log n)$', '$\\Theta(n^2)$', '$\\Theta(n^3)$'],
    2,
    '<strong>Các bước giải:</strong><br>1. So với dạng $T(n) = aT(n/b) + cn^d$, ta có $a = 9$, $b = 3$, $d = 1$.<br>2. Tính $b^d = 3^1 = 3$. Vì $a = 9 > 3 = b^d$ (chi phí dồn ở lá), ta có $T(n) = \\Theta(n^{\\log_b a}) = \\Theta(n^{\\log_3 9}) = \\Theta(n^2)$.<br><strong>Bẫy cần tránh:</strong> Nhầm giữa $\\log_3 9 = 2$ với $9/3 = 3$ hoặc chọn $\\Theta(n \\log n)$ do quên so sánh $a$ và $b^d$.'
  ],
  [
    'fe_v55_08', '8.3', 'medium', 'master_case2',
    'Using the Master Theorem for $T(n) = 4T(n/2) + 5n^2$ (with $T(1) = 1$), what is the tight asymptotic bound for $T(n)$?',
    ['$\\Theta(n^2)$', '$\\Theta(n^2 \\log n)$', '$\\Theta(n^3)$', '$\\Theta(n \\log^2 n)$'],
    1,
    '<strong>Các bước giải:</strong><br>1. Xác định tham số: $a = 4$, $b = 2$, $d = 2$.<br>2. So sánh $a$ và $b^d$: $b^d = 2^2 = 4 = a$.<br>3. Khi $a = b^d$, tổng chi phí mỗi tầng bằng nhau nên $T(n) = \\Theta(n^d \\log n) = \\Theta(n^2 \\log n)$.<br><strong>Bẫy cần tránh:</strong> Chỉ nhìn số hạng $5n^2$ và kết luận $\\Theta(n^2)$ mà bỏ quên nhân tố $\\log n$ số tầng.'
  ],
  [
    'fe_v55_09', '8.3', 'hard', 'master_exact',
    'A divide-and-conquer algorithm satisfies $T(1) = 3$ and $T(n) = 3T(n/2) + 2n$ for powers of 2. What is the exact value of $T(8)$?',
    ['121', '149', '157', '173'],
    2,
    '<strong>Các bước giải:</strong><br>1. $T(2) = 3T(1) + 2(2) = 3(3) + 4 = 13$.<br>2. $T(4) = 3T(2) + 2(4) = 3(13) + 8 = 47$.<br>3. $T(8) = 3T(4) + 2(8) = 3(47) + 16 = 141 + 16 = 157$.<br><strong>Bẫy cần tránh:</strong> Dùng $T(1)=1$ thay vì $3$, hoặc cộng chi phí gộp $n$ thay vì $2n$ ở mỗi mức.'
  ],
  [
    'fe_v55_10', '10.2', 'medium', 'deg_loops_undir',
    'An undirected pseudograph has 5 vertices, 6 non-loop edges, and 2 self-loops. According to the Handshaking Theorem, what is the sum of the degrees of all vertices?',
    ['12', '14', '16', '18'],
    2,
    '<strong>Các bước giải:</strong><br>1. Tổng số cạnh $e = 6 + 2 = 8$ cạnh (gồm cả khuyên).<br>2. Trong đồ thị vô hướng, mỗi cạnh thường đóng góp 2 vào tổng bậc và mỗi khuyên (loop) cũng đóng góp 2 vào bậc của đỉnh chứa nó.<br>3. Do đó $\\sum_{v \\in V} \\deg(v) = 2e = 2(8) = 16$.<br><strong>Bẫy cần tránh:</strong> Đếm khuyên chỉ đóng góp 1 vào bậc đỉnh sẽ ra nhầm $12+2=14$.'
  ],
  [
    'fe_v55_11', '10.2', 'medium', 'deg_loops_dir',
    'A directed graph has 4 vertices, 5 non-loop directed edges, and 2 directed self-loops. What is the value of $\\sum \\deg^-(v) + \\sum \\deg^+(v)$?',
    ['10', '12', '14', '16'],
    2,
    '<strong>Các bước giải:</strong><br>1. Tổng số cung có hướng là $e = 5 + 2 = 7$ cung.<br>2. Mỗi cung có hướng (kể cả khuyên $u \\to u$) đóng góp 1 vào $\\deg^-(v)$ và 1 vào $\\deg^+(v)$.<br>3. Do đó $\\sum \\deg^-(v) = 7$ và $\\sum \\deg^+(v) = 7$, tổng hai đại lượng là $7 + 7 = 14$.<br><strong>Bẫy cần tránh:</strong> Quên cộng khuyên vào một trong hai phía bậc vào hoặc bậc ra.'
  ],
  [
    'fe_v55_12', '10.3', 'hard', 'adj_dir_matrix',
    'A directed graph on vertices $v_1, v_2, v_3, v_4$ has adjacency matrix (entry $a_{ij}=1$ for directed edge $v_i \\to v_j$) given by rows: $[0,1,1,0]$, $[0,0,1,1]$, $[1,0,1,0]$, $[0,1,0,0]$. What are $(\\deg^-(v_3),\\text{ total directed edges})$?',
    ['(2, 7)', '(3, 7)', '(3, 6)', '(2, 6)'],
    1,
    '<strong>Các bước giải:</strong><br>1. Bậc vào $\\deg^-(v_3)$ là tổng <strong>cột 3</strong>: $a_{13}+a_{23}+a_{33}+a_{43} = 1 + 1 + 1 + 0 = 3$ (gồm cả khuyên $v_3 \\to v_3$).<br>2. Tổng số cung có hướng là tổng tất cả phần tử bằng 1: $2 + 2 + 2 + 1 = 7$.<br><strong>Bẫy cần tránh:</strong> Đọc nhầm hàng 3 ($1+0+1+0=2$, đó là bậc ra $\\deg^+(v_3)$) thay vì cột 3, hoặc bỏ quên khuyên trên đường chéo chính.'
  ],
  [
    'fe_v55_13', '10.3', 'hard', 'inc_loops_matrix',
    'In a 0/1 incidence matrix of an undirected graph (where a non-loop column has two 1s and a self-loop column has exactly one 1), there are 6 columns and vertex row sums are $(3, 2, 2, 3)$. How many self-loops does the graph have?',
    ['0', '1', '2', '3'],
    2,
    '<strong>Các bước giải:</strong><br>1. Tổng tất cả các số 1 trong ma trận bằng tổng các hàng: $3 + 2 + 2 + 3 = 10$.<br>2. Nếu cả 6 cột đều là cạnh thường (mỗi cột hai số 1), tổng số 1 phải là $6 \\times 2 = 12$.<br>3. Mỗi khuyên làm giảm tổng số 1 đi 1 (từ 2 xuống 1), nên số khuyên là $12 - 10 = 2$.<br><strong>Bẫy cần tránh:</strong> Nhầm tổng số 1 trong ma trận liên thuộc 0/1 bằng tổng bậc thực sự của đồ thị khi có khuyên.'
  ],
  [
    'fe_v55_14', '10.4', 'hard', 'walk_vs_path',
    'Consider the simple undirected graph on $\\{1, 2, 3, 4\\}$ with edges $\\{12, 23, 34, 41, 13\\}$. How many walks of length 3 versus simple paths of length 3 go from vertex $1$ to vertex $3$?',
    ['5 walks, 0 simple paths', '4 walks, 2 simple paths', '5 walks, 1 simple path', '6 walks, 0 simple paths'],
    0,
    '<strong>Các bước giải:</strong><br>1. Ma trận kề $A$ có hàng 1: $(0,1,1,1)$, hàng 2: $(1,0,1,0)$, hàng 3: $(1,1,0,1)$, hàng 4: $(1,0,1,0)$.<br>2. Hàng 1 của $A^2$ là $(3,1,2,1)$; nhân với cột 3 của $A$ là $(1,1,0,1)$ được $(A^3)_{1,3} = 3(1)+1(1)+2(0)+1(1) = 5$ bước đi (walk): $1\\text{-}2\\text{-}1\\text{-}3$, $1\\text{-}3\\text{-}1\\text{-}3$, $1\\text{-}3\\text{-}2\\text{-}3$, $1\\text{-}3\\text{-}4\\text{-}3$, $1\\text{-}4\\text{-}1\\text{-}3$.<br>3. Đường đi đơn (simple path) không được lặp đỉnh. Mọi bước đi độ dài 3 từ $1$ đến $3$ đều lặp đỉnh $1$ hoặc $3$, nên có <strong>0</strong> đường đi đơn độ dài 3.<br><strong>Bẫy cần tránh:</strong> Đánh đồng số walk (tính bằng $A^k$) với số đường đi đơn (không lặp đỉnh).'
  ],
  [
    'fe_v55_15', '10.4', 'hard', 'bridges_cuts',
    'In the given undirected graph with triangles $a$-$b$-$c$ and $d$-$e$-$f$, edge $c$-$d$, and pendant edge $f$-$g$, which sets contain all cut edges (bridges) and all cut vertices?',
    [
      'Bridges: {c-d, f-g}; Cut vertices: {c, d, f}',
      'Bridges: {c-d}; Cut vertices: {c, d}',
      'Bridges: {c-d, f-g}; Cut vertices: {c, d, f, g}',
      'Bridges: {a-c, c-d, d-f, f-g}; Cut vertices: {c, d, f}'
    ],
    0,
    '<strong>Các bước giải:</strong><br>1. Các cạnh thuộc chu trình tam giác ($a$-$b$-$c$ hoặc $d$-$e$-$f$) không phải cầu vì khi xóa vẫn còn đường vòng.<br>2. Xóa cạnh $c$-$d$ tách đồ thị thành 2 phần; xóa cạnh $f$-$g$ cô lập đỉnh lá $g$. Vậy tập cầu là $\\{c\\text{-}d, f\\text{-}g\\}$.<br>3. Xóa đỉnh $c$, $d$ hoặc $f$ làm tăng số thành phần liên thông. Xóa lá $g$ chỉ còn lại 1 thành phần liên thông.<br><strong>Bẫy cần tránh:</strong> Đưa đỉnh lá $g$ vào danh sách đỉnh cắt.'
  ],
  [
    'fe_v55_16', '10.4', 'medium', 'scc_directed',
    'A directed graph on $\\{1, 2, 3, 4, 5\\}$ has edges $1\\to 2$, $2\\to 3$, $3\\to 1$, $3\\to 4$, $4\\to 5$, $5\\to 4$, $2\\to 5$. How many strongly connected components (SCCs) does it have and what are their sizes?',
    ['1 SCC of size 5', '2 SCCs of sizes 3 and 2', '3 SCCs of sizes 2, 2, and 1', '2 SCCs of sizes 4 and 1'],
    1,
    '<strong>Các bước giải:</strong><br>1. Nhóm $\\{1, 2, 3\\}$ có chu trình có hướng $1 \\to 2 \\to 3 \\to 1$ nên mọi cặp trong nhóm đều tới nhau được.<br>2. Nhóm $\\{4, 5\\}$ có $4 \\to 5$ và $5 \\to 4$ nên liên thông mạnh.<br>3. Các cung $3 \\to 4$ và $2 \\to 5$ chỉ đi một chiều từ $\\{1,2,3\\}$ sang $\\{4,5\\}$, không có đường quay ngược lại nên 2 SCC tách biệt.<br><strong>Bẫy cần tránh:</strong> Gộp chung hai nhóm vì thấy đồ thị liên thông yếu.'
  ],
  [
    'fe_v55_17', '10.5', 'hard', 'euler_directed',
    'A weakly connected directed graph has vertex degree pairs $(\\deg^-, \\deg^+)$: $v_1:(1,2)$, $v_2:(2,2)$, $v_3:(2,1)$, $v_4:(1,1)$. What Euler structure exists?',
    [
      'An Euler circuit starting at any vertex',
      'An Euler path only, starting at $v_1$ and ending at $v_3$',
      'An Euler path only, starting at $v_3$ and ending at $v_1$',
      'Neither an Euler circuit nor an Euler path'
    ],
    1,
    '<strong>Các bước giải:</strong><br>1. Chu trình Euler có hướng đòi hỏi mọi đỉnh có $\\deg^-(v) = \\deg^+(v)$. Ở đây $v_1, v_3$ không cân bằng nên không có chu trình Euler.<br>2. Đường đi Euler có hướng đòi hỏi đúng 1 đỉnh có $\\deg^+ - \\deg^- = 1$ (điểm xuất phát: $v_1$), đúng 1 đỉnh có $\\deg^- - \\deg^+ = 1$ (điểm kết thúc: $v_3$), và mọi đỉnh còn lại cân bằng ($v_2, v_4$).<br><strong>Bẫy cần tránh:</strong> Đảo ngược điểm đầu và điểm cuối (điểm bắt đầu phải có bậc ra lớn hơn bậc vào).'
  ],
  [
    'fe_v55_18', '10.5', 'medium', 'hamilton_bip',
    'For the complete bipartite graph $K_{3,4}$, which statement about Hamilton paths and Hamilton circuits is true?',
    [
      'It has both a Hamilton path and a Hamilton circuit',
      'It has a Hamilton path but NO Hamilton circuit',
      'It has a Hamilton circuit but NO Hamilton path',
      'It has neither a Hamilton path nor a Hamilton circuit'
    ],
    1,
    '<strong>Các bước giải:</strong><br>1. $K_{3,4}$ là đồ thị lưỡng phân hai tập $U$ (3 đỉnh) và $W$ (4 đỉnh). Mọi đường đi/chu trình phải luân phiên giữa $U$ và $W$.<br>2. Một đường đi Hamilton tồn tại khi bắt đầu và kết thúc ở tập lớn hơn: $w_1-u_1-w_2-u_2-w_3-u_3-w_4$.<br>3. Chu trình Hamilton phải quay về đỉnh xuất phát nên số đỉnh ở $U$ và $W$ phải bằng nhau; vì $3 \\ne 4$ nên không có chu trình Hamilton.<br><strong>Bẫy cần tránh:</strong> Nghĩ rằng bậc nhỏ nhất $\\delta = 3 \\ge 2$ là đủ để có chu trình Hamilton.'
  ],
  [
    'fe_v55_19', '10.6', 'hard', 'dijkstra_order',
    'Run Dijkstra algorithm from $S$ to $T$ on the given weighted undirected graph. What are the 4th permanently settled vertex and the shortest distance from $S$ to $T$?',
    ['C, distance 7', 'D, distance 7', 'C, distance 12', 'D, distance 6'],
    0,
    '<strong>Các bước giải:</strong><br>1. Khởi tạo $L(S)=0$, các đỉnh khác $\\infty$. Chốt <strong>$S$ (0)</strong> (thứ 1), cập nhật $A:2, C:5$.<br>2. Chốt <strong>$A$ (2)</strong> (thứ 2), cập nhật $B:4$, $C=\\min(5, 2+4)=5$.<br>3. Chốt <strong>$B$ (4)</strong> (thứ 3), cập nhật $C=\\min(5, 4+1)=5$, $D:6$.<br>4. Trong $\\{C:5, D:6\\}$, chốt <strong>$C$ (5)</strong> (thứ 4), cập nhật $D=\\min(6,5+4)=6$, $T:12$.<br>5. Chốt <strong>$D$ (6)</strong> (thứ 5), cập nhật $T=\\min(12, 6+1)=7$.<br><strong>Bẫy cần tránh:</strong> Đi tắt ít cạnh $S\\text{-}C\\text{-}T$ (12) thay vì $S\\text{-}A\\text{-}B\\text{-}D\\text{-}T$ (7).'
  ],
  [
    'fe_v55_20', '11.1', 'hard', 'mary_height',
    'A full 4-ary rooted tree has 100 leaves. What are its number of internal vertices $i$, total vertices $n$, and minimum possible height $h$?',
    ['$i=33, n=133, h=4$', '$i=25, n=125, h=4$', '$i=33, n=133, h=3$', '$i=34, n=134, h=5$'],
    0,
    '<strong>Các bước giải:</strong><br>1. Với cây $m$-phân đầy đủ, số lá $l = (m-1)i + 1 \\Rightarrow 100 = 3i + 1 \\Rightarrow i = 33$.<br>2. Tổng số đỉnh $n = i + l = 33 + 100 = 133$.<br>3. Chiều cao nhỏ nhất $h = \\lceil \\log_4 100 \\rceil$. Vì $4^3 = 64 < 100 \\le 256 = 4^4$ nên $h = 4$.<br><strong>Bẫy cần tránh:</strong> Lấy $\\lfloor \\log_4 100 \\rfloor = 3$ (không đủ chỗ cho 100 lá) hoặc chia $100/4 = 25$.'
  ],
  [
    'fe_v55_21', '11.2', 'hard', 'huffman_avg',
    'Apply Huffman coding to five symbols with frequencies $0.08, 0.12, 0.15, 0.25, 0.40$. What is the average number of bits per symbol?',
    ['2.00', '2.10', '2.15', '2.25'],
    2,
    '<strong>Các bước giải:</strong><br>1. Gộp $0.08 + 0.12 = 0.20$. Tập còn $\\{0.15, 0.20, 0.25, 0.40\\}$.<br>2. Gộp $0.15 + 0.20 = 0.35$. Tập còn $\\{0.25, 0.35, 0.40\\}$.<br>3. Gộp $0.25 + 0.35 = 0.60$. Tập còn $\\{0.40, 0.60\\}$.<br>4. Gộp $0.40 + 0.60 = 1.00$.<br>5. Độ dài mã: $0.40\\to 1$, $0.25\\to 2$, $0.15\\to 3$, $0.12\\to 4$, $0.08\\to 4$.<br>6. Trung bình $= 0.40(1)+0.25(2)+0.15(3)+(0.12+0.08)(4) = 0.40+0.50+0.45+0.80 = 2.15$.<br><strong>Bẫy cần tránh:</strong> Gộp sai thứ tự $0.20$ với $0.25$ thay vì hai tần suất nhỏ nhất hiện có ($0.15$ và $0.20$).'
  ],
  [
    'fe_v55_22', '11.3', 'hard', 'tree_reconstruct',
    'A binary tree has preorder traversal $A, B, D, E, C, F, G$ and inorder traversal $D, B, E, A, F, C, G$. What is its postorder traversal?',
    ['$D, E, B, F, G, C, A$', '$D, B, E, F, G, C, A$', '$D, E, B, G, F, C, A$', '$E, D, B, F, G, C, A$'],
    0,
    '<strong>Các bước giải:</strong><br>1. Phần tử đầu preorder là gốc $A$. Trong inorder, trái của $A$ là $\\{D,B,E\\}$ và phải là $\\{F,C,G\\}$.<br>2. Với cây con trái (preorder $B,D,E$, inorder $D,B,E$): gốc $B$, trái $D$, phải $E \\Rightarrow$ postorder: $D, E, B$.<br>3. Với cây con phải (preorder $C,F,G$, inorder $F,C,G$): gốc $C$, trái $F$, phải $G \\Rightarrow$ postorder: $F, G, C$.<br>4. Ghép lại Trái–Phải–Gốc: $D, E, B, F, G, C, A$.<br><strong>Bẫy cần tránh:</strong> Quên đưa gốc $B$ hoặc $C$ xuống cuối từng cây con.'
  ],
  [
    'fe_v55_23', '11.4', 'medium', 'bfs_vs_dfs',
    'Using the given undirected graph, start at vertex $a$ and scan neighbors in alphabetical order. What is the depth (distance from $a$) of vertex $f$ in the BFS spanning tree versus the DFS spanning tree?',
    ['BFS depth 3, DFS depth 5', 'BFS depth 3, DFS depth 4', 'BFS depth 2, DFS depth 5', 'BFS depth 4, DFS depth 5'],
    0,
    '<strong>Các bước giải:</strong><br>1. BFS (theo lớp): $a(0) \\to b(1), c(1) \\to d(2), g(2), e(2) \\to f(3)$ (từ $d$ hoặc $e$). Vậy độ sâu BFS của $f$ là 3.<br>2. DFS (đi sâu theo thứ tự chữ cái): $a(0) \\to b(1) \\to d(2) \\to c(3) \\to e(4) \\to f(5)$. Vậy độ sâu DFS của $f$ là 5.<br><strong>Bẫy cần tránh:</strong> Nghĩ rằng DFS từ $d$ sẽ đi thẳng tới $f$ trước khi quay sang $c$ (nhưng $c < f$ theo thứ tự chữ cái).'
  ],
  [
    'fe_v55_24', '11.5', 'hard', 'mst_prim_kruskal',
    'In the given weighted undirected graph with 6 vertices, what are the total weight of the unique Minimum Spanning Tree (MST) and the FIRST edge rejected by Kruskal algorithm for creating a cycle?',
    ['Weight 26, first rejected A-C', 'Weight 25, first rejected A-C', 'Weight 26, first rejected C-D', 'Weight 27, first rejected D-E'],
    0,
    '<strong>Các bước giải:</strong><br>1. Sắp xếp cạnh tăng dần: $AB(2), BC(3), AC(4), BD(5), CD(6), CE(7), DE(8), DF(9), EF(10)$.<br>2. Kruskal chọn $AB(2)$ và $BC(3)$. Cạnh tiếp theo $AC(4)$ khép chu trình $A$-$B$-$C$ nên bị <strong>loại đầu tiên</strong>.<br>3. Tiếp tục chọn $BD(5)$; loại $CD(6)$ (tạo $B$-$C$-$D$); chọn $CE(7)$; loại $DE(8)$ (tạo $B$-$C$-$E$-$D$); chọn $DF(9)$. Đủ 5 cạnh cho 6 đỉnh.<br>4. Tổng trọng số MST $= 2 + 3 + 5 + 7 + 9 = 26$ (khớp hoàn toàn với Prim từ $A$).<br><strong>Bẫy cần tránh:</strong> Lấy cả $CD(6)$ thay vì $CE(7)$, hoặc đếm sai số cạnh cây khung (6 đỉnh cần 5 cạnh).'
  ]
];

const topics = new Map(FE_TOPICS.map(t => [t.code, t]));

const DIAGRAM_MAP = {
  fe_v55_15: 'fe_v55_bridge',
  fe_v55_19: 'fe_v55_dijkstra',
  fe_v55_23: 'fe_v55_bfs_dfs',
  fe_v55_24: 'fe_v55_mst'
};

export const FE_APPLIED_V55 = rows.map(([id, code, difficulty, family, question, options, answer, explanation]) => {
  const { topic, chapter } = topics.get(code);
  return {
    id,
    topic,
    chapter,
    family,
    difficulty,
    ...(DIAGRAM_MAP[id] ? { diagramId: DIAGRAM_MAP[id] } : {}),
    question,
    options,
    answer,
    explanation,
    origin: 'self_authored',
    originLabel: 'Tự luyện nâng cao (V5.5)',
    questionType: 'single',
    rosenRef: 'Rosen 7th Ed., §' + code,
    verifiedAnswer: answer,
    verificationStatus: 'verified'
  };
});
