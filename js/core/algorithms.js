/**
 * Bộ sinh bước mô phỏng thuần túy (input-driven) cho 7 thuật toán MAD101:
 * 1. Dijkstra, 2. BFS, 3. DFS, 4. Prim, 5. Kruskal, 6. Huffman, 7. Tree Traversal (Pre/In/Post).
 * Toàn bộ kết quả được tính trực tiếp từ dữ liệu đầu vào, không hardcode bước giải.
 */

function buildAdjList(graph) {
  const adj = {};
  for (const v of graph.vertices) adj[v] = [];
  for (const e of graph.edges) {
    adj[e.u].push({ to: e.v, w: e.w ?? 1, edge: e });
    adj[e.v].push({ to: e.u, w: e.w ?? 1, edge: e });
  }
  for (const v of Object.keys(adj)) {
    adj[v].sort((a, b) => a.to.localeCompare(b.to));
  }
  return adj;
}

function edgeKey(u, v) {
  return u < v ? `${u}-${v}` : `${v}-${u}`;
}

export function runDijkstra(graph, start, target) {
  const pseudocode = [
    '1. Khởi tạo L(s)=0, L(v)=∞ (v≠s), S=∅',
    '2. while target ∉ S:',
    '3.   Chọn u ∉ S có L(u) nhỏ nhất',
    '4.   S ← S ∪ {u}',
    '5.   for v kề u (v ∉ S): L(v) ← min(L(v), L(u) + w(u,v))'
  ];

  const adj = buildAdjList(graph);
  const dist = {};
  const prev = {};
  const settled = new Set();

  for (const v of graph.vertices) {
    dist[v] = v === start ? 0 : Infinity;
    prev[v] = null;
  }

  const steps = [];
  const formatDist = d => (d === Infinity ? '∞' : String(d));

  steps.push({
    title: 'Khởi tạo nhãn ban đầu',
    explanation: `Đặt $L(${start})=0$, các đỉnh còn lại bằng $\\infty$, tập đã chốt $S = \\emptyset$.`,
    activeLine: 1,
    pseudocode,
    stateTable: graph.vertices.map(v => ({ label: v, value: `L=${formatDist(dist[v])}, prev=—`, highlight: v === start })),
    svgState: { settled: [], current: null, highlightEdges: [], labels: Object.fromEntries(graph.vertices.map(v => [v, formatDist(dist[v])])) },
    prediction: {
      prompt: 'Đỉnh nào được chọn vào $S$ đầu tiên?',
      options: graph.vertices,
      answer: start,
      hint: `Chọn đỉnh có nhãn nhỏ nhất là ${start} (0).`
    }
  });

  while (settled.size < graph.vertices.length) {
    const candidates = graph.vertices
      .filter(v => !settled.has(v))
      .sort((a, b) => dist[a] - dist[b] || a.localeCompare(b));

    const u = candidates[0];
    if (dist[u] === Infinity) break;

    settled.add(u);
    const updates = [];

    if (u !== target) {
      for (const { to, w } of adj[u]) {
        if (settled.has(to)) continue;
        const cand = dist[u] + w;
        if (cand < dist[to]) {
          const old = formatDist(dist[to]);
          dist[to] = cand;
          prev[to] = u;
          updates.push(`${to}: ${old} → ${cand} (qua ${u})`);
        }
      }
    }

    const nextCand = graph.vertices
      .filter(v => !settled.has(v) && dist[v] < Infinity)
      .sort((a, b) => dist[a] - dist[b] || a.localeCompare(b))[0] || null;

    const pathEdges = [];
    if (u === target) {
      let cur = target;
      while (prev[cur]) {
        pathEdges.push(edgeKey(prev[cur], cur));
        cur = prev[cur];
      }
    }

    steps.push({
      title: u === target ? `Chốt đích ${target} (Kết thúc)` : `Chốt ${u} (L=${dist[u]})`,
      explanation:
        u === target
          ? `Đã chọn được đỉnh đích ${target} với tổng trọng số ngắn nhất là <strong>${dist[target]}</strong>.`
          : `Đưa ${u} vào $S$. ${updates.length ? 'Cập nhật nhãn: ' + updates.join('; ') + '.' : 'Không có nhãn nào giảm thêm.'}`,
      activeLine: u === target ? 4 : 5,
      pseudocode,
      stateTable: graph.vertices.map(v => ({
        label: v,
        value: `L=${formatDist(dist[v])}, prev=${prev[v] || '—'}${settled.has(v) ? ' [S]' : ''}`,
        highlight: v === u
      })),
      svgState: {
        settled: [...settled],
        current: u,
        highlightEdges: pathEdges,
        labels: Object.fromEntries(graph.vertices.map(v => [v, formatDist(dist[v])]))
      },
      prediction:
        u !== target && nextCand
          ? {
              prompt: 'Đỉnh tiếp theo nào có nhãn nhỏ nhất để đưa vào $S$?',
              options: graph.vertices.filter(v => !settled.has(v)),
              answer: nextCand,
              hint: `Đỉnh ${nextCand} đang có nhãn nhỏ nhất (${dist[nextCand]}).`
            }
          : null
    });

    if (u === target) break;
  }

  const shortestPath = [];
  if (dist[target] < Infinity) {
    let p = target;
    while (p) {
      shortestPath.unshift(p);
      p = prev[p];
    }
  }

  return {
    steps,
    summary: {
      distance: dist[target],
      path: shortestPath,
      settledOrder: [...settled]
    }
  };
}

