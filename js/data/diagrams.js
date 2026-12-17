/**
 * Kho hình vẽ SVG dùng chung cho ngân hàng câu hỏi MAD101 PT3 (FUFLEX + Index mở rộng).
 * Mỗi hình có hàm tạo SVG riêng và hỗ trợ instanceSuffix để tránh trùng ID <marker>
 * khi nhiều câu hỏi hiển thị cùng lúc trên màn hình chữa bài.
 */

import { DE02_DIAGRAMS } from './de02/diagramsDe02.js';

export const DIAGRAMS = {
  bridges_ag: {
    title: 'Đồ thị vô hướng gồm hai tam giác nối qua hai cầu (c,d) và (d,e)',
    render() {
      return `
        <svg viewBox="0 0 420 150" role="img" aria-label="Undirected graph with vertices a b c d e f g showing two triangles connected by edges c-d and d-e" class="diagram-svg">
          <line x1="50" y1="35" x2="50" y2="115" stroke="#334155" stroke-width="2.5"/>
          <line x1="50" y1="35" x2="120" y2="75" stroke="#334155" stroke-width="2.5"/>
          <line x1="50" y1="115" x2="120" y2="75" stroke="#334155" stroke-width="2.5"/>
          <line x1="120" y1="75" x2="210" y2="75" stroke="#334155" stroke-width="2.5"/>
          <line x1="210" y1="75" x2="290" y2="75" stroke="#334155" stroke-width="2.5"/>
          <line x1="290" y1="75" x2="360" y2="35" stroke="#334155" stroke-width="2.5"/>
          <line x1="290" y1="75" x2="360" y2="115" stroke="#334155" stroke-width="2.5"/>
          <line x1="360" y1="35" x2="360" y2="115" stroke="#334155" stroke-width="2.5"/>
          <g fill="#0056B3" stroke="#ffffff" stroke-width="2">
            <circle cx="50" cy="35" r="14"/><circle cx="50" cy="115" r="14"/>
            <circle cx="120" cy="75" r="14"/><circle cx="210" cy="75" r="14"/>
            <circle cx="290" cy="75" r="14"/><circle cx="360" cy="35" r="14"/>
            <circle cx="360" cy="115" r="14"/>
          </g>
          <g fill="#ffffff" font-family="Inter, sans-serif" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="central">
            <text x="50" y="35">a</text><text x="50" y="115">b</text>
            <text x="120" y="75">c</text><text x="210" y="75">d</text>
            <text x="290" y="75">e</text><text x="360" y="35">f</text>
            <text x="360" y="115">g</text>
          </g>
        </svg>
      `.trim();
    }
  },

  scc_ae: {
    title: 'Đồ thị có hướng gồm chu trình a-b-c, cung b->d và chu trình d<->e',
    render(suffix = '0') {
      const markerId = `scc-arrow-${String(suffix).replace(/[^a-zA-Z0-9_-]/g, '')}`;
      return `
        <svg viewBox="0 0 420 160" role="img" aria-label="Directed graph with cycle a to b to c to a, edge b to d, and bidirectional edges between d and e" class="diagram-svg">
          <defs>
            <marker id="${markerId}" viewBox="0 0 10 10" refX="22" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
            </marker>
          </defs>
          <line x1="60" y1="40" x2="150" y2="40" stroke="#334155" stroke-width="2" marker-end="url(#${markerId})"/>
          <line x1="150" y1="40" x2="105" y2="120" stroke="#334155" stroke-width="2" marker-end="url(#${markerId})"/>
          <line x1="105" y1="120" x2="60" y2="40" stroke="#334155" stroke-width="2" marker-end="url(#${markerId})"/>
          <line x1="150" y1="40" x2="250" y2="80" stroke="#334155" stroke-width="2" marker-end="url(#${markerId})"/>
          <path d="M 250 80 Q 300 45 350 80" fill="none" stroke="#334155" stroke-width="2" marker-end="url(#${markerId})"/>
          <path d="M 350 80 Q 300 115 250 80" fill="none" stroke="#334155" stroke-width="2" marker-end="url(#${markerId})"/>
          <g fill="#F37021" stroke="#ffffff" stroke-width="2">
            <circle cx="60" cy="40" r="14"/><circle cx="150" cy="40" r="14"/>
            <circle cx="105" cy="120" r="14"/><circle cx="250" cy="80" r="14"/>
            <circle cx="350" cy="80" r="14"/>
          </g>
          <g fill="#ffffff" font-family="Inter, sans-serif" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="central">
            <text x="60" y="40">a</text><text x="150" y="40">b</text>
            <text x="105" y="120">c</text><text x="250" y="80">d</text>
            <text x="350" y="80">e</text>
          </g>
        </svg>
      `.trim();
    }
  },

  dijkstra_az: {
    title: 'Đồ thị có trọng số từ a đến z (dùng cho bài toán Dijkstra)',
    render() {
      return `
        <svg viewBox="0 0 440 190" role="img" aria-label="Weighted undirected graph from a to z with edges ab=4, ac=2, bc=1, bd=5, cd=8, ce=10, dz=2, ez=3" class="diagram-svg">
          <line x1="50" y1="95" x2="160" y2="35" stroke="#475569" stroke-width="2.5"/>
          <line x1="50" y1="95" x2="160" y2="155" stroke="#475569" stroke-width="2.5"/>
          <line x1="160" y1="35" x2="160" y2="155" stroke="#475569" stroke-width="2.5"/>
          <line x1="160" y1="35" x2="290" y2="35" stroke="#475569" stroke-width="2.5"/>
          <line x1="160" y1="155" x2="290" y2="155" stroke="#475569" stroke-width="2.5"/>
          <line x1="160" y1="155" x2="290" y2="35" stroke="#475569" stroke-width="2.5"/>
          <line x1="290" y1="35" x2="390" y2="95" stroke="#475569" stroke-width="2.5"/>
          <line x1="290" y1="155" x2="390" y2="95" stroke="#475569" stroke-width="2.5"/>
          <g font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#B91C1C">
            <rect x="92" y="45" width="18" height="18" rx="4" fill="#ffffff"/><text x="101" y="59" text-anchor="middle">4</text>
            <rect x="92" y="128" width="18" height="18" rx="4" fill="#ffffff"/><text x="101" y="142" text-anchor="middle">2</text>
            <rect x="142" y="86" width="18" height="18" rx="4" fill="#ffffff"/><text x="151" y="100" text-anchor="middle">1</text>
            <rect x="216" y="18" width="18" height="18" rx="4" fill="#ffffff"/><text x="225" y="32" text-anchor="middle">5</text>
            <rect x="216" y="158" width="22" height="18" rx="4" fill="#ffffff"/><text x="227" y="172" text-anchor="middle">10</text>
            <rect x="225" y="85" width="18" height="18" rx="4" fill="#ffffff"/><text x="234" y="99" text-anchor="middle">8</text>
            <rect x="335" y="45" width="18" height="18" rx="4" fill="#ffffff"/><text x="344" y="59" text-anchor="middle">2</text>
            <rect x="335" y="128" width="18" height="18" rx="4" fill="#ffffff"/><text x="344" y="142" text-anchor="middle">3</text>
          </g>
          <g fill="#0056B3" stroke="#ffffff" stroke-width="2">
            <circle cx="50" cy="95" r="15"/><circle cx="160" cy="35" r="15"/>
            <circle cx="160" cy="155" r="15"/><circle cx="290" cy="35" r="15"/>
            <circle cx="290" cy="155" r="15"/><circle cx="390" cy="95" r="15"/>
          </g>
          <g fill="#ffffff" font-family="Inter, sans-serif" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="central">
            <text x="50" y="95">a</text><text x="160" y="35">b</text>
            <text x="160" y="155">c</text><text x="290" y="35">d</text>
            <text x="290" y="155">e</text><text x="390" y="95">z</text>
          </g>
        </svg>
      `.trim();
    }
  },

  ordered_tree_ag: {
    title: 'Cây có gốc thứ tự với gốc a, hai nhánh b(d,e) và c(f,g)',
    render() {
      return `
        <svg viewBox="0 0 360 195" role="img" aria-label="Ordered rooted tree with root a, left child b having children d and e, right child c having children f and g" class="diagram-svg">
          <line x1="180" y1="30" x2="100" y2="90" stroke="#475569" stroke-width="2.5"/>
          <line x1="180" y1="30" x2="260" y2="90" stroke="#475569" stroke-width="2.5"/>
          <line x1="100" y1="90" x2="55" y2="155" stroke="#475569" stroke-width="2.5"/>
          <line x1="100" y1="90" x2="145" y2="155" stroke="#475569" stroke-width="2.5"/>
          <line x1="260" y1="90" x2="220" y2="155" stroke="#475569" stroke-width="2.5"/>
          <line x1="260" y1="90" x2="305" y2="155" stroke="#475569" stroke-width="2.5"/>
          <g fill="#00A651" stroke="#ffffff" stroke-width="2">
            <circle cx="180" cy="30" r="15"/>
            <circle cx="100" cy="90" r="15"/><circle cx="260" cy="90" r="15"/>
            <circle cx="55" cy="155" r="15"/><circle cx="145" cy="155" r="15"/>
            <circle cx="220" cy="155" r="15"/><circle cx="305" cy="155" r="15"/>
          </g>
          <g fill="#ffffff" font-family="Inter, sans-serif" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="central">
            <text x="180" y="30">a</text>
            <text x="100" y="90">b</text><text x="260" y="90">c</text>
            <text x="55" y="155">d</text><text x="145" y="155">e</text>
            <text x="220" y="155">f</text><text x="305" y="155">g</text>
          </g>
        </svg>
      `.trim();
    }
  },

  mst_ae: {
    title: 'Đồ thị có trọng số gồm 5 đỉnh a, b, c, d, e (dùng cho bài toán MST)',
    render() {
      return `
        <svg viewBox="0 0 420 190" role="img" aria-label="Weighted undirected graph with vertices a b c d e and edges ab=2, ac=3, bc=1, bd=4, be=6, ce=5, de=2" class="diagram-svg">
          <line x1="60" y1="95" x2="165" y2="35" stroke="#475569" stroke-width="2.5"/>
          <line x1="60" y1="95" x2="165" y2="155" stroke="#475569" stroke-width="2.5"/>
          <line x1="165" y1="35" x2="165" y2="155" stroke="#475569" stroke-width="2.5"/>
          <line x1="165" y1="35" x2="295" y2="35" stroke="#475569" stroke-width="2.5"/>
          <line x1="165" y1="155" x2="295" y2="155" stroke="#475569" stroke-width="2.5"/>
          <line x1="165" y1="35" x2="295" y2="155" stroke="#475569" stroke-width="2.5"/>
          <line x1="295" y1="35" x2="295" y2="155" stroke="#475569" stroke-width="2.5"/>
          <g font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#0056B3">
            <rect x="100" y="45" width="18" height="18" rx="4" fill="#ffffff"/><text x="109" y="59" text-anchor="middle">2</text>
            <rect x="100" y="128" width="18" height="18" rx="4" fill="#ffffff"/><text x="109" y="142" text-anchor="middle">3</text>
            <rect x="146" y="86" width="18" height="18" rx="4" fill="#ffffff"/><text x="155" y="100" text-anchor="middle">1</text>
            <rect x="222" y="18" width="18" height="18" rx="4" fill="#ffffff"/><text x="231" y="32" text-anchor="middle">4</text>
            <rect x="222" y="158" width="18" height="18" rx="4" fill="#ffffff"/><text x="231" y="172" text-anchor="middle">5</text>
            <rect x="235" y="85" width="18" height="18" rx="4" fill="#ffffff"/><text x="244" y="99" text-anchor="middle">6</text>
            <rect x="302" y="86" width="18" height="18" rx="4" fill="#ffffff"/><text x="311" y="100" text-anchor="middle">2</text>
          </g>
          <g fill="#F37021" stroke="#ffffff" stroke-width="2">
            <circle cx="60" cy="95" r="15"/><circle cx="165" cy="35" r="15"/>
            <circle cx="165" cy="155" r="15"/><circle cx="295" cy="35" r="15"/>
            <circle cx="295" cy="155" r="15"/>
          </g>
          <g fill="#ffffff" font-family="Inter, sans-serif" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="central">
            <text x="60" y="95">a</text><text x="165" y="35">b</text>
            <text x="165" y="155">c</text><text x="295" y="35">d</text>
            <text x="295" y="155">e</text>
          </g>
        </svg>
      `.trim();
    }
  },

  // --- Hình bổ sung từ bộ index.html đã kiểm duyệt ---
  idx_preorder_tree_d: {
    title: 'Cây có gốc 15 đỉnh a..p (dùng cho bài duyệt tiền thứ tự)',
    render() {
      const nodes = [
        [220, 28, 'a'], [120, 75, 'b'], [65, 130, 'e'], [40, 185, 'k'], [90, 185, 'l'],
        [120, 130, 'f'], [120, 185, 'm'], [170, 130, 'g'], [220, 75, 'c'],
        [330, 75, 'd'], [285, 130, 'h'], [260, 185, 'n'], [310, 185, 'o'], [375, 130, 'j'], [375, 185, 'p']
      ];
      return `
        <svg viewBox="0 0 440 220" role="img" aria-label="Rooted tree with 15 vertices a through p" class="diagram-svg">
          <g stroke="#475569" stroke-width="1.8">
            <line x1="220" y1="28" x2="120" y2="75" /><line x1="220" y1="28" x2="220" y2="75" />
            <line x1="220" y1="28" x2="330" y2="75" /><line x1="120" y1="75" x2="65" y2="130" />
            <line x1="120" y1="75" x2="120" y2="130" /><line x1="120" y1="75" x2="170" y2="130" />
            <line x1="65" y1="130" x2="40" y2="185" /><line x1="65" y1="130" x2="90" y2="185" />
            <line x1="120" y1="130" x2="120" y2="185" /><line x1="330" y1="75" x2="285" y2="130" />
            <line x1="330" y1="75" x2="375" y2="130" /><line x1="285" y1="130" x2="260" y2="185" />
            <line x1="285" y1="130" x2="310" y2="185" /><line x1="375" y1="130" x2="375" y2="185" />
          </g>
          ${nodes.map(([x, y, lbl]) => `
            <circle cx="${x}" cy="${y}" r="13" fill="${lbl === 'd' ? '#fef3c7' : '#ffffff'}" stroke="${lbl === 'd' ? '#d97706' : '#0056B3'}" stroke-width="2" />
            <text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">${lbl}</text>
          `).join('')}
        </svg>
      `.trim();
    }
  },

  idx_prim_mst_ac: {
    title: 'Đồ thị có trọng số 7 đỉnh A..G (Prim bắt đầu từ {A,C})',
    render() {
      const nodes = [
        [65, 40, 'A'], [185, 40, 'D'], [315, 40, 'F'],
        [65, 115, 'B'], [185, 115, 'C'], [315, 115, 'G'], [65, 190, 'E']
      ];
      return `
        <svg viewBox="0 0 430 220" role="img" aria-label="Weighted graph A through G for Prim MST" class="diagram-svg">
          <g stroke="#334155" stroke-width="2" fill="none">
            <line x1="65" y1="40" x2="185" y2="40" /><line x1="185" y1="40" x2="315" y2="40" />
            <line x1="65" y1="40" x2="65" y2="115" /><line x1="65" y1="40" x2="185" y2="115" />
            <line x1="65" y1="115" x2="185" y2="115" /><line x1="65" y1="115" x2="65" y2="190" />
            <line x1="65" y1="190" x2="185" y2="115" /><line x1="185" y1="40" x2="185" y2="115" />
            <line x1="185" y1="115" x2="315" y2="115" /><line x1="315" y1="40" x2="315" y2="115" />
          </g>
          <g font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#B91C1C">
            <text x="122" y="31">2</text><text x="248" y="31">1</text>
            <text x="48" y="80">2</text><text x="132" y="72">2</text>
            <text x="122" y="108">3</text><text x="48" y="156">1</text>
            <text x="132" y="164">3</text><text x="193" y="80">2</text>
            <text x="248" y="108">4</text><text x="324" y="80">2</text>
          </g>
          ${nodes.map(([x, y, lbl]) => `
            <circle cx="${x}" cy="${y}" r="14" fill="#0056B3" stroke="#ffffff" stroke-width="2" />
            <text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">${lbl}</text>
          `).join('')}
        </svg>
      `.trim();
    }
  },

  idx_scc_directed: {
    title: 'Đồ thị có hướng 5 đỉnh a..e (tìm SCC)',
    render(suffix = '0') {
      const markerId = `idx-scc-arrow-${String(suffix).replace(/[^a-zA-Z0-9_-]/g, '')}`;
      const nodes = [[95, 45, 'a'], [210, 45, 'b'], [325, 45, 'c'], [95, 168, 'e'], [222, 168, 'd']];
      return `
        <svg viewBox="0 0 420 210" role="img" aria-label="Directed graph a b c d e for strongly connected components" class="diagram-svg">
          <defs>
            <marker id="${markerId}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155" />
            </marker>
          </defs>
          <g stroke="#334155" stroke-width="2" fill="none">
            <path d="M 88 55 Q 65 105 88 155" marker-end="url(#${markerId})" />
            <path d="M 102 155 Q 125 105 102 55" marker-end="url(#${markerId})" />
            <path d="M 84 162 C 50 150, 50 195, 85 178" marker-end="url(#${markerId})" />
            <line x1="108" y1="45" x2="195" y2="45" marker-end="url(#${markerId})" />
            <line x1="312" y1="45" x2="225" y2="45" marker-end="url(#${markerId})" />
            <line x1="318" y1="56" x2="232" y2="156" marker-end="url(#${markerId})" />
            <path d="M 108 162 Q 160 142 210 162" marker-end="url(#${markerId})" />
            <path d="M 210 176 Q 160 196 108 176" marker-end="url(#${markerId})" />
          </g>
          ${nodes.map(([x, y, lbl]) => `
            <circle cx="${x}" cy="${y}" r="13" fill="#F37021" stroke="#ffffff" stroke-width="2" />
            <text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">${lbl}</text>
          `).join('')}
        </svg>
      `.trim();
    }
  },

  idx_cut_vertices_graph: {
    title: 'Đồ thị hai tam giác nối qua cầu C-D',
    render() {
      const nodes = [[65, 50, 'A'], [65, 150, 'B'], [155, 100, 'C'], [255, 100, 'D'], [345, 50, 'E'], [345, 150, 'F']];
      return `
        <svg viewBox="0 0 420 190" role="img" aria-label="Graph with two triangles connected by edge C-D" class="diagram-svg">
          <g stroke="#334155" stroke-width="2.2">
            <line x1="65" y1="50" x2="65" y2="150" /><line x1="65" y1="50" x2="155" y2="100" />
            <line x1="65" y1="150" x2="155" y2="100" /><line x1="155" y1="100" x2="255" y2="100" />
            <line x1="255" y1="100" x2="345" y2="50" /><line x1="255" y1="100" x2="345" y2="150" />
            <line x1="345" y1="50" x2="345" y2="150" />
          </g>
          ${nodes.map(([x, y, lbl]) => `
            <circle cx="${x}" cy="${y}" r="14" fill="#0056B3" stroke="#ffffff" stroke-width="2" />
            <text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">${lbl}</text>
          `).join('')}
        </svg>
      `.trim();
    }
  },

  idx_kruskal_graph: {
    title: 'Đồ thị có trọng số 6 đỉnh A..F (Kruskal)',
    render() {
      const nodes = [[65, 50, 'A'], [205, 35, 'B'], [345, 50, 'C'], [65, 165, 'D'], [205, 175, 'E'], [345, 165, 'F']];
      return `
        <svg viewBox="0 0 410 205" role="img" aria-label="Weighted graph A through F for Kruskal MST" class="diagram-svg">
          <g stroke="#334155" stroke-width="2">
            <line x1="65" y1="50" x2="205" y2="35" /><line x1="205" y1="35" x2="345" y2="50" />
            <line x1="65" y1="50" x2="65" y2="165" /><line x1="65" y1="165" x2="205" y2="175" />
            <line x1="205" y1="175" x2="345" y2="165" /><line x1="345" y1="50" x2="345" y2="165" />
            <line x1="205" y1="35" x2="205" y2="175" /><line x1="65" y1="50" x2="205" y2="175" />
          </g>
          <g font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#B91C1C">
            <text x="132" y="34">4</text><text x="275" y="34">2</text>
            <text x="48" y="110">3</text><text x="132" y="185">5</text>
            <text x="275" y="185">6</text><text x="355" y="110">3</text>
            <text x="213" y="110">1</text><text x="122" y="122">4</text>
          </g>
          ${nodes.map(([x, y, lbl]) => `
            <circle cx="${x}" cy="${y}" r="14" fill="#0056B3" stroke="#ffffff" stroke-width="2" />
            <text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">${lbl}</text>
          `).join('')}
        </svg>
      `.trim();
    }
  },

  pt3_d01_q03_dijkstra: {
    title: 'Đồ thị có trọng số 6 đỉnh A, B, C, D, E, Z (Đề 01 - Câu 3)',
    render() {
      const nodes = [
        [55, 105, 'A'], [145, 40, 'B'], [145, 170, 'C'],
        [295, 40, 'D'], [295, 170, 'E'], [385, 105, 'Z']
      ];
      const edges = [
        [55, 105, 145, 40, '2', 90, 62],
        [55, 105, 145, 170, '9', 90, 148],
        [145, 40, 145, 170, '8', 132, 105],
        [145, 40, 295, 40, '7', 220, 26],
        [145, 40, 295, 170, '3', 212, 114],
        [145, 170, 295, 170, '3', 220, 185],
        [295, 40, 295, 170, '4', 308, 105],
        [295, 40, 385, 105, '2', 348, 62],
        [295, 170, 385, 105, '3', 348, 148]
      ];
      return `
        <svg viewBox="0 0 440 210" role="img" aria-label="Weighted undirected graph with vertices A, B, C, D, E, Z for Dijkstra" class="diagram-svg">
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

  pt3_d01_q04_preorder_tree: {
    title: 'Cây có gốc 19 đỉnh a..s chuẩn Rosen (Đề 01 - Câu 4)',
    render() {
      const nodes = [
        [250, 24, 'a'],
        [125, 70, 'b'], [250, 70, 'c'], [375, 70, 'd'],
        [60, 122, 'e'], [125, 122, 'f'], [185, 122, 'g'],
        [315, 122, 'h'], [375, 122, 'i'], [435, 122, 'j'],
        [26, 176, 'k'], [60, 176, 'l'], [94, 176, 'm'], [185, 176, 'n'],
        [315, 176, 'o'], [405, 176, 'p'], [465, 176, 'q'],
        [155, 228, 'r'], [215, 228, 's']
      ];
      const pos = Object.fromEntries(nodes.map(([x, y, lbl]) => [lbl, [x, y]]));
      const links = [
        ['a', 'b'], ['a', 'c'], ['a', 'd'],
        ['b', 'e'], ['b', 'f'], ['b', 'g'],
        ['e', 'k'], ['e', 'l'], ['e', 'm'],
        ['g', 'n'], ['n', 'r'], ['n', 's'],
        ['d', 'h'], ['d', 'i'], ['d', 'j'],
        ['h', 'o'], ['j', 'p'], ['j', 'q']
      ];
      return `
        <svg viewBox="0 0 500 255" role="img" aria-label="Ordered rooted tree with 19 vertices a through s" class="diagram-svg">
          <g stroke="#475569" stroke-width="1.8">
            ${links.map(([u, v]) => `<line x1="${pos[u][0]}" y1="${pos[u][1]}" x2="${pos[v][0]}" y2="${pos[v][1]}" />`).join('')}
          </g>
          ${nodes.map(([x, y, lbl]) => `
            <circle cx="${x}" cy="${y}" r="12" fill="#ffffff" stroke="#0056B3" stroke-width="2" />
            <text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">${lbl}</text>
          `).join('')}
        </svg>
      `.trim();
    }
  },

  pt3_d01_q13_prim: {
    title: 'Đồ thị có trọng số 7 đỉnh A..G cho Prim (Đề 01 - Câu 13)',
    render() {
      const nodes = [
        [65, 42, 'A'], [195, 42, 'D'], [325, 42, 'F'],
        [65, 118, 'B'], [195, 118, 'C'], [325, 118, 'G'], [65, 194, 'E']
      ];
      const edges = [
        [65, 42, 195, 42, '2', 130, 28],
        [195, 42, 325, 42, '1', 260, 28],
        [65, 42, 65, 118, '2', 49, 80],
        [65, 42, 195, 118, '1', 136, 72],
        [195, 42, 195, 118, '2', 209, 80],
        [325, 42, 325, 118, '2', 341, 80],
        [65, 118, 195, 118, '2', 130, 132],
        [195, 118, 325, 118, '3', 260, 132],
        [65, 118, 65, 194, '1', 49, 156],
        [65, 194, 195, 118, '3', 136, 166]
      ];
      return `
        <svg viewBox="0 0 410 225" role="img" aria-label="Weighted graph A through G for Prim MST" class="diagram-svg">
          <g stroke="#334155" stroke-width="2" fill="none">
            ${edges.map(([x1, y1, x2, y2]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" />`).join('')}
          </g>
          <g font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700" fill="#B91C1C">
            ${edges.map(([, , , , w, wx, wy]) => `<rect x="${wx - 8}" y="${wy - 8}" width="16" height="16" rx="3" fill="#ffffff" /><text x="${wx}" y="${wy}" text-anchor="middle" dominant-baseline="central">${w}</text>`).join('')}
          </g>
          ${nodes.map(([x, y, lbl]) => `
            <circle cx="${x}" cy="${y}" r="14" fill="#0056B3" stroke="#ffffff" stroke-width="2" />
            <text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">${lbl}</text>
          `).join('')}
        </svg>
      `.trim();
    }
  },

  pt3_d01_q14_scc: {
    title: 'Đồ thị có hướng 5 đỉnh a..e tìm SCC (Đề 01 - Câu 14)',
    render(suffix = '0') {
      const markerId = `pt3-d01-q14-arrow-${String(suffix).replace(/[^a-zA-Z0-9_-]/g, '')}`;
      const nodes = [
        [95, 48, 'a'], [215, 48, 'b'], [335, 48, 'c'],
        [95, 168, 'e'], [225, 168, 'd']
      ];
      return `
        <svg viewBox="0 0 420 210" role="img" aria-label="Directed graph a b c d e with edge d to c for strongly connected components" class="diagram-svg">
          <defs>
            <marker id="${markerId}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155" />
            </marker>
          </defs>
          <g stroke="#334155" stroke-width="2" fill="none">
            <path d="M 88 60 Q 65 108 88 154" marker-end="url(#${markerId})" />
            <path d="M 102 154 Q 125 108 102 60" marker-end="url(#${markerId})" />
            <path d="M 84 162 C 50 150, 50 195, 85 178" marker-end="url(#${markerId})" />
            <line x1="110" y1="48" x2="198" y2="48" marker-end="url(#${markerId})" />
            <line x1="320" y1="48" x2="232" y2="48" marker-end="url(#${markerId})" />
            <line x1="235" y1="156" x2="323" y2="59" marker-end="url(#${markerId})" />
            <path d="M 110 162 Q 160 142 210 162" marker-end="url(#${markerId})" />
            <path d="M 210 176 Q 160 196 110 176" marker-end="url(#${markerId})" />
          </g>
          ${nodes.map(([x, y, lbl]) => `
            <circle cx="${x}" cy="${y}" r="13" fill="#F37021" stroke="#ffffff" stroke-width="2" />
            <text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">${lbl}</text>
          `).join('')}
        </svg>
      `.trim();
    }
  },

  pt3_d01_q15_cut_edges: {
    title: 'Đồ thị vô hướng 8 đỉnh 8 cạnh tìm cạnh cầu (Đề 01 - Câu 15)',
    render() {
      const nodes = [
        [155, 36], [65, 36], [65, 112], [155, 112],
        [155, 192], [245, 36], [245, 112], [340, 112]
      ];
      const edges = [
        [0, 1], [1, 2], [2, 3],
        [3, 4], [4, 5], [3, 5],
        [5, 6], [6, 7]
      ];
      return `
        <svg viewBox="0 0 400 220" role="img" aria-label="Undirected graph with 8 vertices and 8 edges for cut-edges" class="diagram-svg">
          <g stroke="#334155" stroke-width="2.2">
            ${edges.map(([u, v]) => `<line x1="${nodes[u][0]}" y1="${nodes[u][1]}" x2="${nodes[v][0]}" y2="${nodes[v][1]}" />`).join('')}
          </g>
          ${nodes.map(([x, y]) => `
            <circle cx="${x}" cy="${y}" r="6" fill="#ffffff" stroke="#334155" stroke-width="2.2" />
          `).join('')}
        </svg>
      `.trim();
    }
  },

  ...DE02_DIAGRAMS
};

export function getDiagramSvg(diagramId, instanceSuffix = '0') {
  const entry = DIAGRAMS[diagramId];
  if (!entry) return '';
  return entry.render(instanceSuffix);
}
