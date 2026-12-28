import { escapeHtml } from '../core/sanitize.js';
import {
  buildAdvancedAnalytics,
  buildCompetencyAnalytics, examTrends,
  chapterReport
} from '../core/analytics.js';
import { renderMathIn } from '../core/math.js';
import { DEFAULT_MAD101_BUNDLE, getDefaultExamConfig } from '../core/subjectCatalog.js';

function renderReadinessGaugeSvg(score, tone) {
  const palette = {
    green: '#00A651',
    blue: '#0056B3',
    amber: '#f59e0b',
    red: '#dc2626',
    slate: '#94a3b8'
  };
  const stroke = palette[tone] || palette.slate;
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const pct = score === null ? 0 : Math.max(0, Math.min(100, score));
  const dashOffset = circumference * (1 - pct / 100);

  return `
    <svg viewBox="0 0 130 130" class="comp-gauge-svg" role="img" aria-label="Chỉ số sẵn sàng ${score === null ? 'chưa đủ dữ liệu' : `${score} trên 100`}">
      <circle cx="65" cy="65" r="${radius}" fill="none" stroke="var(--border)" stroke-width="11" />
      <circle cx="65" cy="65" r="${radius}" fill="none" stroke="${stroke}" stroke-width="11"
        stroke-linecap="round"
        stroke-dasharray="${circumference.toFixed(1)}"
        stroke-dashoffset="${dashOffset.toFixed(1)}"
        transform="rotate(-90 65 65)" />
      <text x="65" y="61" text-anchor="middle" font-size="26" font-weight="800" fill="currentColor">${score === null ? '—' : score}</text>
      <text x="65" y="79" text-anchor="middle" font-size="11" fill="var(--text-muted)">/ 100 điểm</text>
    </svg>
  `;
}

function renderChapterRadarSvg(chapters) {
  if (!Array.isArray(chapters) || chapters.length < 3) {
    if (!chapters || chapters.length === 0) {
      return `<div style="padding:18px; text-align:center; color:var(--text-muted); font-size:13px;">Chưa có dữ liệu chương.</div>`;
    }
    return `
      <div style="display:flex; flex-direction:column; gap:12px; margin-top:8px;">
        ${chapters.map(c => `
          <div>
            <div style="display:flex; justify-content:space-between; font-size:12.5px; font-weight:700; margin-bottom:4px;">
              <span>Chương ${c.chapter}</span>
              <span>Thành thạo ${c.masteryScore}% · Phủ ${c.coveragePct}%</span>
            </div>
            <div class="comp-bar-track"><div class="comp-bar-fill" style="width:${c.masteryScore}%; background:#0056B3;"></div></div>
            <div class="comp-bar-track" style="margin-top:4px; height:5px;"><div class="comp-bar-fill" style="width:${c.coveragePct}%; background:#F37021;"></div></div>
          </div>
        `).join('')}
        <div style="font-size:11.5px; color:var(--text-muted);">Xanh: Độ thành thạo · Cam: Độ phủ câu hỏi</div>
      </div>
    `;
  }

  const size = 240;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = 76;
  const n = chapters.length;
  const angleAt = i => (-Math.PI / 2) + (2 * Math.PI * i) / n;

  const gridRings = [0.25, 0.5, 0.75, 1].map(scale => {
    const pts = chapters.map((_, i) => {
      const a = angleAt(i);
      return `${(cx + Math.cos(a) * maxR * scale).toFixed(1)},${(cy + Math.sin(a) * maxR * scale).toFixed(1)}`;
    }).join(' ');
    return `<polygon points="${pts}" fill="none" stroke="var(--border)" stroke-width="1" />`;
  }).join('');

  const axes = chapters.map((c, i) => {
    const a = angleAt(i);
    const x2 = cx + Math.cos(a) * maxR;
    const y2 = cy + Math.sin(a) * maxR;
    const lx = cx + Math.cos(a) * (maxR + 22);
    const ly = cy + Math.sin(a) * (maxR + 18);
    return `
      <line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--border)" stroke-width="1" />
      <text x="${lx.toFixed(1)}" y="${(ly + 3).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">Ch.${c.chapter}</text>
    `;
  }).join('');

  const masteryPts = chapters.map((c, i) => {
    const a = angleAt(i);
    const r = maxR * (Math.max(4, c.masteryScore) / 100);
    return `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`;
  }).join(' ');

  const coveragePts = chapters.map((c, i) => {
    const a = angleAt(i);
    const r = maxR * (Math.max(4, c.coveragePct) / 100);
    return `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`;
  }).join(' ');

  return `
    <svg viewBox="0 0 ${size} ${size}" class="diagram-svg" style="max-width:250px;" role="img" aria-label="Biểu đồ radar năng lực theo chương">
      ${gridRings}
      ${axes}
      <polygon points="${coveragePts}" fill="rgba(243, 112, 33, 0.16)" stroke="#F37021" stroke-width="1.5" stroke-dasharray="4,2" />
      <polygon points="${masteryPts}" fill="rgba(0, 86, 179, 0.25)" stroke="#0056B3" stroke-width="2" />
    </svg>
    <div style="display:flex; justify-content:center; gap:14px; font-size:11.5px; color:var(--text-muted); margin-top:4px;">
      <span><strong style="color:#0056B3;">●</strong> Thành thạo</span>
      <span><strong style="color:#F37021;">●</strong> Độ phủ</span>
    </div>
  `;
}