export function runBFS(graph, start) {
  const pseudocode = [
    '1. Khởi tạo Queue Q = [start], visited = {start}',
    '2. while Q không rỗng:',
    '3.   u ← Q.dequeue()',
    '4.   for v kề u (theo thứ tự chữ cái):',
    '5.     if v ∉ visited: visited.add(v); Q.enqueue(v)'
  ];
  const adj = buildAdjList(graph);
  const visited = new Set([start]);
  const queue = [start];
  const order = [];
  const treeEdges = [];
  const steps = [];

  steps.push({
    title: `Khởi tạo BFS từ ${start}`,
    explanation: `Đưa ${start} vào hàng đợi Queue và đánh dấu đã thăm.`,
    activeLine: 1,
    pseudocode,
    stateTable: [
      { label: 'Queue', value: `[${queue.join(', ')}]`, highlight: true },
      { label: 'Visited', value: `{${[...visited].join(', ')}}`, highlight: false }
    ],
    svgState: { settled: [...visited], current: start, highlightEdges: [] },
    prediction: {
      prompt: 'Đỉnh nào được lấy ra khỏi Queue đầu tiên?',
      options: graph.vertices,
      answer: start,
      hint: `Queue FIFO nên ${start} ra đầu tiên.`
    }
  });

  while (queue.length > 0) {
    const u = queue.shift();
    order.push(u);
    const newlyAdded = [];
    for (const { to } of adj[u]) {
      if (!visited.has(to)) {
        visited.add(to);
        queue.push(to);
        treeEdges.push(edgeKey(u, to));
        newlyAdded.push(to);
      }
    }

    steps.push({
      title: `Duyệt ${u}`,
      explanation: `Lấy ${u} khỏi Queue. ${newlyAdded.length ? `Thêm các đỉnh kề chưa thăm: ${newlyAdded.join(', ')}.` : 'Không có đỉnh kề mới.'}`,
      activeLine: newlyAdded.length ? 5 : 3,
      pseudocode,
      stateTable: [
        { label: 'Thứ tự duyệt', value: order.join(' → '), highlight: true },
        { label: 'Queue hiện tại', value: `[${queue.join(', ')}]`, highlight: false },
        { label: 'Cạnh cây BFS', value: String(treeEdges.length), highlight: false }
      ],
      svgState: { settled: [...visited], current: u, highlightEdges: [...treeEdges] },
      prediction:
        queue.length > 0
          ? {
              prompt: 'Đỉnh nào tiếp theo ở đầu Queue sẽ được xét?',
              options: graph.vertices,
              answer: queue[0],
              hint: `Phần tử đầu Queue hiện tại là ${queue[0]}.`
            }
          : null
    });
  }

  return { steps, summary: { order, treeEdges } };
}

