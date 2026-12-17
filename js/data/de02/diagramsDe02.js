/**
 * Hình vẽ SVG chuẩn hóa cho Đề 02 (MAD101 PT3).
 * Tương thích nền sáng của .svg-frame trên cả Light Mode và Dark Mode.
 */

export const DE02_DIAGRAMS = {
  pt3_d02_q010_adj: {
    title: 'Đồ thị vô hướng 5 đỉnh a, b, c, d, e (Đề 02 - Câu 10)',
    render() {
      const nodes = [
        [150, 36, 'a'],
        [270, 36, 'b'],
        [292, 92, 'c'],
        [262, 178, 'd'],
        [68, 92, 'e']
      ];
      const pos = Object.fromEntries(nodes.map(([x, y, lbl]) => [lbl, [x, y]]));
      const edges = [
        ['a', 'e'], ['a', 'b'], ['a', 'd'],
        ['b', 'c'], ['b', 'd'], ['c', 'd'], ['e', 'd']
      ];
      return `
        <svg viewBox="0 0 360 210" role="img" aria-label="Undirected graph with vertices a, b, c, d, e" class="diagram-svg">
          <g stroke="#334155" stroke-width="2">
            ${edges.map(([u, v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          ${nodes.map(([x, y, lbl]) => `
            <circle cx="${x}" cy="${y}" r="13" fill="#0056B3" stroke="#ffffff" stroke-width="2" />
            <text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">${lbl}</text>
          `).join('')}
        </svg>
      `.trim();
    }
  },

  pt3_d02_q011_iso: {
    title: 'Cặp đồ thị 5 đỉnh kiểm tra đẳng cấu (Đề 02 - Câu 11)',
    render() {
      const g1 = [[40, 35], [140, 35], [140, 125], [40, 125], [90, 185]];
      const e1 = [[0, 1], [1, 2], [2, 3], [3, 0], [3, 1], [0, 4], [3, 4], [2, 4]];
      const g2 = [[260, 35], [360, 35], [360, 135], [260, 135], [310, 85]];
      const e2 = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [1, 4], [2, 4], [3, 4]];
      return `
        <svg viewBox="0 0 420 210" role="img" aria-label="Two 5-vertex graphs for isomorphism check" class="diagram-svg">
          <g stroke="#334155" stroke-width="2">
            ${e1.map(([u, v]) => `<line x1="${g1[u][0]}" y1="${g1[u][1]}" x2="${g1[v][0]}" y2="${g1[v][1]}" />`).join('')}
            ${e2.map(([u, v]) => `<line x1="${g2[u][0]}" y1="${g2[u][1]}" x2="${g2[v][0]}" y2="${g2[v][1]}" />`).join('')}
          </g>
          ${[...g1, ...g2].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#0f172a" />`).join('')}
        </svg>
      `.trim();
    }
  },

  pt3_d02_q015_iso: {
    title: 'Cặp đồ thị 8 đỉnh kiểm tra đẳng cấu (Đề 02 - Câu 15)',
    render() {
      const oct = (cx, cy, r) =>
        Array.from({ length: 8 }, (_, i) => {
          const ang = -Math.PI / 2 - Math.PI / 8 + (i * Math.PI) / 4;
          return [Math.round(cx + r * Math.cos(ang)), Math.round(cy + r * Math.sin(ang))];
        });
      const g1 = oct(110, 105, 72);
      const e1 = [
        [0, 2], [2, 4], [4, 6], [6, 0],
        [1, 3], [3, 5], [5, 7], [7, 1],
        [6, 7]
      ];
      const g2 = oct(330, 105, 72);
      const e2 = [
        [0, 3], [3, 6], [6, 1], [1, 4],
        [4, 7], [7, 2], [2, 5], [5, 0],
        [7, 0]
      ];
      return `
        <svg viewBox="0 0 440 210" role="img" aria-label="Two 8-vertex graphs for isomorphism check" class="diagram-svg">
          <g stroke="#334155" stroke-width="2">
            ${e1.map(([u, v]) => `<line x1="${g1[u][0]}" y1="${g1[u][1]}" x2="${g1[v][0]}" y2="${g1[v][1]}" />`).join('')}
            ${e2.map(([u, v]) => `<line x1="${g2[u][0]}" y1="${g2[u][1]}" x2="${g2[v][0]}" y2="${g2[v][1]}" />`).join('')}
          </g>
          ${[...g1, ...g2].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#0f172a" />`).join('')}
        </svg>
      `.trim();
    }
  },

  pt3_d02_q016_adj: {
    title: 'Đồ thị 5 đỉnh 8 cạnh đếm số phần tử 1 trong ma trận kề (Đề 02 - Câu 16)',
    render() {
      const nodes = [
        [60, 75], [140, 35], [240, 62], [218, 162], [115, 168]
      ];
      const edges = [
        [0, 1], [1, 2], [2, 3], [3, 4], [4, 0],
        [1, 4], [2, 4], [0, 3]
      ];
      return `
        <svg viewBox="0 0 300 200" role="img" aria-label="5-vertex 8-edge undirected graph" class="diagram-svg">
          <g stroke="#334155" stroke-width="2">
            ${edges.map(([u, v]) => `<line x1="${nodes[u][0]}" y1="${nodes[u][1]}" x2="${nodes[v][0]}" y2="${nodes[v][1]}" />`).join('')}
          </g>
          ${nodes.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="#0f172a" />`).join('')}
        </svg>
      `.trim();
    }
  },

  pt3_d02_q017_iso: {
    title: 'Cặp đồ thị 8 đỉnh đều bậc 4 kiểm tra đẳng cấu (Đề 02 - Câu 17)',
    render() {
      const oct = (cx, cy, r) =>
        Array.from({ length: 8 }, (_, i) => {
          const ang = -Math.PI / 2 - Math.PI / 8 + (i * Math.PI) / 4;
          return [Math.round(cx + r * Math.cos(ang)), Math.round(cy + r * Math.sin(ang))];
        });
      const g1 = oct(110, 105, 72);
      const e1 = Array.from({ length: 8 }, (_, i) => [[i, (i + 1) % 8], [i, (i + 2) % 8]]).flat();
      const g2 = oct(330, 105, 72);
      const e2 = Array.from({ length: 8 }, (_, i) => [[i, (i + 1) % 8], [i, (i + 3) % 8]]).flat();
      return `
        <svg viewBox="0 0 440 210" role="img" aria-label="Two 4-regular 8-vertex graphs for isomorphism check" class="diagram-svg">
          <g stroke="#334155" stroke-width="1.8">
            ${e1.map(([u, v]) => `<line x1="${g1[u][0]}" y1="${g1[u][1]}" x2="${g1[v][0]}" y2="${g1[v][1]}" />`).join('')}
            ${e2.map(([u, v]) => `<line x1="${g2[u][0]}" y1="${g2[u][1]}" x2="${g2[v][0]}" y2="${g2[v][1]}" />`).join('')}
          </g>
          ${[...g1, ...g2].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#0f172a" />`).join('')}
        </svg>
      `.trim();
    }
  },

  pt3_d02_q019_paths: {
    title: 'Đồ thị 5 đỉnh a..e tìm số đường đi độ dài 3 (Đề 02 - Câu 19)',
    render() {
      const nodes = [
        [65, 42, 'a'], [215, 42, 'b'], [215, 178, 'c'], [65, 178, 'd'], [140, 110, 'e']
      ];
      const pos = Object.fromEntries(nodes.map(([x, y, lbl]) => [lbl, [x, y]]));
      const edges = [
        ['a', 'b'], ['b', 'c'], ['c', 'd'], ['d', 'a'],
        ['a', 'e'], ['b', 'e'], ['d', 'e']
      ];
      return `
        <svg viewBox="0 0 280 220" role="img" aria-label="Graph with vertices a, b, c, d, e for counting paths of length 3" class="diagram-svg">
          <g stroke="#334155" stroke-width="2">
            ${edges.map(([u, v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          ${nodes.map(([x, y, lbl]) => `
            <circle cx="${x}" cy="${y}" r="13" fill="#0056B3" stroke="#ffffff" stroke-width="2" />
            <text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">${lbl}</text>
          `).join('')}
        </svg>
      `.trim();
    }
  },

  pt3_d02_q020_scc: {
    title: 'Đồ thị có hướng 6 đỉnh tìm SCC chứa A (Đề 02 - Câu 20)',
    render(suffix = '0') {
      const markerId = `pt3-d02-q020-arrow-${String(suffix).replace(/[^a-zA-Z0-9_-]/g, '')}`;
      const pts = {
        T: [210, 28],
        UL: [65, 92],
        UR: [355, 92],
        BL: [65, 185],
        BR: [355, 185],
        A: [210, 138]
      };
      const arcs = [
        ['BL', 'UL'], ['UL', 'T'], ['T', 'UR'], ['UR', 'BR'],
        ['BL', 'BR'], ['BL', 'T'], ['BR', 'T'],
        ['UL', 'A'], ['BR', 'A'], ['A', 'BL'], ['A', 'UR']
      ];
      const shorten = (p1, p2) => {
        const dx = p2[0] - p1[0];
        const dy = p2[1] - p1[1];
        const len = Math.hypot(dx, dy) || 1;
        return [p1[0] + (dx * 7) / len, p1[1] + (dy * 7) / len, p2[0] - (dx * 11) / len, p2[1] - (dy * 11) / len];
      };
      return `
        <svg viewBox="0 0 420 210" role="img" aria-label="Directed graph with 6 vertices and labeled vertex A" class="diagram-svg">
          <defs>
            <marker id="${markerId}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155" />
            </marker>
          </defs>
          <g stroke="#334155" stroke-width="1.8" fill="none">
            ${arcs.map(([u, v]) => {
              const [x1, y1, x2, y2] = shorten(pts[u], pts[v]);
              return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#${markerId})" />`;
            }).join('')}
          </g>
          ${Object.entries(pts).map(([k, [x, y]]) => `
            <circle cx="${x}" cy="${y}" r="5.5" fill="${k === 'A' ? '#F37021' : '#0f172a'}" />
          `).join('')}
          <text x="210" y="118" font-family="Inter, sans-serif" font-size="14" font-weight="800" font-style="italic" fill="#0f172a" text-anchor="middle">A</text>
        </svg>
      `.trim();
    }
  },

  pt3_d02_q021_scc: {
    title: 'Đồ thị có hướng 6 đỉnh lưới 2x3 tìm SCC chứa A (Đề 02 - Câu 21)',
    render(suffix = '0') {
      const markerId = `pt3-d02-q021-arrow-${String(suffix).replace(/[^a-zA-Z0-9_-]/g, '')}`;
      const pts = {
        A: [65, 42], TM: [200, 42], TR: [335, 42],
        BL: [65, 168], BM: [200, 168], BR: [335, 168]
      };
      const arcs = [
        ['A', 'TM'], ['TM', 'TR'], ['A', 'BM'], ['BM', 'BL'],
        ['BL', 'A'], ['BM', 'TM'], ['BM', 'BR'], ['BR', 'TM'], ['BR', 'TR']
      ];
      const shorten = (p1, p2) => {
        const dx = p2[0] - p1[0], dy = p2[1] - p1[1];
        const len = Math.hypot(dx, dy) || 1;
        return [p1[0] + (dx * 7) / len, p1[1] + (dy * 7) / len, p2[0] - (dx * 11) / len, p2[1] - (dy * 11) / len];
      };
      return `
        <svg viewBox="0 0 400 205" role="img" aria-label="Directed graph 2x3 grid with vertex A" class="diagram-svg">
          <defs>
            <marker id="${markerId}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155" />
            </marker>
          </defs>
          <g stroke="#334155" stroke-width="1.8" fill="none">
            ${arcs.map(([u, v]) => {
              const [x1, y1, x2, y2] = shorten(pts[u], pts[v]);
              return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#${markerId})" />`;
            }).join('')}
          </g>
          ${Object.entries(pts).map(([k, [x, y]]) => `
            <circle cx="${x}" cy="${y}" r="5.5" fill="${k === 'A' ? '#F37021' : '#0f172a'}" />
          `).join('')}
          <text x="65" y="24" font-family="Inter, sans-serif" font-size="14" font-weight="800" font-style="italic" fill="#0f172a" text-anchor="middle">A</text>
        </svg>
      `.trim();
    }
  },

  pt3_d02_q024_cuts: {
    title: 'Đồ thị 8 đỉnh tìm đỉnh cắt và cạnh cầu (Đề 02 - Câu 24)',
    render() {
      const pts = [
        [60, 36], [160, 36], [60, 104], [160, 104],
        [250, 104], [60, 174], [160, 174], [250, 174]
      ];
      const edges = [[0, 1], [0, 6], [1, 2], [1, 7], [2, 5], [3, 4], [3, 6], [4, 7]];
      return `
        <svg viewBox="0 0 310 205" role="img" aria-label="8-vertex graph for cut vertices and cut edges" class="diagram-svg">
          <g stroke="#1e3a8a" stroke-width="2.2">
            ${edges.map(([u, v]) => `<line x1="${pts[u][0]}" y1="${pts[u][1]}" x2="${pts[v][0]}" y2="${pts[v][1]}" />`).join('')}
          </g>
          ${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="#dc2626" stroke="#0f172a" stroke-width="1.2" />`).join('')}
        </svg>
      `.trim();
    }
  },

  pt3_d02_q025_cutedges: {
    title: 'Hai đồ thị X và Y tìm tổng số cạnh cầu (Đề 02 - Câu 25)',
    render() {
      const pent = Array.from({ length: 5 }, (_, i) => {
        const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        return [Math.round(105 + 68 * Math.cos(ang)), Math.round(98 + 68 * Math.sin(ang))];
      });
      const eX = [[0, 2], [2, 4], [4, 1], [1, 3], [3, 0]];
      const yPts = [[265, 36], [355, 36], [310, 100], [265, 164], [355, 164]];
      const eY = [[0, 2], [2, 3], [3, 0], [1, 2], [2, 4], [4, 1]];
      return `
        <svg viewBox="0 0 420 205" role="img" aria-label="Graphs X and Y for counting total cut-edges" class="diagram-svg">
          <g stroke="#334155" stroke-width="1.8">
            ${eX.map(([u, v]) => `<line x1="${pent[u][0]}" y1="${pent[u][1]}" x2="${pent[v][0]}" y2="${pent[v][1]}" />`).join('')}
            ${eY.map(([u, v]) => `<line x1="${yPts[u][0]}" y1="${yPts[u][1]}" x2="${yPts[v][0]}" y2="${yPts[v][1]}" />`).join('')}
          </g>
          ${[...pent, ...yPts].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#0f172a" />`).join('')}
          <text x="105" y="192" font-family="Inter, sans-serif" font-size="14" font-weight="700" font-style="italic" fill="#0f172a" text-anchor="middle">X</text>
          <text x="310" y="192" font-family="Inter, sans-serif" font-size="14" font-weight="700" font-style="italic" fill="#0f172a" text-anchor="middle">Y</text>
        </svg>
      `.trim();
    }
  },

  pt3_d02_q027_scc: {
    title: 'Đồ thị có hướng 12 đỉnh đếm số SCC (Đề 02 - Câu 27)',
    render(suffix = '0') {
      const markerId = `pt3-d02-q027-arrow-${String(suffix).replace(/[^a-zA-Z0-9_-]/g, '')}`;
      const outer = Array.from({ length: 8 }, (_, i) => {
        const ang = -Math.PI / 2 - Math.PI / 8 + (i * Math.PI) / 4;
        return [Math.round(140 + 92 * Math.cos(ang)), Math.round(115 + 92 * Math.sin(ang))];
      });
      const inner = [
        [106, 81], [174, 81], [174, 149], [106, 149]
      ];
      const pts = [...outer, ...inner];
      const arcs = [
        [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0],
        [0, 8], [7, 8], [1, 9], [2, 9], [3, 10], [4, 10], [5, 11], [6, 11],
        [10, 8], [9, 11]
      ];
      const shorten = (p1, p2) => {
        const dx = p2[0] - p1[0], dy = p2[1] - p1[1];
        const len = Math.hypot(dx, dy) || 1;
        return [p1[0] + (dx * 5) / len, p1[1] + (dy * 5) / len, p2[0] - (dx * 9) / len, p2[1] - (dy * 9) / len];
      };
      return `
        <svg viewBox="0 0 280 230" role="img" aria-label="12-vertex directed graph for counting SCCs" class="diagram-svg">
          <defs>
            <marker id="${markerId}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155" />
            </marker>
          </defs>
          <g stroke="#334155" stroke-width="1.6" fill="none">
            ${arcs.map(([u, v]) => {
              const [x1, y1, x2, y2] = shorten(pts[u], pts[v]);
              return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#${markerId})" />`;
            }).join('')}
          </g>
          ${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#0f172a" />`).join('')}
        </svg>
      `.trim();
    }
  },

  pt3_d02_q031_euler: {
    title: 'Đồ thị 13 đỉnh kiểm tra đường đi/chu trình Euler (Đề 02 - Câu 31)',
    render() {
      const pts = [
        [35, 35], [225, 35], [225, 225], [35, 225],
        [80, 80], [180, 80], [180, 180], [80, 180],
        [130, 58], [202, 130], [130, 202], [58, 130],
        [130, 130]
      ];
      const edges = [
        [0, 1], [1, 2], [2, 3], [3, 0],
        [4, 5], [5, 6], [6, 7], [7, 4],
        [8, 9], [9, 10], [10, 11], [11, 8],
        [1, 5], [6, 12], [12, 11]
      ];
      return `
        <svg viewBox="0 0 260 260" role="img" aria-label="13-vertex graph for Euler path/circuit check" class="diagram-svg">
          <g stroke="#334155" stroke-width="1.8">
            ${edges.map(([u, v]) => `<line x1="${pts[u][0]}" y1="${pts[u][1]}" x2="${pts[v][0]}" y2="${pts[v][1]}" />`).join('')}
          </g>
          ${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="#ffffff" stroke="#334155" stroke-width="1.8" />`).join('')}
        </svg>
      `.trim();
    }
  },

  pt3_d02_q036_euler: {
    title: 'Đồ thị 10 đỉnh a..j tìm chu trình Euler (Đề 02 - Câu 36)',
    render() {
      const nodes = [
        [55, 34, 'a', [44, 24]], [225, 34, 'b', [214, 24]],
        [55, 92, 'c', [40, 96]], [135, 92, 'd', [135, 110]],
        [225, 92, 'e', [225, 110]], [305, 92, 'f', [320, 96]],
        [55, 156, 'g', [40, 160]], [135, 156, 'h', [149, 160]],
        [225, 156, 'i', [211, 160]], [305, 156, 'j', [320, 160]]
      ];
      const pos = Object.fromEntries(nodes.map(([x, y, lbl]) => [lbl, [x, y]]));
      const edges = [
        ['a', 'c'], ['a', 'd'], ['c', 'd'], ['c', 'g'], ['g', 'h'], ['h', 'd'],
        ['d', 'e'], ['b', 'e'], ['b', 'f'], ['e', 'f'], ['e', 'i'], ['i', 'j'], ['j', 'f']
      ];
      return `
        <svg viewBox="0 0 360 190" role="img" aria-label="10-vertex graph a through j for Euler circuit" class="diagram-svg">
          <g stroke="#334155" stroke-width="1.8" fill="none">
            ${edges.map(([u, v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
            <path d="M 55 92 Q 180 185 305 92" />
          </g>
          ${nodes.map(([x, y, lbl, [lx, ly]]) => `
            <circle cx="${x}" cy="${y}" r="5.5" fill="#ffffff" stroke="#334155" stroke-width="1.8" />
            <text x="${lx}" y="${ly}" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#0f172a" text-anchor="middle">${lbl}</text>
          `).join('')}
        </svg>
      `.trim();
    }
  },

  pt3_d02_q037_ham: {
    title: 'Đồ thị hai tam giác nối qua 1 cầu (Đề 02 - Câu 37)',
    render() {
      const pts = [[45, 35], [45, 135], [130, 85], [230, 85], [315, 35], [315, 135]];
      const edges = [[0, 1], [0, 2], [1, 2], [2, 3], [3, 4], [3, 5], [4, 5]];
      return `
        <svg viewBox="0 0 360 170" role="img" aria-label="Two triangles connected by a bridge for Hamilton path/circuit" class="diagram-svg">
          <g stroke="#b45309" stroke-width="2.2">
            ${edges.map(([u, v]) => `<line x1="${pts[u][0]}" y1="${pts[u][1]}" x2="${pts[v][0]}" y2="${pts[v][1]}" />`).join('')}
          </g>
          ${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="#1e3a8a" stroke="#0f172a" stroke-width="1.2" />`).join('')}
        </svg>
      `.trim();
    }
  },

  pt3_d02_q038_dijk: {
    title: 'Đồ thị có trọng số 7 đỉnh A..G (Đề 02 - Câu 38)',
    render() {
      const nodes = [
        [45, 95, 'A'], [175, 42, 'B'], [175, 168, 'C'],
        [295, 58, 'D'], [250, 108, 'E'], [295, 158, 'F'], [385, 108, 'G']
      ];
      const pos = Object.fromEntries(nodes.map(([x, y, lbl]) => [lbl, [x, y]]));
      const edges = [
        ['A', 'B', '8', 105, 58], ['A', 'C', '8', 105, 145], ['B', 'C', '6', 162, 105],
        ['B', 'D', '7', 235, 38], ['B', 'E', '5', 222, 68], ['C', 'E', '6', 220, 128],
        ['C', 'F', '5', 238, 175], ['D', 'E', '4', 268, 74], ['E', 'F', '3', 268, 140],
        ['D', 'F', '6', 308, 108], ['D', 'G', '8', 348, 72], ['F', 'G', '7', 348, 144]
      ];
      return `
        <svg viewBox="0 0 430 205" role="img" aria-label="Weighted graph A through G for shortest path" class="diagram-svg">
          <g stroke="#334155" stroke-width="2">
            ${edges.map(([u, v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          <g font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#0056B3">
            ${edges.map(([, , w, wx, wy]) => `<rect x="${wx - 8}" y="${wy - 8}" width="16" height="16" rx="3" fill="#ffffff" /><text x="${wx}" y="${wy}" text-anchor="middle" dominant-baseline="central">${w}</text>`).join('')}
          </g>
          ${nodes.map(([x, y, lbl]) => `
            <circle cx="${x}" cy="${y}" r="13" fill="#0056B3" stroke="#ffffff" stroke-width="2" />
            <text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="12.5" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">${lbl}</text>
          `).join('')}
        </svg>
      `.trim();
    }
  },

  pt3_d02_q039_dijk: {
    title: 'Đồ thị có trọng số 6 đỉnh A..Z với A-C=7 (Đề 02 - Câu 39)',
    render() {
      const nodes = [
        [55, 105, 'A'], [145, 40, 'B'], [145, 170, 'C'],
        [295, 40, 'D'], [295, 170, 'E'], [385, 105, 'Z']
      ];
      const edges = [
        [55, 105, 145, 40, '2', 90, 62],
        [55, 105, 145, 170, '7', 90, 148],
        [145, 40, 145, 170, '8', 132, 105],
        [145, 40, 295, 40, '7', 220, 26],
        [145, 40, 295, 170, '3', 212, 114],
        [145, 170, 295, 170, '3', 220, 185],
        [295, 40, 295, 170, '4', 308, 105],
        [295, 40, 385, 105, '2', 348, 62],
        [295, 170, 385, 105, '3', 348, 148]
      ];
      return `
        <svg viewBox="0 0 440 210" role="img" aria-label="Weighted graph A B C D E Z with edge AC=7" class="diagram-svg">
          <g stroke="#475569" stroke-width="2.2">
            ${edges.map(([x1, y1, x2, y2]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" />`).join('')}
          </g>
          <g font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700" fill="#0056B3">
            ${edges.map(([, , , , w, wx, wy]) => `<rect x="${wx - 9}" y="${wy - 9}" width="18" height="18" rx="4" fill="#ffffff" /><text x="${wx}" y="${wy}" text-anchor="middle" dominant-baseline="central">${w}</text>`).join('')}
          </g>
          ${nodes.map(([x, y, lbl]) => `
            <circle cx="${x}" cy="${y}" r="14" fill="#0056B3" stroke="#ffffff" stroke-width="2" />
            <text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">${lbl}</text>
          `).join('')}
        </svg>
      `.trim();
    }
  },

  pt3_d02_q040_dijk: {
    title: 'Đồ thị có trọng số 6 đỉnh a..z (Đề 02 - Câu 40)',
    render() {
      const nodes = [
        [50, 105, 'a'], [135, 42, 'b'], [135, 168, 'd'],
        [265, 42, 'c'], [265, 168, 'e'], [350, 105, 'z']
      ];
      const pos = Object.fromEntries(nodes.map(([x, y, lbl]) => [lbl, [x, y]]));
      const edges = [
        ['a', 'b', '3', 85, 64], ['a', 'd', '5', 85, 146], ['b', 'd', '1', 122, 105],
        ['b', 'c', '6', 200, 28], ['d', 'c', '1', 194, 96], ['d', 'e', '2', 200, 182],
        ['c', 'e', '2', 278, 105], ['c', 'z', '5', 315, 64], ['e', 'z', '2', 315, 146]
      ];
      return `
        <svg viewBox="0 0 400 210" role="img" aria-label="Weighted graph a b c d e z for Dijkstra" class="diagram-svg">
          <g stroke="#475569" stroke-width="2.2">
            ${edges.map(([u, v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          <g font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700" fill="#0056B3">
            ${edges.map(([, , w, wx, wy]) => `<rect x="${wx - 9}" y="${wy - 9}" width="18" height="18" rx="4" fill="#ffffff" /><text x="${wx}" y="${wy}" text-anchor="middle" dominant-baseline="central">${w}</text>`).join('')}
          </g>
          ${nodes.map(([x, y, lbl]) => `
            <circle cx="${x}" cy="${y}" r="14" fill="#0056B3" stroke="#ffffff" stroke-width="2" />
            <text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">${lbl}</text>
          `).join('')}
        </svg>
      `.trim();
    }
  },

  pt3_d02_q042_dijk: {
    title: 'Đồ thị có trọng số 6 đỉnh A..F (Đề 02 - Câu 42)',
    render() {
      const nodes = [
        [75, 175, 'A'], [175, 175, 'B'], [220, 95, 'C'],
        [165, 34, 'D'], [65, 78, 'E'], [138, 108, 'F']
      ];
      const pos = Object.fromEntries(nodes.map(([x, y, lbl]) => [lbl, [x, y]]));
      const edges = [
        ['A', 'B', '7', 125, 189], ['A', 'F', '9', 98, 146], ['A', 'E', '14', 52, 128],
        ['B', 'F', '8', 166, 142], ['B', 'C', '15', 214, 142], ['E', 'F', '2', 102, 82],
        ['F', 'C', '6', 180, 92], ['E', 'D', '9', 112, 46], ['C', 'D', '4', 202, 56]
      ];
      return `
        <svg viewBox="0 0 280 215" role="img" aria-label="Weighted graph A through F for Dijkstra" class="diagram-svg">
          <g stroke="#334155" stroke-width="2">
            ${edges.map(([u, v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          <g font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#0056B3">
            ${edges.map(([, , w, wx, wy]) => `<rect x="${wx - 9}" y="${wy - 8}" width="18" height="16" rx="3" fill="#ffffff" /><text x="${wx}" y="${wy}" text-anchor="middle" dominant-baseline="central">${w}</text>`).join('')}
          </g>
          ${nodes.map(([x, y, lbl]) => `
            <circle cx="${x}" cy="${y}" r="13" fill="#fef9c3" stroke="#0f172a" stroke-width="1.8" />
            <text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="12.5" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">${lbl}</text>
          `).join('')}
        </svg>
      `.trim();
    }
  },

  pt3_d02_q043_dijk: {
    title: 'Đồ thị có trọng số 7 đỉnh a..g (Đề 02 - Câu 43)',
    render() {
      const nodes = [
        [115, 36, 'a'], [42, 105, 'b'], [115, 175, 'c'],
        [205, 36, 'd'], [185, 105, 'e'], [215, 175, 'f'], [295, 36, 'g']
      ];
      const pos = Object.fromEntries(nodes.map(([x, y, lbl]) => [lbl, [x, y]]));
      const edges = [
        ['a', 'b', '4', 68, 62], ['a', 'c', '10', 102, 105], ['a', 'd', '2', 160, 23],
        ['b', 'c', '5', 68, 148], ['b', 'd', '8', 132, 74], ['c', 'f', '6', 165, 188],
        ['d', 'e', '7', 184, 72], ['d', 'g', '3', 250, 23], ['e', 'g', '2', 248, 76],
        ['e', 'f', '2', 190, 144], ['g', 'f', '7', 265, 114]
      ];
      return `
        <svg viewBox="0 0 340 210" role="img" aria-label="Weighted graph a through g for Dijkstra" class="diagram-svg">
          <g stroke="#334155" stroke-width="2">
            ${edges.map(([u, v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          <g font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#0056B3">
            ${edges.map(([, , w, wx, wy]) => `<rect x="${wx - 9}" y="${wy - 8}" width="18" height="16" rx="3" fill="#ffffff" /><text x="${wx}" y="${wy}" text-anchor="middle" dominant-baseline="central">${w}</text>`).join('')}
          </g>
          ${nodes.map(([x, y, lbl]) => `
            <circle cx="${x}" cy="${y}" r="12" fill="#0056B3" stroke="#ffffff" stroke-width="2" />
            <text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">${lbl}</text>
          `).join('')}
        </svg>
      `.trim();
    }
  },

  pt3_d02_q044_dijk: {
    title: 'Đồ thị có trọng số 6 đỉnh A..Z với B-D=5 (Đề 02 - Câu 44)',
    render() {
      const nodes = [
        [55, 105, 'A'], [145, 40, 'B'], [145, 170, 'C'],
        [295, 40, 'D'], [295, 170, 'E'], [385, 105, 'Z']
      ];
      const edges = [
        [55, 105, 145, 40, '2', 90, 62],
        [55, 105, 145, 170, '9', 90, 148],
        [145, 40, 145, 170, '8', 132, 105],
        [145, 40, 295, 40, '5', 220, 26],
        [145, 40, 295, 170, '3', 212, 114],
        [145, 170, 295, 170, '3', 220, 185],
        [295, 40, 295, 170, '4', 308, 105],
        [295, 40, 385, 105, '2', 348, 62],
        [295, 170, 385, 105, '3', 348, 148]
      ];
      return `
        <svg viewBox="0 0 440 210" role="img" aria-label="Weighted graph A B C D E Z with edge BD=5" class="diagram-svg">
          <g stroke="#475569" stroke-width="2.2">
            ${edges.map(([x1, y1, x2, y2]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" />`).join('')}
          </g>
          <g font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700" fill="#0056B3">
            ${edges.map(([, , , , w, wx, wy]) => `<rect x="${wx - 9}" y="${wy - 9}" width="18" height="18" rx="4" fill="#ffffff" /><text x="${wx}" y="${wy}" text-anchor="middle" dominant-baseline="central">${w}</text>`).join('')}
          </g>
          ${nodes.map(([x, y, lbl]) => `
            <circle cx="${x}" cy="${y}" r="14" fill="#0056B3" stroke="#ffffff" stroke-width="2" />
            <text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">${lbl}</text>
          `).join('')}
        </svg>
      `.trim();
    }
  },

  pt3_d02_q045_dijk: {
    title: 'Đồ thị có trọng số 6 đỉnh A..Z với A-C=3, B-D=4 (Đề 02 - Câu 45)',
    render() {
      const nodes = [
        [55, 105, 'A'], [145, 40, 'B'], [145, 170, 'C'],
        [295, 40, 'D'], [295, 170, 'E'], [385, 105, 'Z']
      ];
      const edges = [
        [55, 105, 145, 40, '2', 90, 62],
        [55, 105, 145, 170, '3', 90, 148],
        [145, 40, 145, 170, '3', 132, 105],
        [145, 40, 295, 40, '4', 220, 26],
        [145, 40, 295, 170, '3', 212, 114],
        [145, 170, 295, 170, '3', 220, 185],
        [295, 40, 295, 170, '2', 308, 105],
        [295, 40, 385, 105, '2', 348, 62],
        [295, 170, 385, 105, '3', 348, 148]
      ];
      return `
        <svg viewBox="0 0 440 210" role="img" aria-label="Weighted graph A B C D E Z with AC=3 and BD=4" class="diagram-svg">
          <g stroke="#475569" stroke-width="2.2">
            ${edges.map(([x1, y1, x2, y2]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" />`).join('')}
          </g>
          <g font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700" fill="#0056B3">
            ${edges.map(([, , , , w, wx, wy]) => `<rect x="${wx - 9}" y="${wy - 9}" width="18" height="18" rx="4" fill="#ffffff" /><text x="${wx}" y="${wy}" text-anchor="middle" dominant-baseline="central">${w}</text>`).join('')}
          </g>
          ${nodes.map(([x, y, lbl]) => `
            <circle cx="${x}" cy="${y}" r="14" fill="#0056B3" stroke="#ffffff" stroke-width="2" />
            <text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">${lbl}</text>
          `).join('')}
        </svg>
      `.trim();
    }
  },

  pt3_d02_q046_dijk: {
    title: 'Đồ thị có trọng số 7 đỉnh G..M (Đề 02 - Câu 46)',
    render() {
      const nodes = [
        [45, 36, 'G'], [135, 36, 'H'], [215, 36, 'I'],
        [215, 108, 'J'], [135, 108, 'K'], [135, 182, 'L'], [330, 182, 'M']
      ];
      const pos = Object.fromEntries(nodes.map(([x, y, lbl]) => [lbl, [x, y]]));
      const edges = [
        ['G', 'H', '1', 90, 23], ['G', 'K', '4', 82, 78], ['H', 'I', '8', 175, 23],
        ['H', 'K', '1', 122, 72], ['K', 'I', '1', 170, 68], ['I', 'J', '2', 228, 72],
        ['I', 'M', '3', 282, 105], ['K', 'J', '5', 175, 96], ['K', 'L', '3', 122, 145],
        ['L', 'J', '6', 180, 152], ['J', 'M', '3', 278, 138], ['L', 'M', '2', 232, 194]
      ];
      return `
        <svg viewBox="0 0 375 215" role="img" aria-label="Weighted graph G through M for shortest path" class="diagram-svg">
          <g stroke="#1e3a8a" stroke-width="2">
            ${edges.map(([u, v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          <g font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#0f172a">
            ${edges.map(([, , w, wx, wy]) => `<rect x="${wx - 8}" y="${wy - 8}" width="16" height="16" rx="3" fill="#ffffff" /><text x="${wx}" y="${wy}" text-anchor="middle" dominant-baseline="central">${w}</text>`).join('')}
          </g>
          ${nodes.map(([x, y, lbl]) => `
            <circle cx="${x}" cy="${y}" r="12" fill="#dc2626" stroke="#ffffff" stroke-width="1.8" />
            <text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">${lbl}</text>
          `).join('')}
        </svg>
      `.trim();
    }
  },

  pt3_d02_q050_trees: {
    title: 'Ba đồ thị (i), (ii), (iii) kiểm tra tính chất cây (Đề 02 - Câu 50)',
    render() {
      const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="#0f172a" />`;
      return `
        <svg viewBox="0 0 460 170" role="img" aria-label="Three graphs (i), (ii), (iii) for tree identification" class="diagram-svg">
          <g stroke="#334155" stroke-width="1.8" fill="none">
            <!-- (i) has triangle -->
            <line x1="60" y1="25" x2="115" y2="25" /><line x1="60" y1="25" x2="60" y2="75" />
            <line x1="60" y1="75" x2="115" y2="75" /><line x1="60" y1="75" x2="20" y2="128" />
            <line x1="60" y1="75" x2="60" y2="128" /><line x1="60" y1="75" x2="115" y2="128" />
            <line x1="60" y1="128" x2="115" y2="128" />
            <!-- (ii) disconnected -->
            <line x1="205" y1="25" x2="260" y2="25" /><line x1="205" y1="25" x2="205" y2="75" />
            <line x1="205" y1="75" x2="260" y2="75" /><line x1="205" y1="75" x2="165" y2="128" />
            <line x1="205" y1="75" x2="205" y2="128" /><line x1="260" y1="128" x2="305" y2="128" />
            <!-- (iii) parallel edges -->
            <line x1="365" y1="25" x2="420" y2="25" /><path d="M 365 25 Q 392 48 420 25" />
            <line x1="365" y1="25" x2="365" y2="75" /><line x1="365" y1="75" x2="420" y2="75" />
            <line x1="365" y1="75" x2="325" y2="128" /><line x1="365" y1="75" x2="365" y2="128" />
            <line x1="365" y1="75" x2="420" y2="128" />
          </g>
          ${[[60,25],[115,25],[60,75],[115,75],[20,128],[60,128],[115,128],
             [205,25],[260,25],[205,75],[260,75],[165,128],[205,128],[260,128],[305,128],
             [365,25],[420,25],[365,75],[420,75],[325,128],[365,128],[420,128]].map(([x,y]) => dot(x,y)).join('')}
          <text x="65" y="158" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#0f172a" text-anchor="middle">(i)</text>
          <text x="230" y="158" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#0f172a" text-anchor="middle">(ii)</text>
          <text x="375" y="158" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#0f172a" text-anchor="middle">(iii)</text>
        </svg>
      `.trim();
    }
  },

  pt3_d02_q051_tree: {
    title: 'Cây có gốc 13 đỉnh a..n (Đề 02 - Câu 51, 55, 57)',
    render() {
      const nodes = [
        [180, 24, 'a', [180, 12]],
        [105, 68, 'b', [92, 66]], [180, 82, 'd', [168, 86]], [255, 68, 'c', [268, 66]],
        [65, 118, 'e', [52, 118]], [105, 122, 'h', [94, 124]], [135, 122, 'g', [147, 124]],
        [225, 122, 'f', [213, 124]], [255, 122, 'l', [267, 124]], [290, 118, 'm', [303, 118]],
        [30, 178, 'i', [18, 182]], [65, 178, 'n', [53, 182]], [100, 178, 'k', [88, 182]]
      ];
      const pos = Object.fromEntries(nodes.map(([x, y, lbl]) => [lbl, [x, y]]));
      const links = [
        ['a', 'b'], ['a', 'd'], ['a', 'c'],
        ['b', 'e'], ['b', 'h'], ['b', 'g'],
        ['e', 'i'], ['e', 'n'], ['e', 'k'],
        ['c', 'f'], ['c', 'l'], ['c', 'm']
      ];
      return `
        <svg viewBox="0 0 330 205" role="img" aria-label="Rooted tree with 13 vertices a through n" class="diagram-svg">
          <g stroke="#334155" stroke-width="1.8">
            ${links.map(([u, v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          ${nodes.map(([x, y, lbl, [lx, ly]]) => `
            <circle cx="${x}" cy="${y}" r="4.5" fill="#0f172a" />
            <text x="${lx}" y="${ly}" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#0f172a" text-anchor="middle">${lbl}</text>
          `).join('')}
        </svg>
      `.trim();
    }
  },

  pt3_d02_q053_3ary: {
    title: 'Ba cây có gốc (i), (ii), (iii) kiểm tra full 3-ary (Đề 02 - Câu 53)',
    render() {
      const iNodes = [[100,26,'D'],[62,64,'A'],[100,64,'C'],[138,64,'E'],[40,104,'B'],[118,104,'F'],[158,104,'G']];
      const iPos = Object.fromEntries(iNodes.map(([x,y,l])=>[l,[x,y]]));
      const iLinks = [['D','A'],['D','C'],['D','E'],['A','B'],['E','F'],['E','G']];

      const iiRoot = [35, 200];
      const iiMid = [[115, 160], [115, 200], [115, 240]];
      const iiLeaves = [
        [195,146],[195,160],[195,174],
        [195,186],[195,200],[195,214],
        [195,226],[195,240],[195,254]
      ];

      const iiiNodes = [
        [330,26,'a'],[275,64,'b'],[330,64,'c'],[385,64,'d'],
        [240,102,'e'],[275,102,'f'],[310,102,'g'],[360,102,'h'],[410,102,'i'],
        [220,142,'j'],[255,142,'k'],[290,142,'l'],[325,142,'m'],[360,142,'n'],[395,142,'o'],[435,142,'p'],
        [375,182,'q'],[395,182,'r'],[415,182,'s']
      ];
      const iiiPos = Object.fromEntries(iiiNodes.map(([x,y,l])=>[l,[x,y]]));
      const iiiLinks = [
        ['a','b'],['a','c'],['a','d'],['b','e'],['b','f'],['b','g'],
        ['d','h'],['d','i'],['e','j'],['e','k'],['g','l'],['g','m'],
        ['h','n'],['i','o'],['i','p'],['o','q'],['o','r'],['o','s']
      ];
      return `
        <svg viewBox="0 0 460 270" role="img" aria-label="Three rooted trees (i), (ii), (iii) for full 3-ary check" class="diagram-svg">
          <!-- (i) -->
          <text x="16" y="64" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#0f172a">(i)</text>
          <g stroke="#334155" stroke-width="1.5">
            ${iLinks.map(([u,v])=>`<line x1="${iPos[u][0]}" y1="${iPos[u][1]}" x2="${iPos[v][0]}" y2="${iPos[v][1]}" />`).join('')}
          </g>
          ${iNodes.map(([x,y,l])=>`<circle cx="${x}" cy="${y}" r="11" fill="#ffffff" stroke="#334155" stroke-width="1.5" /><text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">${l}</text>`).join('')}

          <!-- (ii) -->
          <text x="16" y="200" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#0f172a">(ii)</text>
          <g stroke="#334155" stroke-width="1.4">
            ${iiMid.map(([mx,my])=>`<line x1="${iiRoot[0]}" y1="${iiRoot[1]}" x2="${mx}" y2="${my}" />`).join('')}
            ${iiLeaves.map(([lx,ly], idx)=>`<line x1="${iiMid[Math.floor(idx/3)][0]}" y1="${iiMid[Math.floor(idx/3)][1]}" x2="${lx}" y2="${ly}" />`).join('')}
          </g>
          <circle cx="${iiRoot[0]}" cy="${iiRoot[1]}" r="5" fill="#f472b6" />
          ${iiMid.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#3b82f6" />`).join('')}
          ${iiLeaves.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="#84cc16" />`).join('')}

          <!-- (iii) -->
          <text x="200" y="64" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#0f172a">(iii)</text>
          <g stroke="#334155" stroke-width="1.5">
            ${iiiLinks.map(([u,v])=>`<line x1="${iiiPos[u][0]}" y1="${iiiPos[u][1]}" x2="${iiiPos[v][0]}" y2="${iiiPos[v][1]}" />`).join('')}
          </g>
          ${iiiNodes.map(([x,y,l])=>`<circle cx="${x}" cy="${y}" r="3.5" fill="#0f172a" /><text x="${x}" y="${y-7}" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#0f172a" text-anchor="middle">${l}</text>`).join('')}
        </svg>
      `.trim();
    }
  },
  pt3_d02_q081_dfs: {
    render() {
      const pts = { A: [20, 40], B: [55, 16], C: [55, 64], D: [105, 16], E: [105, 64], Z: [140, 40] };
      const topEdges = [['A','B'],['A','C'],['B','D'],['B','E'],['C','E'],['D','E'],['D','Z'],['E','Z']];
      const cands = [
        { label: '(i)', dx: 20, dy: 96, edges: [['A','B'],['B','D'],['D','E'],['C','E'],['E','Z']] },
        { label: '(ii)', dx: 230, dy: 96, edges: [['A','B'],['A','C'],['B','D'],['D','E'],['D','Z']] },
        { label: '(iii)', dx: 20, dy: 196, edges: [['A','B'],['B','E'],['C','E'],['D','E'],['E','Z']] },
        { label: '(iv)', dx: 230, dy: 196, edges: [['A','B'],['A','C'],['B','D'],['C','E'],['D','Z']] }
      ];
      const drawGraph = (ox, oy, edges, lbl) => `
        ${lbl ? `<text x="${ox - 10}" y="${oy + 14}" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#0f172a">${lbl}</text>` : ''}
        <g stroke="#334155" stroke-width="1.5">
          ${edges.map(([u, v]) => `<line x1="${ox + pts[u][0]}" y1="${oy + pts[u][1]}" x2="${ox + pts[v][0]}" y2="${oy + pts[v][1]}" />`).join('')}
        </g>
        ${Object.entries(pts).map(([k, [x, y]]) => {
          const lx = k === 'A' ? -12 : k === 'Z' ? 12 : (k === 'C' ? -12 : 0);
          const ly = (k === 'B' || k === 'D') ? -9 : (k === 'E' ? 15 : 4);
          return `<circle cx="${ox + x}" cy="${oy + y}" r="4.2" fill="#ffffff" stroke="#0f172a" stroke-width="1.6" />
                  <text x="${ox + x + lx}" y="${oy + y + ly}" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#0f172a" text-anchor="middle">${k}</text>`;
        }).join('')}
      `;
      return `
        <svg viewBox="0 0 420 290" role="img" aria-label="Graph G and four candidate spanning trees (i)-(iv)" class="diagram-svg">
          ${drawGraph(130, 8, topEdges, '')}
          ${cands.map(c => drawGraph(c.dx, c.dy, c.edges, c.label)).join('')}
        </svg>
      `.trim();
    }
  },
  pt3_d02_q082_bfs: {
    render() {
      const pos = {
        a: [110, 32], b: [230, 32], c: [305, 92], d: [230, 170],
        e: [110, 170], f: [45, 138], g: [45, 76]
      };
      const edges = [
        ['g','a'],['g','d'],['f','a'],['f','b'],['f','d'],
        ['e','a'],['e','b'],['e','d'],['a','c'],['b','c'],['d','c']
      ];
      return `
        <svg viewBox="0 0 345 205" role="img" aria-label="Graph for BFS starting from g" class="diagram-svg">
          <g stroke="#334155" stroke-width="1.6">
            ${edges.map(([u, v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          ${Object.entries(pos).map(([k, [x, y]]) => {
            const dx = k === 'g' || k === 'f' ? -13 : k === 'c' ? 13 : 0;
            const dy = (k === 'a' || k === 'b') ? -10 : (k === 'd' || k === 'e') ? 16 : 4;
            return `<circle cx="${x}" cy="${y}" r="4.5" fill="#0f172a" />
                    <text x="${x + dx}" y="${y + dy}" font-family="Inter, sans-serif" font-size="12" font-weight="700" font-style="italic" fill="#0f172a" text-anchor="middle">${k}</text>`;
          }).join('')}
        </svg>
      `.trim();
    }
  },
  pt3_d02_q083_k16: {
    render() {
      // (i) 8-vertex zig-zag, (ii) a-b-c-e-f-g + c-d, (iii) K_{1,6} star
      const iPts = [[90,18],[90,58],[135,18],[135,58],[180,18],[180,58],[225,18],[225,58]];
      const iiPts = { a:[95,94], b:[145,94], c:[195,94], d:[225,120], e:[195,146], f:[145,146], g:[95,146] };
      const iiEdges = [['a','b'],['b','c'],['c','d'],['c','e'],['e','f'],['f','g']];
      const iiiRoot = [185, 176];
      const iiiLeaves = [75,119,163,207,251,295].map(x => [x, 224]);
      return `
        <svg viewBox="0 0 340 245" role="img" aria-label="Three candidate spanning trees for K1,6" class="diagram-svg">
          <text x="26" y="42" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#0f172a">(i)</text>
          <g stroke="#334155" stroke-width="1.6">
            ${iPts.slice(0, -1).map(([x,y], idx) => `<line x1="${x}" y1="${y}" x2="${iPts[idx+1][0]}" y2="${iPts[idx+1][1]}" />`).join('')}
          </g>
          ${iPts.map(([x,y]) => `<circle cx="${x}" cy="${y}" r="4.2" fill="#0f172a" />`).join('')}

          <text x="26" y="122" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#0f172a">(ii)</text>
          <g stroke="#334155" stroke-width="1.6">
            ${iiEdges.map(([u,v]) => `<line x1="${iiPts[u][0]}" y1="${iiPts[u][1]}" x2="${iiPts[v][0]}" y2="${iiPts[v][1]}" />`).join('')}
          </g>
          ${Object.entries(iiPts).map(([k,[x,y]]) => {
            const dy = (k==='a'||k==='b'||k==='c') ? -9 : (k==='d' ? 4 : 15);
            const dx = k==='d' ? 12 : 0;
            return `<circle cx="${x}" cy="${y}" r="4" fill="#0f172a" />
                    <text x="${x+dx}" y="${y+dy}" font-family="Inter, sans-serif" font-size="11" font-weight="700" font-style="italic" fill="#0f172a" text-anchor="middle">${k}</text>`;
          }).join('')}

          <text x="26" y="206" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#0f172a">(iii)</text>
          <g stroke="#334155" stroke-width="1.6">
            ${iiiLeaves.map(([x,y]) => `<line x1="${iiiRoot[0]}" y1="${iiiRoot[1]}" x2="${x}" y2="${y}" />`).join('')}
          </g>
          <circle cx="${iiiRoot[0]}" cy="${iiiRoot[1]}" r="4.5" fill="#0f172a" />
          ${iiiLeaves.map(([x,y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#0f172a" />`).join('')}
        </svg>
      `.trim();
    }
  },
  pt3_d02_q084_span: {
    render() {
      const pos = { A: [58, 60], B: [155, 32], C: [40, 152], D: [135, 108], E: [230, 92], F: [195, 146] };
      const edges = [['A','B'],['A','C'],['A','D'],['B','C'],['B','E'],['D','E'],['D','F']];
      return `
        <svg viewBox="0 0 270 180" role="img" aria-label="6-vertex graph with 7 edges" class="diagram-svg">
          <g stroke="#334155" stroke-width="1.6">
            ${edges.map(([u,v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          ${Object.entries(pos).map(([k,[x,y]]) => `<circle cx="${x}" cy="${y}" r="13" fill="#dbeafe" stroke="#1e293b" stroke-width="1.6" />
            <text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">${k}</text>`).join('')}
        </svg>
      `.trim();
    }
  },
  pt3_d02_q085_noniso: {
    render() {
      const pos = { a:[50,42], b:[120,42], c:[50,112], d:[120,112], e:[190,112], f:[190,42], g:[260,42], h:[260,112] };
      const edges = [['a','b'],['b','d'],['d','c'],['c','a'],['d','e'],['e','f'],['f','g'],['g','h'],['h','e']];
      return `
        <svg viewBox="0 0 310 150" role="img" aria-label="Two 4-cycles joined by a bridge d-e" class="diagram-svg">
          <g stroke="#334155" stroke-width="1.7">
            ${edges.map(([u,v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          ${Object.entries(pos).map(([k,[x,y]]) => {
            const dy = (k==='a'||k==='b'||k==='f'||k==='g') ? -11 : 17;
            return `<circle cx="${x}" cy="${y}" r="4.2" fill="#0f172a" />
                    <text x="${x}" y="${y+dy}" font-family="Inter, sans-serif" font-size="12" font-weight="700" font-style="italic" fill="#0f172a" text-anchor="middle">${k}</text>`;
          }).join('')}
        </svg>
      `.trim();
    }
  },
  pt3_d02_q086_dfs: {
    render() {
      const pos = { a:[44,44], b:[44,124], c:[104,84], d:[128,44], e:[128,124], f:[204,44], g:[204,124], h:[284,124] };
      const edges = [['a','b'],['a','c'],['a','d'],['b','c'],['c','e'],['d','f'],['d','g'],['e','f'],['e','g'],['f','g'],['g','h']];
      return `
        <svg viewBox="0 0 328 168" role="img" aria-label="Graph G for alphabetical DFS starting at a" class="diagram-svg">
          <g stroke="#334155" stroke-width="1.7">
            ${edges.map(([u,v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          ${Object.entries(pos).map(([k,[x,y]]) => `<circle cx="${x}" cy="${y}" r="14" fill="#ffffff" stroke="#0f172a" stroke-width="1.8" />
            <text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="13" font-weight="700" font-style="italic" fill="#0f172a" text-anchor="middle" dominant-baseline="central">${k}</text>`).join('')}
        </svg>
      `.trim();
    }
  },
  pt3_d02_q089_prim: {
    render() {
      const pos = { A:[42,90], B:[125,35], C:[125,145], D:[235,35], E:[235,145], Z:[312,90] };
      const edges = [
        ['A','B',2,-8,-8],['A','C',6,-8,12],['B','C',2,-12,0],['B','D',4,0,-10],
        ['B','E',3,-10,8],['C','E',1,0,16],['D','E',4,-12,0],['D','Z',2,10,-8],['E','Z',3,10,12]
      ];
      return `
        <svg viewBox="0 0 355 180" role="img" aria-label="Weighted graph for Prim algorithm" class="diagram-svg">
          <g stroke="#334155" stroke-width="1.6">
            ${edges.map(([u,v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          ${edges.map(([u,v,w,ox,oy]) => {
            const mx = (pos[u][0]+pos[v][0])/2 + ox;
            const my = (pos[u][1]+pos[v][1])/2 + oy;
            return `<text x="${mx}" y="${my}" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#1e293b" text-anchor="middle">${w}</text>`;
          }).join('')}
          ${Object.entries(pos).map(([k,[x,y]]) => {
            const lx = k==='A' ? -15 : k==='Z' ? 15 : 0;
            const ly = (k==='B'||k==='D') ? -12 : (k==='C'||k==='E') ? 19 : 4;
            return `<circle cx="${x}" cy="${y}" r="5.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.8" />
                    <text x="${x+lx}" y="${y+ly}" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">${k}</text>`;
          }).join('')}
        </svg>
      `.trim();
    }
  },
  pt3_d02_q090_mst: {
    render() {
      const pos = {
        a:[44,36], b:[124,36], c:[204,36], d:[284,36],
        e:[44,108], f:[124,108], g:[204,108], h:[284,108],
        i:[44,180], j:[124,180]
      };
      const edges = [
        ['a','b',2,0,-8],['b','c',3,0,-8],['c','d',1,0,-8],
        ['a','e',3,-11,4],['b','f',1,-10,4],['c','g',2,-10,4],['d','h',5,11,4],
        ['e','f',4,0,-8],['f','g',3,0,-8],['g','h',3,0,-8],
        ['e','i',4,-11,4],['f','j',2,-10,4],['i','j',3,0,-8]
      ];
      return `
        <svg viewBox="0 0 328 210" role="img" aria-label="Weighted 10-vertex grid graph for MST" class="diagram-svg">
          <g stroke="#334155" stroke-width="1.6">
            ${edges.map(([u,v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          ${edges.map(([u,v,w,ox,oy]) => {
            const mx = (pos[u][0]+pos[v][0])/2 + ox;
            const my = (pos[u][1]+pos[v][1])/2 + oy;
            return `<text x="${mx}" y="${my}" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#1e293b" text-anchor="middle">${w}</text>`;
          }).join('')}
          ${Object.entries(pos).map(([k,[x,y]]) => {
            const dx = (k==='e'||k==='i') ? -12 : (k==='h'||k==='j') ? 12 : 0;
            const dy = (k==='a'||k==='b'||k==='c'||k==='d') ? -11 : (k==='e'||k==='f'||k==='g'||k==='h') ? -9 : 16;
            return `<circle cx="${x}" cy="${y}" r="4.2" fill="#0f172a" />
                    <text x="${x+dx}" y="${y+dy}" font-family="Inter, sans-serif" font-size="12" font-weight="700" font-style="italic" fill="#0f172a" text-anchor="middle">${k}</text>`;
          }).join('')}
        </svg>
      `.trim();
    }
  },
  pt3_d02_q091_kruskal: {
    render() {
      const pos = { A:[52,44], B:[145,44], C:[238,44], D:[52,134], E:[145,134], F:[238,134] };
      const edges = [
        ['A','B',1,0,-9],['B','C',6,0,-9],['A','D',3,-12,4],['B','D',5,-10,-5],
        ['B','E',1,-10,4],['C','E',5,10,8],['C','F',2,12,4],['D','E',1,0,16],['E','F',4,0,16]
      ];
      return `
        <svg viewBox="0 0 290 180" role="img" aria-label="Weighted graph for Kruskal algorithm" class="diagram-svg">
          <g stroke="#334155" stroke-width="1.6">
            ${edges.map(([u,v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          ${edges.map(([u,v,w,ox,oy]) => `<text x="${(pos[u][0]+pos[v][0])/2+ox}" y="${(pos[u][1]+pos[v][1])/2+oy}" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#1e293b" text-anchor="middle">${w}</text>`).join('')}
          ${Object.entries(pos).map(([k,[x,y]]) => `<circle cx="${x}" cy="${y}" r="15" fill="#ffffff" stroke="#0f172a" stroke-width="1.8" />
            <text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">${k}</text>`).join('')}
        </svg>
      `.trim();
    }
  },
  pt3_d02_q092_mst: {
    render() {
      const pos = { a:[44,44], b:[124,44], d:[44,144], c:[124,144], h:[204,44], e:[204,144], g:[294,44], f:[294,144] };
      const edges = [
        ['a','b',6,0,-8],['a','d',2,-12,4],['b','d',9,-10,-6],['b','c',12,-13,4],
        ['c','d',5,0,15],['c','e',1,0,15],['c','h',3,-10,-6],['e','h',8,-10,4],
        ['e','f',11,0,15],['f','h',4,10,-4],['g','h',10,0,-8],['f','g',7,12,4]
      ];
      return `
        <svg viewBox="0 0 340 185" role="img" aria-label="8-vertex weighted graph for MST" class="diagram-svg">
          <g stroke="#334155" stroke-width="1.6">
            ${edges.map(([u,v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          ${edges.map(([u,v,w,ox,oy]) => `<text x="${(pos[u][0]+pos[v][0])/2+ox}" y="${(pos[u][1]+pos[v][1])/2+oy}" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#1e293b" text-anchor="middle">${w}</text>`).join('')}
          ${Object.entries(pos).map(([k,[x,y]]) => {
            const dy = (k==='a'||k==='b'||k==='h'||k==='g') ? -11 : 17;
            return `<circle cx="${x}" cy="${y}" r="4.2" fill="#0f172a" />
                    <text x="${x}" y="${y+dy}" font-family="Inter, sans-serif" font-size="12" font-weight="700" font-style="italic" fill="#0f172a" text-anchor="middle">${k}</text>`;
          }).join('')}
        </svg>
      `.trim();
    }
  },
  pt3_d02_q093_mst: {
    render() {
      const pos = { A:[42,90], B:[125,35], C:[125,145], D:[235,35], E:[235,145], Z:[312,90] };
      const edges = [
        ['A','B',2,-8,-8],['A','C',6,-8,12],['B','C',2,-12,0],['B','D',3,0,-10],
        ['B','E',3,-10,8],['C','E',4,0,16],['D','E',4,-12,0],['D','Z',2,10,-8],['E','Z',3,10,12]
      ];
      return `
        <svg viewBox="0 0 355 180" role="img" aria-label="Weighted graph for MST total weight" class="diagram-svg">
          <g stroke="#334155" stroke-width="1.6">
            ${edges.map(([u,v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          ${edges.map(([u,v,w,ox,oy]) => `<text x="${(pos[u][0]+pos[v][0])/2+ox}" y="${(pos[u][1]+pos[v][1])/2+oy}" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#1e293b" text-anchor="middle">${w}</text>`).join('')}
          ${Object.entries(pos).map(([k,[x,y]]) => {
            const lx = k==='A' ? -15 : k==='Z' ? 15 : 0;
            const ly = (k==='B'||k==='D') ? -12 : (k==='C'||k==='E') ? 19 : 4;
            return `<circle cx="${x}" cy="${y}" r="5.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.8" />
                    <text x="${x+lx}" y="${y+ly}" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">${k}</text>`;
          }).join('')}
        </svg>
      `.trim();
    }
  },
  pt3_d02_q094_mst: {
    render() {
      const pos = {
        A:[92,42], B:[204,26], C:[258,72], D:[204,194], E:[112,202],
        F:[44,98], G:[158,64], H:[210,114], I:[110,136]
      };
      const edges = [
        ['A','F',1,-12,-6],['A','G',2,4,-10],['F','I',2,-10,10],['G','I',1,10,4],
        ['B','G',3,-8,-8],['B','C',1,10,-8],['C','H',2,10,10],['G','H',3,10,-6],
        ['H','I',4,0,-8],['E','I',3,-12,4],['D','H',2,12,4],['D','E',4,0,16]
      ];
      return `
        <svg viewBox="0 0 300 230" role="img" aria-label="9-vertex weighted graph for MST" class="diagram-svg">
          <g stroke="#334155" stroke-width="1.6">
            ${edges.map(([u,v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          ${edges.map(([u,v,w,ox,oy]) => `<text x="${(pos[u][0]+pos[v][0])/2+ox}" y="${(pos[u][1]+pos[v][1])/2+oy}" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#1e293b" text-anchor="middle">${w}</text>`).join('')}
          ${Object.entries(pos).map(([k,[x,y]]) => {
            const dx = k==='F' ? -13 : k==='C' ? 13 : 0;
            const dy = (k==='A'||k==='B') ? -11 : (k==='E'||k==='D') ? 16 : -10;
            return `<circle cx="${x}" cy="${y}" r="4.2" fill="#2563eb" />
                    <text x="${x+dx}" y="${y+dy}" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#1e3a8a" text-anchor="middle">${k}</text>`;
          }).join('')}
        </svg>
      `.trim();
    }
  },
  pt3_d02_q095_prim: {
    render() {
      const pos = { a:[52,32], b:[142,32], c:[232,32], d:[52,112], e:[142,112], f:[232,112], g:[52,192], h:[142,192], i:[232,192] };
      const edges = [
        ['a','b',5,0,-8],['b','c',4,0,-8],['a','d',2,-12,4],['b','d',3,-10,-6],
        ['b','e',5,-10,4],['b','f',6,10,-6],['c','f',3,12,4],['d','e',7,0,-8],
        ['e','f',1,0,-8],['d','g',6,-12,4],['d','h',8,-10,10],['e','h',3,-10,4],
        ['f','h',4,10,10],['f','i',4,12,4],['g','h',4,0,16],['h','i',2,0,16]
      ];
      return `
        <svg viewBox="0 0 284 225" role="img" aria-label="3x3 weighted grid for Prim reverse tie-breaking" class="diagram-svg">
          <g stroke="#334155" stroke-width="1.6">
            ${edges.map(([u,v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          ${edges.map(([u,v,w,ox,oy]) => `<text x="${(pos[u][0]+pos[v][0])/2+ox}" y="${(pos[u][1]+pos[v][1])/2+oy}" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#1e293b" text-anchor="middle">${w}</text>`).join('')}
          ${Object.entries(pos).map(([k,[x,y]]) => {
            const dx = (k==='d'||k==='g') ? -13 : (k==='c'||k==='f'||k==='i') ? 13 : 0;
            const dy = (k==='a'||k==='b'||k==='c') ? -11 : (k==='g'||k==='h'||k==='i') ? 17 : -10;
            return `<circle cx="${x}" cy="${y}" r="4.2" fill="#0f172a" />
                    <text x="${x+dx}" y="${y+dy}" font-family="Inter, sans-serif" font-size="12" font-weight="700" font-style="italic" fill="#0f172a" text-anchor="middle">${k}</text>`;
          }).join('')}
        </svg>
      `.trim();
    }
  },
  pt3_d02_q096_kruskal: {
    render() {
      const pos = { A:[52,30], B:[192,30], G:[122,74], D:[58,120], C:[198,126], E:[58,214], F:[196,214] };
      const edges = [
        ['A','B',1,0,-9],['A','D',1,-12,4],['A','G',3,-8,10],['B','G',2,-8,-6],
        ['B','C',3,12,4],['D','G',2,-8,-6],['C','G',1,10,-4],['C','D',2,0,-8],
        ['D','E',3,-12,4],['C','E',1,-10,-6],['C','F',2,12,4],['E','F',2,0,16]
      ];
      return `
        <svg viewBox="0 0 250 245" role="img" aria-label="7-vertex weighted graph for Kruskal sequence check" class="diagram-svg">
          <g stroke="#334155" stroke-width="1.6">
            ${edges.map(([u,v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          ${edges.map(([u,v,w,ox,oy]) => `<text x="${(pos[u][0]+pos[v][0])/2+ox}" y="${(pos[u][1]+pos[v][1])/2+oy}" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#1e293b" text-anchor="middle">${w}</text>`).join('')}
          ${Object.entries(pos).map(([k,[x,y]]) => {
            const dx = (k==='D'||k==='E') ? -13 : (k==='C'||k==='F') ? 13 : 0;
            const dy = (k==='A'||k==='B'||k==='G') ? -10 : 4;
            return `<circle cx="${x}" cy="${y}" r="4.2" fill="#2563eb" />
                    <text x="${x+dx}" y="${y+dy}" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#1e3a8a" text-anchor="middle">${k}</text>`;
          }).join('')}
        </svg>
      `.trim();
    }
  },
  pt3_d02_q097_prim: {
    render() {
      const pos = { A:[42,90], B:[125,35], C:[125,145], D:[235,35], E:[235,145], Z:[312,90] };
      const edges = [
        ['A','B',2,-8,-8],['A','C',6,-8,12],['B','C',2,-12,0],['B','D',3,0,-10],
        ['B','E',3,-10,8],['C','E',1,0,16],['D','E',4,-12,0],['D','Z',2,10,-8],['E','Z',4,10,12]
      ];
      return `
        <svg viewBox="0 0 355 180" role="img" aria-label="Weighted graph with BD=3 and EZ=4 for Prim" class="diagram-svg">
          <g stroke="#334155" stroke-width="1.6">
            ${edges.map(([u,v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          ${edges.map(([u,v,w,ox,oy]) => `<text x="${(pos[u][0]+pos[v][0])/2+ox}" y="${(pos[u][1]+pos[v][1])/2+oy}" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#1e293b" text-anchor="middle">${w}</text>`).join('')}
          ${Object.entries(pos).map(([k,[x,y]]) => {
            const lx = k==='A' ? -15 : k==='Z' ? 15 : 0;
            const ly = (k==='B'||k==='D') ? -12 : (k==='C'||k==='E') ? 19 : 4;
            return `<circle cx="${x}" cy="${y}" r="5.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.8" />
                    <text x="${x+lx}" y="${y+ly}" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">${k}</text>`;
          }).join('')}
        </svg>
      `.trim();
    }
  },
  pt3_d02_q098_bip: {
    render() {
      const g2Pts = [[115,40],[170,40],[115,92],[170,92]];
      const g2Edges = [[0,1],[1,3],[3,2],[2,0],[0,3]];
      const g3Pts = [[240,46],[320,46],[252,100],[306,100],[284,18]];
      const g3Edges = [[0,1],[1,3],[3,2],[0,3],[2,4]];
      return `
        <svg viewBox="0 0 360 135" role="img" aria-label="Three graphs (Graph 1: C6, Graph 2, Graph 3) for bipartite check" class="diagram-svg">
          <text x="52" y="72" font-family="Inter, sans-serif" font-size="22" font-weight="700" fill="#0f172a" text-anchor="middle">C₆</text>
          <text x="52" y="122" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">Graph 1</text>

          <g stroke="#334155" stroke-width="1.5">
            ${g2Edges.map(([u,v]) => `<line x1="${g2Pts[u][0]}" y1="${g2Pts[u][1]}" x2="${g2Pts[v][0]}" y2="${g2Pts[v][1]}" />`).join('')}
          </g>
          ${g2Pts.map(([x,y]) => `<circle cx="${x}" cy="${y}" r="3.8" fill="#ffffff" stroke="#0f172a" stroke-width="1.6" />`).join('')}
          <text x="142" y="122" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">Graph 2</text>

          <g stroke="#334155" stroke-width="1.5">
            ${g3Edges.map(([u,v]) => `<line x1="${g3Pts[u][0]}" y1="${g3Pts[u][1]}" x2="${g3Pts[v][0]}" y2="${g3Pts[v][1]}" />`).join('')}
          </g>
          ${g3Pts.map(([x,y]) => `<circle cx="${x}" cy="${y}" r="3.8" fill="#ffffff" stroke="#0f172a" stroke-width="1.6" />`).join('')}
          <text x="280" y="122" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">Graph 3</text>
        </svg>
      `.trim();
    }
  },
  pt3_d02_q101_cc: {
    render() {
      // Component 1 (8 vertices): outer square (0..3) + inner square (4..7) joined by (1,5)
      const c1 = [[36,24],[216,24],[216,204],[36,204],[78,66],[174,66],[174,162],[78,162]];
      const c1Edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[1,5]];
      // Component 2 (5 vertices): diamond (0..3) + center (4) joined to left vertex (3)
      const c2 = [[126,44],[196,114],[126,184],[56,114],[126,114]];
      const c2Edges = [[0,1],[1,2],[2,3],[3,0],[3,4]];
      return `
        <svg viewBox="0 0 252 228" role="img" aria-label="Graph with 2 connected components (overlapping edges without vertex at crossings)" class="diagram-svg">
          <g stroke="#334155" stroke-width="1.6">
            ${c1Edges.map(([u,v]) => `<line x1="${c1[u][0]}" y1="${c1[u][1]}" x2="${c1[v][0]}" y2="${c1[v][1]}" />`).join('')}
            ${c2Edges.map(([u,v]) => `<line x1="${c2[u][0]}" y1="${c2[u][1]}" x2="${c2[v][0]}" y2="${c2[v][1]}" />`).join('')}
          </g>
          ${[...c1, ...c2].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.8" />`).join('')}
        </svg>
      `.trim();
    }
  },
  pt3_d02_q103_dijk: {
    render() {
      const pos = { A:[36,88], B:[102,32], C:[188,32], D:[188,144], E:[102,144], F:[254,88] };
      const edges = [
        ['A','B',2,-10,-8],['A','E',1,-10,12],['B','E',1,-11,4],['B','C',3,0,-9],
        ['C','E',3,-8,-6],['C','D',4,11,4],['D','E',5,0,15],['C','F',2,10,-8],['D','F',1,10,12]
      ];
      return `
        <svg viewBox="0 0 292 178" role="img" aria-label="Weighted graph for shortest path from A to F" class="diagram-svg">
          <g stroke="#1e293b" stroke-width="1.7">
            ${edges.map(([u,v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          ${edges.map(([u,v,w,ox,oy]) => `<text x="${(pos[u][0]+pos[v][0])/2+ox}" y="${(pos[u][1]+pos[v][1])/2+oy}" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">${w}</text>`).join('')}
          ${Object.entries(pos).map(([k,[x,y]]) => {
            const dx = k==='A' ? -13 : k==='F' ? 13 : 0;
            const dy = (k==='B'||k==='C') ? -11 : (k==='E'||k==='D') ? 16 : 4;
            return `<circle cx="${x}" cy="${y}" r="4.2" fill="#dc2626" />
                    <text x="${x+dx}" y="${y+dy}" font-family="Inter, sans-serif" font-size="12" font-weight="700" font-style="italic" fill="#0f172a" text-anchor="middle">${k}</text>`;
          }).join('')}
        </svg>
      `.trim();
    }
  },
  pt3_d02_q104_dijk: {
    render() {
      const pos = { a:[36,88], b:[104,32], c:[104,144], d:[204,32], e:[204,144], z:[266,88] };
      const edges = [
        ['a','b',3,-10,-8],['a','c',7,-10,12],['b','c',2,-11,4],['b','d',6,0,-9],
        ['c','d',1,-9,-6],['c','e',6,0,15],['d','e',2,11,4],['d','z',8,10,-8],['e','z',5,10,12]
      ];
      return `
        <svg viewBox="0 0 302 178" role="img" aria-label="Weighted graph for shortest path from a to z" class="diagram-svg">
          <g stroke="#1e293b" stroke-width="1.7">
            ${edges.map(([u,v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          ${edges.map(([u,v,w,ox,oy]) => `<text x="${(pos[u][0]+pos[v][0])/2+ox}" y="${(pos[u][1]+pos[v][1])/2+oy}" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">${w}</text>`).join('')}
          ${Object.entries(pos).map(([k,[x,y]]) => {
            const dx = k==='a' ? -13 : k==='z' ? 13 : 0;
            const dy = (k==='b'||k==='d') ? -11 : (k==='c'||k==='e') ? 16 : 4;
            return `<circle cx="${x}" cy="${y}" r="4.2" fill="#0f172a" />
                    <text x="${x+dx}" y="${y+dy}" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">${k}</text>`;
          }).join('')}
        </svg>
      `.trim();
    }
  },
  pt3_d02_q105_dijk: {
    render() {
      const pos = { A:[36,80], B:[144,32], C:[144,168], D:[244,50], E:[192,98], F:[242,138], G:[312,102] };
      const edges = [
        ['A','B',8,-6,-10],['A','C',8,-10,12],['B','C',6,-12,4],['B','D',7,2,-10],
        ['B','E',5,10,-4],['C','E',6,-8,-4],['C','F',5,4,14],['D','E',4,-8,-8],
        ['D','F',6,11,4],['E','F',3,-10,12],['D','G',8,10,-8],['F','G',7,10,12]
      ];
      return `
        <svg viewBox="0 0 348 196" role="img" aria-label="Weighted graph for counting shortest paths from B to G" class="diagram-svg">
          <g stroke="#1e293b" stroke-width="1.7">
            ${edges.map(([u,v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          ${edges.map(([u,v,w,ox,oy]) => `<text x="${(pos[u][0]+pos[v][0])/2+ox}" y="${(pos[u][1]+pos[v][1])/2+oy}" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">${w}</text>`).join('')}
          ${Object.entries(pos).map(([k,[x,y]]) => {
            const dx = k==='A' ? -13 : k==='G' ? 13 : (k==='E' ? 12 : 0);
            const dy = (k==='B'||k==='D') ? -11 : (k==='C'||k==='F') ? 16 : 4;
            return `<circle cx="${x}" cy="${y}" r="4.2" fill="#0f172a" />
                    <text x="${x+dx}" y="${y+dy}" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">${k}</text>`;
          }).join('')}
        </svg>
      `.trim();
    }
  },
  pt3_d02_q107_trees: {
    render() {
      const pts = [[54,24],[104,24],[54,64],[104,64],[14,104],[54,104],[104,104]];
      const iEdges = [[0,1],[0,2],[2,3],[2,4],[2,5],[2,6]];
      const iiiEdges = [[0,1],[0,2],[2,3],[2,4],[2,5]];
      const drawPanel = (ox, edges, extra, lbl) => `
        <rect x="${ox}" y="10" width="118" height="110" rx="6" fill="#e0f2fe" stroke="#bae6fd" stroke-width="1" />
        <g stroke="#0f172a" stroke-width="1.5" fill="none">
          ${edges.map(([u,v]) => `<line x1="${ox+pts[u][0]}" y1="${pts[u][1]}" x2="${ox+pts[v][0]}" y2="${pts[v][1]}" />`).join('')}
          ${extra}
        </g>
        ${pts.map(([x,y]) => `<circle cx="${ox+x}" cy="${y}" r="3.4" fill="#0f172a" />`).join('')}
        <text x="${ox+59}" y="138" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">${lbl}</text>
      `;
      return `
        <svg viewBox="0 0 396 150" role="img" aria-label="Three graphs (i), (ii), (iii) to identify trees" class="diagram-svg">
          ${drawPanel(10, iEdges, '', '(i)')}
          ${drawPanel(139, iEdges, `<path d="M ${139+54} 24 Q ${139+79} 38 ${139+104} 24" />`, '(ii)')}
          ${drawPanel(268, iiiEdges, `<line x1="${268+84}" y1="104" x2="${268+104}" y2="104" /><circle cx="${268+84}" cy="104" r="3.4" fill="#0f172a" />`, '(iii)')}
        </svg>
      `.trim();
    }
  },
  pt3_d02_q110_prefix: {
    render() {
      const pos = {
        root:[140,18], L:[84,56], R:[196,56],
        e:[42,96], midL:[116,96], r:[162,96], midR:[228,96],
        f:[88,136], n:[142,136], s:[202,136], u:[254,136]
      };
      const edges = [
        ['root','L','0',-10,-4],['root','R','1',10,-4],
        ['L','e','0',-10,-4],['L','midL','1',10,-4],
        ['midL','f','0',-10,-4],['midL','n','1',10,-4],
        ['R','r','0',-10,-4],['R','midR','1',10,-4],
        ['midR','s','0',-10,-4],['midR','u','1',10,-4]
      ];
      const leaves = ['e','f','n','r','s','u'];
      return `
        <svg viewBox="0 0 288 164" role="img" aria-label="Prefix code binary tree for e, f, n, r, s, u" class="diagram-svg">
          <g stroke="#334155" stroke-width="1.5">
            ${edges.map(([u,v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          ${edges.map(([u,v,b,ox,oy]) => `<text x="${(pos[u][0]+pos[v][0])/2+ox}" y="${(pos[u][1]+pos[v][1])/2+oy}" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#1e293b" text-anchor="middle">${b}</text>`).join('')}
          ${leaves.map(k => `<text x="${pos[k][0]}" y="${pos[k][1]+15}" font-family="Inter, sans-serif" font-size="12.5" font-weight="700" fill="#0f172a" text-anchor="middle">${k}</text>`).join('')}
        </svg>
      `.trim();
    }
  },
  pt3_d02_q115_inorder: {
    render() {
      const pos = { a:[105,22], c:[60,62], m:[165,62], e:[24,106], h:[90,106], n:[140,106], t:[200,106], s:[174,148], y:[226,148] };
      const edges = [['a','c'],['a','m'],['c','e'],['c','h'],['m','n'],['m','t'],['t','s'],['t','y']];
      return `
        <svg viewBox="0 0 254 170" role="img" aria-label="Binary tree for inorder traversal" class="diagram-svg">
          <g stroke="#334155" stroke-width="1.5">
            ${edges.map(([u,v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          ${Object.entries(pos).map(([k,[x,y]]) => `<circle cx="${x}" cy="${y}" r="11" fill="#ffffff" stroke="#334155" stroke-width="1.4" />
            <text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">${k}</text>`).join('')}
        </svg>
      `.trim();
    }
  }
};
