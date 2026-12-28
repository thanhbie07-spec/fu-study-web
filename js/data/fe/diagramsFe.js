/**
 * Kho hình vẽ SVG cho ngân hàng ôn thi MAD101 FE.
 * Hỗ trợ instanceSuffix để tránh trùng ID <marker> khi nhiều câu hỏi hiển thị cùng lúc.
 */

function shortenSegment(x1, y1, x2, y2, rStart = 0, rEnd = 10) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  return {
    x1: Number((x1 + ux * rStart).toFixed(1)),
    y1: Number((y1 + uy * rStart).toFixed(1)),
    x2: Number((x2 - ux * rEnd).toFixed(1)),
    y2: Number((y2 - uy * rEnd).toFixed(1))
  };
}

export const FE_DIAGRAMS = {
  fe_fa26_q37_iso: {
    title: 'Hai đồ thị 6 đỉnh 8 cạnh kiểm tra đẳng cấu (FA26 Q37)',
    render() {
      const g1 = [
        [45, 95],
        [105, 35],
        [165, 35],
        [225, 95],
        [165, 155],
        [105, 155]
      ];
      const e1 = [
        [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0],
        [1, 5], [2, 4]
      ];
      const g2 = [
        [295, 95],
        [355, 35],
        [415, 35],
        [475, 95],
        [415, 155],
        [355, 155]
      ];
      const e2 = [
        [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0],
        [1, 4], [2, 5]
      ];
      return `
        <svg viewBox="0 0 520 190" role="img" aria-label="Two 6-vertex graphs: left has two triangles, right has crossing diagonals" class="diagram-svg">
          <g stroke="#334155" stroke-width="2.2">
            ${e1.map(([u, v]) => `<line x1="${g1[u][0]}" y1="${g1[u][1]}" x2="${g1[v][0]}" y2="${g1[v][1]}" />`).join('')}
            ${e2.map(([u, v]) => `<line x1="${g2[u][0]}" y1="${g2[u][1]}" x2="${g2[v][0]}" y2="${g2[v][1]}" />`).join('')}
          </g>
          <g fill="#0f172a">
            ${g1.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" />`).join('')}
            ${g2.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" />`).join('')}
          </g>
          <g fill="#475569" font-family="Inter, sans-serif" font-size="12" font-weight="600" text-anchor="middle">
            <text x="135" y="180">Graph 1 (left)</text>
            <text x="385" y="180">Graph 2 (right)</text>
          </g>
        </svg>
      `.trim();
    }
  },

  fe_fa26_q38_scc: {
    title: 'Đồ thị có hướng 8 đỉnh tìm thành phần liên thông mạnh (FA26 Q38)',
    render(suffix = '0') {
      const safe = String(suffix).replace(/[^a-zA-Z0-9_-]/g, '') || '0';
      const markerId = `fe38-arr-${safe}`;
      const pts = {
        a: [55, 55], b: [140, 55], c: [225, 55], d: [310, 55], e: [395, 55],
        h: [55, 165], g: [225, 165], f: [395, 165]
      };
      const edges = [
        ['e', 'd'], ['d', 'c'], ['c', 'b'], ['b', 'a'],
        ['e', 'h'], ['a', 'f'], ['f', 'e'], ['h', 'a'],
        ['h', 'g'], ['c', 'g'], ['f', 'g']
      ];
      return `
        <svg viewBox="0 0 460 220" role="img" aria-label="Directed graph with vertices a b c d e f g h" class="diagram-svg">
          <defs>
            <marker id="${markerId}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e" />
            </marker>
          </defs>
          <g stroke="#0f766e" stroke-width="2" fill="none">
            ${edges
              .map(([u, v]) => {
                const s = shortenSegment(pts[u][0], pts[u][1], pts[v][0], pts[v][1], 6, 9);
                return `<line x1="${s.x1}" y1="${s.y1}" x2="${s.x2}" y2="${s.y2}" marker-end="url(#${markerId})" />`;
              })
              .join('')}
          </g>
          <g fill="#dc2626" stroke="#ffffff" stroke-width="1.5">
            ${Object.values(pts).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" />`).join('')}
          </g>
          <g fill="#0f172a" font-family="Inter, sans-serif" font-size="14" font-style="italic" font-weight="700" text-anchor="middle">
            <text x="55" y="34">a</text>
            <text x="140" y="34">b</text>
            <text x="225" y="34">c</text>
            <text x="310" y="34">d</text>
            <text x="395" y="34">e</text>
            <text x="55" y="194">h</text>
            <text x="225" y="194">g</text>
            <text x="395" y="194">f</text>
          </g>
        </svg>
      `.trim();
    }
  },

  fe_fa26_q39_scc: {
    title: 'Đồ thị có hướng 6 đỉnh tìm SCC lớn nhất (FA26 Q39)',
    render(suffix = '0') {
      const safe = String(suffix).replace(/[^a-zA-Z0-9_-]/g, '') || '0';
      const markerId = `fe39-arr-${safe}`;
      const pts = {
        TL: [60, 40],
        TR: [235, 40],
        R: [320, 130],
        BR: [235, 220],
        BL: [60, 220],
        M: [145, 130]
      };
      const edges = [
        ['TL', 'TR'], ['TL', 'BL'], ['M', 'TL'], ['TR', 'M'],
        ['M', 'R'], ['R', 'TR'], ['BR', 'TR'], ['BR', 'M'], ['BR', 'BL']
      ];
      return `
        <svg viewBox="0 0 380 260" role="img" aria-label="Directed graph with 6 vertices for maximal SCC" class="diagram-svg">
          <defs>
            <marker id="${markerId}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a" />
            </marker>
          </defs>
          <g stroke="#0f172a" stroke-width="2" fill="none">
            ${edges
              .map(([u, v]) => {
                const s = shortenSegment(pts[u][0], pts[u][1], pts[v][0], pts[v][1], 10, 13);
                return `<line x1="${s.x1}" y1="${s.y1}" x2="${s.x2}" y2="${s.y2}" marker-end="url(#${markerId})" />`;
              })
              .join('')}
          </g>
          <g fill="#ffffff" stroke="#0f172a" stroke-width="2.2">
            ${Object.values(pts).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" />`).join('')}
          </g>
        </svg>
      `.trim();
    }
  },

  fe_fa26_q42_dijk: {
    title: 'Đồ thị có trọng số Dijkstra từ A đến Z (FA26 Q42)',
    render() {
      const pts = {
        A: [50, 100],
        B: [140, 40],
        C: [140, 160],
        D: [280, 40],
        E: [280, 160],
        Z: [370, 100]
      };
      const edges = [
        ['A', 'B', 2, 86, 60],
        ['A', 'C', 9, 86, 144],
        ['B', 'C', 8, 126, 104],
        ['B', 'D', 7, 210, 28],
        ['B', 'E', 3, 200, 112],
        ['C', 'E', 3, 210, 176],
        ['D', 'E', 4, 266, 104],
        ['D', 'Z', 2, 334, 60],
        ['E', 'Z', 3, 334, 144]
      ];
      return `
        <svg viewBox="0 0 420 200" role="img" aria-label="Weighted undirected graph A B C D E Z for Dijkstra" class="diagram-svg">
          <g stroke="#334155" stroke-width="2.2">
            ${edges.map(([u, v]) => `<line x1="${pts[u][0]}" y1="${pts[u][1]}" x2="${pts[v][0]}" y2="${pts[v][1]}" />`).join('')}
          </g>
          <g fill="#0f172a" font-family="Inter, sans-serif" font-size="13" font-weight="700" text-anchor="middle">
            ${edges.map(([, , w, lx, ly]) => `<text x="${lx}" y="${ly}">${w}</text>`).join('')}
          </g>
          <g fill="#0056B3" stroke="#ffffff" stroke-width="2">
            ${Object.values(pts).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" />`).join('')}
          </g>
          <g fill="#ffffff" font-family="Inter, sans-serif" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="central">
            ${Object.entries(pts).map(([k, [x, y]]) => `<text x="${x}" y="${y}">${k}</text>`).join('')}
          </g>
        </svg>
      `.trim();
    }
  },

  fe_fa26_q49_span: {
    title: 'Đồ thị 8 đỉnh tìm số cây khung (FA26 Q49)',
    render() {
      const pts = {
        a: [60, 45], b: [150, 45], c: [60, 125], d: [150, 125],
        f: [250, 45], g: [340, 45], e: [250, 125], h: [340, 125]
      };
      const edges = [
        ['a', 'b'], ['b', 'd'], ['d', 'c'], ['c', 'a'],
        ['d', 'e'],
        ['e', 'f'], ['f', 'g'], ['g', 'h'], ['h', 'e']
      ];
      return `
        <svg viewBox="0 0 420 170" role="img" aria-label="Undirected graph with two 4-cycles connected by bridge d-e" class="diagram-svg">
          <g stroke="#334155" stroke-width="2.2">
            ${edges.map(([u, v]) => `<line x1="${pts[u][0]}" y1="${pts[u][1]}" x2="${pts[v][0]}" y2="${pts[v][1]}" />`).join('')}
          </g>
          <g fill="#0f172a">
            ${Object.values(pts).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" />`).join('')}
          </g>
          <g fill="#0f172a" font-family="Inter, sans-serif" font-size="14" font-style="italic" font-weight="700" text-anchor="middle">
            <text x="60" y="28">a</text>
            <text x="150" y="28">b</text>
            <text x="250" y="28">f</text>
            <text x="340" y="28">g</text>
            <text x="60" y="148">c</text>
            <text x="150" y="148">d</text>
            <text x="250" y="148">e</text>
            <text x="340" y="148">h</text>
          </g>
        </svg>
      `.trim();
    }
  },

  fe_fa26_q50_mst: {
    title: 'Đồ thị trọng số các thị trấn Nevada tìm MST (FA26 Q50)',
    render() {
      const pts = {
        Dyer: [65, 160],
        'Silver Pea': [155, 160],
        Goldfield: [260, 160],
        Tonopah: [305, 98],
        Manhattan: [350, 36],
        'Warm Springs': [445, 92]
      };
      const edges = [
        ['Dyer', 'Silver Pea', 25, 110, 150],
        ['Silver Pea', 'Goldfield', 20, 208, 150],
        ['Dyer', 'Manhattan', 80, 195, 86],
        ['Silver Pea', 'Tonopah', 40, 222, 120],
        ['Goldfield', 'Tonopah', 35, 298, 134],
        ['Manhattan', 'Tonopah', 25, 314, 65],
        ['Tonopah', 'Warm Springs', 55, 376, 86],
        ['Manhattan', 'Warm Springs', 60, 408, 54]
      ];
      return `
        <svg viewBox="0 0 500 210" role="img" aria-label="Weighted graph of Nevada towns for MST" class="diagram-svg">
          <g stroke="#334155" stroke-width="2">
            ${edges.map(([u, v]) => `<line x1="${pts[u][0]}" y1="${pts[u][1]}" x2="${pts[v][0]}" y2="${pts[v][1]}" />`).join('')}
          </g>
          <g fill="#0284c7" font-family="Inter, sans-serif" font-size="12.5" font-weight="700" text-anchor="middle">
            ${edges.map(([, , w, lx, ly]) => `<text x="${lx}" y="${ly}">${w}</text>`).join('')}
          </g>
          <g fill="#0f172a">
            ${Object.values(pts).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" />`).join('')}
          </g>
          <g fill="#0f172a" font-family="Inter, sans-serif" font-size="12" font-weight="600">
            <text x="52" y="164" text-anchor="end">Dyer</text>
            <text x="155" y="180" text-anchor="middle">Silver Pea</text>
            <text x="260" y="180" text-anchor="middle">Goldfield</text>
            <text x="315" y="114" text-anchor="start">Tonopah</text>
            <text x="350" y="22" text-anchor="middle">Manhattan</text>
            <text x="445" y="112" text-anchor="middle">Warm Springs</text>
          </g>
        </svg>
      `.trim();
    }
  },
  fe_su26_q35_digraph: {
    title: 'Đồ thị có hướng 6 đỉnh có khuyên (SU26 Q35)',
    render(suffix = '0') {
      const safe = String(suffix).replace(/[^a-zA-Z0-9_-]/g, '') || '0';
      const markerId = `fe-su35-arr-${safe}`;
      const pts = { a: [100, 80], b: [215, 80], c: [345, 80], e: [100, 180], d: [215, 180], f: [345, 180] };
      const straight = [['a', 'b'], ['c', 'b'], ['b', 'd'], ['c', 'd']].map(([u, v]) => {
        const { x1, y1, x2, y2 } = shortenSegment(pts[u][0], pts[u][1], pts[v][0], pts[v][1], 5, 9);
        return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#${markerId})" />`;
      });
      return `
        <svg viewBox="0 0 440 240" role="img" aria-label="Directed pseudograph with vertices a, b, c, d, e, f" class="diagram-svg">
          <defs>
            <marker id="${markerId}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a" />
            </marker>
          </defs>
          <g stroke="#0f172a" stroke-width="1.8" fill="none">
            ${straight.join('')}
            <path d="M 105 74 Q 222 18 338 74" marker-end="url(#${markerId})" />
            <path d="M 94 174 Q 68 130 94 86" marker-end="url(#${markerId})" />
            <path d="M 106 86 Q 132 130 106 174" marker-end="url(#${markerId})" />
            <path d="M 208 174 Q 158 152 108 174" marker-end="url(#${markerId})" />
            <path d="M 108 186 Q 158 208 208 186" marker-end="url(#${markerId})" />
            <path d="M 95 75 C 72 48, 108 32, 104 71" marker-end="url(#${markerId})" />
            <path d="M 350 75 C 373 48, 337 32, 341 71" marker-end="url(#${markerId})" />
            <path d="M 95 185 C 62 202, 72 228, 98 189" marker-end="url(#${markerId})" />
          </g>
          <g fill="#0f172a">
            ${Object.values(pts).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" />`).join('')}
          </g>
          <g fill="#0f172a" font-family="Inter, sans-serif" font-size="13" font-style="italic" font-weight="700">
            <text x="112" y="68">a</text>
            <text x="215" y="66" text-anchor="middle">b</text>
            <text x="332" y="68" text-anchor="end">c</text>
            <text x="215" y="206" text-anchor="middle">d</text>
            <text x="112" y="204">e</text>
            <text x="345" y="204" text-anchor="middle">f</text>
          </g>
        </svg>
      `.trim();
    }
  },
  fe_su26_q37_inc: {
    title: 'Đồ thị 4 đỉnh 5 cạnh tìm ma trận liên thuộc (SU26 Q37)',
    render() {
      const pts = { v1: [70, 55], v2: [210, 55], v4: [70, 185], v3: [210, 185] };
      const edges = [['v1', 'v2'], ['v1', 'v4'], ['v4', 'v2'], ['v1', 'v3'], ['v4', 'v3']];
      return `
        <svg viewBox="0 0 280 240" role="img" aria-label="Undirected graph with vertices v1..v4 and edges e1..e5" class="diagram-svg">
          <g stroke="#0f172a" stroke-width="1.8" fill="none">
            ${edges.map(([u, v]) => `<line x1="${pts[u][0]}" y1="${pts[u][1]}" x2="${pts[v][0]}" y2="${pts[v][1]}" />`).join('')}
          </g>
          <g fill="#dc2626">
            ${Object.values(pts).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" />`).join('')}
          </g>
          <g fill="#0f172a" font-family="Inter, sans-serif" font-size="13" font-style="italic" font-weight="700">
            <text x="70" y="40" text-anchor="middle">v₁</text>
            <text x="210" y="40" text-anchor="middle">v₂</text>
            <text x="70" y="208" text-anchor="middle">v₄</text>
            <text x="210" y="208" text-anchor="middle">v₃</text>
            <text x="140" y="44" text-anchor="middle" fill="#991b1b">e₁</text>
            <text x="50" y="122" text-anchor="end" fill="#991b1b">e₂</text>
            <text x="118" y="150" text-anchor="end" fill="#991b1b">e₃</text>
            <text x="164" y="145" text-anchor="start" fill="#991b1b">e₄</text>
            <text x="140" y="205" text-anchor="middle" fill="#991b1b">e₅</text>
          </g>
        </svg>
      `.trim();
    }
  },
  fe_su26_q39_scc: {
    title: 'Đồ thị có hướng 6 đỉnh tìm SCC chứa A (SU26 Q39)',
    render(suffix = '0') {
      const safe = String(suffix).replace(/[^a-zA-Z0-9_-]/g, '') || '0';
      const markerId = `fe-su39-arr-${safe}`;
      const pts = { A: [70, 55], B: [210, 55], C: [350, 55], D: [70, 165], E: [210, 165], F: [350, 165] };
      const edges = [['A', 'B'], ['B', 'C'], ['D', 'A'], ['A', 'E'], ['E', 'D'], ['E', 'B'], ['E', 'F'], ['F', 'B'], ['F', 'C']];
      return `
        <svg viewBox="0 0 420 220" role="img" aria-label="Directed graph with 6 vertices and vertex A labeled" class="diagram-svg">
          <defs>
            <marker id="${markerId}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a" />
            </marker>
          </defs>
          <g stroke="#0f172a" stroke-width="1.8" fill="none">
            ${edges.map(([u, v]) => {
              const { x1, y1, x2, y2 } = shortenSegment(pts[u][0], pts[u][1], pts[v][0], pts[v][1], 5, 9);
              return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#${markerId})" />`;
            }).join('')}
          </g>
          <g fill="#0f172a">
            ${Object.values(pts).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" />`).join('')}
          </g>
          <text x="70" y="38" text-anchor="middle" fill="#0f172a" font-family="Inter, sans-serif" font-size="14" font-style="italic" font-weight="700">A</text>
        </svg>
      `.trim();
    }
  },
  fe_su26_q40_euler4: {
    title: '4 đồ thị kiểm tra chu trình Euler (SU26 Q40)',
    render() {
      const g1Pts = { L: [40, 90], C: [105, 90], B: [105, 140], TL: [105, 35], TR: [175, 35], R: [175, 90] };
      const g1Edges = [['L', 'C'], ['L', 'B'], ['C', 'B'], ['C', 'TL'], ['TL', 'TR'], ['TR', 'R'], ['R', 'C']];
      const g2Pts = Object.fromEntries(Object.entries(g1Pts).map(([k, [x, y]]) => [k, [x + 220, y]]));
      const g2Edges = [...g1Edges, ['L', 'TL']];
      const g3Pts = { TL: [55, 205], TR: [135, 205], BR: [135, 265], BL: [55, 265], R: [180, 235] };
      const g3Edges = [['TL', 'TR'], ['TR', 'BR'], ['BR', 'BL'], ['BL', 'TL'], ['TR', 'R'], ['BR', 'R']];
      const g4Pts = { L: [250, 235], TL: [290, 205], BL: [290, 265], TR: [370, 205], BR: [370, 265], R: [415, 235] };
      const g4Edges = [['TL', 'TR'], ['TR', 'BR'], ['BR', 'BL'], ['BL', 'TL'], ['TR', 'R'], ['BR', 'R'], ['L', 'TR'], ['L', 'BR']];
      const drawGraph = (pts, edges) =>
        edges.map(([u, v]) => `<line x1="${pts[u][0]}" y1="${pts[u][1]}" x2="${pts[v][0]}" y2="${pts[v][1]}" />`).join('') +
        Object.values(pts).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#dc2626" stroke="none" />`).join('');
      return `
        <svg viewBox="0 0 460 300" role="img" aria-label="Four undirected graphs for Euler circuit check" class="diagram-svg">
          <g stroke="#1e3a8a" stroke-width="2" fill="none">
            ${drawGraph(g1Pts, g1Edges)}
            ${drawGraph(g2Pts, g2Edges)}
            ${drawGraph(g3Pts, g3Edges)}
            ${drawGraph(g4Pts, g4Edges)}
          </g>
          <g fill="#64748b" font-family="Inter, sans-serif" font-size="11" font-weight="700">
            <text x="16" y="24">G₁</text>
            <text x="236" y="24">G₂</text>
            <text x="16" y="192">G₃</text>
            <text x="236" y="192">G₄</text>
          </g>
        </svg>
      `.trim();
    }
  },
  fe_su26_q42_dijk: {
    title: 'Đồ thị có trọng số A..G tìm đường đi ngắn nhất (SU26 Q42)',
    render() {
      const pts = { A: [75, 45], B: [265, 65], C: [175, 130], D: [65, 170], E: [250, 200], F: [355, 180], G: [430, 245] };
      const edges = [
        ['A', 'B', 2], ['A', 'C', 4], ['A', 'D', 1], ['B', 'C', 3], ['B', 'E', 3],
        ['C', 'D', 6], ['C', 'F', 5], ['D', 'E', 3], ['E', 'F', 4], ['E', 'G', 2], ['F', 'G', 3]
      ];
      return `
        <svg viewBox="0 0 480 280" role="img" aria-label="Weighted undirected graph with vertices A..G" class="diagram-svg">
          <g stroke="#0f172a" stroke-width="1.8" fill="none">
            ${edges.map(([u, v]) => `<line x1="${pts[u][0]}" y1="${pts[u][1]}" x2="${pts[v][0]}" y2="${pts[v][1]}" />`).join('')}
          </g>
          ${edges.map(([u, v, w]) => {
            const mx = (pts[u][0] + pts[v][0]) / 2;
            const my = (pts[u][1] + pts[v][1]) / 2;
            return `<rect x="${mx - 8}" y="${my - 8}" width="16" height="16" rx="4" fill="#ffffff" /><text x="${mx}" y="${my + 4}" text-anchor="middle" fill="#0f172a" font-family="Inter, sans-serif" font-size="12" font-weight="700">${w}</text>`;
          }).join('')}
          ${Object.entries(pts).map(([k, [x, y]]) => `
            <circle cx="${x}" cy="${y}" r="12" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8" />
            <text x="${x}" y="${y + 4}" text-anchor="middle" fill="#0f172a" font-family="Inter, sans-serif" font-size="12" font-weight="800">${k}</text>
          `).join('')}
        </svg>
      `.trim();
    }
  },
  fe_su26_q43_tree: {
    title: 'Cây có gốc a tìm tổ tiên của e (SU26 Q43)',
    render() {
      const pts = {
        a: [210, 32], b: [110, 95], d: [210, 105], c: [300, 95],
        e: [80, 165], h: [118, 165], g: [158, 165], f: [265, 165], l: [308, 165], m: [348, 165],
        i: [42, 230], n: [80, 230], k: [118, 230]
      };
      const edges = [
        ['a', 'b'], ['a', 'd'], ['a', 'c'], ['b', 'e'], ['b', 'h'], ['b', 'g'],
        ['e', 'i'], ['e', 'n'], ['e', 'k'], ['c', 'f'], ['c', 'l'], ['c', 'm']
      ];
      return `
        <svg viewBox="0 0 420 260" role="img" aria-label="Rooted tree with root a and 13 vertices" class="diagram-svg">
          <g stroke="#0f172a" stroke-width="1.6" fill="none">
            ${edges.map(([u, v]) => `<line x1="${pts[u][0]}" y1="${pts[u][1]}" x2="${pts[v][0]}" y2="${pts[v][1]}" />`).join('')}
          </g>
          <g fill="#0f172a">
            ${Object.values(pts).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" />`).join('')}
          </g>
          <g fill="#0f172a" font-family="Inter, sans-serif" font-size="12" font-weight="700">
            <text x="210" y="20" text-anchor="middle">a</text>
            <text x="96" y="92" text-anchor="end">b</text>
            <text x="198" y="108" text-anchor="end">d</text>
            <text x="314" y="92">c</text>
            <text x="66" y="164" text-anchor="end">e</text>
            <text x="118" y="184" text-anchor="middle">h</text>
            <text x="168" y="170">g</text>
            <text x="253" y="170" text-anchor="end">f</text>
            <text x="308" y="184" text-anchor="middle">l</text>
            <text x="358" y="170">m</text>
            <text x="30" y="234" text-anchor="end">i</text>
            <text x="80" y="248" text-anchor="middle">n</text>
            <text x="130" y="234">k</text>
          </g>
        </svg>
      `.trim();
    }
  },
  fe_su26_q44_trees3: {
    title: '3 đồ thị kiểm tra tính chất cây (SU26 Q44)',
    render() {
      const rel = { tL: [55, 25], tR: [115, 25], mL: [55, 80], mR: [115, 80], bL: [20, 145], bM: [55, 145], bR: [115, 145] };
      const panel = (ox, label, keys, edges, extra = '') => {
        const p = Object.fromEntries(keys.map(k => [k, [rel[k][0] + ox, rel[k][1] + 10]]));
        return `
          <rect x="${ox}" y="8" width="150" height="165" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1" />
          <g stroke="#0f172a" stroke-width="1.6" fill="none">
            ${edges.map(([u, v]) => `<line x1="${p[u][0]}" y1="${p[u][1]}" x2="${p[v][0]}" y2="${p[v][1]}" />`).join('')}
            ${extra}
          </g>
          <g fill="#0f172a">
            ${Object.values(p).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" />`).join('')}
          </g>
          <text x="${ox + 75}" y="196" text-anchor="middle" fill="#0f172a" font-family="Inter, sans-serif" font-size="13" font-weight="700">${label}</text>
        `;
      };
      const baseEdges = [['tL', 'tR'], ['tL', 'mL'], ['mL', 'mR'], ['mL', 'bL'], ['mL', 'bM'], ['mL', 'bR']];
      const p3Edges = [['tL', 'tR'], ['tL', 'mL'], ['mL', 'mR'], ['mL', 'bL'], ['mL', 'bM']];
      return `
        <svg viewBox="0 0 510 210" role="img" aria-label="Three graphs (i), (ii), (iii) to identify trees" class="diagram-svg">
          ${panel(20, '(i)', ['tL', 'tR', 'mL', 'mR', 'bL', 'bM', 'bR'], baseEdges)}
          ${panel(180, '(ii)', ['tL', 'tR', 'mL', 'mR', 'bL', 'bM', 'bR'], baseEdges, '<path d="M 235 35 Q 265 60 295 35" />')}
          ${panel(340, '(iii)', ['tL', 'tR', 'mL', 'mR', 'bL', 'bM'], p3Edges, '<line x1="435" y1="135" x2="478" y2="135" /><circle cx="435" cy="135" r="4" fill="#0f172a" /><circle cx="478" cy="135" r="4" fill="#0f172a" />')}
        </svg>
      `.trim();
    }
  },
  fe_su26_q48_preorder: {
    title: 'Cây có gốc a..s duyệt tiền thứ tự (SU26 Q48)',
    render() {
      const pts = {
        a: [230, 28], b: [125, 85], c: [230, 85], d: [335, 85],
        e: [75, 145], f: [125, 145], g: [175, 145], h: [290, 145], i: [335, 145], j: [380, 145],
        k: [35, 205], l: [75, 205], m: [115, 205], n: [175, 205], o: [290, 205], p: [350, 205], q: [415, 205],
        r: [145, 260], s: [205, 260]
      };
      const edges = [
        ['a', 'b'], ['a', 'c'], ['a', 'd'], ['b', 'e'], ['b', 'f'], ['b', 'g'],
        ['e', 'k'], ['e', 'l'], ['e', 'm'], ['g', 'n'], ['n', 'r'], ['n', 's'],
        ['d', 'h'], ['d', 'i'], ['d', 'j'], ['h', 'o'], ['j', 'p'], ['j', 'q']
      ];
      return `
        <svg viewBox="0 0 460 285" role="img" aria-label="Rooted tree with 19 vertices a..s for preorder traversal" class="diagram-svg">
          <g stroke="#0f172a" stroke-width="1.5" fill="none">
            ${edges.map(([u, v]) => `<line x1="${pts[u][0]}" y1="${pts[u][1]}" x2="${pts[v][0]}" y2="${pts[v][1]}" />`).join('')}
          </g>
          <g fill="#0f172a">
            ${Object.values(pts).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" />`).join('')}
          </g>
          <g fill="#0f172a" font-family="Inter, sans-serif" font-size="11.5" font-weight="700">
            <text x="230" y="18" text-anchor="middle">a</text>
            <text x="114" y="82" text-anchor="end">b</text>
            <text x="230" y="102" text-anchor="middle">c</text>
            <text x="346" y="82">d</text>
            <text x="64" y="144" text-anchor="end">e</text>
            <text x="125" y="162" text-anchor="middle">f</text>
            <text x="186" y="144">g</text>
            <text x="278" y="144" text-anchor="end">h</text>
            <text x="335" y="162" text-anchor="middle">i</text>
            <text x="390" y="144">j</text>
            <text x="35" y="222" text-anchor="middle">k</text>
            <text x="75" y="222" text-anchor="middle">l</text>
            <text x="115" y="222" text-anchor="middle">m</text>
            <text x="186" y="204">n</text>
            <text x="290" y="222" text-anchor="middle">o</text>
            <text x="350" y="222" text-anchor="middle">p</text>
            <text x="415" y="222" text-anchor="middle">q</text>
            <text x="145" y="278" text-anchor="middle">r</text>
            <text x="205" y="278" text-anchor="middle">s</text>
          </g>
        </svg>
      `.trim();
    }
  },
  fe_su26_q49_span: {
    title: 'Đồ thị 14 đỉnh 20 cạnh tìm số cạnh bỏ đi để được cây khung (SU26 Q49)',
    render() {
      const pts = {
        a: [40, 95], b: [110, 48], c: [185, 48], d: [265, 48], e: [340, 48], f: [415, 48],
        g: [110, 132], h: [185, 132], i: [265, 132], j: [340, 132], k: [415, 132],
        l: [110, 208], m: [185, 208], n: [340, 208]
      };
      const edges = [
        ['a', 'b'], ['a', 'g'], ['b', 'c'], ['b', 'g'], ['g', 'l'], ['c', 'h'], ['g', 'h'],
        ['h', 'i'], ['h', 'm'], ['i', 'm'], ['d', 'i'], ['d', 'e'], ['i', 'e'], ['e', 'f'],
        ['e', 'j'], ['i', 'j'], ['i', 'n'], ['j', 'n'], ['j', 'k'], ['f', 'k']
      ];
      return `
        <svg viewBox="0 0 470 245" role="img" aria-label="Connected graph with 14 vertices a..n and 20 edges" class="diagram-svg">
          <g stroke="#0f172a" stroke-width="1.7" fill="none">
            ${edges.map(([u, v]) => `<line x1="${pts[u][0]}" y1="${pts[u][1]}" x2="${pts[v][0]}" y2="${pts[v][1]}" />`).join('')}
          </g>
          <g fill="#0f172a">
            ${Object.values(pts).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" />`).join('')}
          </g>
          <g fill="#0f172a" font-family="Inter, sans-serif" font-size="12" font-style="italic" font-weight="700">
            <text x="26" y="99" text-anchor="end">a</text>
            <text x="110" y="34" text-anchor="middle">b</text>
            <text x="185" y="34" text-anchor="middle">c</text>
            <text x="265" y="34" text-anchor="middle">d</text>
            <text x="340" y="34" text-anchor="middle">e</text>
            <text x="415" y="34" text-anchor="middle">f</text>
            <text x="96" y="148" text-anchor="end">g</text>
            <text x="173" y="122" text-anchor="end">h</text>
            <text x="254" y="122" text-anchor="end">i</text>
            <text x="352" y="124">j</text>
            <text x="428" y="136">k</text>
            <text x="110" y="228" text-anchor="middle">l</text>
            <text x="185" y="228" text-anchor="middle">m</text>
            <text x="340" y="228" text-anchor="middle">n</text>
          </g>
        </svg>
      `.trim();
    }
  },
  fe_su26_q50_mst: {
    title: 'Đồ thị lưới 3x3 có trọng số tìm MST theo Kruskal (SU26 Q50)',
    render() {
      const pts = {
        a: [60, 50], b: [160, 50], c: [260, 50],
        d: [60, 145], e: [160, 145], f: [260, 145],
        g: [60, 240], h: [160, 240], i: [260, 240]
      };
      const edges = [
        ['a', 'b', 5], ['b', 'c', 4], ['d', 'e', 7], ['e', 'f', 1], ['g', 'h', 4], ['h', 'i', 2],
        ['a', 'd', 2], ['d', 'g', 6], ['b', 'e', 5], ['e', 'h', 3], ['c', 'f', 3], ['f', 'i', 4],
        ['b', 'd', 3], ['b', 'f', 6], ['d', 'h', 8], ['f', 'h', 4]
      ];
      return `
        <svg viewBox="0 0 320 290" role="img" aria-label="3x3 weighted grid graph a..i for Kruskal MST" class="diagram-svg">
          <g stroke="#0f172a" stroke-width="1.7" fill="none">
            ${edges.map(([u, v]) => `<line x1="${pts[u][0]}" y1="${pts[u][1]}" x2="${pts[v][0]}" y2="${pts[v][1]}" />`).join('')}
          </g>
          ${edges.map(([u, v, w]) => {
            const mx = (pts[u][0] + pts[v][0]) / 2;
            const my = (pts[u][1] + pts[v][1]) / 2;
            return `<rect x="${mx - 7}" y="${my - 7}" width="14" height="14" rx="3" fill="#ffffff" /><text x="${mx}" y="${my + 4}" text-anchor="middle" fill="#0f172a" font-family="Inter, sans-serif" font-size="11.5" font-weight="700">${w}</text>`;
          }).join('')}
          <g fill="#0f172a">
            ${Object.values(pts).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" />`).join('')}
          </g>
          <g fill="#0f172a" font-family="Inter, sans-serif" font-size="12" font-style="italic" font-weight="700">
            <text x="50" y="38" text-anchor="end">a</text>
            <text x="160" y="36" text-anchor="middle">b</text>
            <text x="270" y="38">c</text>
            <text x="46" y="149" text-anchor="end">d</text>
            <text x="146" y="133" text-anchor="end">e</text>
            <text x="274" y="149">f</text>
            <text x="50" y="256" text-anchor="end">g</text>
            <text x="160" y="262" text-anchor="middle">h</text>
            <text x="270" y="256">i</text>
          </g>
        </svg>
      `.trim();
    }
  }
};

export const FE_V55_DIAGRAMS = {
  fe_v55_bridge: {
    title: 'Đồ thị vô hướng 7 đỉnh có cầu và đỉnh cắt (V5.5)',
    render() {
      const pts = {
        a: [55, 65], b: [55, 165], c: [145, 115],
        d: [235, 115], e: [325, 65], f: [325, 165], g: [415, 165]
      };
      const edges = [
        ['a', 'b'], ['a', 'c'], ['b', 'c'],
        ['c', 'd'],
        ['d', 'e'], ['d', 'f'], ['e', 'f'],
        ['f', 'g']
      ];
      return `
        <svg viewBox="0 0 470 220" role="img" aria-label="Undirected graph with triangle a-b-c, bridge c-d, triangle d-e-f, and pendant edge f-g" class="diagram-svg">
          <g stroke="#1e293b" stroke-width="2.5" fill="none">
            ${edges.map(([u, v]) => `<line x1="${pts[u][0]}" y1="${pts[u][1]}" x2="${pts[v][0]}" y2="${pts[v][1]}" />`).join('')}
          </g>
          <g fill="#0f766e" stroke="#ffffff" stroke-width="2">
            ${Object.values(pts).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" />`).join('')}
          </g>
          <g fill="#0f172a" font-family="Inter, sans-serif" font-size="14" font-weight="800" text-anchor="middle">
            <text x="55" y="47">a</text>
            <text x="55" y="192">b</text>
            <text x="145" y="96">c</text>
            <text x="235" y="96">d</text>
            <text x="325" y="47">e</text>
            <text x="325" y="192">f</text>
            <text x="415" y="192">g</text>
          </g>
        </svg>
      `.trim();
    }
  },

  fe_v55_dijkstra: {
    title: 'Đồ thị có trọng số 6 đỉnh chạy Dijkstra từ S đến T (V5.5)',
    render() {
      const pts = {
        S: [55, 115], A: [155, 50], B: [275, 50],
        C: [215, 180], D: [355, 115], T: [445, 115]
      };
      const edges = [
        ['S', 'A', 2, -10, -8],
        ['S', 'C', 5, -14, 10],
        ['A', 'B', 2, 0, -12],
        ['A', 'C', 4, -14, 4],
        ['B', 'C', 1, 14, 4],
        ['B', 'D', 2, 12, -10],
        ['C', 'D', 4, 8, 12],
        ['C', 'T', 7, 10, 14],
        ['D', 'T', 1, 0, -12]
      ];
      return `
        <svg viewBox="0 0 500 230" role="img" aria-label="Weighted undirected graph S, A, B, C, D, T for Dijkstra shortest path" class="diagram-svg">
          <g stroke="#334155" stroke-width="2.4" fill="none">
            ${edges.map(([u, v]) => `<line x1="${pts[u][0]}" y1="${pts[u][1]}" x2="${pts[v][0]}" y2="${pts[v][1]}" />`).join('')}
          </g>
          ${edges.map(([u, v, w, dx, dy]) => {
            const mx = (pts[u][0] + pts[v][0]) / 2 + dx;
            const my = (pts[u][1] + pts[v][1]) / 2 + dy;
            return `<rect x="${mx - 10}" y="${my - 10}" width="20" height="20" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" /><text x="${mx}" y="${my + 5}" text-anchor="middle" fill="#b45309" font-family="Inter, sans-serif" font-size="13" font-weight="800">${w}</text>`;
          }).join('')}
          <g fill="#0056b3" stroke="#ffffff" stroke-width="2">
            ${Object.values(pts).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" />`).join('')}
          </g>
          <g fill="#ffffff" font-family="Inter, sans-serif" font-size="13" font-weight="800" text-anchor="middle">
            ${Object.entries(pts).map(([k, [x, y]]) => `<text x="${x}" y="${y + 5}">${k}</text>`).join('')}
          </g>
        </svg>
      `.trim();
    }
  },

  fe_v55_bfs_dfs: {
    title: 'Đồ thị vô hướng 7 đỉnh so sánh cây khung BFS và DFS (V5.5)',
    render() {
      const pts = {
        a: [55, 115], b: [145, 55], c: [145, 175],
        d: [255, 115], e: [255, 200], f: [365, 175], g: [255, 35]
      };
      const edges = [
        ['a', 'b'], ['a', 'c'], ['b', 'd'], ['b', 'g'],
        ['c', 'd'], ['c', 'e'], ['d', 'f'], ['e', 'f']
      ];
      return `
        <svg viewBox="0 0 420 235" role="img" aria-label="Undirected graph a..g for BFS and DFS spanning trees" class="diagram-svg">
          <g stroke="#334155" stroke-width="2.4" fill="none">
            ${edges.map(([u, v]) => `<line x1="${pts[u][0]}" y1="${pts[u][1]}" x2="${pts[v][0]}" y2="${pts[v][1]}" />`).join('')}
          </g>
          <g fill="#7c3aed" stroke="#ffffff" stroke-width="2">
            ${Object.values(pts).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" />`).join('')}
          </g>
          <g fill="#ffffff" font-family="Inter, sans-serif" font-size="13" font-weight="800" text-anchor="middle">
            ${Object.entries(pts).map(([k, [x, y]]) => `<text x="${x}" y="${y + 5}">${k}</text>`).join('')}
          </g>
        </svg>
      `.trim();
    }
  },

  fe_v55_mst: {
    title: 'Đồ thị có trọng số 6 đỉnh tìm cây khung nhỏ nhất (V5.5)',
    render() {
      const pts = {
        A: [60, 115], B: [165, 45], C: [165, 185],
        D: [295, 45], E: [295, 185], F: [400, 115]
      };
      const edges = [
        ['A', 'B', 2, -10, -8],
        ['A', 'C', 4, -10, 12],
        ['B', 'C', 3, -18, 0],
        ['B', 'D', 5, 0, -14],
        ['C', 'D', 6, 0, -4],
        ['C', 'E', 7, 0, 16],
        ['D', 'E', 8, 18, 0],
        ['D', 'F', 9, 10, -8],
        ['E', 'F', 10, 10, 12]
      ];
      return `
        <svg viewBox="0 0 460 230" role="img" aria-label="Weighted undirected graph A..F with 9 edges for Prim and Kruskal MST" class="diagram-svg">
          <g stroke="#334155" stroke-width="2.4" fill="none">
            ${edges.map(([u, v]) => `<line x1="${pts[u][0]}" y1="${pts[u][1]}" x2="${pts[v][0]}" y2="${pts[v][1]}" />`).join('')}
          </g>
          ${edges.map(([u, v, w, dx, dy]) => {
            const mx = (pts[u][0] + pts[v][0]) / 2 + dx;
            const my = (pts[u][1] + pts[v][1]) / 2 + dy;
            return `<rect x="${mx - 12}" y="${my - 10}" width="24" height="20" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" /><text x="${mx}" y="${my + 5}" text-anchor="middle" fill="#047857" font-family="Inter, sans-serif" font-size="13" font-weight="800">${w}</text>`;
          }).join('')}
          <g fill="#0f766e" stroke="#ffffff" stroke-width="2">
            ${Object.values(pts).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" />`).join('')}
          </g>
          <g fill="#ffffff" font-family="Inter, sans-serif" font-size="13" font-weight="800" text-anchor="middle">
            ${Object.entries(pts).map(([k, [x, y]]) => `<text x="${x}" y="${y + 5}">${k}</text>`).join('')}
          </g>
        </svg>
      `.trim();
    }
  }
};

export function getFeDiagramSvg(diagramId, instanceSuffix = '0') {
  const entry = FE_DIAGRAMS[diagramId] || FE_V55_DIAGRAMS[diagramId];
  if (!entry) return '';
  return entry.render(instanceSuffix);
}