export function runDFS(graph, start) {
  const pseudocode = [
    '1. Khởi tạo Stack S = [start], visited = ∅',
    '2. while S không rỗng:',
    '3.   u ← S.pop()',
    '4.   if u ∉ visited: visited.add(u)',
    '5.   Đẩy các đỉnh kề chưa thăm vào S (ngược chữ cái)'
  ];
  const adj = buildAdjList(graph);
  const visited = new Set();
  const stack = [{ node: start, from: null }];
  const order = [];
  const treeEdges = [];
  const steps = [];

  steps.push({
    title: `Khởi tạo DFS từ ${start}`,
    explanation: `Đặt ${start} vào Stack để duyệt sâu theo thứ tự ưu tiên bảng chữ cái.`,
    activeLine: 1,
    pseudocode,
    stateTable: [
      { label: 'Stack', value: `[${stack.map(x => x.node).join(', ')}]`, highlight: true },
      { label: 'Thứ tự thăm', value: '—', highlight: false }
    ],
    svgState: { settled: [], current: start, highlightEdges: [] },
    prediction: {
      prompt: 'Đỉnh đầu tiên được pop và thăm là?',
      options: graph.vertices,
      answer: start,
      hint: `Stack chỉ có ${start}.`
    }
  });

  while (stack.length > 0) {
    const { node: u, from } = stack.pop();
    if (visited.has(u)) continue;
    visited.add(u);
    order.push(u);
    if (from) treeEdges.push(edgeKey(from, u));

    const neighbors = adj[u].map(n => n.to).filter(v => !visited.has(v));
    for (let i = neighbors.length - 1; i >= 0; i--) {
      stack.push({ node: neighbors[i], from: u });
    }

    const nextCandidate = [...stack].reverse().find(x => !visited.has(x.node))?.node || null;
    steps.push({
      title: `Thăm ${u}`,
      explanation: `Pop ${u} từ Stack và đánh dấu đã thăm. ${neighbors.length ? `Kề chưa thăm: ${neighbors.join(', ')}.` : 'Quay lui.'}`,
      activeLine: 4,
      pseudocode,
      stateTable: [
        { label: 'Thứ tự thăm', value: order.join(' → '), highlight: true },
        { label: 'Stack (đỉnh ở cuối)', value: `[${stack.map(x => x.node).join(', ')}]`, highlight: false }
      ],
      svgState: { settled: [...visited], current: u, highlightEdges: [...treeEdges] },
      prediction: nextCandidate
        ? {
            prompt: 'Đỉnh chưa thăm nào sẽ được pop tiếp theo?',
            options: graph.vertices,
            answer: nextCandidate,
            hint: `Đỉnh chưa thăm nằm trên cùng của Stack là ${nextCandidate}.`
          }
        : null
    });
  }

  return { steps, summary: { order, treeEdges } };
}

