import { computeProgressStats } from '../core/engine.js';
import { renderMathIn } from '../core/math.js';
import { TOPIC_ORDER } from '../data/questions.js';
import { formatMmSs } from './practiceExamView.js';

function renderTopicAccuracyRows(topicStatsMap) {
  return TOPIC_ORDER.map(topic => {
    const st = topicStatsMap[topic] || { correct: 0, attempted: 0, totalInBank: 0 };
    const pct = st.attempted > 0 ? Math.round((st.correct / st.attempted) * 100) : null;
    const statusText =
      st.attempted === 0
        ? '<span class="status-pill pill-slate">Chưa thử</span>'
        : `<span class="status-pill ${pct >= 75 ? 'pill-green' : pct >= 50 ? 'pill-amber' : 'pill-red'}">${st.correct}/${st.attempted} câu đã thử (${pct}%)</span>`;

    return `
      <tr>
        <td>
          <button type="button" class="btn btn-outline btn-sm" style="text-align: left; font-weight: 600;" data-practice-topic="${topic}">
            ${topic}
          </button>
        </td>
        <td>${st.totalInBank}</td>
        <td>${statusText}</td>
      </tr>
    `;
  }).join('');
}

export function renderProgressView(root, { progress, legacyHistory, actions }) {
  const stats = computeProgressStats(progress);

  const examHistoryRows =
    progress.examHistory.length === 0
      ? `<tr><td colspan="6" style="text-align:center; color:#475569; padding: 20px;">Chưa có dữ liệu thi thử trong phiên bản này.</td></tr>`
      : progress.examHistory
          .map(
            (item, idx) => `
          <tr>
            <td>${new Date(item.submittedAt).toLocaleString('vi-VN')}</td>
            <td><strong>${item.title}</strong></td>
            <td>${item.correctCount}/${item.totalQuestions} (Sai: ${item.wrongCount}, Trống: ${item.blankCount})</td>
            <td><span class="status-pill ${item.score10 >= 5 ? 'pill-green' : 'pill-red'}">${item.score10.toFixed(2)} / 10</span></td>
            <td>${formatMmSs(item.spentSeconds)}</td>
            <td style="text-align: right;">
              <button type="button" class="btn btn-outline btn-sm" data-open-exam-history="${idx}">Xem lại &amp; Chữa bài</button>
            </td>
          </tr>
        `
          )
          .join('');

  const legacyBlock =
    legacyHistory.length > 0
      ? `
      <section class="card card-pad" style="margin-top: 20px;">
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; margin-bottom: 10px;">
          <div>
            <span class="status-pill pill-slate">Chỉ đọc từ khóa fuflex_mad101_pt3_history_v1</span>
            <h2 style="margin: 6px 0 2px; font-size: 17px; font-weight: 800;">Lịch sử FUFLEX cũ trên trình duyệt này</h2>
          </div>
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>Thời gian nộp</th>
                <th>Chế độ</th>
                <th>Số câu đúng</th>
                <th>Điểm</th>
                <th>Thời gian</th>
                <th style="text-align: right;">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              ${legacyHistory
                .map(
                  (h, i) => `
                <tr>
                  <td>${h.timestamp || '—'}</td>
                  <td><strong>${h.modeTitle || 'Bài thi FUFLEX'}</strong></td>
                  <td>${h.correctCount ?? '—'} / ${h.totalQuestions ?? '—'}</td>
                  <td><strong>${h.score10 ?? '—'}</strong></td>
                  <td>${h.timeSpentFormatted || '—'}</td>
                  <td style="text-align: right;">
                    <button type="button" class="btn btn-outline btn-sm" data-open-legacy-history="${i}">Xem lại</button>
                  </td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </section>
    `
      : '';

  root.innerHTML = `
    <section class="grid-4" style="margin-bottom: 20px;">
      <div class="card stat-card">
        <div class="stat-label">Độ phủ ngân hàng</div>
        <div class="stat-val">${stats.uniqueAttemptedCount} / ${stats.totalQuestionsInBank}</div>
        <div class="stat-sub">Số ID câu khác nhau đã thử</div>
      </div>

      <div class="card stat-card">
        <div class="stat-label">Điểm thi gần nhất</div>
        <div class="stat-val" style="font-size: ${stats.latestExamScore !== null ? '26px' : '18px'};">
          ${stats.latestExamScore !== null ? `${stats.latestExamScore.toFixed(2)} / 10` : 'Chưa có dữ liệu'}
        </div>
        <div class="stat-sub">${stats.avgExamScore !== null ? `TB: ${stats.avgExamScore.toFixed(2)} • Cao nhất: ${stats.bestExamScore.toFixed(2)}` : 'Chưa có lượt thi thử'}</div>
      </div>

      <div class="card stat-card">
        <div class="stat-label">Bài học đã xác nhận</div>
        <div class="stat-val">${stats.learnedCount} / ${stats.totalLessons}</div>
        <div class="stat-sub">Chuyên đề Chương 10 &amp; 11</div>
      </div>

      <div class="card stat-card">
        <div class="stat-label">Câu cần ôn</div>
        <div class="stat-val" style="color: ${stats.needsReviewCount > 0 ? '#dc2626' : '#00a651'};">${stats.needsReviewCount}</div>
        <div class="stat-sub">${stats.fixedCount} đã sửa • ${stats.starredCount} đánh sao</div>
      </div>
    </section>

    <section class="grid-2" style="margin-bottom: 20px;">
      <div class="card card-pad">
        <h2 style="margin: 0 0 4px; font-size: 16.5px; font-weight: 800;">Kết quả theo chủ đề — Thi thử</h2>
        <p style="margin: 0 0 12px; font-size: 12.5px; color: #475569;">Tính theo kết quả gần nhất của từng câu đã thi. Bấm tên chủ đề để luyện ngay.</p>
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>Chủ đề (bấm để luyện)</th>
                <th>Ngân hàng</th>
                <th>Kết quả thi gần nhất</th>
              </tr>
            </thead>
            <tbody>${renderTopicAccuracyRows(stats.examTopicStats)}</tbody>
          </table>
        </div>
      </div>

      <div class="card card-pad">
        <h2 style="margin: 0 0 4px; font-size: 16.5px; font-weight: 800;">Kết quả theo chủ đề — Luyện tập</h2>
        <p style="margin: 0 0 12px; font-size: 12.5px; color: #475569;">Tách riêng hoàn toàn khỏi điểm thi thử; chỉ ghi nhận 1 lần cho mỗi câu đã kiểm tra.</p>
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>Chủ đề (bấm để luyện)</th>
                <th>Ngân hàng</th>
                <th>Kết quả luyện gần nhất</th>
              </tr>
            </thead>
            <tbody>${renderTopicAccuracyRows(stats.practiceTopicStats)}</tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="card card-pad">
      <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-bottom: 12px;">
        <div>
          <h2 style="margin: 0 0 2px; font-size: 17px; font-weight: 800;">Lịch sử thi thử</h2>
          <p style="margin: 0; font-size: 12.5px; color: #475569;">Dữ liệu được lưu cục bộ trên trình duyệt hiện tại.</p>
        </div>
        <button type="button" id="btn-clear-study-data" class="btn btn-danger-soft btn-sm">Xóa dữ liệu học tập mới</button>
      </div>
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th>Thời gian nộp</th>
              <th>Chế độ thi</th>
              <th>Kết quả</th>
              <th>Điểm</th>
              <th>Thời gian</th>
              <th style="text-align: right;">Thao tác</th>
            </tr>
          </thead>
          <tbody>${examHistoryRows}</tbody>
        </table>
      </div>
    </section>

    ${legacyBlock}
  `;

  root.querySelectorAll('[data-practice-topic]').forEach(btn => {
    btn.addEventListener('click', () => actions.startTopicPractice(btn.dataset.practiceTopic));
  });

  root.querySelectorAll('[data-open-exam-history]').forEach(btn => {
    btn.addEventListener('click', () => actions.openExamHistory(Number(btn.dataset.openExamHistory)));
  });

  root.querySelectorAll('[data-open-legacy-history]').forEach(btn => {
    btn.addEventListener('click', () => actions.openLegacyHistory(Number(btn.dataset.openLegacyHistory)));
  });

  root.querySelector('#btn-clear-study-data')?.addEventListener('click', () => actions.confirmClearStudyData());

  renderMathIn(root);
}