function renderScoreLineSvg(scoreTrend, bundle) {
  if (scoreTrend.length === 0) {
    const defaultCfg = getDefaultExamConfig(bundle);
    if (defaultCfg) {
      return `<div style="padding:20px; text-align:center; color:var(--text-muted); font-size:13px;">
        <div>Chưa có lượt thi thử nào để vẽ biểu đồ.</div>
        <button type="button" id="ana-start-exam" class="btn btn-outline btn-sm" style="margin-top:10px;">Bắt đầu thi thử (${defaultCfg.questionCount} câu) →</button>
      </div>`;
    }
    if (bundle?.allQuestions?.length > 0) {
      const pracCount = Math.min(10, bundle.allQuestions.length);
      return `<div style="padding:20px; text-align:center; color:var(--text-muted); font-size:13px;">
        <div>Học phần này chưa có đề thi thử định sẵn.</div>
        <button type="button" id="ana-start-practice" class="btn btn-outline btn-sm" style="margin-top:10px;">Luyện tập (${pracCount} câu) →</button>
      </div>`;
    }
    return `<div style="padding:20px; text-align:center; color:var(--text-muted); font-size:13px;">
      <div>Chưa có đề thi thử hoặc câu hỏi cho học phần này.</div>
    </div>`;
  }
  const w = 420;
  const h = 160;
  const padX = 28;
  const padY = 18;
  const innerW = w - padX * 2;
  const innerH = h - padY * 2;

  const pts = scoreTrend.map((d, i) => {
    const x = scoreTrend.length === 1 ? padX + innerW / 2 : padX + (i / (scoreTrend.length - 1)) * innerW;
    const y = padY + innerH - (d.score10 / 10) * innerH;
    return { x, y, ...d };
  });

  const polyline = pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const dots = pts
    .map(
      p => `<circle cx="${p.x}" cy="${p.y}" r="4.5" fill="#F37021" stroke="#fff" stroke-width="1.5"/>
          <text x="${p.x}" y="${p.y - 9}" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">${p.score10}</text>`
    )
    .join('');

  return `
    <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Exam score trend chart" class="diagram-svg">
      <line x1="${padX}" y1="${padY}" x2="${w - padX}" y2="${padY}" stroke="#cbd5e1" stroke-dasharray="3,3" stroke-width="1"/>
      <text x="6" y="${padY + 4}" font-size="9.5" fill="currentColor">10</text>
      <line x1="${padX}" y1="${padY + innerH / 2}" x2="${w - padX}" y2="${padY + innerH / 2}" stroke="#cbd5e1" stroke-dasharray="3,3" stroke-width="1"/>
      <text x="10" y="${padY + innerH / 2 + 4}" font-size="9.5" fill="currentColor">5</text>
      <line x1="${padX}" y1="${padY}" x2="${padX}" y2="${h - padY}" stroke="#cbd5e1" stroke-width="1"/>
      <line x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="#cbd5e1" stroke-width="1"/>
      <text x="10" y="${h - padY + 3}" font-size="9.5" fill="currentColor">0</text>
      ${pts.length > 1 ? `<polyline fill="none" stroke="#0056B3" stroke-width="2.5" points="${polyline}" />` : ''}
      ${dots}
    </svg>
  `;
}

function renderDailyPracticeSvg(daily14) {
  const maxVal = Math.max(1, ...daily14.map(d => d.count));
  const w = 420;
  const h = 150;
  const barW = 20;
  const gap = 8;

  const bars = daily14
    .map((d, i) => {
      const barH = Math.round((d.count / maxVal) * 95);
      const x = 14 + i * (barW + gap);
      const y = 115 - barH;
      return `
        <rect x="${x}" y="${y}" width="${barW}" height="${Math.max(2, barH)}" rx="3" fill="${d.count > 0 ? '#0056B3' : '#cbd5e1'}" />
        <text x="${x + barW / 2}" y="132" text-anchor="middle" font-size="8.5" fill="currentColor">${d.shortDate.slice(3)}</text>
      `;
    })
    .join('');

  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Daily practice bar chart" class="diagram-svg">${bars}</svg>`;
}