export function runPrim(graph, start) {
  const pseudocode = [
    '1. T ← {start}, MST ← ∅',
    '2. while |T| < |V|:',
    '3.   Chọn cạnh (u,v) nhẹ nhất với u ∈ T, v ∉ T',
    '4.   T ← T ∪ {v}; MST ← MST ∪ {(u,v)}'
  ];
  const treeVerts = new Set([start]);
  const mstEdges = [];
  const mstEdgeKeys = [];
  let totalWeight = 0;
  const steps = [];

  function findNextEdge() {
    const frontier = graph.edges
      .filter(e => (treeVerts.has(e.u) && !treeVerts.has(e.v)) || (treeVerts.has(e.v) && !treeVerts.has(e.u)))
      .sort((a, b) => a.w - b.w || edgeKey(a.u, a.v).localeCompare(edgeKey(b.u, b.v)));
    return frontier[0] || null;
  }

  const firstEdge = findNextEdge();
  steps.push({
    title: `Khởi tạo Prim tại gốc ${start}`,
    explanation: `Tập đỉnh đã nối $T = \\{${start}\\}$, tổng trọng số MST $= 0$.`,
    activeLine: 1,
    pseudocode,
    stateTable: [
      { label: 'Tập đỉnh T', value: `{${[...treeVerts].join(', ')}}`, highlight: true },
      { label: 'Tổng trọng số', value: '0', highlight: false }
    ],
    svgState: { settled: [...treeVerts], current: start, highlightEdges: [] },
    prediction: firstEdge
      ? {
          prompt: 'Cạnh nào có trọng số nhỏ nhất nối T ra ngoài?',
          options: graph.edges.map(e => `${e.u}${e.v}(${e.w})`),
          answer: `${firstEdge.u}${firstEdge.v}(${firstEdge.w})`,
          hint: `Cạnh nhỏ nhất nối từ ${start} là ${firstEdge.u}${firstEdge.v} (${firstEdge.w}).`
        }
      : null
  });

  while (treeVerts.size < graph.vertices.length) {
    const e = findNextEdge();
    if (!e) break;
    const newVertex = treeVerts.has(e.u) ? e.v : e.u;
    treeVerts.add(newVertex);
    mstEdges.push(e);
    mstEdgeKeys.push(edgeKey(e.u, e.v));
    totalWeight += e.w;

    const nextE = treeVerts.size < graph.vertices.length ? findNextEdge() : null;
    steps.push({
      title: `Thêm cạnh {${e.u}, ${e.v}} (w=${e.w})`,
      explanation: `Chọn cạnh nhỏ nhất nối tập đã thăm ra ngoài là {${e.u}, ${e.v}} trọng số ${e.w}. Tổng hiện tại: <strong>${totalWeight}</strong>.`,
      activeLine: 4,
      pseudocode,
      stateTable: [
        { label: 'Cạnh đã chọn', value: mstEdges.map(x => `{${x.u},${x.v}}(${x.w})`).join(', '), highlight: true },
        { label: 'Tổng trọng số', value: String(totalWeight), highlight: false }
      ],
      svgState: { settled: [...treeVerts], current: newVertex, highlightEdges: [...mstEdgeKeys] },
      prediction: nextE
        ? {
            prompt: 'Cạnh nào tiếp theo được Prim thêm vào MST?',
            options: graph.edges.map(x => `${x.u}${x.v}(${x.w})`),
            answer: `${nextE.u}${nextE.v}(${nextE.w})`,
            hint: `Cạnh nhỏ nhất nối T ra ngoài có trọng số ${nextE.w}.`
          }
        : null
    });
  }

  return { steps, summary: { totalWeight, edges: mstEdges } };
}

