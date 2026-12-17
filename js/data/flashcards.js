/**
 * 60 Flashcard chất lượng cho 12 chuyên đề MAD101 PT3 (5 thẻ/chuyên đề).
 * Bao gồm: định nghĩa, công thức KaTeX, điều kiện áp dụng, thuật ngữ Anh-Việt và ví dụ.
 */

export const FLASHCARDS = [
  // 10.1–10.2 (5 thẻ)
  {
    id: 'fc_10_1_1',
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    type: 'Công thức',
    front: 'Định lý Bắt tay (Handshaking Theorem) cho đồ thị vô hướng $G=(V,E)$ là gì?',
    back: '$\\sum_{v \\in V} \\deg(v) = 2|E|$. Số đỉnh có bậc lẻ luôn là một số chẵn.',
    example: 'Dãy bậc $4,3,3,2,2$ có tổng $14 \\Rightarrow |E| = 14/2 = 7$.'
  },
  {
    id: 'fc_10_1_2',
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    type: 'Công thức',
    front: 'Mối liên hệ giữa bán bậc vào và bán bậc ra trong đồ thị có hướng?',
    back: '$\\sum_{v \\in V} \\deg^-(v) = \\sum_{v \\in V} \\deg^+(v) = |E|$.',
    example: 'Tổng in-degree $= 9$ thì tổng out-degree cũng phải bằng $9$.'
  },
  {
    id: 'fc_10_1_3',
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    type: 'Điều kiện',
    front: 'Khi nào một đơn đồ thị là đồ thị hai phía (Bipartite graph)?',
    back: 'Khi và chỉ khi đồ thị <strong>không chứa chu trình độ dài lẻ</strong>.',
    example: '$C_6, Q_4, K_{3,5}$ là hai phía; $K_4, C_7, W_n$ ($n \\ge 3$) không hai phía.'
  },
  {
    id: 'fc_10_1_4',
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    type: 'Công thức',
    front: 'Số đỉnh và số cạnh của đồ thị siêu khối $Q_n$ ($n$-cube)?',
    back: 'Số đỉnh: $|V| = 2^n$. Mỗi đỉnh có bậc $n$. Số cạnh: $|E| = n \\cdot 2^{n-1}$.',
    example: '$Q_5$ có $2^5 = 32$ đỉnh và $5 \\cdot 2^4 = 80$ cạnh.'
  },
  {
    id: 'fc_10_1_5',
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    type: 'Thuật ngữ',
    front: 'Đồ thị bánh xe $W_n$ ($n \\ge 3$) có bao nhiêu đỉnh và cạnh?',
    back: '$W_n$ gồm chu trình $C_n$ và $1$ đỉnh tâm nối tới cả $n$ đỉnh $\\Rightarrow n+1$ đỉnh và $2n$ cạnh.',
    example: '$W_7$ có $8$ đỉnh và $14$ cạnh.'
  },

  // 10.3 (5 thẻ)
  {
    id: 'fc_10_3_1',
    chapter: 10,
    topic: '10.3 Representations & Isomorphism',
    type: 'Định nghĩa',
    front: 'Khuyên (loop) hiển thị thế nào trong ma trận liên thuộc (Incidence matrix)?',
    back: 'Cột tương ứng với khuyên chỉ có <strong>duy nhất một số $1$</strong> (các hàng khác bằng $0$).',
    example: 'Cột $e_4 = [1, 0, 0]^T$ biểu diễn khuyên tại $v_1$.'
  },
  {
    id: 'fc_10_3_2',
    chapter: 10,
    topic: '10.3 Representations & Isomorphism',
    type: 'Công thức',
    front: 'Phần tử $(i, j)$ của lũy thừa ma trận kề $A^r$ biểu diễn điều gì?',
    back: 'Số lượng <strong>walks</strong> (đường đi cho phép lặp đỉnh/cạnh) độ dài $r$ từ $v_i$ đến $v_j$.',
    example: '$(A^3)_{2,3} = 5$ nghĩa là có $5$ walk độ dài $3$ từ $v_2$ tới $v_3$.'
  },
  {
    id: 'fc_10_3_3',
    chapter: 10,
    topic: '10.3 Representations & Isomorphism',
    type: 'Thuật ngữ',
    front: 'Graph invariant (Bất biến đồ thị) là gì? Cho 3 ví dụ.',
    back: 'Là tính chất không đổi qua phép đẳng cấu: số đỉnh, số cạnh, dãy bậc, số chu trình đơn độ dài $k$.',
    example: 'Tên/nhãn cụ thể của đỉnh trong ma trận kề KHÔNG phải bất biến.'
  },
  {
    id: 'fc_10_3_4',
    chapter: 10,
    topic: '10.3 Representations & Isomorphism',
    type: 'Ví dụ',
    front: 'Có bao nhiêu đơn đồ thị không đẳng cấu với $4$ đỉnh và $3$ cạnh?',
    back: 'Có $3$ đồ thị ứng với 3 dãy bậc: $(2,2,2,0)$, $(2,2,1,1)$ ($P_4$), và $(3,1,1,1)$ ($K_{1,3}$).',
    example: 'Với $5$ đỉnh và $3$ cạnh có $4$ đồ thị không đẳng cấu.'
  },
  {
    id: 'fc_10_3_5',
    chapter: 10,
    topic: '10.3 Representations & Isomorphism',
    type: 'Điều kiện',
    front: 'Để chứng minh hai đồ thị $G_1$ và $G_2$ đẳng cấu cần làm gì?',
    back: 'Tìm một song ánh $f: V_1 \\to V_2$ bảo toàn quan hệ kề (hoặc kiểm tra ma trận kề trùng nhau sau hoán vị).',
    example: 'Nếu khác dãy bậc thì kết luận ngay không đẳng cấu.'
  },

  // 10.4 (5 thẻ)
  {
    id: 'fc_10_4_1',
    chapter: 10,
    topic: '10.4 Connectivity',
    type: 'Định nghĩa',
    front: 'Cut-edge (Bridge / Cạnh cầu) và Cut-vertex (Đỉnh cắt) là gì?',
    back: 'Là cạnh/đỉnh mà khi xóa đi sẽ làm <strong>tăng số thành phần liên thông</strong> của đồ thị.',
    example: 'Một cạnh là cầu khi và chỉ khi nó không nằm trên bất kỳ chu trình đơn nào.'
  },
  {
    id: 'fc_10_4_2',
    chapter: 10,
    topic: '10.4 Connectivity',
    type: 'Định nghĩa',
    front: 'Strongly Connected Component (SCC — Thành phần liên thông mạnh) là gì?',
    back: 'Đồ thị con có hướng liên thông mạnh cực đại: mọi cặp đỉnh $u,v$ đều có đường đi $u \\leadsto v$ và $v \\leadsto u$.',
    example: 'Một cung một chiều nối giữa $2$ chu trình sẽ không gộp $2$ chu trình thành $1$ SCC.'
  },
  {
    id: 'fc_10_4_3',
    chapter: 10,
    topic: '10.4 Connectivity',
    type: 'Công thức',
    front: 'Bất đẳng thức liên hệ giữa $\\kappa(G)$, $\\lambda(G)$ và bậc nhỏ nhất?',
    back: '$\\kappa(G) \\le \\lambda(G) \\le \\min_{v \\in V} \\deg(v)$.',
    example: 'Với $K_{3,5}$: $\\min \\deg = 3 \\Rightarrow \\kappa(K_{3,5}) = \\lambda(K_{3,5}) = 3$.'
  },
  {
    id: 'fc_10_4_4',
    chapter: 10,
    topic: '10.4 Connectivity',
    type: 'Ví dụ',
    front: 'Trong các đồ thị $C_6, K_5, W_5, P_5$, đồ thị nào có đỉnh cắt?',
    back: '$P_5$ ($v_1-v_2-v_3-v_4-v_5$) có $3$ đỉnh cắt ($v_2,v_3,v_4$). Các đồ thị kia đều $2$-liên thông.',
    example: 'Đồ thị đường đi $P_n$ ($n \\ge 3$) luôn có $n-2$ đỉnh cắt.'
  },
  {
    id: 'fc_10_4_5',
    chapter: 10,
    topic: '10.4 Connectivity',
    type: 'Thuật ngữ',
    front: 'Phân biệt Weakly Connected và Strongly Connected trong đồ thị có hướng.',
    back: 'Strongly: có đường đi có hướng 2 chiều giữa mọi cặp đỉnh. Weakly: đồ thị vô hướng nền liên thông.',
    example: 'Một cây có hướng luôn weakly connected nhưng không strongly connected nếu có $\\ge 2$ đỉnh.'
  },

  // 10.5 (5 thẻ)
  {
    id: 'fc_10_5_1',
    chapter: 10,
    topic: '10.5 Euler & Hamilton Paths',
    type: 'Điều kiện',
    front: 'Điều kiện cần và đủ để đa đồ thị liên thông có Chu trình Euler?',
    back: '<strong>Mọi đỉnh đều có bậc chẵn</strong> (tức có $0$ đỉnh bậc lẻ).',
    example: '$K_{m,n}$ có chu trình Euler khi và chỉ khi cả $m$ và $n$ đều chẵn.'
  },
  {
    id: 'fc_10_5_2',
    chapter: 10,
    topic: '10.5 Euler & Hamilton Paths',
    type: 'Điều kiện',
    front: 'Điều kiện cần và đủ để có Đường đi Euler (nhưng không có chu trình Euler)?',
    back: 'Đồ thị liên thông có <strong>đúng $2$ đỉnh bậc lẻ</strong> (bắt đầu và kết thúc ở 2 đỉnh này).',
    example: 'Dãy bậc $2,2,3,3,4,4,4,6$ có đúng $2$ đỉnh bậc $3$ $\\Rightarrow$ có đường đi Euler.'
  },
  {
    id: 'fc_10_5_3',
    chapter: 10,
    topic: '10.5 Euler & Hamilton Paths',
    type: 'Định lý',
    front: "Phát biểu Định lý Dirac (Dirac's Theorem) cho chu trình Hamilton.",
    back: 'Nếu đơn đồ thị $n \\ge 3$ đỉnh có $\\deg(v) \\ge n/2$ với mọi $v$, thì $G$ có chu trình Hamilton.',
    example: 'Với $n=8$, điều kiện Dirac là $\\deg(v) \\ge 4$.'
  },
  {
    id: 'fc_10_5_4',
    chapter: 10,
    topic: '10.5 Euler & Hamilton Paths',
    type: 'Điều kiện',
    front: 'Khi nào đồ thị hai phía đầy đủ $K_{m,n}$ có chu trình Hamilton?',
    back: 'Khi và chỉ khi $m = n \\ge 2$ (vì chu trình phải đi luân phiên giữa $2$ tập đỉnh).',
    example: '$K_{3,4}$ không có chu trình Hamilton, nhưng có đường đi Hamilton.'
  },
  {
    id: 'fc_10_5_5',
    chapter: 10,
    topic: '10.5 Euler & Hamilton Paths',
    type: 'Thuật ngữ',
    front: 'Phân biệt cốt lõi giữa Euler và Hamilton?',
    back: 'Euler đi qua mỗi <strong>CẠNH</strong> đúng $1$ lần; Hamilton đi qua mỗi <strong>ĐỈNH</strong> đúng $1$ lần.',
    example: '$K_4$ có chu trình Hamilton nhưng không có đường đi/chu trình Euler.'
  },

  // 10.6 (5 thẻ)
  {
    id: 'fc_10_6_1',
    chapter: 10,
    topic: '10.6 Shortest-Path Problems',
    type: 'Định nghĩa',
    front: 'Điều kiện trọng số cạnh để thuật toán Dijkstra hoạt động đúng?',
    back: 'Tất cả trọng số cạnh phải <strong>không âm</strong> ($w(u,v) \\ge 0$).',
    example: 'Nếu có cạnh trọng số âm, Dijkstra có thể cho kết quả sai.'
  },
  {
    id: 'fc_10_6_2',
    chapter: 10,
    topic: '10.6 Shortest-Path Problems',
    type: 'Công thức',
    front: 'Công thức nới lỏng (Relaxation) trong thuật toán Dijkstra là gì?',
    back: 'Khi chốt đỉnh $u$, với mỗi đỉnh $v \\notin S$ kề $u$: $L(v) \\leftarrow \\min(L(v), L(u) + w(u,v))$.',
    example: 'Nếu $L(B)=5$ và đi qua $C(2)$ với $w(C,B)=1$ thì $L(B)$ giảm xuống $3$.'
  },
  {
    id: 'fc_10_6_3',
    chapter: 10,
    topic: '10.6 Shortest-Path Problems',
    type: 'Điều kiện',
    front: 'Khi nào thuật toán Dijkstra được phép dừng khi tìm đường tới đỉnh đích $z$?',
    back: 'Chỉ dừng khi đỉnh $z$ <strong>được chọn đưa vào tập $S$</strong> (không dừng ngay khi vừa gán nhãn tạm cho $z$).',
    example: 'Nhãn tạm của $z$ vẫn có thể bị giảm qua một đường đi vòng nhiều cạnh hơn.'
  },
  {
    id: 'fc_10_6_4',
    chapter: 10,
    topic: '10.6 Shortest-Path Problems',
    type: 'Công thức',
    front: 'Độ phức tạp thời gian của Dijkstra cơ bản dùng ma trận kề là bao nhiêu?',
    back: '$O(n^2)$ phép toán (với $n = |V|$).',
    example: 'Đây là kết quả của Theorem 2, Section 10.6 trong sách Rosen.'
  },
  {
    id: 'fc_10_6_5',
    chapter: 10,
    topic: '10.6 Shortest-Path Problems',
    type: 'Thuật ngữ',
    front: 'Nếu có nhiều đỉnh chưa chốt có cùng nhãn nhỏ nhất trong Dijkstra thì chọn thế nào?',
    back: 'Trong các đề MAD101, thường quy ước <strong>phá hòa theo thứ tự bảng chữ cái</strong> (alphabetically).',
    example: 'Nếu $L(b) = L(c) = 4$, chọn $b$ trước $c$.'
  },

  // 10.7 (5 thẻ)
  {
    id: 'fc_10_7_1',
    chapter: 10,
    topic: '10.7 Planar Graphs',
    type: 'Công thức',
    front: 'Công thức Euler cho đồ thị phẳng liên thông là gì?',
    back: '$r = e - v + 2$ (với $r$ là số miền, $e$ là số cạnh, $v$ là số đỉnh).',
    example: '$v=20, e=30 \\Rightarrow r = 30 - 20 + 2 = 12$ miền.'
  },
  {
    id: 'fc_10_7_2',
    chapter: 10,
    topic: '10.7 Planar Graphs',
    type: 'Công thức',
    front: 'Công thức Euler mở rộng cho đồ thị phẳng có $c$ thành phần liên thông?',
    back: '$r = e - v + c + 1$.',
    example: '$v=15, e=22, c=3 \\Rightarrow r = 22 - 15 + 3 + 1 = 11$ miền.'
  },
  {
    id: 'fc_10_7_3',
    chapter: 10,
    topic: '10.7 Planar Graphs',
    type: 'Công thức',
    front: 'Hai bất đẳng thức chặn trên số cạnh của đơn đồ thị phẳng liên thông ($v \\ge 3$)?',
    back: 'Tổng quát: $e \\le 3v - 6$. Nếu <strong>không có chu trình độ dài $3$</strong>: $e \\le 2v - 4$.',
    example: '$K_{3,3}$ có $v=6, e=9 > 2(6)-4 = 8$ nên không phẳng.'
  },
  {
    id: 'fc_10_7_4',
    chapter: 10,
    topic: '10.7 Planar Graphs',
    type: 'Định lý',
    front: 'Hai đồ thị không phẳng cơ bản nhất theo Định lý Kuratowski là gì?',
    back: '$K_5$ và $K_{3,3}$. Mọi đồ thị không phẳng đều chứa một đồ thị con đồng phôi với $K_5$ hoặc $K_{3,3}$.',
    example: 'Đồ thị Petersen không phẳng vì chứa đồ thị con đồng phôi với $K_{3,3}$ (từ $9$ đỉnh của nó).'
  },
  {
    id: 'fc_10_7_5',
    chapter: 10,
    topic: '10.7 Planar Graphs',
    type: 'Ví dụ',
    front: 'Đồ thị siêu khối $Q_3$ (3-cube) có phẳng không?',
    back: '<strong>Có</strong>. $Q_3$ vẽ phẳng được thành hình vuông nhỏ lồng trong hình vuông lớn.',
    example: 'Với $Q_3$: $v=8, e=12 \\Rightarrow r = 12 - 8 + 2 = 6$ miền.'
  },

  // 10.8 (5 thẻ)
  {
    id: 'fc_10_8_1',
    chapter: 10,
    topic: '10.8 Graph Coloring',
    type: 'Định nghĩa',
    front: 'Sắc số $\\chi(G)$ (Chromatic number) là gì?',
    back: 'Số màu ít nhất cần dùng để tô các đỉnh của $G$ sao cho không có $2$ đỉnh kề nhau nào cùng màu.',
    example: '$\\chi(K_n) = n$; đồ thị hai phía có cạnh thì $\\chi = 2$.'
  },
  {
    id: 'fc_10_8_2',
    chapter: 10,
    topic: '10.8 Graph Coloring',
    type: 'Công thức',
    front: 'Sắc số của chu trình $C_n$ ($n \\ge 3$) bằng bao nhiêu?',
    back: '$\\chi(C_n) = 2$ nếu $n$ chẵn; $\\chi(C_n) = 3$ nếu $n$ lẻ.',
    example: '$\\chi(C_6) = 2$, $\\chi(C_7) = 3$.'
  },
  {
    id: 'fc_10_8_3',
    chapter: 10,
    topic: '10.8 Graph Coloring',
    type: 'Công thức',
    front: 'Sắc số của đồ thị bánh xe $W_n$ ($n \\ge 3$) bằng bao nhiêu?',
    back: '$\\chi(W_n) = 3$ nếu $n$ chẵn; $\\chi(W_n) = 4$ nếu $n$ lẻ.',
    example: '$\\chi(W_6) = 3$, $\\chi(W_7) = 4$.'
  },
  {
    id: 'fc_10_8_4',
    chapter: 10,
    topic: '10.8 Graph Coloring',
    type: 'Định lý',
    front: 'Định lý Bốn Màu (Four Color Theorem) phát biểu gì?',
    back: 'Sắc số của mọi đồ thị phẳng không vượt quá $4$: $\\chi(G) \\le 4$.',
    example: 'Mọi bản đồ phẳng đều tô được bằng tối đa $4$ màu.'
  },
  {
    id: 'fc_10_8_5',
    chapter: 10,
    topic: '10.8 Graph Coloring',
    type: 'Ví dụ',
    front: 'Cách mô hình hóa bài toán xếp lịch thi không trùng sinh viên bằng tô màu đồ thị?',
    back: 'Mỗi môn là $1$ đỉnh, $2$ môn có sinh viên thi chung nối $1$ cạnh. Số ca thi tối thiểu chính là $\\chi(G)$.',
    example: 'Nếu có tam giác xung đột thì cần ít nhất $3$ ca thi.'
  },

  // 11.1 (5 thẻ)
  {
    id: 'fc_11_1_1',
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    type: 'Công thức',
    front: 'Một rừng (forest) có $v$ đỉnh và $e$ cạnh thì gồm bao nhiêu cây (thành phần liên thông)?',
    back: 'Số cây $c = v - e$. (Một cây có $v$ đỉnh luôn có $v-1$ cạnh).',
    example: 'Rừng có $35$ đỉnh và $29$ cạnh $\\Rightarrow c = 35 - 29 = 6$ cây.'
  },
  {
    id: 'fc_11_1_2',
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    type: 'Công thức',
    front: 'Bộ công thức cây $m$-phân đầy đủ (full $m$-ary tree) khi biết $i$ đỉnh trong?',
    back: 'Tổng đỉnh $n = mi + 1$; số lá $l = (m-1)i + 1$; $n = i + l$.',
    example: 'Cây $4$-phân đầy đủ có $100$ đỉnh trong $\\Rightarrow l = 3(100)+1 = 301$ lá.'
  },
  {
    id: 'fc_11_1_3',
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    type: 'Công thức',
    front: 'Khi biết tổng đỉnh $n$ của cây $m$-phân đầy đủ, tính số đỉnh trong $i$ và số lá $l$?',
    back: '$i = \\frac{n - 1}{m}$ và $l = \\frac{(m-1)n + 1}{m} = n - i$.',
    example: '$m=3, n=85 \\Rightarrow i = 84/3 = 28$, $l = 57$.'
  },
  {
    id: 'fc_11_1_4',
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    type: 'Công thức',
    front: 'Chiều cao tối thiểu của cây $m$-phân có $l$ lá là bao nhiêu?',
    back: 'Vì $l \\le m^h$ nên $h \\ge \\lceil \\log_m l \\rceil$.',
    example: 'Cây $3$-phân có $100$ lá: $3^4=81 < 100 \\le 3^5=243 \\Rightarrow h_{\\min} = 5$.'
  },
  {
    id: 'fc_11_1_5',
    chapter: 11,
    topic: '11.1 Introduction to Trees',
    type: 'Ví dụ',
    front: 'Giải đấu loại trực tiếp có $N$ người chơi cần tất cả bao nhiêu trận đấu?',
    back: 'Cần đúng $N - 1$ trận (mỗi trận loại đúng $1$ người để còn lại $1$ nhà vô địch).',
    example: '$1000$ người chơi $\\Rightarrow 999$ trận đấu.'
  },

  // 11.2 (5 thẻ)
  {
    id: 'fc_11_2_1',
    chapter: 11,
    topic: '11.2 Applications of Trees',
    type: 'Định nghĩa',
    front: 'Trường hợp xấu nhất khi chèn $n$ phần tử đã sắp xếp vào BST là gì?',
    back: 'Cây suy biến thành đường thẳng lệch trái/phải, tìm phần tử sâu nhất tốn $n$ phép so sánh.',
    example: "Chèn 6 từ theo thứ tự bảng chữ cái: tìm 'fig' tốn $6$ phép so sánh."
  },
  {
    id: 'fc_11_2_2',
    chapter: 11,
    topic: '11.2 Applications of Trees',
    type: 'Định nghĩa',
    front: 'Mã tiền tố (Prefix code) là gì và lợi ích chính của nó?',
    back: 'Không có từ mã nào là phần đầu của từ mã khác $\\Rightarrow$ giải mã duy nhất từ trái sang phải.',
    example: 'Mã Huffman luôn tạo ra một prefix code tối ưu.'
  },
  {
    id: 'fc_11_2_3',
    chapter: 11,
    topic: '11.2 Applications of Trees',
    type: 'Công thức',
    front: 'Chặn dưới số phép so sánh tối thiểu để sắp xếp $n$ phần tử khác nhau?',
    back: '$\\lceil \\log_2(n!) \\rceil$ phép so sánh (từ cây quyết định nhị phân có $n!$ lá).',
    example: 'Với $n=5$: $5!=120$, $2^6 < 120 \\le 2^7 \\Rightarrow 7$ phép so sánh.'
  },
  {
    id: 'fc_11_2_4',
    chapter: 11,
    topic: '11.2 Applications of Trees',
    type: 'Công thức',
    front: 'Tìm $1$ đồng xu giả nhẹ hơn trong $N$ đồng bằng cân đĩa 2 bên cần tối thiểu mấy lần cân?',
    back: 'Mỗi lần cân có $3$ kết cục (trái nhẹ, phải nhẹ, bằng nhau) $\\Rightarrow \\lceil \\log_3 N \\rceil$ lần cân.',
    example: '$27$ đồng xu $\\Rightarrow \\lceil \\log_3 27 \\rceil = 3$ lần cân.'
  },
  {
    id: 'fc_11_2_5',
    chapter: 11,
    topic: '11.2 Applications of Trees',
    type: 'Thuật ngữ',
    front: 'Quy tắc tham lam của thuật toán mã hóa Huffman là gì?',
    back: 'Ở mỗi bước, luôn gộp $2$ cây/nút có <strong>tần suất nhỏ nhất</strong> thành một nút cha mới.',
    example: 'Số bit trung bình $= \\sum f_i \\cdot \\text{len}(c_i)$.'
  },

  // 11.3 (5 thẻ)
  {
    id: 'fc_11_3_1',
    chapter: 11,
    topic: '11.3 Tree Traversal',
    type: 'Định nghĩa',
    front: 'Thứ tự duyệt Preorder (Tiền thứ tự) trên cây có gốc thứ tự?',
    back: '<strong>Gốc $\\to$ Cây con trái $\\to$ Cây con phải</strong> (Root - Left - Right).',
    example: 'Trên cây $a(b(d,e), c(f,g))$: $a, b, d, e, c, f, g$.'
  },
  {
    id: 'fc_11_3_2',
    chapter: 11,
    topic: '11.3 Tree Traversal',
    type: 'Định nghĩa',
    front: 'Thứ tự duyệt Inorder (Trung thứ tự) trên cây có gốc thứ tự?',
    back: '<strong>Con đầu tiên (trái) $\\to$ Gốc $\\to$ Các con còn lại (phải)</strong> (Left - Root - Right).',
    example: 'Trên cây $a(b(d,e), c(f,g))$: $d, b, e, a, f, c, g$.'
  },
  {
    id: 'fc_11_3_3',
    chapter: 11,
    topic: '11.3 Tree Traversal',
    type: 'Định nghĩa',
    front: 'Thứ tự duyệt Postorder (Hậu thứ tự) trên cây có gốc thứ tự?',
    back: '<strong>Cây con trái $\\to$ Cây con phải $\\to$ Gốc</strong> (Left - Right - Root).',
    example: 'Trên cây $a(b(d,e), c(f,g))$: $d, e, b, f, g, c, a$.'
  },
  {
    id: 'fc_11_3_4',
    chapter: 11,
    topic: '11.3 Tree Traversal',
    type: 'Ví dụ',
    front: 'Cách tính biểu thức tiền tố (Prefix / Polish notation)?',
    back: 'Quét từ phải sang trái (hoặc nhóm toán tử với $2$ toán hạng ngay sau), giữ nguyên thứ tự $A \\text{ op } B$.',
    example: '<code>+ - * 2 3 5 / 8 4</code> $= (2\\times 3 - 5) + (8/4) = 3$.'
  },
  {
    id: 'fc_11_3_5',
    chapter: 11,
    topic: '11.3 Tree Traversal',
    type: 'Ví dụ',
    front: 'Cách tính biểu thức hậu tố (Postfix / Reverse Polish notation)?',
    back: 'Quét từ trái sang phải dùng Stack: gặp toán tử thì pop $B$ rồi $A$, tính $A \\text{ op } B$ và push lại.',
    example: '<code>7 2 3 * -</code> $= 7 - (2\\times 3) = 1$.'
  },

  // 11.4 (5 thẻ)
  {
    id: 'fc_11_4_1',
    chapter: 11,
    topic: '11.4 Spanning Trees',
    type: 'Định nghĩa',
    front: 'Cây khung (Spanning Tree) của đồ thị liên thông $G$ có $n$ đỉnh là gì?',
    back: 'Là đồ thị con dạng cây chứa <strong>tất cả $n$ đỉnh</strong> của $G$, có đúng $n - 1$ cạnh.',
    example: 'Một đơn đồ thị có cây khung $\\iff$ đồ thị đó liên thông.'
  },
  {
    id: 'fc_11_4_2',
    chapter: 11,
    topic: '11.4 Spanning Trees',
    type: 'Công thức',
    front: 'Chiều cao cây khung BFS của đồ thị hai phía đầy đủ $K_{m,n}$ ($m,n \\ge 2$)?',
    back: 'Luôn bằng <strong>$2$</strong> (mức $1$ thăm hết tập đối diện, mức $2$ thăm nốt tập ban đầu).',
    example: 'BFS trên $K_{4,5}$ luôn cho cây khung cao $2$.'
  },
  {
    id: 'fc_11_4_3',
    chapter: 11,
    topic: '11.4 Spanning Trees',
    type: 'Công thức',
    front: 'Chiều cao cây khung BFS của đồ thị siêu khối $Q_n$?',
    back: 'Luôn bằng <strong>$n$</strong> (vì khoảng cách Hamming tối đa giữa $2$ chuỗi $n$-bit là $n$).',
    example: 'BFS trên $Q_4$ cho cây khung chiều cao $4$.'
  },
  {
    id: 'fc_11_4_4',
    chapter: 11,
    topic: '11.4 Spanning Trees',
    type: 'Công thức',
    front: 'Chiều cao cây khung DFS trên $K_{m,n}$ ($m < n$) khi bắt đầu từ tập có $m$ đỉnh?',
    back: 'Đường đi sâu nhất luân phiên qua hết $m$ đỉnh bên này và $m$ đỉnh bên kia $\\Rightarrow$ chiều cao $= 2m - 1$.',
    example: 'Trên $K_{4,5}$ bắt đầu từ tập $4$ đỉnh: chiều cao $= 2(4) - 1 = 7$.'
  },
  {
    id: 'fc_11_4_5',
    chapter: 11,
    topic: '11.4 Spanning Trees',
    type: 'Thuật ngữ',
    front: 'Cấu trúc dữ liệu đặc trưng của BFS và DFS là gì?',
    back: 'BFS dùng <strong>Queue (Hàng đợi)</strong>; DFS dùng <strong>Stack (Ngăn xếp) / Đệ quy</strong>.',
    example: 'BFS tìm được đường đi ít cạnh nhất trên đồ thị không trọng số.'
  },

  // 11.5 (5 thẻ)
  {
    id: 'fc_11_5_1',
    chapter: 11,
    topic: '11.5 Minimum Spanning Trees',
    type: 'Định nghĩa',
    front: 'Thuật toán Prim hoạt động như thế nào?',
    back: 'Bắt đầu từ $1$ đỉnh gốc, mỗi bước chọn cạnh trọng số nhỏ nhất nối <strong>tập đã thăm</strong> ra <strong>chưa thăm</strong>.',
    example: 'Đồ thị trung gian của Prim luôn là một cây liên thông.'
  },
  {
    id: 'fc_11_5_2',
    chapter: 11,
    topic: '11.5 Minimum Spanning Trees',
    type: 'Định nghĩa',
    front: 'Thuật toán Kruskal hoạt động như thế nào?',
    back: 'Sắp xếp tất cả cạnh tăng dần, lần lượt chọn cạnh không tạo chu trình cho đến khi đủ $n - 1$ cạnh.',
    example: 'Đồ thị trung gian của Kruskal là một <strong>rừng</strong> (có thể không liên thông).'
  },
  {
    id: 'fc_11_5_3',
    chapter: 11,
    topic: '11.5 Minimum Spanning Trees',
    type: 'Điều kiện',
    front: 'Khi nào cây khung nhỏ nhất (MST) của một đồ thị liên thông là duy nhất?',
    back: 'Khi trọng số của tất cả các cạnh <strong>đôi một khác nhau</strong>.',
    example: 'Nếu có cạnh bằng trọng số, có thể tồn tại nhiều MST cùng tổng trọng số nhỏ nhất.'
  },
  {
    id: 'fc_11_5_4',
    chapter: 11,
    topic: '11.5 Minimum Spanning Trees',
    type: 'Công thức',
    front: 'Cả Prim và Kruskal thêm chính xác bao nhiêu cạnh vào MST của đồ thị $n$ đỉnh?',
    back: 'Đúng <strong>$n - 1$</strong> cạnh.',
    example: 'Đồ thị $5$ đỉnh thì MST luôn có $4$ cạnh.'
  },
  {
    id: 'fc_11_5_5',
    chapter: 11,
    topic: '11.5 Minimum Spanning Trees',
    type: 'Thuật ngữ',
    front: 'Điểm khác biệt hay bị hỏi trắc nghiệm nhất giữa Prim và Kruskal?',
    back: 'Prim luôn duy trì $1$ cây liên thông ở mọi bước; Kruskal có thể tạo thành nhiều thành phần rời nhau (rừng) ở các bước giữa.',
    example: 'Cả hai đều là thuật toán tham lam (greedy) và luôn ra kết quả tối ưu.'
  }
];

export const FLASHCARDS_BY_ID = Object.fromEntries(FLASHCARDS.map(c => [c.id, c]));
