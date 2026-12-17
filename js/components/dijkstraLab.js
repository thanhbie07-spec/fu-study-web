import { renderMathIn } from '../core/math.js';

/**
 * Phòng thí nghiệm Dijkstra tương tác cho bài 10.6.
 * Đồ thị vô hướng: AB = 5, AC = 2, CB = 1, BD = 2, CD = 7.
 * Tìm đường đi ngắn nhất từ A đến D (kết quả: A -> C -> B -> D, tổng trọng số = 5).
 */

const GRAPH_EDGES = [
  { from: 'A', to: 'B', w: 5, x1: 60, y1: 100, x2: 185, y2: 40, lx: 115, ly: 55 },
  { from: 'A', to: 'C', w: 2, x1: 60, y1: 100, x2: 185, y2: 160, lx: 115, ly: 145 },
  { from: 'C', to: 'B', w: 1, x1: 185, y1: 160, x2: 185, y2: 40, lx: 168, ly: 100 },
  { from: 'B', to: 'D', w: 2, x1: 185, y1: 40, x2: 320, y2: 100, lx: 260, ly: 55 },
  { from: 'C', to: 'D', w: 7, x1: 185, y1: 160, x2: 320, y2: 100, lx: 260, ly: 145 }
];

const NODES = {
  A: { x: 60, y: 100 },
  B: { x: 185, y: 40 },
  C: { x: 185, y: 160 },
  D: { x: 320, y: 100 }
};

const STEPS = [
  {
    title: 'Bước 0: Khởi tạo nhãn ban đầu',
    settled: [],
    current: null,
    expectedNext: 'A',
    highlightEdge: null,
    labels: {
      A: { dist: '0', prev: '—', changed: 'Khởi tạo nguồn' },
      B: { dist: '∞', prev: '—', changed: '' },
      C: { dist: '∞', prev: '—', changed: '' },
      D: { dist: '∞', prev: '—', changed: '' }
    },
    description:
      'Gán $L(A) = 0$, các đỉnh còn lại $L(B)=L(C)=L(D)=\\infty$, tập đã chốt $S = \\emptyset$. Đỉnh nào có nhãn nhỏ nhất để đưa vào $S$ đầu tiên?'
  },
  {
    title: 'Bước 1: Chốt A (nhãn 0) & nới lỏng B, C',
    settled: ['A'],
    current: 'A',
    expectedNext: 'C',
    highlightEdge: null,
    labels: {
      A: { dist: '0', prev: '—', changed: 'Đã chốt' },
      B: { dist: '5', prev: 'A', changed: '∞ → 5' },
      C: { dist: '2', prev: 'A', changed: '∞ → 2' },
      D: { dist: '∞', prev: '—', changed: '' }
    },
    description:
      'Đưa $A$ vào $S=\\{A\\}$. Từ $A$, ta cập nhật hai đỉnh kề: $L(B) = \\min(\\infty, 0 + 5) = 5$ (qua $A$) và $L(C) = \\min(\\infty, 0 + 2) = 2$ (qua $A$). Trong các đỉnh chưa chốt $\\{B(5), C(2), D(\\infty)\\}$, đỉnh nào được chọn tiếp theo?'
  },
  {
    title: 'Bước 2: Chốt C (nhãn 2) — Vì sao B giảm từ 5 xuống 3?',
    settled: ['A', 'C'],
    current: 'C',
    expectedNext: 'B',
    highlightEdge: 'CB',
    labels: {
      A: { dist: '0', prev: '—', changed: 'Đã chốt' },
      B: { dist: '3', prev: 'C', changed: '5 → 3 (giảm qua C!)' },
      C: { dist: '2', prev: 'A', changed: 'Đã chốt' },
      D: { dist: '9', prev: 'C', changed: '∞ → 9' }
    },
    description:
      'Chọn $C$ vì $L(C)=2 < L(B)=5$. Xét các đỉnh kề chưa chốt của $C$:<br>• Đi tới $B$: tổng độ dài qua $C$ là $L(C) + w(C,B) = 2 + 1 = 3$. Vì $3 < 5$ (nhãn cũ đi trực tiếp từ $A$), nhãn $B$ <strong>giảm từ $5$ xuống $3$</strong> và đổi đỉnh trước thành $C$.<br>• Đi tới $D$: $L(D) = 2 + 7 = 9$ (qua $C$).<br>Tiếp theo ta chốt đỉnh nào trong $\\{B(3), D(9)\\}$?'
  },
  {
    title: 'Bước 3: Chốt B (nhãn 3) & cập nhật D xuống 5',
    settled: ['A', 'C', 'B'],
    current: 'B',
    expectedNext: 'D',
    highlightEdge: 'BD',
    labels: {
      A: { dist: '0', prev: '—', changed: 'Đã chốt' },
      B: { dist: '3', prev: 'C', changed: 'Đã chốt' },
      C: { dist: '2', prev: 'A', changed: 'Đã chốt' },
      D: { dist: '5', prev: 'B', changed: '9 → 5 (giảm qua B!)' }
    },
    description:
      'Chọn $B$ vì $L(B)=3 < L(D)=9$. Xét đỉnh kề chưa chốt $D$: đi qua $B$ có tổng $L(B) + w(B,D) = 3 + 2 = 5 < 9$, nên nhãn $D$ giảm từ $9$ xuống $5$ (đỉnh trước là $B$). Bây giờ chỉ còn $D(5)$ chưa chốt.'
  },
  {
    title: 'Bước 4: Chốt D (nhãn 5) & kết luận đường đi ngắn nhất',
    settled: ['A', 'C', 'B', 'D'],
    current: 'D',
    expectedNext: null,
    highlightEdge: 'PATH',
    labels: {
      A: { dist: '0', prev: '—', changed: 'Đã chốt' },
      B: { dist: '3', prev: 'C', changed: 'Đã chốt' },
      C: { dist: '2', prev: 'A', changed: 'Đã chốt' },
      D: { dist: '5', prev: 'B', changed: 'Đã chốt (Đích)' }
    },
    description:
      'Chọn đích $D$ vào $S$ và thuật toán dừng! Truy ngược đỉnh trước từ $D \\leftarrow B \\leftarrow C \\leftarrow A$, ta được đường đi ngắn nhất là <strong>$A \\to C \\to B \\to D$</strong> với tổng trọng số $2 + 1 + 2 = 5$.'
  }
];