export function runKruskal(graph) {
  const pseudocode = [
    '1. Sắp xếp cạnh theo trọng số tăng dần',
    '2. Khởi tạo mỗi đỉnh là 1 cây rời nhau (rừng)',
    '3. for (u,v) in sortedEdges:',
    '4.   if find(u) ≠ find(v): union(u,v); thêm (u,v)'
  ];
  const sorted = [...graph.edges].sort((a, b) => a.w - b.w || edgeKey(a.u, a.v).localeCompare(edgeKey(b.u, b.v)));
  const parent = Object.fromEntries(graph.vertices.map(v => [v, v]));
  const find = x => (parent[x] === x ? x : (parent[x] = find(parent[x])));

  const accepted = [];
  const acceptedKeys = [];
  let totalWeight = 0;
  const steps = [
    {
      title: 'Sắp xếp cạnh tăng dần (Kruskal)',
      explanation: `Thứ tự cạnh: ${sorted.map(e => `${e.u}${e.v}(${e.w})`).join(', ')}.`,
      activeLine: 1,
      pseudocode,
      stateTable: [
        { label: 'Số cạnh MST', value: `0 / ${graph.vertices.length - 1}`, highlight: true },
        { label: 'Tổng trọng số', value: '0', highlight: false }
      ],
      svgState: { settled: [], current: null, highlightEdges: [] },
      prediction: sorted[0]
        ? {
            prompt: 'Cạnh đầu tiên được xét trong Kruskal là?',
            options: sorted.slice(0, 4).map(e => `${e.u}${e.v}(${e.w})`),
            answer: `${sorted[0].u}${sorted[0].v}(${sorted[0].w})`,
            hint: `Cạnh nhẹ nhất toàn đồ thị là ${sorted[0].u}${sorted[0].v} (${sorted[0].w}).`
          }
        : null
    }
  ];

  for (const e of sorted) {
    if (accepted.length >= graph.vertices.length - 1) break;
    const ru = find(e.u);
    const rv = find(e.v);
    const willCycle = ru === rv;
    if (!willCycle) {
      parent[ru] = rv;
      accepted.push(e);
      acceptedKeys.push(edgeKey(e.u, e.v));
      totalWeight += e.w;
    }

    steps.push({
      title: willCycle ? `Bỏ qua {${e.u}, ${e.v}} (Tạo chu trình)` : `Chấp nhận {${e.u}, ${e.v}} (w=${e.w})`,
      explanation: willCycle
        ? `${e.u} và ${e.v} đã cùng thành phần liên thông nên thêm cạnh này sẽ tạo chu trình.`
        : `Nối hai cây rời nhau qua {${e.u}, ${e.v}}. Tổng trọng số: <strong>${totalWeight}</strong>.`,
      activeLine: 4,
      pseudocode,
      stateTable: [
        { label: 'Đã chọn', value: accepted.map(x => `{${x.u},${x.v}}(${x.w})`).join(', ') || '—', highlight: !willCycle },
        { label: 'Tổng trọng số', value: String(totalWeight), highlight: false }
      ],
      svgState: { settled: [], current: null, highlightEdges: [...acceptedKeys] },
      prediction: null
    });
  }

  return { steps, summary: { totalWeight, edges: accepted } };
}

export function runHuffman(symbols) {
  const pseudocode = [
    '1. Tạo nút lá cho mỗi ký tự với tần suất f',
    '2. while số nút > 1:',
    '3.   Lấy 2 nút có tần suất nhỏ nhất',
    '4.   Gộp thành nút cha có f = f1 + f2'
  ];

  let nodes = symbols.map(s => ({ label: s.label, freq: s.freq, left: null, right: null }));
  const steps = [
    {
      title: 'Khởi tạo các nút lá Huffman',
      explanation: `Danh sách ban đầu: ${nodes.map(n => `${n.label}(${n.freq})`).join(', ')}.`,
      activeLine: 1,
      pseudocode,
      stateTable: nodes.map(n => ({ label: n.label, value: String(n.freq), highlight: false })),
      svgState: { huffmanNodes: [...nodes] },
      prediction: null
    }
  ];

  while (nodes.length > 1) {
    nodes.sort((a, b) => a.freq - b.freq || a.label.localeCompare(b.label));
    const a = nodes.shift();
    const b = nodes.shift();
    const mergedFreq = Number((a.freq + b.freq).toFixed(4));
    const merged = { label: `${a.label}+${b.label}`, freq: mergedFreq, left: a, right: b };
    nodes.push(merged);

    steps.push({
      title: `Gộp ${a.label}(${a.freq}) và ${b.label}(${b.freq}) → ${mergedFreq}`,
      explanation: `Chọn 2 nút nhỏ nhất là ${a.label} và ${b.label}, gộp thành nút cha có tần suất ${mergedFreq}.`,
      activeLine: 4,
      pseudocode,
      stateTable: [...nodes]
        .sort((x, y) => x.freq - y.freq)
        .map(n => ({ label: n.label, value: String(n.freq), highlight: n === merged })),
      svgState: { huffmanNodes: [...nodes] },
      prediction: null
    });
  }

  const codes = {};
  function walk(node, prefix) {
    if (!node.left && !node.right) {
      codes[node.label] = prefix || '0';
      return;
    }
    if (node.left) walk(node.left, prefix + '0');
    if (node.right) walk(node.right, prefix + '1');
  }
  walk(nodes[0], '');

  const totalFreq = symbols.reduce((sum, s) => sum + s.freq, 0) || 1;
  const avgBits = Number(
    (symbols.reduce((sum, s) => sum + s.freq * codes[s.label].length, 0) / totalFreq).toFixed(4)
  );

  steps.push({
    title: 'Hoàn tất bảng mã Huffman',
    explanation: `Độ dài trung bình $= ${avgBits}$ bits/ký tự.`,
    activeLine: 2,
    pseudocode,
    stateTable: symbols.map(s => ({ label: s.label, value: `code=${codes[s.label]} (${codes[s.label].length} bit)`, highlight: true })),
    svgState: { huffmanRoot: nodes[0], codes },
    prediction: null
  });

  return { steps, summary: { codes, avgBits } };
}

