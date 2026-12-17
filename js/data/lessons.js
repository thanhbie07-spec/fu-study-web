/**
 * 12 bài học ngắn theo chuyên đề MAD101 Progress Test 3 (Rosen 7th Ed.).
 * Mỗi bài ứng với đúng 1 giá trị `topic` trong QUESTION_BANK.
 * Các ví dụ minh họa dùng bài toán mới, tách biệt với 45 câu hỏi thi.
 */

export const LESSONS = [
  {
    topic: '10.1–10.2 Terminology & Special Graphs',
    chapter: 10,
    order: 1,
    title: '10.1–10.2 Thuật ngữ đồ thị & Các đồ thị đặc biệt',
    summary:
      'Nắm vững định nghĩa bậc đỉnh, định lý bắt tay cho đồ thị vô hướng/có hướng, điều kiện tồn tại dãy bậc và tính chất của $K_n, C_n, W_n, Q_n, K_{m,n}$.',
    objectives: [
      'Tính nhanh số cạnh từ dãy bậc hoặc kiểm tra một dãy số có tạo được đơn đồ thị hay không.',
      'Phân biệt tổng bậc vô hướng với tổng bán bậc vào/ra trong đồ thị có hướng.',
      'Nhận diện đồ thị hai phía (bipartite) và số đỉnh, số cạnh của các đồ thị đặc biệt.'
    ],
    glossary: [
      { en: 'Simple graph', vi: 'Đơn đồ thị', note: 'Không có khuyên (loop) và không có cạnh song song.' },
      { en: 'Handshaking theorem', vi: 'Định lý Bắt tay', note: '$\\sum \\deg(v) = 2|E|$ với đồ thị vô hướng.' },
      { en: 'In-degree / Out-degree', vi: 'Bán bậc vào / ra', note: 'Ký hiệu $\\deg^-(v)$ và $\\deg^+(v)$.' },
      { en: 'Bipartite graph', vi: 'Đồ thị hai phía', note: 'Không chứa chu trình độ dài lẻ.' },
      { en: 'Hypercube $Q_n$', vi: 'Đồ thị siêu khối $n$ chiều', note: '$2^n$ đỉnh, mỗi đỉnh bậc $n$, $|E| = n \\cdot 2^{n-1}$.' }
    ],
    rules: [
      {
        title: 'Định lý Bắt tay & Số đỉnh bậc lẻ',
        content:
          'Trong đồ thị vô hướng $G=(V,E)$: $\\sum_{v \\in V} \\deg(v) = 2|E|$. Hệ quả: số đỉnh có bậc lẻ luôn là một số chẵn. Trong đồ thị có hướng: $\\sum \\deg^-(v) = \\sum \\deg^+(v) = |E|$.'
      },
      {
        title: 'Đồ thị hai phía & Các họ đồ thị chuẩn',
        content:
          'Đơn đồ thị là hai phía khi và chỉ khi nó không chứa chu trình độ dài lẻ. Chu trình $C_n$ hai phía khi $n$ chẵn; $Q_n$ luôn hai phía ($n \\ge 1$); $W_n$ ($n \\ge 3$) không bao giờ hai phía vì luôn chứa tam giác ($C_3$).'
      }
    ],
    workedExample: {
      prompt: 'Một đơn đồ thị vô hướng có $6$ đỉnh với dãy bậc là $4, 4, 3, 3, 2, 2$. Đồ thị này có bao nhiêu cạnh, và dãy $4, 4, 4, 1, 1$ có tạo được đơn đồ thị không?',
      steps: [
        'Tính tổng bậc dãy thứ nhất: $4 + 4 + 3 + 3 + 2 + 2 = 18$.',
        'Áp dụng định lý bắt tay: $|E| = 18 / 2 = 9$ cạnh (thỏa mãn vì $9 \\le \\binom{6}{2} = 15$ và có $2$ đỉnh bậc lẻ).',
        'Xét dãy thứ hai $4, 4, 4, 1, 1$ ($5$ đỉnh): theo Havel–Hakimi, xóa $4$ đầu tiên và trừ $1$ ở $4$ số sau thu được $3, 3, 0, 0$. Xóa $3$ tiếp theo cần $3$ số dương phía sau, nhưng chỉ còn $1$ số dương ($3$) và hai số $0$ $\\rightarrow$ vô lý!'
      ],
      conclusion: 'Dãy $4,4,3,3,2,2$ có $9$ cạnh; dãy $4,4,4,1,1$ không thể là đơn đồ thị.'
    },
    commonMistake: {
      mistake: 'Quên chia $2$ khi tính $|E|$ từ tổng bậc, hoặc nhầm $W_n$ có $n$ đỉnh thay vì $n+1$ đỉnh.',
      fix: 'Luôn kiểm tra lại: mỗi cạnh nối $2$ đầu mút nên đóng góp $2$ vào tổng bậc; $W_n$ gồm $C_n$ ($n$ đỉnh) cộng thêm $1$ đỉnh tâm nên có $n+1$ đỉnh và $2n$ cạnh.'
    }
  },
  {
    topic: '10.3 Representations & Isomorphism',
    chapter: 10,
    order: 2,
    title: '10.3 Biểu diễn đồ thị & Đẳng cấu',
    summary:
      'Đọc hiểu ma trận kề, ma trận liên thuộc, ý nghĩa phần tử của $A^r$ và dùng bất biến đồ thị để xét đẳng cấu.',
    objectives: [
      'Phân biệt ma trận kề (Adjacency Matrix) và ma trận liên thuộc (Incidence Matrix).',
      'Giải thích ý nghĩa phần tử $(i, j)$ của $A^r$ là số walk độ dài $r$ từ $v_i$ đến $v_j$.',
      'Kiểm tra đẳng cấu dựa trên số đỉnh, số cạnh, dãy bậc và số chu trình đơn.'
    ],
    glossary: [
      { en: 'Adjacency matrix $A$', vi: 'Ma trận kề', note: 'Kích thước $|V| \\times |V|$, $A_{ij}$ đếm cạnh nối $v_i, v_j$.' },
      { en: 'Incidence matrix $M$', vi: 'Ma trận liên thuộc', note: 'Hàng là đỉnh, cột là cạnh; khuyên chỉ có đúng một số $1$ trên cột.' },
      { en: 'Graph isomorphism', vi: 'Đẳng cấu đồ thị', note: 'Tồn tại song ánh bảo toàn quan hệ kề giữa hai tập đỉnh.' },
      { en: 'Graph invariant', vi: 'Bất biến đồ thị', note: 'Tính chất giữ nguyên qua phép đẳng cấu (bậc, chu trình, liên thông...).' }
    ],
    rules: [
      {
        title: 'Đếm số đường đi bằng lũy thừa ma trận kề',
        content:
          'Phần tử ở hàng $i$, cột $j$ của $A^r$ bằng số đường đi (walks — được phép lặp lại đỉnh và cạnh) độ dài chính xác bằng $r$ từ $v_i$ tới $v_j$.'
      },
      {
        title: 'Cách loại nhanh hai đồ thị không đẳng cấu',
        content:
          'Kiểm tra lần lượt: (1) số đỉnh, (2) số cạnh, (3) dãy bậc sau khi sắp xếp, (4) số chu trình đơn độ dài $3$ hoặc $4$. Nếu khác nhau ở bất kỳ bước nào thì chắc chắn không đẳng cấu.'
      }
    ],
    workedExample: {
      prompt: 'Cho ma trận kề $A$ của đồ thị tam giác $K_3$ gồm $3$ đỉnh $v_1, v_2, v_3$ (các phần tử đường chéo bằng $0$, ngoài đường chéo bằng $1$). Hãy tìm số walk độ dài $2$ từ $v_1$ đến $v_2$.',
      steps: [
        'Tính phần tử hàng $1$, cột $2$ của $A^2$: $(A^2)_{12} = \\sum_{k=1}^3 A_{1k}A_{k2}$.',
        'Với $k=1$: $0 \\cdot 1 = 0$; với $k=2$: $1 \\cdot 0 = 0$; với $k=3$: $1 \\cdot 1 = 1$.',
        'Tổng lại bằng $1$, tương ứng duy nhất walk $v_1 \\to v_3 \\to v_2$.'
      ],
      conclusion: 'Có đúng $1$ walk độ dài $2$ từ $v_1$ đến $v_2$.'
    },
    commonMistake: {
      mistake: 'Nhầm giá trị của $(A^r)_{ij}$ là số đường đi đơn (simple path) hoặc độ dài đường đi ngắn nhất.',
      fix: 'Nhớ kỹ: $A^r$ đếm TẤT CẢ các walk độ dài $r$ (có thể đi qua lại một đỉnh/cạnh nhiều lần).'
    }
  },
  {
    topic: '10.4 Connectivity',
    chapter: 10,
    order: 3,
    title: '10.4 Tính liên thông, Đỉnh cắt & Cạnh cầu',
    summary:
      'Phân tích đỉnh cắt (cut-vertex), cạnh cầu (bridge), thành phần liên thông mạnh (SCC) và độ liên thông $\\kappa(G), \\lambda(G)$.',
    objectives: [
      'Nhận diện nhanh cạnh cầu là cạnh không thuộc bất kỳ chu trình đơn nào.',
      'Tìm các thành phần liên thông mạnh (SCC) trong đồ thị có hướng.',
      'Áp dụng bất đẳng thức $\\kappa(G) \\le \\lambda(G) \\le \\min_{v \\in V} \\deg(v)$.'
    ],
    glossary: [
      { en: 'Cut-vertex / Articulation point', vi: 'Đỉnh cắt / Đỉnh khớp', note: 'Xóa đỉnh này làm tăng số thành phần liên thông.' },
      { en: 'Cut-edge / Bridge', vi: 'Cạnh cắt / Cầu', note: 'Xóa cạnh này làm tăng số thành phần liên thông.' },
      { en: 'Strongly connected component (SCC)', vi: 'Thành phần liên thông mạnh', note: 'Đồ thị con cực đại mà mọi cặp đỉnh đi tới được nhau theo hai chiều.' },
      { en: 'Vertex / Edge connectivity', vi: 'Độ liên thông đỉnh $\\kappa$ / cạnh $\\lambda$', note: 'Số đỉnh / cạnh tối thiểu cần xóa để ngắt liên thông đồ thị.' }
    ],
    rules: [
      {
        title: 'Dấu hiệu nhận biết cầu & đỉnh cắt',
        content:
          'Một cạnh là cầu khi và chỉ khi nó không nằm trên chu trình đơn nào. Mọi đồ thị đầy đủ $K_n$ ($n \\ge 3$), chu trình $C_n$ ($n \\ge 3$) hay bánh xe $W_n$ đều không có đỉnh cắt và không có cầu.'
      },
      {
        title: 'Bất đẳng thức Whitney về độ liên thông',
        content:
          'Với mọi đồ thị không tầm thường $G$: $\\kappa(G) \\le \\lambda(G) \\le \\min_{v \\in V} \\deg(v)$. Với đồ thị hai phía đầy đủ $K_{m,n}$ ($m \\le n$), cả $\\kappa$ và $\\lambda$ đều bằng $m$.'
      }
    ],
    workedExample: {
      prompt: 'Tính $\\kappa(K_{2,6})$ và $\\lambda(K_{2,6})$, đồng thời xác định số đỉnh cắt của đồ thị $K_{2,6}$.',
      steps: [
        'Trong $K_{2,6}$, bậc nhỏ nhất của đỉnh là $\\min \\deg(v) = 2$ (thuộc tập có $6$ đỉnh).',
        'Xóa cả $2$ đỉnh ở tập bên trái sẽ làm $6$ đỉnh bên phải bị cô lập $\\Rightarrow \\kappa(K_{2,6}) = 2$.',
        'Theo bất đẳng thức $2 = \\kappa \\le \\lambda \\le 2$, suy ra $\\lambda(K_{2,6}) = 2$.',
        'Nếu chỉ xóa $1$ đỉnh bất kỳ, tập còn lại vẫn liên thông (vì $2-1=1$ đỉnh vẫn nối với cả $6$ đỉnh kia), nên không có đỉnh cắt.'
      ],
      conclusion: '$\\kappa(K_{2,6}) = 2$, $\\lambda(K_{2,6}) = 2$, và có $0$ đỉnh cắt.'
    },
    commonMistake: {
      mistake: 'Đếm nhầm số SCC bằng số thành phần liên thông yếu (bỏ quên chiều mũi tên).',
      fix: 'Kiểm tra hai chiều: muốn $u$ và $v$ cùng một SCC thì phải đi được cả $u \\leadsto v$ lẫn $v \\leadsto u$.'
    }
  },
  {
    topic: '10.5 Euler & Hamilton Paths',
    chapter: 10,
    order: 4,
    title: '10.5 Đường đi & Chu trình Euler / Hamilton',
    summary:
      'Phân biệt điều kiện cần và đủ của Euler (đi qua mọi cạnh) với điều kiện đủ của Dirac/Ore cho chu trình Hamilton (đi qua mọi đỉnh).',
    objectives: [
      'Xác định đồ thị có chu trình Euler, đường đi Euler hay không dựa vào số đỉnh bậc lẻ.',
      'Kiểm tra chu trình Hamilton trên $K_{m,n}$, $Q_n$, $W_n$, $K_n$.',
      'Áp dụng định lý Dirac ($\\deg(v) \\ge n/2$) để suy ra bậc tối thiểu.'
    ],
    glossary: [
      { en: 'Euler circuit', vi: 'Chu trình Euler', note: 'Đi qua mọi CẠNH đúng $1$ lần và quay về đỉnh đầu.' },
      { en: 'Euler path', vi: 'Đường đi Euler', note: 'Đi qua mọi CẠNH đúng $1$ lần (không cần khép kín).' },
      { en: 'Hamilton circuit', vi: 'Chu trình Hamilton', note: 'Đi qua mọi ĐỈNH đúng $1$ lần rồi về đỉnh đầu.' },
      { en: "Dirac's theorem", vi: 'Định lý Dirac', note: 'Đơn đồ thị $n \\ge 3$ có mọi $\\deg(v) \\ge n/2$ thì có chu trình Hamilton.' }
    ],
    rules: [
      {
        title: 'Tiêu chuẩn Euler (Theorem 1 & 2, Section 10.5)',
        content:
          'Đa đồ thị liên thông có chu trình Euler $\\iff$ mọi đỉnh đều có bậc chẵn. Có đường đi Euler (không phải chu trình) $\\iff$ có đúng $2$ đỉnh bậc lẻ.'
      },
      {
        title: 'Hamilton trên $K_{m,n}$ và định lý Dirac',
        content:
          'Trong đồ thị hai phía $K_{m,n}$ ($m, n \\ge 2$), chu trình Hamilton tồn tại $\\iff m = n$. Theo Dirac, nếu đơn đồ thị $n \\ge 3$ đỉnh thỏa mãn $\\deg(v) \\ge n/2$ với mọi đỉnh $v$ thì chắc chắn có chu trình Hamilton.'
      }
    ],
    workedExample: {
      prompt: 'Cho đồ thị $K_{3,3}$ và một đa đồ thị liên thông có dãy bậc $4, 4, 3, 2, 2, 1$. Hãy xét tính chất Euler và Hamilton của chúng.',
      steps: [
        'Xét $K_{3,3}$: mọi đỉnh đều có bậc $3$ (lẻ), nên $K_{3,3}$ có $6$ đỉnh bậc lẻ $\\Rightarrow$ không có đường đi hay chu trình Euler.',
        'Tuy nhiên $K_{3,3}$ có hai tập đỉnh kích thước bằng nhau ($m = n = 3 \\ge 2$) $\\Rightarrow$ có chu trình Hamilton.',
        'Xét dãy bậc $4,4,3,2,2,1$: có đúng $2$ đỉnh bậc lẻ ($3$ và $1$) $\\Rightarrow$ có đường đi Euler, không có chu trình Euler.'
      ],
      conclusion: '$K_{3,3}$ có chu trình Hamilton nhưng không có Euler; dãy $4,4,3,2,2,1$ có đường đi Euler.'
    },
    commonMistake: {
      mistake: 'Nhầm điều kiện Dirac là điều kiện cần và đủ, hoặc nhầm $n/2$ làm tròn xuống khi $n$ lẻ.',
      fix: 'Dirac chỉ là điều kiện ĐỦ: với $n$ lẻ (ví dụ $n=7$), $\\deg(v) \\ge 7/2 = 3.5$ nghĩa là $\\deg(v) \\ge 4$; nếu không thỏa Dirac, đồ thị vẫn có thể có chu trình Hamilton (ví dụ $C_7$).'
    }
  },
  {
    topic: '10.6 Shortest-Path Problems',
    chapter: 10,
    order: 5,
    title: '10.6 Bài toán đường đi ngắn nhất (Dijkstra)',
    summary:
      'Thực hành thuật toán tham lam Dijkstra từng bước, cập nhật nhãn khoảng cách và theo dõi thứ tự đưa đỉnh vào tập $S$.',
    objectives: [
      'Hiểu quy tắc khởi tạo $L(a)=0$, các đỉnh khác $\\infty$, và chọn đỉnh có nhãn nhỏ nhất chưa thuộc $S$.',
      'Cập nhật chính xác công thức $L(v) = \\min(L(v), L(u) + w(u,v))$.',
      'Xác định đúng thứ tự các đỉnh được thêm vào $S$ và biết dừng ngay khi đích được chọn.'
    ],
    glossary: [
      { en: 'Weighted graph', vi: 'Đồ thị có trọng số', note: 'Mỗi cạnh gắn một giá trị không âm $w(u,v) \\ge 0$.' },
      { en: 'Distinguished set $S$', vi: 'Tập đỉnh đã chốt $S$', note: 'Các đỉnh đã biết chắc chắn đường đi ngắn nhất từ nguồn.' },
      { en: 'Label relaxation', vi: 'Nới lỏng nhãn', note: 'Cập nhật $L(v)$ nếu đi qua $u$ cho tổng nhỏ hơn.' }
    ],
    rules: [
      {
        title: '4 bước lặp của thuật toán Dijkstra',
        content:
          '(1) Gán $L(s)=0$, $L(v)=\\infty$ với $v \\ne s$, $S=\\emptyset$. (2) Chọn đỉnh $u \\notin S$ có $L(u)$ nhỏ nhất (nếu hòa, ưu tiên theo thứ tự chữ cái) rồi thêm $u$ vào $S$. (3) Nếu $u$ là đích thì dừng. (4) Cập nhật $L(v) = \\min(L(v), L(u)+w(u,v))$ cho mọi $v \\notin S$ kề $u$.'
      }
    ],
    workedExample: {
      prompt: 'Xem phòng thí nghiệm Dijkstra tương tác ngay bên dưới với đồ thị $A, B, C, D$ ($AB=5, AC=2, CB=1, BD=2, CD=7$) để tự kiểm tra từng bước nới lỏng nhãn.',
      steps: [
        'Khởi tạo tại $A$: $L(A)=0$, $L(B)=\\infty, L(C)=\\infty, L(D)=\\infty$.',
        'Chốt $A$ ($0$): cập nhật $L(B)=5$, $L(C)=2$.',
        'Chốt $C$ ($2 < 5$): từ $C$ đi tới $B$ mất $2+1=3 < 5$ nên nhãn $B$ giảm từ $5$ xuống $3$!'
      ],
      conclusion: 'Đường đi ngắn nhất từ $A$ đến $D$ là $A \\to C \\to B \\to D$ với tổng trọng số $5$.'
    },
    commonMistake: {
      mistake: 'Dừng thuật toán ngay khi vừa nhìn thấy nhãn đích lần đầu tiên (trước khi đích được chọn vào tập $S$).',
      fix: 'Chỉ được dừng khi đỉnh đích ĐƯỢC CHỌN vào tập $S$ (tức có nhãn nhỏ nhất trong các đỉnh chưa chốt), vì một đường vòng qua đỉnh khác vẫn có thể cho tổng nhỏ hơn.'
    },
    hasDijkstraLab: true
  },
  {
    topic: '10.7 Planar Graphs',
    chapter: 10,
    order: 6,
    title: '10.7 Đồ thị phẳng & Công thức Euler',
    summary:
      'Tính số miền của biểu diễn phẳng liên thông hoặc nhiều thành phần liên thông và áp dụng các bất đẳng thức chặn số cạnh.',
    objectives: [
      'Tính số miền $r = e - v + 2$ (đồ thị liên thông) và $r = e - v + c + 1$ ($c$ thành phần).',
      'Phân biệt chặn trên tổng quát $e \\le 3v - 6$ và chặn trên khi không có chu trình độ dài $3$: $e \\le 2v - 4$.',
      'Nhận diện $K_5$ và $K_{3,3}$ là hai đồ thị không phẳng cơ bản.'
    ],
    glossary: [
      { en: 'Planar graph', vi: 'Đồ thị phẳng', note: 'Vẽ được trên mặt phẳng sao cho các cạnh không cắt nhau.' },
      { en: 'Region', vi: 'Miền', note: 'Bao gồm cả miền vô hạn bao bên ngoài đồ thị.' },
      { en: "Euler's formula", vi: 'Công thức Euler', note: '$r = e - v + 2$ với đồ thị phẳng liên thông.' }
    ],
    rules: [
      {
        title: 'Công thức Euler & Mở rộng cho $c$ thành phần',
        content:
          'Nếu $G$ phẳng và liên thông: $r = e - v + 2$. Nếu $G$ phẳng có $c$ thành phần liên thông: $r = e - v + c + 1$.'
      },
      {
        title: 'Các hệ quả chặn số cạnh (khi $v \\ge 3$)',
        content:
          'Tổng quát: $e \\le 3v - 6$. Nếu không có chu trình độ dài $3$ (ví dụ đồ thị hai phía phẳng): $e \\le 2v - 4$.'
      }
    ],
    workedExample: {
      prompt: 'Một đơn đồ thị phẳng liên thông có $12$ đỉnh, mỗi đỉnh có bậc $4$. Đồ thị này chia mặt phẳng thành bao nhiêu miền?',
      steps: [
        'Tính số cạnh từ định lý bắt tay: $2e = 12 \\times 4 = 48 \\Rightarrow e = 24$.',
        'Áp dụng công thức Euler: $r = e - v + 2 = 24 - 12 + 2 = 14$.'
      ],
      conclusion: 'Biểu diễn phẳng chia mặt phẳng thành $14$ miền (kể cả miền ngoài).'
    },
    commonMistake: {
      mistake: 'Dùng $e \\le 3v - 6$ cho bài toán đã nêu rõ không có tam giác (hoặc ngược lại), hoặc quên cộng thêm $1$ cho miền ngoài.',
      fix: 'Đọc kỹ dữ kiện "NO circuits of length 3 / bipartite" để chọn $e \\le 2v - 4$; với $c$ thành phần liên thông nhớ công thức $r = e - v + c + 1$.'
    }
  },
  {
    topic: '10.8 Graph Coloring',
    chapter: 10,
    order: 7,
    title: '10.8 Tô màu đồ thị & Sắc số',
    summary:
      'Tìm sắc số $\\chi(G)$ của các họ đồ thị chuẩn ($K_n, C_n, W_n$, đồ thị hai phía) và mô hình hóa bài toán lập lịch.',
    objectives: [
      'Thuộc nhanh sắc số của $K_n$, $C_n$, $W_n$ và đồ thị hai phía.',
      'Biết áp dụng Định lý 4 màu cho đồ thị phẳng ($\\chi(G) \\le 4$).',
      'Mô hình hóa xung đột lịch thi / phân tần số thành bài toán tô màu đỉnh.'
    ],
    glossary: [
      { en: 'Chromatic number $\\chi(G)$', vi: 'Sắc số', note: 'Số màu ít nhất để tô các đỉnh sao cho $2$ đỉnh kề nhau khác màu.' },
      { en: 'Four Color Theorem', vi: 'Định lý Bốn màu', note: 'Mọi đồ thị phẳng đều có $\\chi(G) \\le 4$.' },
      { en: 'Clique', vi: 'Đồ thị con đầy đủ', note: 'Nếu có $K_k$ bên trong thì $\\chi(G) \\ge k$.' }
    ],
    rules: [
      {
        title: 'Sắc số của các đồ thị quen thuộc',
        content:
          '- Đồ thị hai phía (có ít nhất $1$ cạnh): $\\chi = 2$.<br>- $K_n$: $\\chi(K_n) = n$.<br>- $C_n$ ($n \\ge 3$): $\\chi(C_n) = 2$ nếu $n$ chẵn, $= 3$ nếu $n$ lẻ.<br>- $W_n$ ($n \\ge 3$): $\\chi(W_n) = 3$ nếu $n$ chẵn, $= 4$ nếu $n$ lẻ.'
      }
    ],
    workedExample: {
      prompt: 'Tìm sắc số $\\chi(W_6)$ và $\\chi(C_9)$.',
      steps: [
        'Với $W_6$: vành ngoài là $C_6$ có $6$ chẵn nên cần $2$ màu; đỉnh tâm nối với cả $6$ đỉnh vành ngoài nên cần thêm màu thứ $3 \\Rightarrow \\chi(W_6) = 3$.',
        'Với $C_9$: chu trình độ dài lẻ $n = 9 \\Rightarrow \\chi(C_9) = 3$.'
      ],
      conclusion: '$\\chi(W_6) = 3$ và $\\chi(C_9) = 3$.'
    },
    commonMistake: {
      mistake: 'Nhầm ký hiệu $W_n$ có $n$ đỉnh thay vì $n+1$ đỉnh, dẫn đến chẵn/lẻ bị lệch $1$.',
      fix: 'Trong giáo trình Rosen, $W_n$ luôn được tạo từ $C_n$ (nên có $n+1$ đỉnh). Chỉ số $n$ của $W_n$ chính là số đỉnh trên vành ngoài!'
    }
  },
  {
    topic: '11.1 Introduction to Trees',
    chapter: 11,
    order: 8,
    title: '11.1 Đại cương về Cây & Cây $m$-phân',
    summary:
      'Nắm vững mối liên hệ giữa đỉnh, cạnh, thành phần liên thông của rừng và các công thức cây $m$-phân đầy đủ.',
    objectives: [
      'Tính số cây trong rừng: $c = v - e$.',
      'Chuyển đổi qua lại giữa tổng số đỉnh $n$, số đỉnh trong $i$ và số lá $l$ của cây $m$-phân đầy đủ.',
      'Tính chiều cao tối thiểu từ số lá: $h \\ge \\lceil \\log_m l \\rceil$.'
    ],
    glossary: [
      { en: 'Tree / Forest', vi: 'Cây / Rừng', note: 'Cây là đồ thị vô hướng liên thông không chu trình; rừng gồm các cây rời nhau.' },
      { en: 'Full $m$-ary tree', vi: 'Cây $m$-phân đầy đủ', note: 'Mọi đỉnh trong đều có đúng $m$ con.' },
      { en: 'Internal vertex / Leaf', vi: 'Đỉnh trong / Lá', note: 'Lá là đỉnh không có con; gốc cũng là đỉnh trong (nếu cây có $\\ge 2$ đỉnh).' }
    ],
    rules: [
      {
        title: 'Bộ công thức cây $m$-phân đầy đủ (Theorem 4, Section 11.1)',
        content:
          'Nếu cây $m$-phân đầy đủ có $i$ đỉnh trong, $l$ lá và tổng cộng $n$ đỉnh thì:<br>$$n = mi + 1, \\quad l = (m-1)i + 1, \\quad n = i + l$$'
      },
      {
        title: 'Giới hạn số lá theo chiều cao (Theorem 5)',
        content:
          'Cây $m$-phân có chiều cao $h$ chứa tối đa $m^h$ lá ($l \\le m^h$). Do đó $h \\ge \\lceil \\log_m l \\rceil$.'
      }
    ],
    workedExample: {
      prompt: 'Một cây $5$-phân đầy đủ có $41$ lá. Hỏi cây có bao nhiêu đỉnh trong và tổng cộng bao nhiêu đỉnh?',
      steps: [
        'Từ $l = (m-1)i + 1 \\Rightarrow 41 = (5-1)i + 1 = 4i + 1 \\Rightarrow i = 10$ đỉnh trong.',
        'Tổng số đỉnh: $n = i + l = 10 + 41 = 51$ (hoặc $n = 5 \\times 10 + 1 = 51$).'
      ],
      conclusion: 'Cây có $10$ đỉnh trong và $51$ đỉnh tất cả.'
    },
    commonMistake: {
      mistake: 'Quên điều kiện "đầy đủ" (full) khi áp dụng $n = mi + 1$, hoặc tính nhầm $i = n/m$ mà quên trừ $1$.',
      fix: 'Luôn viết $n - 1 = mi$ (trừ nút gốc vì gốc không phải là con của nút nào).'
    }
  },
  {
    topic: '11.2 Applications of Trees',
    chapter: 11,
    order: 9,
    title: '11.2 Ứng dụng cây: BST, Mã Huffman & Cây quyết định',
    summary:
      'Xây dựng cây tìm kiếm nhị phân (BST), giải mã tiền tố, tính độ dài mã trung bình Huffman và chặn dưới cây quyết định.',
    objectives: [
      'Xác định số phép so sánh tìm kiếm trong BST (đặc biệt trường hợp lệch khi chèn dữ liệu đã sắp xếp).',
      'Giải mã chính xác chuỗi bit dùng mã tiền tố (prefix code) và xây dựng cây Huffman.',
      'Tính số phép so sánh/lần cân tối thiểu bằng $\\lceil \\log_2(n!) \\rceil$ hoặc $\\lceil \\log_3 N \\rceil$.'
    ],
    glossary: [
      { en: 'Binary Search Tree (BST)', vi: 'Cây tìm kiếm nhị phân', note: 'Khóa cây con trái $<$ khóa nút $<$ khóa cây con phải.' },
      { en: 'Prefix code', vi: 'Mã tiền tố', note: 'Không có từ mã nào là tiền tố của từ mã khác $\\Rightarrow$ giải mã duy nhất.' },
      { en: 'Huffman coding', vi: 'Mã hóa Huffman', note: 'Thuật toán tham lam luôn gộp $2$ nút có tần suất nhỏ nhất.' },
      { en: 'Decision tree', vi: 'Cây quyết định', note: 'Mỗi nhánh là $1$ kết quả phép thử; số lá $\\ge$ số kết cục có thể.' }
    ],
    rules: [
      {
        title: 'Chặn dưới sắp xếp & Bài toán cân đồng xu',
        content:
          'Sắp xếp $n$ phần tử bằng so sánh cặp cần ít nhất $\\lceil \\log_2(n!) \\rceil$ phép so sánh trong trường hợp xấu nhất. Cân $N$ đồng xu biết trước đồng giả nhẹ hơn (hoặc nặng hơn) dùng cân đĩa $3$ trạng thái cần ít nhất $\\lceil \\log_3 N \\rceil$ lần cân.'
      }
    ],
    workedExample: {
      prompt: 'Cho $4$ ký tự có tần suất X: $0.50$, Y: $0.25$, Z: $0.15$, W: $0.10$. Tính số bit trung bình theo mã Huffman.',
      steps: [
        'Gộp Z ($0.15$) và W ($0.10$) $\\to$ ZW ($0.25$).',
        'Gộp Y ($0.25$) và ZW ($0.25$) $\\to$ YZW ($0.50$).',
        'Gộp X ($0.50$) và YZW ($0.50$) $\\to$ gốc ($1.00$).',
        'Độ dài: X = $1$ bit, Y = $2$ bits, Z = $3$ bits, W = $3$ bits.',
        'Trung bình $= 0.50(1) + 0.25(2) + 0.15(3) + 0.10(3) = 1.75$ bits.'
      ],
      conclusion: 'Độ dài trung bình là $1.75$ bits/ký tự.'
    },
    commonMistake: {
      mistake: 'Đếm số cạnh thay vì số nút khi tính số lần so sánh tìm kiếm một phần tử trong BST.',
      fix: 'Mỗi lần ghé một nút trên đường đi từ gốc đến khóa cần tìm (kể cả nút gốc và chính nút đích) đều tốn $1$ phép so sánh.'
    }
  },
  {
    topic: '11.3 Tree Traversal',
    chapter: 11,
    order: 10,
    title: '11.3 Duyệt cây & Biểu thức Tiền tố / Hậu tố',
    summary:
      'Thành thạo $3$ thứ tự duyệt cây Preorder, Inorder, Postorder và cách tính giá trị biểu thức Polish (Prefix) và Reverse Polish (Postfix).',
    objectives: [
      'Viết đúng thứ tự duyệt Preorder (NLR), Inorder (LNR), Postorder (LRN).',
      'Tính nhanh giá trị biểu thức tiền tố (quét phải $\\to$ trái) và hậu tố (quét trái $\\to$ phải).'
    ],
    glossary: [
      { en: 'Preorder traversal', vi: 'Duyệt tiền thứ tự', note: 'Gốc $\\to$ Cây con trái $\\to$ Cây con phải.' },
      { en: 'Inorder traversal', vi: 'Duyệt trung thứ tự', note: 'Con đầu tiên $\\to$ Gốc $\\to$ Các con còn lại.' },
      { en: 'Postorder traversal', vi: 'Duyệt hậu thứ tự', note: 'Các cây con trái sang phải $\\to$ Gốc.' }
    ],
    rules: [
      {
        title: 'Thứ tự toán hạng trong phép trừ / chia / lũy thừa',
        content:
          'Với Prefix (<code>op A B</code>) và Postfix (<code>A B op</code>), toán hạng bên trái $A$ luôn đứng trước $B$. Ví dụ: <code>6 2 /</code> $= 6 / 2 = 3$ (KHÔNG phải $2 / 6$).'
      }
    ],
    workedExample: {
      prompt: 'Tính giá trị biểu thức hậu tố: <code>5 1 2 + 4 * + 3 -</code>.',
      steps: [
        '<code>1 2 +</code> $\\to 3$, biểu thức còn: <code>5 3 4 * + 3 -</code>.',
        '<code>3 4 *</code> $\\to 12$, còn: <code>5 12 + 3 -</code>.',
        '<code>5 12 +</code> $\\to 17$, còn: <code>17 3 -</code> $= 14$.'
      ],
      conclusion: 'Giá trị biểu thức là $14$.'
    },
    commonMistake: {
      mistake: 'Đảo ngược thứ tự hai toán hạng khi rút khỏi Stack trong phép trừ, chia, lũy thừa.',
      fix: 'Nếu gặp <code>A B -</code> thì kết quả luôn là $A - B$ (số pop ra sau trừ số pop ra trước).'
    }
  },
  {
    topic: '11.4 Spanning Trees',
    chapter: 11,
    order: 11,
    title: '11.4 Cây khung (Spanning Trees: BFS & DFS)',
    summary:
      'Hiểu cách BFS (tìm kiếm theo chiều rộng) và DFS (tìm kiếm theo chiều sâu) tạo ra cây khung có chiều cao khác nhau trên $K_{m,n}$ và $Q_n$.',
    objectives: [
      'Tính chiều cao cây khung BFS của đồ thị $K_{m,n}$ và siêu khối $Q_n$.',
      'Xác định đường đi sâu nhất trong cây khung DFS trên $K_{m,n}$ khi xuất phát từ tập nhỏ hơn hoặc lớn hơn.'
    ],
    glossary: [
      { en: 'Spanning tree', vi: 'Cây khung', note: 'Đồ thị con dạng cây chứa TẤT CẢ đỉnh của $G$ (có đúng $n-1$ cạnh).' },
      { en: 'Breadth-First Search (BFS)', vi: 'Tìm kiếm theo chiều rộng', note: 'Thăm theo từng mức khoảng cách ngắn nhất từ gốc.' },
      { en: 'Depth-First Search (DFS)', vi: 'Tìm kiếm theo chiều sâu', note: 'Đi sâu tối đa một nhánh trước khi quay lui.' }
    ],
    rules: [
      {
        title: 'Chiều cao cây khung chuẩn cần nhớ',
        content:
          '- BFS trên $K_{m,n}$ ($m,n \\ge 2$): chiều cao luôn là $2$.<br>- BFS trên $Q_n$: chiều cao luôn bằng $n$ (bằng số bit khác nhau tối đa).<br>- DFS trên $K_{m,n}$ ($m < n$): nếu xuất phát từ tập $m$ đỉnh, đường đi dài nhất đi hết $m$ đỉnh bên này và $m$ đỉnh bên kia tạo độ dài $2m - 1$ cạnh.'
      }
    ],
    workedExample: {
      prompt: 'Tìm chiều cao cây khung DFS của $K_{3,5}$ khi bắt đầu từ một đỉnh thuộc tập có $3$ đỉnh.',
      steps: [
        'Ký hiệu tập $A=\\{a_1,a_2,a_3\\}$ và $B=\\{b_1,\\dots,b_5\\}$.',
        'DFS từ $a_1$ đi luân phiên: $a_1 \\to b_1 \\to a_2 \\to b_2 \\to a_3 \\to b_3$.',
        'Tại $b_3$, tất cả đỉnh của $A$ đã thăm hết $\\Rightarrow$ quay lui về $a_3$ để thăm $b_4, b_5$ ở mức $5$.'
      ],
      conclusion: 'Chiều cao cây khung DFS là $5$ ($2\\cdot 3 - 1 = 5$).'
    },
    commonMistake: {
      mistake: 'Đếm số đỉnh trên đường đi dài nhất thay vì đếm số CẠNH khi tính chiều cao cây.',
      fix: 'Chiều cao cây có gốc luôn tính theo số CẠNH từ gốc đến lá sâu nhất (cây $1$ đỉnh có chiều cao $0$).'
    }
  },
  {
    topic: '11.5 Minimum Spanning Trees',
    chapter: 11,
    order: 12,
    title: '11.5 Cây khung nhỏ nhất (Prim & Kruskal)',
    summary:
      'So sánh thuật toán Prim (mở rộng từ $1$ cây liên thông) và Kruskal (chọn cạnh nhỏ nhất toàn cục tạo rừng), kèm quy tắc phá hòa.',
    objectives: [
      'Tìm đúng tổng trọng số MST và thứ tự thêm cạnh của thuật toán Prim và Kruskal.',
      'Phân biệt trạng thái trung gian: Prim luôn liên thông; Kruskal có thể là một rừng chưa liên thông.'
    ],
    glossary: [
      { en: 'Minimum Spanning Tree (MST)', vi: 'Cây khung nhỏ nhất', note: 'Cây khung có tổng trọng số các cạnh nhỏ nhất.' },
      { en: "Prim's algorithm", vi: 'Thuật toán Prim', note: 'Bắt đầu từ $1$ đỉnh gốc, luôn chọn cạnh nhỏ nhất nối cây hiện tại ra ngoài.' },
      { en: "Kruskal's algorithm", vi: 'Thuật toán Kruskal', note: 'Sắp xếp cạnh tăng dần, chọn cạnh không tạo chu trình cho đến khi đủ $n-1$ cạnh.' }
    ],
    rules: [
      {
        title: 'Điểm khác biệt cốt lõi giữa Prim và Kruskal',
        content:
          'Cả hai đều thêm đúng $n-1$ cạnh và đều cho cùng tổng trọng số tối ưu (nếu trọng số đôi một khác nhau thì MST là duy nhất). Tuy nhiên, đồ thị trung gian của Prim luôn là một CÂY liên thông, còn của Kruskal là một RỪNG gồm nhiều cây rời nhau cho tới bước cuối.'
      }
    ],
    workedExample: {
      prompt: 'Cho đồ thị $4$ đỉnh $u, v, w, x$ với các cạnh $uv=1, vw=4, wx=2, ux=3, uw=5$. Tìm tổng trọng số MST bằng Kruskal.',
      steps: [
        'Sắp xếp cạnh tăng dần: $uv(1), wx(2), ux(3), vw(4), uw(5)$.',
        'Chọn $uv(1)$ và $wx(2)$ (lúc này là $2$ cây rời nhau — rừng!).',
        'Chọn $ux(3)$ nối $2$ cây lại thành $1$ cây đủ $4-1=3$ cạnh. Dừng!'
      ],
      conclusion: 'Tổng trọng số MST là $1 + 2 + 3 = 6$.'
    },
    commonMistake: {
      mistake: 'Khi làm bài Prim, chọn cạnh nhỏ nhất toàn đồ thị thay vì chỉ xét các cạnh nối từ tập đỉnh ĐÃ THĂM ra tập đỉnh CHƯA THĂM.',
      fix: 'Luôn gạch chân tập đỉnh đã thăm ở mỗi bước và chỉ liệt kê các cạnh có đúng $1$ đầu mút nằm trong tập này.'
    }
  }
];

export const LESSONS_BY_TOPIC = Object.fromEntries(LESSONS.map(l => [l.topic, l]));