export function renderAnalyticsView(root, { progress, chapterScopes, legacyHistory, bundle = DEFAULT_MAD101_BUNDLE, nowMs, actions }) {
  const scopes = chapterScopes && chapterScopes.length > 0 ? chapterScopes : [{ bundle, progress }];
  const defaultScopeIdx = Math.max(0, scopes.findIndex(s => s.bundle.scopeKey === bundle.scopeKey));
  let activeScopeIdx = defaultScopeIdx;

  function renderScopeContent() {
    const active = scopes[activeScopeIdx] || scopes[0];
    const b = active.bundle;
    const p = active.progress || {};
    const comp = buildCompetencyAnalytics(p, b, nowMs);
    const trends = examTrends(p.examHistory, nowMs);
    const signed = n => (n > 0 ? '+' : '') + n.toFixed(1);
    const trendHtml = trends.sample ? `
      <section class="card card-pad" style="margin-bottom:16px">
        <h2 style="font-size:17px;margin:0 0 12px">Xu hướng điểm thi</h2>
        <div class="grid-2">
          ${trends.windows.map(({days,current,previous,delta}) => `
            <div>
              <strong>${days} ngày gần đây</strong>
              <p>${current.count ? current.mean.toFixed(1) + '/10 · ' + current.count + ' bài' : 'Chưa có bài thi'}</p>
              <small>${delta === null ? 'Chưa đủ dữ liệu để so sánh' : signed(delta) + ' điểm so với ' + days + ' ngày trước đó (' + previous.count + ' bài)'}</small>
            </div>`).join('')}
        </div>
        ${trends.latest.length === 2 ? `<p>Hai lần thi mới nhất · ${trends.latest[1].score10.toFixed(1)} → ${trends.latest[0].score10.toFixed(1)}/10</p>` : ''}
        <p style="margin-bottom:0;color:var(--text-muted)">${trends.range ? 'Khoảng điểm giữa của ' + trends.sample + ' bài gần nhất (tứ phân vị) · ' + trends.range.map(v=>v.toFixed(1)).join(' – ') + '. Độ khó từng đề có thể khác nhau.' : 'Cần ít nhất 5 bài để ước tính khoảng điểm thường gặp.'}</p>
      </section>` : '';
    const data = buildAdvancedAnalytics(p, b.flashcards, nowMs, b);
    const { baseStats, fcStats, scoreTrend, examComparison, topicAccuracy, dailyPractice14, heatmap56 } = data;

    const scopeTabsHtml = scopes.length > 1
      ? `<div class="bank-scope-tabs" style="margin-bottom:0;" role="tablist" aria-label="Phạm vi phân tích năng lực">
          ${scopes.map((s, i) => `
            <button type="button" class="bank-scope-btn ${i === activeScopeIdx ? 'active' : ''}" data-analytics-scope="${i}" role="tab" aria-selected="${i === activeScopeIdx ? 'true' : 'false'}">
              ${escapeHtml(s.bundle.moduleId === 'ALL' ? 'Toàn bộ MAD101' : s.bundle.moduleCode)} (${(s.bundle.bankQuestions || s.bundle.allQuestions || []).length})
            </button>
          `).join('')}
        </div>`
      : '';

    const diffCardsHtml = comp.difficultyBreakdown.map(tier => {
      const tone = tier.level === 'easy' ? 'pill-green' : tier.level === 'medium' ? 'pill-amber' : 'pill-red';
      const fill = tier.level === 'easy' ? '#00A651' : tier.level === 'medium' ? '#f59e0b' : '#dc2626';
      const pct = tier.accuracyPct ?? 0;
      const drillCount = Math.min(10, tier.total);
      return `
        <div class="comp-diff-card">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:6px;">
            <span class="status-pill ${tone}">${escapeHtml(tier.label)}</span>
            <span style="font-size:12px; color:var(--text-muted);">${tier.attempted}/${tier.total} câu</span>
          </div>
          <div style="font-size:22px; font-weight:800;">${tier.accuracyPct === null ? '—' : `${tier.accuracyPct}%`}</div>
          <div style="font-size:12px; color:var(--text-muted); margin:2px 0 8px;">
            ${tier.attempted === 0 ? 'Chưa làm câu nào' : `Đúng ${tier.correct}/${tier.attempted}${tier.enoughSample ? '' : ' • Chưa đủ mẫu'}`}
          </div>
          <div class="comp-bar-track" style="margin-bottom:10px;"><div class="comp-bar-fill" style="width:${pct}%; background:${fill};"></div></div>
          <button type="button" class="btn btn-outline btn-sm" style="width:100%;" data-diff-drill="${tier.level}" ${tier.total === 0 ? 'disabled' : ''}>
            Luyện mức ${escapeHtml(tier.label)} (${drillCount})
          </button>
        </div>
      `;
    }).join('');

    const weakFamHtml = comp.skillFamilyReport.weakFamilies.length === 0
      ? `<div style="font-size:13px; color:var(--text-muted); padding:8px 0;">Chưa phát hiện dạng kỹ năng yếu (cần tối thiểu 2 câu đã làm dưới 70% đúng).</div>`
      : comp.skillFamilyReport.weakFamilies.map((f, idx) => `
          <div class="comp-family-row">
            <div style="min-width:0; flex:1;">
              <div style="font-size:13px; font-weight:700; overflow-wrap:anywhere;">${escapeHtml(f.label)}</div>
              <div style="font-size:12px; color:var(--text-muted);">Đúng ${f.correct}/${f.attempted} (${f.accuracyPct}%) · Ngân hàng: ${f.total} câu</div>
            </div>
            <button type="button" class="btn btn-outline btn-sm" data-weak-family="${idx}">Luyện dạng này</button>
          </div>
        `).join('');

    const strongFamHtml = comp.skillFamilyReport.strongFamilies.length === 0
      ? `<div style="font-size:13px; color:var(--text-muted); padding:8px 0;">Chưa có dạng kỹ năng đạt chuẩn vững vàng (≥ 3 câu, ≥ 80% đúng).</div>`
      : comp.skillFamilyReport.strongFamilies.map(f => `
          <div class="comp-family-row">
            <div style="min-width:0; flex:1;">
              <div style="font-size:13px; font-weight:700; overflow-wrap:anywhere;">${escapeHtml(f.label)}</div>
              <div style="font-size:12px; color:var(--text-muted);">Đúng ${f.correct}/${f.attempted} (${f.accuracyPct}%)</div>
            </div>
            <span class="status-pill pill-green">Vững vàng</span>
          </div>
        `).join('');

    const diag = comp.examDiagnostics;
    const totalDiag = Math.max(1, diag.totals.total);
    const okPct = diag.totals.total ? Math.round((diag.totals.correct / totalDiag) * 100) : 0;
    const badPct = diag.totals.total ? Math.round((diag.totals.wrongAnswered / totalDiag) * 100) : 0;
    const blankPct = diag.totals.total ? Math.max(0, 100 - okPct - badPct) : 0;

    const topicHeat = topicAccuracy.map(row => {
      const pct = row.examEnoughSample ? row.examPct : row.practiceEnoughSample ? row.practicePct : null;
      const mode = row.examEnoughSample ? 'Thi' : 'Luyện';
      const tone = pct === null ? 'slate' : pct < 60 ? 'red' : pct < 80 ? 'amber' : 'green';
      return `<button type="button" class="btn btn-outline topic-cell" data-practice-topic="${escapeHtml(row.topic)}">
        <span class="status-pill pill-${tone}">${pct === null ? 'Ít dữ liệu' : mode + ' · ' + pct + '%'}</span>
        <span>${escapeHtml(row.topic)}</span>
      </button>`;
    }).join('');
    const topicRows = topicAccuracy
      .map(row => {
        const examText =
          row.examPct === null
            ? '<span class="status-pill pill-slate">Chưa thi</span>'
            : `<span class="status-pill ${!row.examEnoughSample ? 'pill-amber' : row.examPct >= 75 ? 'pill-green' : 'pill-red'}">${row.examSample} (${row.examPct}%)${!row.examEnoughSample ? ' • Chưa đủ mẫu' : ''}</span>`;

        const pracText =
          row.practicePct === null
            ? '<span class="status-pill pill-slate">Chưa luyện</span>'
            : `<span class="status-pill ${!row.practiceEnoughSample ? 'pill-amber' : row.practicePct >= 75 ? 'pill-green' : 'pill-red'}">${row.practiceSample} (${row.practicePct}%)${!row.practiceEnoughSample ? ' • Chưa đủ mẫu' : ''}</span>`;

        return `
          <tr>
            <td><button type="button" class="btn btn-outline btn-sm" data-practice-topic="${escapeHtml(row.topic)}">${escapeHtml(row.topic)}</button></td>
            <td>${examText}</td>
            <td>${pracText}</td>
          </tr>
        `;
      })
      .join('');

    const heatmapCells = heatmap56
      .map(c => {
        const colors = ['#e2e8f0', '#bfdbfe', '#60a5fa', '#2563eb', '#1e3a8a'];
        return `<span title="${c.dateIso}: ${c.totalActs} hoạt động" style="width:14px; height:14px; border-radius:3px; background:${colors[c.level]}; display:inline-block;"></span>`;
      })
      .join('');

    const examCompareRows =
      examComparison.length === 0
        ? `<tr><td colspan="6" style="text-align:center; color:var(--text-muted); padding:18px;">Chưa có dữ liệu thi thử.</td></tr>`
        : examComparison
            .map(
              (e, i) => `
            <tr>
              <td>${new Date(e.submittedAt).toLocaleString('vi-VN')}</td>
              <td><strong>${escapeHtml(e.title)}</strong></td>
              <td>${e.correctCount}/${e.totalQuestions}</td>
              <td><strong>${e.score10.toFixed(2)}</strong></td>
              <td>${e.delta === null ? '—' : e.delta >= 0 ? `<span class="status-pill pill-green">+${e.delta}</span>` : `<span class="status-pill pill-red">${e.delta}</span>`}</td>
              <td style="text-align:right;"><button type="button" class="btn btn-outline btn-sm" data-open-exam-history="${i}">Xem lại</button></td>
            </tr>
          `
            )
            .join('');

    const legacyBlock =
      legacyHistory.length > 0 && b.scopeKey === bundle.scopeKey
        ? `
        <section class="card card-pad" style="margin-top:16px;">
          <span class="status-pill pill-slate">Chỉ đọc từ khóa fuflex_mad101_pt3_history_v1</span>
          <h2 style="margin:6px 0 10px; font-size:17px; font-weight:800;">Lịch sử FUFLEX cũ</h2>
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>Thời gian</th><th>Chế độ</th><th>Đúng</th><th>Điểm</th><th>Thời lượng</th><th></th></tr></thead>
              <tbody>
                ${legacyHistory
                  .map(
                    (h, i) => `<tr><td>${escapeHtml(h.timestamp || '—')}</td><td><strong>${escapeHtml(h.modeTitle || 'FUFLEX')}</strong></td><td>${h.correctCount ?? '—'}/${h.totalQuestions ?? '—'}</td><td>${h.score10 ?? '—'}</td><td>${escapeHtml(h.timeSpentFormatted || '—')}</td><td style="text-align:right;"><button type="button" class="btn btn-outline btn-sm" data-open-legacy-history="${i}">Xem lại</button></td></tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </section>
      `
        : '';

    root.innerHTML = `
      <section class="card card-pad" style="margin-bottom:16px;">
        <div class="comp-header-bar">
          <div>
            <span class="status-pill pill-blue">V5.3 · Dashboard phân tích năng lực</span>
            <h1 style="margin:6px 0 2px; font-size:21px; font-weight:800;">Năng lực học tập ${escapeHtml(b.subjectCode)} · ${escapeHtml(b.moduleId === 'ALL' ? 'Toàn bộ' : b.moduleCode)}</h1>
            <p style="margin:0; font-size:13px; color:var(--text-muted);">Đánh giá tổng hợp dựa trên độ chính xác có trọng số độ khó, độ phủ chương, khả năng ghi nhớ và tốc độ làm bài.</p>
          </div>
          ${scopeTabsHtml}
        </div>
      </section>

      ${trendHtml}
      <section class="grid-2" style="margin-bottom:16px;">
        <div class="card card-pad comp-hero-card">
          <div class="comp-hero-layout">
            <div style="flex:0 0 auto; text-align:center;">
              ${renderReadinessGaugeSvg(comp.readinessScore, comp.levelTone)}
              <div style="margin-top:4px;">
                <span class="status-pill pill-${comp.levelTone}">${escapeHtml(comp.levelLabel)}</span>
              </div>
              <div style="font-size:12px; color:var(--text-muted); margin-top:4px;">
                ${!comp.enoughData
                  ? `Cần tối thiểu ${comp.minSample} câu (hiện ${comp.uniqueAttempted})`
                  : baseStats.examCount >= 3
                    ? `Mức tham chiếu: <strong>${comp.projectedScore10.toFixed(1)}/10</strong> (từ ${baseStats.examCount} bài thi)`
                    : `Chưa đủ bài thi thử để ước lượng điểm (cần ≥ 3 bài)`}
              </div>
            </div>
            <div style="flex:1; min-width:200px; display:flex; flex-direction:column; gap:9px;">
              <div>
                <div class="comp-subscore-label"><span>Độ chính xác (trọng số khó)</span><strong>${comp.subScores.accuracyScore}%</strong></div>
                <div class="comp-bar-track"><div class="comp-bar-fill" style="width:${comp.subScores.accuracyScore}%; background:#0056B3;"></div></div>
              </div>
              <div>
                <div class="comp-subscore-label"><span>Độ phủ ngân hàng &amp; chương</span><strong>${comp.subScores.coverageScore}%</strong></div>
                <div class="comp-bar-track"><div class="comp-bar-fill" style="width:${comp.subScores.coverageScore}%; background:#F37021;"></div></div>
              </div>
              <div>
                <div class="comp-subscore-label"><span>Ghi nhớ &amp; khắc phục câu sai</span><strong>${comp.subScores.retentionScore}%</strong></div>
                <div class="comp-bar-track"><div class="comp-bar-fill" style="width:${comp.subScores.retentionScore}%; background:#00A651;"></div></div>
              </div>
              <div>
                <div class="comp-subscore-label"><span>Quản lý thời gian thi</span><strong>${comp.subScores.pacingScore}%</strong></div>
                <div class="comp-bar-track"><div class="comp-bar-fill" style="width:${comp.subScores.pacingScore}%; background:#7c3aed;"></div></div>
              </div>
            </div>
          </div>
        </div>

        <div class="card card-pad">
          <h2 style="margin:0 0 6px; font-size:16px; font-weight:800;">Bản đồ năng lực theo chương</h2>
          ${renderChapterRadarSvg(comp.chapterCompetency)}
        </div>
      </section>

      <section class="grid-4" style="margin-bottom:16px;">
        <div class="card stat-card">
          <div class="stat-label">Độ phủ ngân hàng</div>
          <div class="stat-val">${baseStats.uniqueAttemptedCount} / ${baseStats.totalQuestionsInBank}</div>
          <div class="stat-sub">${escapeHtml(b.subjectCode)} • ${escapeHtml(b.moduleCode)}</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">Điểm thi gần nhất</div>
          <div class="stat-val">${baseStats.latestExamScore !== null ? `${baseStats.latestExamScore.toFixed(2)}/10` : 'Chưa có'}</div>
          <div class="stat-sub">${baseStats.examCount} lượt thi thử</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">Flashcard</div>
          <div class="stat-val">${fcStats.total > 0 ? `${fcStats.learned} / ${fcStats.total}` : 'Không có'}</div>
          <div class="stat-sub">${fcStats.total > 0 ? `${fcStats.due} đến hạn • ${fcStats.masteredLongTerm} nhớ dài hạn` : 'Học phần chưa có flashcard'}</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">Câu sai đã khắc phục</div>
          <div class="stat-val" style="color:#00A651;">${baseStats.fixedCount}</div>
          <div class="stat-sub">${baseStats.needsReviewCount} câu đang cần ôn</div>
        </div>
      </section>

      <section class="card card-pad" style="margin-bottom:16px;">
        <h2 style="margin:0 0 4px; font-size:17px; font-weight:800;">Thành thạo theo mức độ khó</h2>
        <p style="margin:0 0 12px; font-size:12.5px; color:var(--text-muted);">Chọn bất kỳ mức nào để mở lượt luyện tập tập trung 1 chạm.</p>
        <div class="grid-3">${diffCardsHtml}</div>
      </section>

      <section class="grid-2" style="margin-bottom:16px;">
        <div class="card card-pad">
          <h2 style="margin:0 0 4px; font-size:16px; font-weight:800;">Dạng kỹ năng cần ưu tiên</h2>
          <p style="margin:0 0 8px; font-size:12.5px; color:var(--text-muted);">Tự động gom theo họ kỹ năng từ ngân hàng câu hỏi (&lt; 70% đúng, tối thiểu 2 câu).</p>
          <div style="display:flex; flex-direction:column; gap:8px;">${weakFamHtml}</div>
        </div>
        <div class="card card-pad">
          <h2 style="margin:0 0 4px; font-size:16px; font-weight:800;">Dạng kỹ năng thế mạnh &amp; Chẩn đoán thi</h2>
          <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:12px;">${strongFamHtml}</div>
          <div style="border-top:1px solid var(--border); padding-top:10px;">
            <div style="font-size:13px; font-weight:800; margin-bottom:6px;">
              Tốc độ &amp; mẫu lỗi (${diag.examCount} đề gần nhất)
            </div>
            ${diag.examCount === 0
              ? `<div style="font-size:12.5px; color:var(--text-muted);">Nộp ít nhất 1 đề thi thử để phân tích tốc độ và câu bỏ trống.</div>`
              : `
                <div class="comp-stacked-bar" role="img" aria-label="Phân bố Đúng ${okPct}%, Sai ${badPct}%, Bỏ trống ${blankPct}%">
                  <span style="width:${okPct}%; background:#00A651;" title="Đúng: ${diag.totals.correct}"></span>
                  <span style="width:${badPct}%; background:#dc2626;" title="Chọn sai: ${diag.totals.wrongAnswered}"></span>
                  <span style="width:${blankPct}%; background:#f59e0b;" title="Bỏ trống: ${diag.totals.blank}"></span>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:10px; font-size:12px; color:var(--text-muted); margin-top:6px;">
                  <span><strong style="color:#00A651;">●</strong> Đúng: ${diag.totals.correct}</span>
                  <span><strong style="color:#dc2626;">●</strong> Sai: ${diag.totals.wrongAnswered}</span>
                  <span><strong style="color:#f59e0b;">●</strong> Bỏ trống: ${diag.totals.blank}</span>
                  ${diag.totals.flaggedWrong > 0 ? `<span>⚑ Đánh cờ sai: ${diag.totals.flaggedWrong}</span>` : ''}
                </div>
                <ul style="margin:8px 0 0; padding-left:18px; font-size:12.5px; color:var(--text-muted); line-height:1.5;">
                  ${diag.adviceVi.map(a => `<li>${escapeHtml(a)}</li>`).join('')}
                </ul>
              `}
          </div>
        </div>
      </section>

      <section class="card card-pad" style="margin-bottom:16px">
        <div class="chapter-head">
          <h2 style="margin:0;font-size:18px">Ôn theo chương</h2>
          <select class="input-ctrl" id="chapter-scope" aria-label="Phạm vi ôn theo chương">
            ${scopes.map(({ bundle: sb }, i) => `<option value="${i}" ${i === activeScopeIdx ? 'selected' : ''}>${escapeHtml(sb.moduleId === 'ALL' ? 'Đề tổng hợp' : sb.moduleCode)}</option>`).join('')}
          </select>
        </div>
        <div id="chapter-report" aria-live="polite"></div>
      </section>

      <section class="grid-2" style="margin-bottom:16px;">
        <div class="card card-pad">
          <h2 style="margin:0 0 8px; font-size:16px; font-weight:800;">Điểm thi thử theo thời gian</h2>
          ${renderScoreLineSvg(scoreTrend, b)}
        </div>
        <div class="card card-pad">
          <h2 style="margin:0 0 8px; font-size:16px; font-weight:800;">Số câu luyện tập 14 ngày gần nhất</h2>
          ${renderDailyPracticeSvg(dailyPractice14)}
        </div>
      </section>

      <section class="card card-pad" style="margin-bottom:16px;">
        <h2 style="margin:0 0 6px; font-size:16px; font-weight:800;">Lịch hoạt động học tập (56 ngày gần nhất)</h2>
        <div style="display:flex; flex-wrap:wrap; gap:4px; margin-top:8px;">${heatmapCells}</div>
      </section>

      <section class="card card-pad" style="margin-bottom:16px;">
        <h2 style="margin:0;font-size:17px">Bản đồ chủ đề</h2>
        <p style="color:var(--text-muted);font-size:13px">Chọn một ô để luyện tối đa 10 câu. Ưu tiên kết quả thi khi đủ 3 câu, sau đó dùng kết quả luyện tập.</p>
        <div class="topic-heat">${topicHeat}</div>
        <h2 style="margin:0 0 4px; font-size:16px; font-weight:800;">Tỷ lệ đúng theo chuyên đề (Tách Luyện tập &amp; Thi thử)</h2>
        <p style="margin:0 0 10px; font-size:12.5px; color:var(--text-muted);">Chuyên đề dưới 3 câu đã thử sẽ ghi nhãn "Chưa đủ mẫu" để tránh kết luận sớm.</p>
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>Chuyên đề (bấm để luyện)</th><th>Thi thử</th><th>Luyện tập</th></tr></thead>
            <tbody>${topicRows}</tbody>
          </table>
        </div>
      </section>

      <section class="card card-pad">
        <h2 style="margin:0 0 10px; font-size:16px; font-weight:800;">So sánh kết quả các lần thi gần nhất</h2>
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>Thời gian</th><th>Chế độ</th><th>Số câu đúng</th><th>Điểm</th><th>Chênh lệch</th><th></th></tr></thead>
            <tbody>${examCompareRows}</tbody>
          </table>
        </div>
      </section>

      ${legacyBlock}
    `;

    root.querySelectorAll('[data-analytics-scope]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeScopeIdx = Number(btn.dataset.analyticsScope);
        renderScopeContent();
      });
    });

    root.querySelectorAll('[data-diff-drill]').forEach(btn => {
      btn.addEventListener('click', () => {
        const level = btn.dataset.diffDrill;
        const tier = comp.difficultyBreakdown.find(t => t.level === level);
        if (!tier || tier.total === 0) return;
        actions.startBankSession('practice', {
          scopeKeyOverride: b.scopeKey,
          configOverride: {
            unlimitedTime: true,
            countRaw: String(Math.min(10, tier.total)),
            filters: { progressive: false, prioritizeReview: true, difficulties: [level] }
          }
        });
      });
    });

    root.querySelectorAll('[data-weak-family]').forEach(btn => {
      btn.addEventListener('click', () => {
        const fam = comp.skillFamilyReport.weakFamilies[Number(btn.dataset.weakFamily)];
        if (!fam || fam.questionIds.length === 0) return;
        actions.startBankSession('practice', {
          scopeKeyOverride: b.scopeKey,
          fixedQuestionIds: fam.questionIds.slice(0, 10),
          configOverride: {
            unlimitedTime: true,
            shuffleQuestions: true,
            shuffleOptions: true
          }
        });
      });
    });

    const picker = root.querySelector('#chapter-scope');
    const report = root.querySelector('#chapter-report');
    function showChapters() {
      const idx = Number(picker.value);
      const { bundle: cb, progress: cp } = scopes[idx] || active;
      const bank = cb.bankQuestions || cb.allQuestions;
      const { rows, weak, secondsPerQuestion } = chapterReport(bank, cp);
      report.innerHTML = `
        <p class="chapter-note">Chỉ tính kết quả gần nhất của mỗi câu trong phạm vi này, kể cả câu bỏ trống khi thi. Dưới 3 câu chưa đủ để đánh giá.</p>
        ${secondsPerQuestion === null ? '' : `<p>Trung bình ${secondsPerQuestion} giây/câu · Tổng thời gian thi chia cho số câu trong các đề đã nộp.</p>`}
        ${weak.length ? `<strong>Nên ôn trước · dưới 70% đúng</strong>
          <div class="chapter-head">${weak.map((t, i) => `<button class="btn btn-outline btn-sm" data-weak="${i}">Luyện ${escapeHtml(t.topic)} · ${t.correct}/${t.attempted}</button>`).join('')}</div>` : ''}
        ${rows.map(r => {
          const pct = r.attempted ? Math.round(100 * r.correct / r.attempted) : 0;
          return `<div class="chapter-row">
            <div><strong>Chương ${r.chapter}</strong><small>Đã thử ${r.attempted}/${r.size}</small></div>
            <div><small>${r.attempted ? `Đúng ${r.correct}/${r.attempted} · ${pct}%${r.attempted < 3 ? ' · Ít dữ liệu' : ''}` : 'Chưa làm'}</small>
              <progress aria-label="Tỷ lệ đúng chương ${r.chapter}" value="${pct}" max="100"></progress></div>
            <button class="btn btn-outline btn-sm" data-chapter="${r.chapter}" aria-label="Luyện chương ${r.chapter}">Luyện ${Math.min(10, r.size)} câu</button>
          </div>`;
        }).join('')}`;
      report.querySelectorAll('button').forEach(btn => btn.addEventListener('click', () => {
        const topic = weak[btn.dataset.weak]?.topic;
        const chapter = Number(btn.dataset.chapter);
        const size = bank.filter(q => topic ? q.topic === topic : Number(q.chapter) === chapter).length;
        actions.startBankSession('practice', {
          scopeKeyOverride: cb.scopeKey,
          configOverride: {
            unlimitedTime: true,
            countRaw: String(Math.min(10, size)),
            filters: { prioritizeReview: true, balanceTopics: true, ...(topic ? { topics: [topic] } : { chapters: [chapter] }) }
          }
        });
      }));
    }
    if (picker && report) {
      picker.addEventListener('change', () => {
        activeScopeIdx = Number(picker.value);
        renderScopeContent();
        root.querySelector('#chapter-scope')?.focus();
      });
      showChapters();
    }

    const defaultExamCfg = getDefaultExamConfig(b);
    root.querySelector('#ana-start-exam')?.addEventListener('click', () => {
      if (defaultExamCfg) actions.startExam(defaultExamCfg.key, { scopeKey: b.scopeKey });
    });
    root.querySelector('#ana-start-practice')?.addEventListener('click', () => {
      if (typeof actions.startBankSession === 'function') {
        actions.startBankSession('practice', {
          scopeKeyOverride: b.scopeKey,
          configOverride: { countRaw: String(Math.min(10, b.allQuestions.length)), unlimitedTime: true }
        });
      } else {
        actions.startPractice({ topics: [], count: Math.min(10, b.allQuestions.length) });
      }
    });
    root.querySelectorAll('[data-practice-topic]').forEach(btn => {
      btn.addEventListener('click', () => {
        const topic = btn.dataset.practiceTopic;
        const size = (b.bankQuestions || b.allQuestions).filter(q => q.topic === topic).length;
        if (size) actions.startBankSession('practice', {
          scopeKeyOverride: b.scopeKey,
          configOverride: { countRaw: String(Math.min(size,10)), unlimitedTime: true,
            filters: { topics: [topic], prioritizeReview: true } }
        });
      });
    });
    root.querySelectorAll('[data-open-exam-history]').forEach(btn => {
      btn.addEventListener('click', () => actions.openExamHistory(Number(btn.dataset.openExamHistory), b.scopeKey));
    });
    root.querySelectorAll('[data-open-legacy-history]').forEach(btn => {
      btn.addEventListener('click', () => actions.openLegacyHistory(Number(btn.dataset.openLegacyHistory)));
    });

    renderMathIn(root);
  }

  renderScopeContent();
}