export function runTreeTraversal(tree, orderType = 'preorder') {
  const pseudocode =
    orderType === 'preorder'
      ? ['1. Thăm gốc (Root)', '2. Duyệt cây con trái (Left)', '3. Duyệt cây con phải (Right)']
      : orderType === 'inorder'
        ? ['1. Duyệt cây con trái (Left)', '2. Thăm gốc (Root)', '3. Duyệt cây con phải (Right)']
        : ['1. Duyệt cây con trái (Left)', '2. Duyệt cây con phải (Right)', '3. Thăm gốc (Root)'];

  const visited = [];
  const steps = [];

  function traverse(nodeId) {
    if (!nodeId || !tree.nodes[nodeId]) return;
    const node = tree.nodes[nodeId];
    const visit = () => {
      visited.push(nodeId);
      steps.push({
        title: `Thăm nút ${nodeId} (${orderType.toUpperCase()})`,
        explanation: `Thứ tự đã thăm: <strong>${visited.join(' → ')}</strong>.`,
        activeLine: orderType === 'preorder' ? 1 : orderType === 'inorder' ? 2 : 3,
        pseudocode,
        stateTable: [{ label: 'Thứ tự duyệt', value: visited.join(', '), highlight: true }],
        svgState: { settled: [...visited], current: nodeId, highlightEdges: [] },
        prediction: null
      });
    };

    if (orderType === 'preorder') {
      visit();
      traverse(node.left);
      traverse(node.right);
    } else if (orderType === 'inorder') {
      traverse(node.left);
      visit();
      traverse(node.right);
    } else {
      traverse(node.left);
      traverse(node.right);
      visit();
    }
  }

  traverse(tree.root);
  return { steps, summary: { order: visited } };
}