const PATH_EDGES = new Set(['AC', 'CA', 'CB', 'BC', 'BD', 'DB']);

export function mountDijkstraLab(container) {
  if (!container) return;

  let stepIdx = 0;
  let guessFeedback = '';

  function render() {
    const step = STEPS[stepIdx];
    const settledSet = new Set(step.settled);

    const edgesSvg = GRAPH_EDGES.map(e => {
      const key = `${e.from}${e.to}`;
      const isFinalPath = step.highlightEdge === 'PATH' && PATH_EDGES.has(key);
      const isRelaxEdge =
        step.highlightEdge &&
        step.highlightEdge !== 'PATH' &&
        (step.highlightEdge === `${e.from}${e.to}` || step.highlightEdge === `${e.to}${e.from}`);

      const stroke = isFinalPath ? '#00A651' : isRelaxEdge ? '#F37021' : '#64748b';
      const strokeWidth = isFinalPath || isRelaxEdge ? '4' : '2.5';

      return `
        <line x1="${e.x1}" y1="${e.y1}" x2="${e.x2}" y2="${e.y2}" stroke="${stroke}" stroke-width="${strokeWidth}" />
        <rect x="${e.lx - 11}" y="${e.ly - 10}" width="22" height="20" rx="5" fill="#ffffff" stroke="${stroke}" stroke-width="1"/>
        <text x="${e.lx}" y="${e.ly + 4}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#0f172a">${e.w}</text>
      `;
    }).join('');

    const nodesSvg = Object.entries(NODES)
      .map(([name, pos]) => {
        const isCurrent = step.current === name;
        const isSettled = settledSet.has(name);
        const fill = isCurrent ? '#F37021' : isSettled ? '#00A651' : '#0056B3';
        const dist = step.labels[name].dist;

        return `
          <g>
            <circle cx="${pos.x}" cy="${pos.y}" r="18" fill="${fill}" stroke="#ffffff" stroke-width="2.5"/>
            <text x="${pos.x}" y="${pos.y}" text-anchor="middle" dominant-baseline="central" fill="#ffffff" font-family="Inter, sans-serif" font-size="14" font-weight="800">${name}</text>
            <rect x="${pos.x - 18}" y="${pos.y - 38}" width="36" height="17" rx="6" fill="#0f172a"/>
            <text x="${pos.x}" y="${pos.y - 26}" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">${dist}</text>
          </g>
        `;
      })
      .join('');

    const tableRows = ['A', 'B', 'C', 'D']
      .map(v => {
        const row = step.labels[v];
        const inS = settledSet.has(v);
        const highlightRow = row.changed.includes('→') ? 'style="background: var(--warning-bg);"' : '';
        return `
          <tr ${highlightRow}>
            <td><strong>${v}</strong></td>
            <td><code>${row.dist}</code></td>
            <td>${row.prev}</td>
            <td>${inS ? '<span class="status-pill pill-green">Đã trong S</span>' : '<span class="status-pill pill-slate">Chưa chốt</span>'}</td>
            <td style="font-size: 12px; color: #b45309; font-weight: 600;">${row.changed}</td>
          </tr>
        `;
      })
      .join('');

    const predictButtons = step.expectedNext
      ? ['A', 'B', 'C', 'D']
          .filter(v => !settledSet.has(v))
          .map(
            v => `
              <button type="button" class="btn btn-outline btn-sm dijkstra-guess-btn" data-guess="${v}">
                Chọn ${v} (${step.labels[v].dist})
              </button>
            `
          )
          .join('')
      : '';

    container.innerHTML = `
      <div class="card card-pad" style="margin-top: 18px; border: 1.5px solid var(--fpt-blue); background: var(--surface-alt);">
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;">
          <div>
            <span class="status-pill pill-blue">Ví dụ tương tác • Bài 10.6</span>
            <h3 style="margin: 6px 0 2px; font-size: 17px; font-weight: 800;">Mô phỏng Dijkstra từng bước: Tìm đường ngắn nhất A → D</h3>
            <p style="margin: 0; font-size: 12.5px; color: var(--text-muted);">Đồ thị vô hướng: $AB=5, AC=2, CB=1, BD=2, CD=7$. Hoạt động thực hành này không tính vào điểm thi.</p>
          </div>
          <span class="status-pill pill-slate">Bước ${stepIdx} / ${STEPS.length - 1}</span>
        </div>

        <div class="grid-2" style="margin-top: 14px; align-items: center;">
          <div class="svg-frame">
            <svg viewBox="0 0 380 205" role="img" aria-label="Interactive Dijkstra graph A B C D" class="diagram-svg">
              ${edgesSvg}
              ${nodesSvg}
            </svg>
            <div style="display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; font-size: 11.5px; margin-top: 6px; color: #475569;">
              <span>● <strong style="color:#0056B3">Xanh dương</strong>: Chưa chốt</span>
              <span>● <strong style="color:#F37021">Cam</strong>: Đang xét</span>
              <span>● <strong style="color:#00A651">Xanh lá</strong>: Đã trong S / Đường ngắn nhất</span>
            </div>
          </div>

          <div>
            <div class="table-scroll">
              <table class="data-table" style="background: var(--surface); border: 1px solid var(--border); border-radius: 10px;">
                <thead>
                  <tr>
                    <th>Đỉnh</th>
                    <th>L(v)</th>
                    <th>Trước</th>
                    <th>Trạng thái</th>
                    <th>Cập nhật</th>
                  </tr>
                </thead>
                <tbody>${tableRows}</tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="explanation-box" style="margin-top: 14px;">
          <div style="font-weight: 800; color: var(--text); margin-bottom: 4px;">${step.title}</div>
          <div style="font-size: 13.5px; line-height: 1.6;">${step.description}</div>
        </div>

        ${
          step.expectedNext
            ? `
              <div style="margin-top: 12px; padding: 12px; border-radius: 10px; background: var(--surface); border: 1px solid var(--border);">
                <div style="font-size: 12.5px; font-weight: 700; margin-bottom: 8px; color: var(--text);">
                  Dự đoán đỉnh tiếp theo được thêm vào $S$ trước khi mở bước sau:
                </div>
                <div style="display: flex; flex-wrap: wrap; gap: 8px;">${predictButtons}</div>
                ${guessFeedback ? `<div style="margin-top: 8px; font-size: 13px; font-weight: 600;">${guessFeedback}</div>` : ''}
              </div>
            `
            : ''
        }

        <div style="margin-top: 14px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;">
          <div style="display: flex; gap: 8px;">
            <button type="button" id="dijkstra-prev" class="btn btn-outline btn-sm" ${stepIdx === 0 ? 'disabled' : ''}>← Lùi bước</button>
            <button type="button" id="dijkstra-next" class="btn btn-blue btn-sm" ${stepIdx === STEPS.length - 1 ? 'disabled' : ''}>Tiến bước →</button>
          </div>
          <button type="button" id="dijkstra-reset" class="btn btn-outline btn-sm">↺ Làm lại</button>
        </div>
      </div>
    `;

    renderMathIn(container);

    container.querySelector('#dijkstra-prev')?.addEventListener('click', () => {
      if (stepIdx > 0) {
        stepIdx--;
        guessFeedback = '';
        render();
      }
    });

    container.querySelector('#dijkstra-next')?.addEventListener('click', () => {
      if (stepIdx < STEPS.length - 1) {
        stepIdx++;
        guessFeedback = '';
        render();
      }
    });

    container.querySelector('#dijkstra-reset')?.addEventListener('click', () => {
      stepIdx = 0;
      guessFeedback = '';
      render();
    });

    container.querySelectorAll('.dijkstra-guess-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const picked = btn.dataset.guess;
        if (picked === step.expectedNext) {
          guessFeedback = `<span style="color: #047857;">✓ Chính xác! Đỉnh ${picked} có nhãn nhỏ nhất nên được đưa vào S ở bước tiếp theo. Đang chuyển bước...</span>`;
          render();
          setTimeout(() => {
            if (stepIdx < STEPS.length - 1) {
              stepIdx++;
              guessFeedback = '';
              render();
            }
          }, 450);
        } else {
          guessFeedback = `<span style="color: #b91c1c;">✕ Chưa đúng. Hãy so sánh các nhãn L(v) của những đỉnh chưa chốt: chọn đỉnh có nhãn nhỏ nhất (${step.expectedNext}).</span>`;
          render();
        }
      });
    });
  }

  render();
}
