import {
  ALGORITHM_PRESETS,
  runBFS,
  runDFS,
  runDijkstra,
  runHuffman,
  runKruskal,
  runPrim,
  runTreeTraversal
} from '../core/algorithms.js';
import { renderMathIn } from '../core/math.js';

const ALGO_TABS = [
  { key: 'dijkstra', label: 'Dijkstra' },
  { key: 'bfs', label: 'BFS' },
  { key: 'dfs', label: 'DFS' },
  { key: 'prim', label: 'Prim MST' },
  { key: 'kruskal', label: 'Kruskal MST' },
  { key: 'huffman', label: 'Huffman' },
  { key: 'traversal', label: 'Tree Traversal' }
];

let autoPlayTimer = null;

function stopAutoPlay() {
  if (autoPlayTimer) {
    clearInterval(autoPlayTimer);
    autoPlayTimer = null;
  }
}

function renderGraphSvg(preset, svgState) {
  const g = preset.graph;
  const settledSet = new Set(svgState.settled || []);
  const edgeSet = new Set(svgState.highlightEdges || []);

  const edgesHtml = g.edges
    .map(e => {
      const [x1, y1] = g.positions[e.u];
      const [x2, y2] = g.positions[e.v];
      const key = e.u < e.v ? `${e.u}-${e.v}` : `${e.v}-${e.u}`;
      const active = edgeSet.has(key);
      const stroke = active ? '#00A651' : '#64748b';
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      return `
        <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${active ? 4 : 2.2}" />
        ${
          e.w !== undefined && e.w !== 1 || preset.id.includes('dijkstra') || preset.id.includes('prim') || preset.id.includes('kruskal')
            ? `<rect x="${mx - 11}" y="${my - 10}" width="22" height="18" rx="4" fill="#ffffff" stroke="${stroke}" stroke-width="1"/><text x="${mx}" y="${my + 3}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="#0f172a">${e.w}</text>`
            : ''
        }
      `;
    })
    .join('');

  const nodesHtml = g.vertices
    .map(v => {
      const [x, y] = g.positions[v];
      const isCurr = svgState.current === v;
      const isSettled = settledSet.has(v);
      const fill = isCurr ? '#F37021' : isSettled ? '#00A651' : '#0056B3';
      const label = svgState.labels?.[v];
      return `
        <g>
          <circle cx="${x}" cy="${y}" r="16" fill="${fill}" stroke="#ffffff" stroke-width="2" />
          <text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" fill="#ffffff" font-family="Inter, sans-serif" font-size="13" font-weight="800">${v}</text>
          ${label !== undefined ? `<rect x="${x - 16}" y="${y - 34}" width="32" height="15" rx="4" fill="#0f172a"/><text x="${x}" y="${y - 24}" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700">${label}</text>` : ''}
        </g>
      `;
    })
    .join('');

  return `<svg viewBox="0 0 430 205" role="img" aria-label="Algorithm visualization graph" class="diagram-svg">${edgesHtml}${nodesHtml}</svg>`;
}

function renderTreeSvg(preset, svgState) {
  const t = preset.tree;
  const settledSet = new Set(svgState.settled || []);
  const lines = [];
  for (const [id, node] of Object.entries(t.nodes)) {
    const [x1, y1] = t.positions[id];
    for (const child of [node.left, node.right]) {
      if (child && t.positions[child]) {
        const [x2, y2] = t.positions[child];
        lines.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#64748b" stroke-width="2.2" />`);
      }
    }
  }
  const circles = Object.keys(t.nodes)
    .map(id => {
      const [x, y] = t.positions[id];
      const fill = svgState.current === id ? '#F37021' : settledSet.has(id) ? '#00A651' : '#0056B3';
      return `<circle cx="${x}" cy="${y}" r="15" fill="${fill}" stroke="#ffffff" stroke-width="2" /><text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" fill="#ffffff" font-family="Inter, sans-serif" font-size="13" font-weight="800">${id}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 360 195" role="img" aria-label="Binary tree traversal visualization" class="diagram-svg">${lines.join('')}${circles}</svg>`;
}

export function renderLabView(root, { labState, onUpdateLab }) {
  const presets = ALGORITHM_PRESETS[labState.algo] || [];
  const preset = presets[labState.presetIdx] || presets[0];

  let result;
  if (labState.algo === 'dijkstra') result = runDijkstra(preset.graph, preset.start, preset.target);
  else if (labState.algo === 'bfs') result = runBFS(preset.graph, preset.start);
  else if (labState.algo === 'dfs') result = runDFS(preset.graph, preset.start);
  else if (labState.algo === 'prim') result = runPrim(preset.graph, preset.start);
  else if (labState.algo === 'kruskal') result = runKruskal(preset.graph);
  else if (labState.algo === 'huffman') result = runHuffman(preset.symbols);
  else result = runTreeTraversal(preset.tree, labState.orderType);

  const steps = result.steps;
  const idx = Math.max(0, Math.min(steps.length - 1, labState.stepIdx));
  const step = steps[idx];

  if (idx >= steps.length - 1 && labState.playing) {
    stopAutoPlay();
    labState.playing = false;
  }

  let visualHtml = '';
  if (labState.algo === 'huffman') {
    const boxes = (step.svgState.huffmanNodes || []).map(
      n => `<div style="padding: 8px 12px; border: 1.5px solid #0056B3; border-radius: 10px; font-weight: 700; font-size: 13px;">${n.label}: ${n.freq}</div>`
    );
    visualHtml = boxes.length
      ? `<div style="display:flex; flex-wrap:wrap; gap:8px; justify-content:center; padding:16px;">${boxes.join('')}</div>`
      : `<div style="padding:16px; text-align:center; font-weight:700; color:#00A651;">Hoàn tất xây dựng cây Huffman</div>`;
  } else if (labState.algo === 'traversal') {
    visualHtml = renderTreeSvg(preset, step.svgState);
  } else {
    visualHtml = renderGraphSvg(preset, step.svgState);
  }

  const pseudoHtml = step.pseudocode
    .map((line, i) => {
      const active = i + 1 === step.activeLine;
      return `<div class="pseudo-line ${active ? 'active' : ''}">${line}</div>`;
    })
    .join('');

  const stateRows = step.stateTable
    .map(
      r => `<tr ${r.highlight ? 'style="background: var(--warning-bg);"' : ''}><td><strong>${r.label}</strong></td><td><code>${r.value}</code></td></tr>`
    )
    .join('');

  root.innerHTML = `
    <section class="card card-pad" style="margin-bottom: 16px;">
      <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
        <div>
          <h1 style="margin:0 0 2px; font-size:21px; font-weight:800;">Algorithm Lab — Mô phỏng tương tác</h1>
          <p style="margin:0; font-size:13px; color:var(--text-muted);">Toàn bộ các bước được tính trực tiếp từ dữ liệu đồ thị/cây đầu vào.</p>
        </div>
        <span class="status-pill pill-slate">Bước ${idx} / ${steps.length - 1}</span>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:6px;">
        ${ALGO_TABS.map(t => `<button type="button" class="btn btn-sm ${labState.algo === t.key ? 'btn-blue' : 'btn-outline'} lab-algo-btn" data-algo="${t.key}">${t.label}</button>`).join('')}
      </div>

      <div style="margin-top:12px; display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
        <label style="font-size:12.5px; font-weight:700;">Dữ liệu mẫu:</label>
        <select id="lab-preset-select" class="input-ctrl">
          ${presets.map((p, i) => `<option value="${i}" ${i === labState.presetIdx ? 'selected' : ''}>${p.name}</option>`).join('')}
        </select>
        ${
          labState.algo === 'traversal'
            ? `<select id="lab-order-select" class="input-ctrl">
                <option value="preorder" ${labState.orderType === 'preorder' ? 'selected' : ''}>Preorder (NLR)</option>
                <option value="inorder" ${labState.orderType === 'inorder' ? 'selected' : ''}>Inorder (LNR)</option>
                <option value="postorder" ${labState.orderType === 'postorder' ? 'selected' : ''}>Postorder (LRN)</option>
              </select>`
            : ''
        }
      </div>
    </section>

    <section class="grid-2">
      <div class="card card-pad">
        <div class="svg-frame">${visualHtml}</div>
        <div style="margin-top:12px; display:flex; flex-wrap:wrap; gap:8px; align-items:center; justify-content:space-between;">
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" id="lab-prev" class="btn btn-outline btn-sm" ${idx === 0 ? 'disabled' : ''}>← Lùi</button>
            <button type="button" id="lab-next" class="btn btn-blue btn-sm" ${idx === steps.length - 1 ? 'disabled' : ''}>Tiến →</button>
            <button type="button" id="lab-play" class="btn btn-primary btn-sm" ${idx === steps.length - 1 ? 'disabled' : ''}>${labState.playing ? '⏸ Tạm dừng' : '▶ Tự chạy'}</button>
            <button type="button" id="lab-reset" class="btn btn-outline btn-sm">↺ Làm lại</button>
          </div>
          <select id="lab-speed" class="input-ctrl" aria-label="Tốc độ mô phỏng">
            <option value="1600" ${labState.speedMs === 1600 ? 'selected' : ''}>0.5x</option>
            <option value="1100" ${labState.speedMs === 1100 ? 'selected' : ''}>1x</option>
            <option value="700" ${labState.speedMs === 700 ? 'selected' : ''}>1.5x</option>
            <option value="400" ${labState.speedMs === 400 ? 'selected' : ''}>2x</option>
          </select>
        </div>

        ${
          step.prediction
            ? `
              <div style="margin-top:12px; padding:10px 12px; border-radius:10px; border:1px solid var(--border); background:var(--surface-alt);">
                <div style="font-size:12.5px; font-weight:700; margin-bottom:6px;">Dự đoán bước tiếp theo: ${step.prediction.prompt}</div>
                <div style="display:flex; flex-wrap:wrap; gap:6px;">
                  ${step.prediction.options.map(opt => `<button type="button" class="btn btn-outline btn-sm lab-guess-btn" data-guess="${opt}">${opt}</button>`).join('')}
                </div>
                ${labState.guessFeedback ? `<div style="margin-top:6px; font-size:12.5px; font-weight:600;">${labState.guessFeedback}</div>` : ''}
              </div>
            `
            : ''
        }
      </div>

      <div style="display:flex; flex-direction:column; gap:14px;">
        <div class="card card-pad">
          <div style="font-weight:800; font-size:15px; margin-bottom:6px;">${step.title}</div>
          <div style="font-size:13.5px; color:var(--text-muted); line-height:1.6;">${step.explanation}</div>
        </div>

        <div class="card card-pad">
          <div style="font-size:12px; font-weight:800; text-transform:uppercase; color:var(--text-muted); margin-bottom:8px;">Bảng trạng thái thuật toán</div>
          <div class="table-scroll">
            <table class="data-table"><tbody>${stateRows}</tbody></table>
          </div>
        </div>

        <div class="card card-pad">
          <div style="font-size:12px; font-weight:800; text-transform:uppercase; color:var(--text-muted); margin-bottom:6px;">Pseudocode</div>
          <div style="display:flex; flex-direction:column; gap:2px;">${pseudoHtml}</div>
        </div>
      </div>
    </section>
  `;

  root.querySelectorAll('.lab-algo-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      stopAutoPlay();
      onUpdateLab({ algo: btn.dataset.algo, presetIdx: 0, stepIdx: 0, playing: false, guessFeedback: '' });
    });
  });
  root.querySelector('#lab-preset-select')?.addEventListener('change', e => {
    stopAutoPlay();
    onUpdateLab({ presetIdx: Number(e.target.value), stepIdx: 0, playing: false, guessFeedback: '' });
  });
  root.querySelector('#lab-order-select')?.addEventListener('change', e => {
    stopAutoPlay();
    onUpdateLab({ orderType: e.target.value, stepIdx: 0, playing: false, guessFeedback: '' });
  });
  root.querySelector('#lab-prev')?.addEventListener('click', () => {
    stopAutoPlay();
    onUpdateLab({ stepIdx: Math.max(0, idx - 1), playing: false, guessFeedback: '' });
  });
  root.querySelector('#lab-next')?.addEventListener('click', () => {
    stopAutoPlay();
    onUpdateLab({ stepIdx: Math.min(steps.length - 1, idx + 1), playing: false, guessFeedback: '' });
  });
  root.querySelector('#lab-reset')?.addEventListener('click', () => {
    stopAutoPlay();
    onUpdateLab({ stepIdx: 0, playing: false, guessFeedback: '' });
  });
  root.querySelector('#lab-speed')?.addEventListener('change', e => {
    onUpdateLab({ speedMs: Number(e.target.value) });
  });
  root.querySelector('#lab-play')?.addEventListener('click', () => {
    if (labState.playing) {
      stopAutoPlay();
      onUpdateLab({ playing: false });
    } else {
      onUpdateLab({ playing: true, guessFeedback: '' });
      stopAutoPlay();
      autoPlayTimer = setInterval(() => {
        if (labState.stepIdx >= steps.length - 1) {
          stopAutoPlay();
          onUpdateLab({ playing: false });
        } else {
          onUpdateLab({ stepIdx: labState.stepIdx + 1 });
        }
      }, labState.speedMs);
    }
  });
  root.querySelectorAll('.lab-guess-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const g = btn.dataset.guess;
      if (g === step.prediction.answer) {
        onUpdateLab({
          guessFeedback: `<span style="color:#00A651;">✓ Chính xác! ${step.prediction.hint}</span>`
        });
      } else {
        onUpdateLab({
          guessFeedback: `<span style="color:#dc2626;">✕ Chưa đúng. Gợi ý: ${step.prediction.hint}</span>`
        });
      }
    });
  });

  renderMathIn(root);
}