export const ALGORITHM_PRESETS = {
  dijkstra: [
    {
      id: 'dijkstra_10_6',
      name: 'Bài 10.6 chuẩn (A → D: 4 đỉnh)',
      start: 'A',
      target: 'D',
      graph: {
        vertices: ['A', 'B', 'C', 'D'],
        positions: { A: [60, 100], B: [185, 40], C: [185, 160], D: [320, 100] },
        edges: [
          { u: 'A', v: 'B', w: 5 },
          { u: 'A', v: 'C', w: 2 },
          { u: 'C', v: 'B', w: 1 },
          { u: 'B', v: 'D', w: 2 },
          { u: 'C', v: 'D', w: 7 }
        ]
      }
    },
    {
      id: 'dijkstra_6v',
      name: 'Đồ thị 6 đỉnh (a → z)',
      start: 'a',
      target: 'z',
      graph: {
        vertices: ['a', 'b', 'c', 'd', 'e', 'z'],
        positions: { a: [50, 95], b: [160, 35], c: [160, 155], d: [290, 35], e: [290, 155], z: [390, 95] },
        edges: [
          { u: 'a', v: 'b', w: 4 },
          { u: 'a', v: 'c', w: 2 },
          { u: 'b', v: 'c', w: 1 },
          { u: 'b', v: 'd', w: 5 },
          { u: 'c', v: 'd', w: 8 },
          { u: 'c', v: 'e', w: 10 },
          { u: 'd', v: 'z', w: 2 },
          { u: 'e', v: 'z', w: 3 }
        ]
      }
    }
  ],
  bfs: [
    {
      id: 'bfs_5v',
      name: 'Đồ thị 5 đỉnh (A..E)',
      start: 'A',
      graph: {
        vertices: ['A', 'B', 'C', 'D', 'E'],
        positions: { A: [60, 100], B: [170, 40], C: [170, 160], D: [300, 40], E: [300, 160] },
        edges: [
          { u: 'A', v: 'B', w: 1 },
          { u: 'A', v: 'C', w: 1 },
          { u: 'B', v: 'D', w: 1 },
          { u: 'C', v: 'E', w: 1 },
          { u: 'B', v: 'C', w: 1 }
        ]
      }
    }
  ],
  dfs: [
    {
      id: 'dfs_5v',
      name: 'Đồ thị 5 đỉnh (A..E)',
      start: 'A',
      graph: {
        vertices: ['A', 'B', 'C', 'D', 'E'],
        positions: { A: [60, 100], B: [170, 40], C: [170, 160], D: [300, 40], E: [300, 160] },
        edges: [
          { u: 'A', v: 'B', w: 1 },
          { u: 'A', v: 'C', w: 1 },
          { u: 'B', v: 'D', w: 1 },
          { u: 'C', v: 'E', w: 1 },
          { u: 'B', v: 'C', w: 1 }
        ]
      }
    }
  ],
  prim: [
    {
      id: 'prim_5v',
      name: 'Đồ thị trọng số 5 đỉnh (a..e)',
      start: 'a',
      graph: {
        vertices: ['a', 'b', 'c', 'd', 'e'],
        positions: { a: [60, 95], b: [165, 35], c: [165, 155], d: [295, 35], e: [295, 155] },
        edges: [
          { u: 'a', v: 'b', w: 2 },
          { u: 'a', v: 'c', w: 3 },
          { u: 'b', v: 'c', w: 1 },
          { u: 'b', v: 'd', w: 4 },
          { u: 'c', v: 'e', w: 5 },
          { u: 'b', v: 'e', w: 6 },
          { u: 'd', v: 'e', w: 2 }
        ]
      }
    }
  ],
  kruskal: [
    {
      id: 'kruskal_5v',
      name: 'Đồ thị trọng số 5 đỉnh (a..e)',
      graph: {
        vertices: ['a', 'b', 'c', 'd', 'e'],
        positions: { a: [60, 95], b: [165, 35], c: [165, 155], d: [295, 35], e: [295, 155] },
        edges: [
          { u: 'a', v: 'b', w: 2 },
          { u: 'a', v: 'c', w: 3 },
          { u: 'b', v: 'c', w: 1 },
          { u: 'b', v: 'd', w: 4 },
          { u: 'c', v: 'e', w: 5 },
          { u: 'b', v: 'e', w: 6 },
          { u: 'd', v: 'e', w: 2 }
        ]
      }
    }
  ],
  huffman: [
    {
      id: 'huff_4',
      name: '4 ký tự (A:0.4, B:0.25, C:0.2, D:0.15)',
      symbols: [
        { label: 'A', freq: 0.4 },
        { label: 'B', freq: 0.25 },
        { label: 'C', freq: 0.2 },
        { label: 'D', freq: 0.15 }
      ]
    },
    {
      id: 'huff_5',
      name: '5 ký tự (A:0.25, B:0.15, C:0.3, D:0.2, E:0.1)',
      symbols: [
        { label: 'A', freq: 0.25 },
        { label: 'B', freq: 0.15 },
        { label: 'C', freq: 0.3 },
        { label: 'D', freq: 0.2 },
        { label: 'E', freq: 0.1 }
      ]
    }
  ],
  traversal: [
    {
      id: 'tree_7',
      name: 'Cây nhị phân 7 đỉnh (a..g)',
      tree: {
        root: 'a',
        positions: { a: [180, 30], b: [100, 90], c: [260, 90], d: [55, 155], e: [145, 155], f: [220, 155], g: [305, 155] },
        nodes: {
          a: { left: 'b', right: 'c' },
          b: { left: 'd', right: 'e' },
          c: { left: 'f', right: 'g' },
          d: { left: null, right: null },
          e: { left: null, right: null },
          f: { left: null, right: null },
          g: { left: null, right: null }
        }
      }
    }
  ]
};
