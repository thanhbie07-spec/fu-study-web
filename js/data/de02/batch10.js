/**
 * Đề 02 — Lô 10 (Câu 091–100)
 */

export const DE02_BATCH_10_QUESTIONS = [
  {
    id: 'pt3_d02_091',
    stableId: 'PT3-D02-091',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.5 Minimum Spanning Trees',
    diagramId: 'pt3_d02_q091_kruskal',
    question:
      "If using Kruskal's algorithm to find a minimum spanning tree $T$ from the graph below, which edge is added to $T$ in the last step?",
    options: ['AD', 'EF', 'EC', 'BD', 'None of the other choices is correct'],
    answer: 1,
    rosenRef: "Rosen 7th Ed., Section 11.5, Kruskal's Algorithm (Algorithm 2), trang in 800–801 (PDF p.821–822)",
    explanation:
      '<strong>Dạng bài:</strong> Tìm cạnh cuối cùng được thêm bởi thuật toán Kruskal.<br>' +
      '<strong>Các bước giải ($6$ đỉnh $\\Rightarrow$ cần $5$ cạnh):</strong><br>' +
      '1. Sắp các cạnh theo trọng số tăng dần: <code>AB(1), BE(1), DE(1), CF(2), AD(3), EF(4), BD(5), CE(5), BC(6)</code>.<br>' +
      '2. Chọn <code>AB(1), BE(1), DE(1)</code> (đã nối thành phần $\{A, B, D, E\}$).<br>' +
      '3. Chọn <code>CF(2)</code> (nối $\{C, F\}$).<br>' +
      '4. Xét <code>AD(3)</code>: bị loại vì tạo chu trình <code>A-B-E-D-A</code>.<br>' +
      '5. Chọn <code>EF(4)</code> để nối $\{A, B, D, E\}$ với $\{C, F\}$.<br>' +
      'Đủ $5$ cạnh nên thuật toán dừng. Cạnh được thêm ở bước cuối là <strong>EF</strong>.'
  },
  {
    id: 'pt3_d02_092',
    stableId: 'PT3-D02-092',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.5 Minimum Spanning Trees',
    diagramId: 'pt3_d02_q092_mst',
    question: 'Find the total weight of a minimum spanning tree in the following undirected weighted graph.',
    options: ['28', '30', '27', '29', '31'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 11.5, Minimum Spanning Trees (Algorithms 1 & 2), trang in 798–801 (PDF p.819–822)',
    explanation:
      '<strong>Dạng bài:</strong> Tính tổng trọng số của cây khung nhỏ nhất (MST).<br>' +
      '<strong>Các bước giải (Kruskal trên $8$ đỉnh $\\Rightarrow$ cần $7$ cạnh):</strong><br>' +
      'Sắp các cạnh nhẹ nhất từ nhỏ đến lớn: <code>ce(1)</code>, <code>ad(2)</code>, <code>ch(3)</code>, <code>fh(4)</code>, <code>cd(5)</code>, <code>ab(6)</code>, <code>fg(7)</code>.<br>' +
      'Không có cạnh nào trong $7$ cạnh trên tạo chu trình với các cạnh trước đó và chúng nối đủ cả $8$ đỉnh $\{a,b,c,d,e,f,g,h\}$.<br>' +
      'Tổng trọng số $= 1 + 2 + 3 + 4 + 5 + 6 + 7 = 28$.'
  },
  {
    id: 'pt3_d02_093',
    stableId: 'PT3-D02-093',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.5 Minimum Spanning Trees',
    diagramId: 'pt3_d02_q093_mst',
    question: 'What is the total weight of a minimal spanning tree of the graph?',
    options: ['14', '13', '15', '12', 'None of the other choices is correct'],
    answer: 3,
    rosenRef: 'Rosen 7th Ed., Section 11.5, Minimum Spanning Trees (Algorithms 1 & 2), trang in 798–801 (PDF p.819–822)',
    explanation:
      '<strong>Dạng bài:</strong> Tính tổng trọng số của cây khung nhỏ nhất (MST).<br>' +
      '<strong>Các bước giải ($6$ đỉnh $\\Rightarrow$ cần $5$ cạnh):</strong><br>' +
      '1. Trọng số $2$: chọn <code>AB(2), BC(2), DZ(2)</code>.<br>' +
      '2. Trọng số $3$: chọn <code>BD(3)</code> và <code>BE(3)</code> (hoặc thay <code>BE</code> bằng <code>EZ(3)</code> vẫn cho cùng tổng).<br>' +
      'Tổng trọng số $= 2 + 2 + 2 + 3 + 3 = 12$.'
  },
  {
    id: 'pt3_d02_094',
    stableId: 'PT3-D02-094',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.5 Minimum Spanning Trees',
    diagramId: 'pt3_d02_q094_mst',
    question: 'What is the weight of a minimum spanning tree of the following graph?',
    options: ['15', '16', '17', '14'],
    answer: 0,
    rosenRef: 'Rosen 7th Ed., Section 11.5, Minimum Spanning Trees (Algorithms 1 & 2), trang in 798–801 (PDF p.819–822)',
    explanation:
      '<strong>Dạng bài:</strong> Tính tổng trọng số của cây khung nhỏ nhất (MST).<br>' +
      '<strong>Các bước giải (Kruskal trên $9$ đỉnh $\\Rightarrow$ cần $8$ cạnh):</strong><br>' +
      '1. Trọng số $1$: chọn <code>AF(1), BC(1), GI(1)</code>.<br>' +
      '2. Trọng số $2$: chọn <code>AG(2)</code> (loại <code>FI(2)</code> vì tạo chu trình <code>A-F-I-G-A</code>), <code>CH(2)</code>, <code>DH(2)</code>.<br>' +
      '3. Trọng số $3$: chọn <code>BG(3)</code> (loại <code>GH(3)</code> vì tạo chu trình <code>B-C-H-G-B</code>), <code>EI(3)</code>.<br>' +
      'Đủ $8$ cạnh nối cả $9$ đỉnh. Tổng trọng số $= 1+1+1 + 2+2+2 + 3+3 = 15$.'
  },
  {
    id: 'pt3_d02_095',
    stableId: 'PT3-D02-095',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.5 Minimum Spanning Trees',
    diagramId: 'pt3_d02_q095_prim',
    question:
      'If we use Prim\'s algorithm to find a minimum spanning tree, what are the <strong>seventh</strong> and <strong>eighth</strong> edges added?<br>' +
      'Assume each edge is written in alphabetical endpoint order (e.g., <code>ad</code> instead of <code>da</code>), and ties are broken in <strong>reverse dictionary order</strong> (e.g., choose <code>de</code> before <code>bc</code> and <code>az</code>).',
    options: ['bd, ad', 'ad, hi', 'ad, cf', 'bd, cf', 'gh, ab', 'gh, be'],
    answer: 0,
    rosenRef: "Rosen 7th Ed., Section 11.5, Prim's Algorithm (Algorithm 1), trang in 798–800 (PDF p.819–821)",
    explanation:
      '<strong>Dạng bài:</strong> Thực hiện thuật toán Prim với quy tắc phá đồng hạng theo thứ tự ngược từ điển.<br>' +
      '<strong>Các bước giải (9 đỉnh $\\Rightarrow$ 8 cạnh):</strong><br>' +
      '1. Cạnh nhỏ nhất: <code>ef(1)</code> $\\to \{e, f\}$.<br>' +
      '2. Kề nhỏ nhất (trọng số $3$): giữa <code>eh(3)</code> và <code>cf(3)</code>, chọn <code>eh</code> (vì <code>eh &gt; cf</code>) $\\to \{e, f, h\}$.<br>' +
      '3. Kề nhỏ nhất: <code>hi(2)</code> $\\to \{e, f, h, i\}$.<br>' +
      '4. Kề nhỏ nhất: <code>cf(3)</code> $\\to \{c, e, f, h, i\}$.<br>' +
      '5. Kề nhỏ nhất (trọng số $4$): giữa <code>gh(4)</code> và <code>bc(4)</code>, chọn <code>gh</code> (vì <code>gh &gt; bc</code>) $\\to \{c, e, f, g, h, i\}$.<br>' +
      '6. Kề nhỏ nhất: <code>bc(4)</code> $\\to \{b, c, e, f, g, h, i\}$.<br>' +
      '7. Kề nhỏ nhất: <code>bd(3)</code> $\\to \{b, c, d, e, f, g, h, i\}$.<br>' +
      '8. Kề nhỏ nhất: <code>ad(2)</code> $\\to$ đủ $9$ đỉnh.<br>' +
      'Vậy cạnh thứ 7 và thứ 8 lần lượt là <strong>bd, ad</strong>.'
  },
  {
    id: 'pt3_d02_096',
    stableId: 'PT3-D02-096',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.5 Minimum Spanning Trees',
    diagramId: 'pt3_d02_q096_kruskal',
    question:
      "Consider the following weighted graph. Which one of the following is <strong>NOT</strong> the sequence of edges added to the minimum spanning tree using Kruskal's algorithm?",
    options: [
      '(C,E),(C,G),(A,B),(A,D),(F,E),(D,G)',
      '(A,B),(A,D),(G,C),(C,E),(D,G),(C,F)',
      '(C,G),(A,D),(A,B),(C,E),(B,G),(C,F)',
      '(A,B),(A,D),(G,C),(C,E),(D,E),(C,F)'
    ],
    answer: 3,
    rosenRef: "Rosen 7th Ed., Section 11.5, Kruskal's Algorithm (Algorithm 2), trang in 800–801 (PDF p.821–822)",
    explanation:
      '<strong>Dạng bài:</strong> Kiểm tra tính hợp lệ của dãy cạnh theo thuật toán Kruskal.<br>' +
      '<strong>Kiến thức cần nhớ:</strong> Thuật toán Kruskal luôn xét và thêm cạnh theo thứ tự trọng số <strong>không giảm</strong> ($w_1 \\le w_2 \\le \\dots \\le w_{n-1}$).<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '- Đồ thị có $4$ cạnh trọng số $1$: <code>AB, AD, CG, CE</code> (không tạo chu trình) $\\Rightarrow 4$ cạnh đầu luôn là $4$ cạnh này.<br>' +
      '- Tiếp theo phải chọn $2$ cạnh trọng số $2$ (tổng MST $= 4\\cdot 1 + 2\\cdot 2 = 8$).<br>' +
      '- Dãy <code>(A,B),(A,D),(G,C),(C,E),(D,E),(C,F)</code> lại chọn cạnh <code>(D,E)</code> trọng số <strong>3</strong> trước <code>(C,F)</code> trọng số $2$, làm tổng trọng số tăng lên $9 > 8$ $\\Rightarrow$ <strong>sai</strong>.'
  },
  {
    id: 'pt3_d02_097',
    stableId: 'PT3-D02-097',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 11,
    topic: '11.5 Minimum Spanning Trees',
    diagramId: 'pt3_d02_q097_prim',
    question: "Using Prim's algorithm to find a minimal spanning tree. What is the list of edges chosen?",
    options: [
      'CE, BC, AB, BD, DZ',
      'AB, BC, CE, BD, DZ',
      'CE, AB, BC, DZ, BD',
      'CE, AB, BC, BD, DZ',
      'None of the other choices is correct'
    ],
    answer: 0,
    rosenRef: "Rosen 7th Ed., Section 11.5, Prim's Algorithm (Algorithm 1), trang in 798–800 (PDF p.819–821)",
    explanation:
      '<strong>Dạng bài:</strong> Tìm dãy cạnh theo thuật toán Prim.<br>' +
      '<strong>Các bước giải (theo Rosen Alg. 1):</strong><br>' +
      '1. Cạnh nhỏ nhất toàn đồ thị: <code>CE(1)</code> $\\to \{C, E\}$.<br>' +
      '2. Cạnh nhẹ nhất kề $\{C, E\}$: <code>BC(2)</code> $\\to \{B, C, E\}$.<br>' +
      '3. Cạnh nhẹ nhất kề $\{B, C, E\}$: <code>AB(2)</code> $\\to \{A, B, C, E\}$.<br>' +
      '4. Các cạnh kề $\{A, B, C, E\}$ ra $\{D, Z\}$ gồm $BD(3), DE(4), EZ(4)$ $\\Rightarrow$ chọn <code>BD(3)</code> $\\to \{A, B, C, D, E\}$.<br>' +
      '5. Cuối cùng chọn <code>DZ(2)</code>.<br>' +
      'Danh sách cạnh theo đúng thứ tự là <strong>CE, BC, AB, BD, DZ</strong>.'
  },
  {
    id: 'pt3_d02_098',
    stableId: 'PT3-D02-098',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    diagramId: 'pt3_d02_q098_bip',
    question: 'Which graph is bipartite?',
    options: ['Graph 2', 'None of the other choices is correct', 'Graph 1', 'Graph 3'],
    answer: 2,
    rosenRef: 'Rosen 7th Ed., Section 10.2, Definition 6 & Theorem 4 (Bipartite Graphs), trang in 656–658 (PDF p.677–679)',
    explanation:
      '<strong>Dạng bài:</strong> Nhận diện đồ thị hai phía (bipartite graph).<br>' +
      '<strong>Định lý quan trọng:</strong> Một đồ thị đơn là đồ thị hai phía khi và chỉ khi nó <strong>không chứa chu trình độ dài lẻ</strong> (như tam giác $C_3$, ngũ giác $C_5$, ...).<br>' +
      '<strong>Các bước kiểm tra:</strong><br>' +
      '- <code>Graph 1</code> ($C_6$): chu trình độ dài $6$ (số chẵn) $\\Rightarrow$ <strong>là đồ thị hai phía</strong>.<br>' +
      '- <code>Graph 2</code>: hình vuông có $1$ đường chéo, tạo thành $2$ tam giác ($C_3$) $\\Rightarrow$ không phải hai phía.<br>' +
      '- <code>Graph 3</code>: chứa tam giác ($C_3$) $\\Rightarrow$ không phải hai phía.'
  },
  {
    id: 'pt3_d02_099',
    stableId: 'PT3-D02-099',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    question: 'A complete bipartite graph with $15$ edges has ____________.',
    options: ['7 vertices', '8 vertices', '9 vertices', '10 vertices', 'None of the other choices'],
    answer: 1,
    rosenRef: 'Rosen 7th Ed., Section 10.2, Example 13 (Complete Bipartite Graphs), trang in 658 (PDF p.679)',
    explanation:
      '<strong>Dạng bài:</strong> Quan hệ giữa số đỉnh và số cạnh của đồ thị hai phía đầy đủ $K_{m,n}$.<br>' +
      '<strong>Công thức:</strong> $K_{m,n}$ có $m + n$ đỉnh và $m \\cdot n$ cạnh.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '- Ta có $m \\cdot n = 15$ với $m, n$ là các số nguyên dương.<br>' +
      '- Hai cách phân tích $15 = 3 \\times 5$ (cho $3 + 5 = 8$ đỉnh) và $15 = 1 \\times 15$ (cho $1 + 15 = 16$ đỉnh).<br>' +
      '- Do đó số đỉnh có thể của đồ thị là <strong>8 vertices</strong>.'
  },
  {
    id: 'pt3_d02_100',
    stableId: 'PT3-D02-100',
    source: 'pt3-de02',
    isCoreBank: false,
    chapter: 10,
    topic: '10.1–10.2 Terminology & Special Graphs',
    question:
      'Let $G$ be a graph with $12$ vertices such that two of the vertices are of degree $3$ and the remaining vertices are of degree $4$. How many edges does $G$ have?',
    options: ['20', '21', '22', '23', 'None of the other choices'],
    answer: 3,
    rosenRef: 'Rosen 7th Ed., Section 10.2, Theorem 1 (Handshaking Theorem), trang in 653 (PDF p.674)',
    explanation:
      '<strong>Dạng bài:</strong> Áp dụng định lý bắt tay (Handshaking Theorem).<br>' +
      '<strong>Công thức:</strong> Tổng bậc của tất cả các đỉnh bằng $2$ lần số cạnh: $\\sum_{v \\in V} \\deg(v) = 2|E|$.<br>' +
      '<strong>Các bước giải:</strong><br>' +
      '- Có $2$ đỉnh bậc $3$ và $12 - 2 = 10$ đỉnh bậc $4$.<br>' +
      '- Tổng bậc $= 2 \\cdot 3 + 10 \\cdot 4 = 6 + 40 = 46$.<br>' +
      '- Số cạnh $|E| = 46 / 2 = 23$.'
  }
];

export const DE02_BATCH_10_SLOTS = [
  { slotNumber: 91, sourceKey: 'PT3-D02-091', status: 'ready', questionId: 'pt3_d02_091' },
  { slotNumber: 92, sourceKey: 'PT3-D02-092', status: 'ready', questionId: 'pt3_d02_092' },
  { slotNumber: 93, sourceKey: 'PT3-D02-093', status: 'ready', questionId: 'pt3_d02_093' },
  { slotNumber: 94, sourceKey: 'PT3-D02-094', status: 'ready', questionId: 'pt3_d02_094' },
  { slotNumber: 95, sourceKey: 'PT3-D02-095', status: 'ready', questionId: 'pt3_d02_095' },
  { slotNumber: 96, sourceKey: 'PT3-D02-096', status: 'ready', questionId: 'pt3_d02_096' },
  { slotNumber: 97, sourceKey: 'PT3-D02-097', status: 'ready', questionId: 'pt3_d02_097' },
  { slotNumber: 98, sourceKey: 'PT3-D02-098', status: 'ready', questionId: 'pt3_d02_098' },
  { slotNumber: 99, sourceKey: 'PT3-D02-099', status: 'ready', questionId: 'pt3_d02_099' },
  { slotNumber: 100, sourceKey: 'PT3-D02-100', status: 'ready', questionId: 'pt3_d02_100' }
];
