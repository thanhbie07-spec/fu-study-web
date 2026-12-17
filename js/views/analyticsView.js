import { escapeHtml } from '../core/sanitize.js';
import { chapterReport, buildAdvancedAnalytics } from '../core/analytics.js';
import { renderMathIn } from '../core/math.js';
import { DEFAULT_MAD101_BUNDLE, getDefaultExamConfig } from '../core/subjectCatalog.js';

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
  const data = buildAdvancedAnalytics(progress, bundle.flashcards, nowMs, bundle);
  const { baseStats, fcStats, scoreTrend, examComparison, topicAccuracy, dailyPractice14, heatmap56 } = data;

  const scopes = chapterScopes || [{bundle,progress}];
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
            <td><strong>${e.title}</strong></td>
            <td>${e.correctCount}/${e.totalQuestions}</td>
            <td><strong>${e.score10.toFixed(2)}</strong></td>
            <td>${e.delta === null ? '—' : e.delta >= 0 ? `<span class="status-pill pill-green">+${e.delta}</span>` : `<span class="status-pill pill-red">${e.delta}</span>`}</td>
            <td style="text-align:right;"><button type="button" class="btn btn-outline btn-sm" data-open-exam-history="${i}">Xem lại</button></td>
          </tr>
        `
          )
          .join('');

  const legacyBlock =
    legacyHistory.length > 0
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
                  (h, i) => `<tr><td>${h.timestamp || '—'}</td><td><strong>${h.modeTitle || 'FUFLEX'}</strong></td><td>${h.correctCount ?? '—'}/${h.totalQuestions ?? '—'}</td><td>${h.score10 ?? '—'}</td><td>${h.timeSpentFormatted || '—'}</td><td style="text-align:right;"><button type="button" class="btn btn-outline btn-sm" data-open-legacy-history="${i}">Xem lại</button></td></tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </section>
    `
      : '';

  root.innerHTML = `
    <section class="grid-4" style="margin-bottom:16px;">
      <div class="card stat-card">
        <div class="stat-label">Độ phủ ngân hàng</div>
        <div class="stat-val">${baseStats.uniqueAttemptedCount} / ${baseStats.totalQuestionsInBank}</div>
        <div class="stat-sub">${bundle.subjectCode} • ${bundle.moduleCode}</div>
      </div>
      <div class="card stat-card">
        <div class="stat-label">Điểm thi gần nhất</div>
        <div class="stat-val">${baseStats.latestExamScore !== null ? `${baseStats.latestExamScore.toFixed(2)}/10` : 'Chưa có dữ liệu'}</div>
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

    <section class="card card-pad" style="margin-bottom:16px">
      <div class="chapter-head">
        <h2 style="margin:0;font-size:18px">Ôn theo chương</h2>
        <select class="input-ctrl" id="chapter-scope" aria-label="Phạm vi ôn theo chương">
          ${scopes.map(({bundle:b},i)=>`<option value="${i}" ${b.scopeKey===bundle.scopeKey?'selected':''}>${escapeHtml(b.moduleId==='ALL'?'Đề tổng hợp':b.moduleCode)}</option>`).join('')}
        </select>
      </div>
      <div id="chapter-report" aria-live="polite"></div>
    </section>
    <section class="grid-2" style="margin-bottom:16px;">
      <div class="card card-pad">
        <h2 style="margin:0 0 8px; font-size:16px; font-weight:800;">Điểm thi thử theo thời gian</h2>
        ${renderScoreLineSvg(scoreTrend, bundle)}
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

  const picker = root.querySelector('#chapter-scope');
  const report = root.querySelector('#chapter-report');
  function showChapters() {
    const {bundle:b,progress:p} = scopes[Number(picker.value)];
    const bank = b.bankQuestions || b.allQuestions;
    const {rows,weak,secondsPerQuestion} = chapterReport(bank,p);
    report.innerHTML = `
      <p class="chapter-note">Chỉ tính kết quả gần nhất của mỗi câu trong phạm vi này, kể cả câu bỏ trống khi thi. Dưới 3 câu chưa đủ để đánh giá.</p>
      ${secondsPerQuestion === null ? '' : `<p>Trung bình ${secondsPerQuestion} giây/câu · Tổng thời gian thi chia cho số câu trong các đề đã nộp.</p>`}
      ${weak.length ? `<strong>Nên ôn trước · dưới 70% đúng</strong>
        <div class="chapter-head">${weak.map((t,i)=>`<button class="btn btn-outline btn-sm" data-weak="${i}">Luyện ${escapeHtml(t.topic)} · ${t.correct}/${t.attempted}</button>`).join('')}</div>` : ''}
      ${rows.map(r=>{
        const pct = r.attempted ? Math.round(100*r.correct/r.attempted) : 0;
        return `<div class="chapter-row">
          <div><strong>Chương ${r.chapter}</strong><small>Đã thử ${r.attempted}/${r.size}</small></div>
          <div><small>${r.attempted ? `Đúng ${r.correct}/${r.attempted} · ${pct}%${r.attempted<3?' · Ít dữ liệu':''}` : 'Chưa làm'}</small>
            <progress aria-label="Tỷ lệ đúng chương ${r.chapter}" value="${pct}" max="100"></progress></div>
          <button class="btn btn-outline btn-sm" data-chapter="${r.chapter}" aria-label="Luyện chương ${r.chapter}">Luyện ${Math.min(10,r.size)} câu</button>
        </div>`;
      }).join('')}`;
    report.querySelectorAll('button').forEach(btn=>btn.addEventListener('click',()=>{
      const topic = weak[btn.dataset.weak]?.topic;
      const chapter = Number(btn.dataset.chapter);
      const size = bank.filter(q=>topic ? q.topic===topic : Number(q.chapter)===chapter).length;
      actions.startBankSession('practice',{scopeKeyOverride:b.scopeKey,configOverride:{
        unlimitedTime:true,countRaw:String(Math.min(10,size)),
        filters:{prioritizeReview:true,balanceTopics:true,...(topic?{topics:[topic]}:{chapters:[chapter]})}
      }});
    }));
  }
  if (picker && report) {
    picker.addEventListener('change',showChapters);
    showChapters();
  }
  const defaultExamCfg = getDefaultExamConfig(bundle);
  root.querySelector('#ana-start-exam')?.addEventListener('click', () => {
    if (defaultExamCfg) actions.startExam(defaultExamCfg.key);
  });
  root.querySelector('#ana-start-practice')?.addEventListener('click', () => {
    actions.startPractice({ topics: [], count: Math.min(10, bundle.allQuestions.length) });
  });
  root.querySelectorAll('[data-practice-topic]').forEach(btn => {
    btn.addEventListener('click', () => actions.startTopicPractice(btn.dataset.practiceTopic));
  });
  root.querySelectorAll('[data-open-exam-history]').forEach(btn => {
    btn.addEventListener('click', () => actions.openExamHistory(Number(btn.dataset.openExamHistory)));
  });
  root.querySelectorAll('[data-open-legacy-history]').forEach(btn => {
    btn.addEventListener('click', () => actions.openLegacyHistory(Number(btn.dataset.openLegacyHistory)));
  });

  renderMathIn(root);
}
