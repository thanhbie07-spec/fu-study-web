import { getLocalDateIso } from '../core/engine.js';
import { renderMathIn } from '../core/math.js';
import {
  buildMultiDaySchedule,
  buildSmartReviewQueue,
  generateStudyPlan,
  INTENSITY_LABELS,
  PHASE_META
} from '../core/planner.js';
import { escapeHtml } from '../core/sanitize.js';
import { DEFAULT_MAD101_BUNDLE } from '../core/subjectCatalog.js';

function addDaysIso(iso, delta) {
  const ms = Date.parse(`${iso}T00:00:00`);
  if (!Number.isFinite(ms)) return iso;
  return getLocalDateIso(ms + delta * 24 * 60 * 60 * 1000);
}

export function renderPlannerView(root, { progress, bundle = DEFAULT_MAD101_BUNDLE, nowMs, actions }) {
  const todayIso = getLocalDateIso(nowMs);
  const plan = generateStudyPlan(progress, bundle.flashcards, todayIso, bundle);
  const queue = buildSmartReviewQueue(progress, bundle, nowMs);
  const schedule = buildMultiDaySchedule(progress, bundle, todayIso);
  const cfg = plan.planCfg;
  const vel = plan.velocity;

  let activePhaseFilter = 'all';

  const tasksHtml = plan.tasks
    .map(t => {
      let actionBtn = '';
      if (t.actionType === 'flashcards_due' || t.actionType === 'flashcards') {
        actionBtn = `<button type="button" class="btn btn-outline btn-sm planner-go-btn" data-go="flashcards">Mở Flashcards →</button>`;
      } else if (t.actionType === 'mistakes') {
        actionBtn = `<button type="button" class="btn btn-outline btn-sm planner-go-btn" data-go="mistakes">Mở Sổ câu sai →</button>`;
      } else if (t.actionType === 'practice_topic') {
        actionBtn = `<button type="button" class="btn btn-outline btn-sm planner-prac-btn" data-topic="${escapeHtml(t.topic)}">Luyện ngay →</button>`;
      } else if (t.actionType === 'learn_topic') {
        actionBtn = `<button type="button" class="btn btn-outline btn-sm planner-learn-btn" data-topic="${escapeHtml(t.topic)}">Học bài →</button>`;
      } else if (t.actionType === 'practice_all') {
        actionBtn = `<button type="button" class="btn btn-outline btn-sm planner-go-btn" data-go="practice">Luyện tập →</button>`;
      } else {
        actionBtn = `<button type="button" class="btn btn-outline btn-sm planner-go-btn" data-go="exam">Vào Thi thử →</button>`;
      }

      return `
        <div class="card card-pad" style="display:flex; align-items:flex-start; justify-content:space-between; flex-wrap:wrap; gap:10px; ${t.done ? 'opacity:0.74;' : ''}">
          <label style="display:flex; align-items:flex-start; gap:10px; flex:1; min-width:220px; cursor:pointer;">
            <input type="checkbox" class="planner-task-cb" data-task-id="${t.id}" ${t.done ? 'checked' : ''} style="margin-top:4px; width:17px; height:17px;" />
            <div>
              <div style="font-weight:700; font-size:14px; ${t.done ? 'text-decoration:line-through;' : ''}">
                [Ưu tiên ${t.priority}] ${escapeHtml(t.title)}
                ${t.autoDone ? '<span class="status-pill pill-green" style="margin-left:6px; font-size:11px;">Tự động ghi nhận</span>' : ''}
              </div>
              <div style="font-size:12.5px; color:var(--text-muted); margin-top:2px;">${escapeHtml(t.detail)}</div>
              ${t.progressText ? `<div style="font-size:12px; color:var(--fpt-blue); font-weight:600; margin-top:3px;">${escapeHtml(t.progressText)}</div>` : ''}
            </div>
          </label>
          <div>${actionBtn}</div>
        </div>
      `;
    })
    .join('');

  function renderTimelineGrid() {
    const grid = root.querySelector('#planner-timeline-grid');
    if (!grid) return;
    const items = activePhaseFilter === 'all'
      ? schedule.days
      : schedule.days.filter(d => d.phaseKey === activePhaseFilter);

    if (items.length === 0) {
      grid.innerHTML = `<div style="padding:14px; color:var(--text-muted); font-size:13px;">Không có ngày nào thuộc giai đoạn này trong lịch hiện tại.</div>`;
      return;
    }

    grid.innerHTML = items.map(d => `
      <div class="plan-day-card ${d.isToday ? 'is-today' : ''}">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:6px;">
          <strong style="font-size:13px;">${d.isToday ? 'Hôm nay' : `Ngày ${d.dayNumber}`} · ${d.dateIso.slice(5)}</strong>
          <span class="status-pill pill-${d.phaseTone}" style="font-size:11px;">${escapeHtml(d.phaseLabel)}</span>
        </div>
        <div style="font-size:12.5px; color:var(--text-muted); line-height:1.45;">
          <div>🎯 <strong>${d.plannedQuestions} câu</strong> · ~${d.plannedMinutes} phút</div>
          ${d.lessonTopic ? `<div style="overflow-wrap:anywhere;">📖 Học: ${escapeHtml(d.lessonTopic)}</div>` : ''}
          ${!d.lessonTopic && d.focusTopics.length > 0 ? `<div style="overflow-wrap:anywhere;">🔍 Trọng tâm: ${escapeHtml(d.focusTopics[0])}</div>` : ''}
          ${d.isMockExamDay ? `<div style="color:var(--fpt-orange); font-weight:700; margin-top:2px;">📝 Có đề thi thử tổng duyệt</div>` : ''}
        </div>
      </div>
    `).join('');
  }

  root.innerHTML = `
    <section class="card card-pad plan-smart-hero" style="margin-bottom:16px;">
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;">
        <div style="min-width:220px; flex:1;">
          <span class="status-pill pill-blue">V5.4 · Lịch ôn thi thông minh</span>
          <h1 style="margin:6px 0 4px; font-size:21px; font-weight:800;">Phiên ôn thông minh hôm nay</h1>
          <p style="margin:0; font-size:13px; color:var(--text-muted);">
            Tự động ghép câu sai quá hạn, chuyên đề giảm trí nhớ và câu mới theo tỉ lệ độ khó 30/40/30.
          </p>
          <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:10px;">
            <span class="status-pill pill-slate">🔥 Streak: ${vel.currentStreakDays} ngày (kỷ lục ${vel.longestStreakDays})</span>
            <span class="status-pill pill-blue">7 ngày qua: ${vel.questionsLast7} câu (${vel.adherencePctLast7}% đều đặn)</span>
            ${queue.dueFlashcardCount > 0 ? `<span class="status-pill pill-amber">Flashcard đến hạn: ${queue.dueFlashcardCount}</span>` : ''}
            ${queue.overdueMistakeCount > 0 ? `<span class="status-pill pill-red">Câu sai/nhắc lại: ${queue.overdueMistakeCount}</span>` : ''}
            ${queue.decayingTopics.length > 0 ? `<span class="status-pill pill-amber">Chuyên đề cần củng cố: ${queue.decayingTopics.length}</span>` : ''}
          </div>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          <button type="button" id="btn-start-smart-session" class="btn btn-primary btn-sm" ${queue.recommendedCount === 0 ? 'disabled' : ''}>
            ⚡ Bắt đầu phiên ôn hôm nay (${queue.recommendedCount} câu)
          </button>
          <button type="button" id="btn-start-smart-exam" class="btn btn-outline btn-sm" ${queue.recommendedCount === 0 ? 'disabled' : ''}>
            Thi thử nhanh
          </button>
        </div>
      </div>
      ${vel.missedDaysSinceLastActive >= 2 ? `
        <div class="plan-alert-box" style="margin-top:12px;">
          Bạn đã tạm nghỉ <strong>${vel.missedDaysSinceLastActive}</strong> ngày. Bấm <strong>"Điều chỉnh khi bỏ lỡ ngày"</strong> bên dưới để tự phân bổ lại khối lượng hợp lý.
        </div>
      ` : ''}
      ${schedule.overloadWarning ? `
        <div class="plan-alert-box" style="margin-top:10px;">
          Khung giờ hiện tại đủ cho khoảng <strong>${schedule.capacity} câu/ngày</strong>. Mục tiêu cần ${schedule.requiredDailyForExam} câu/ngày. Ưu tiên câu sai và chủ đề yếu.
        </div>
      ` : ''}
    </section>

    <section class="grid-2" style="margin-bottom:16px;">
      <div class="card card-pad">
        <h2 style="margin:0 0 4px; font-size:18px; font-weight:800;">Thiết lập mục tiêu học tập</h2>
        <p style="margin:0 0 12px; font-size:13px; color:var(--text-muted);">Kế hoạch hằng ngày được tính từ tiến độ thực tế và ngày thi của bạn.</p>

        <div class="grid-2" style="gap:10px;">
          <div>
            <label for="plan-exam-date" style="display:block; font-size:12px; font-weight:700; margin-bottom:4px;">Ngày thi dự kiến</label>
            <input id="plan-exam-date" type="date" class="input-ctrl" style="width:100%;" value="${cfg.examDate || ''}" />
            <div style="display:flex; flex-wrap:wrap; gap:4px; margin-top:5px;">
              <button type="button" class="bank-chip plan-date-preset" data-days="7">+7 ngày</button>
              <button type="button" class="bank-chip plan-date-preset" data-days="14">+14 ngày</button>
              <button type="button" class="bank-chip plan-date-preset" data-days="30">+30 ngày</button>
            </div>
          </div>
          <div>
            <label for="plan-target-score" style="display:block; font-size:12px; font-weight:700; margin-bottom:4px;">Điểm mục tiêu (/10)</label>
            <input id="plan-target-score" type="number" min="5" max="10" step="0.5" class="input-ctrl" style="width:100%;" value="${cfg.targetScore || 8}" />
          </div>
          <div>
            <label for="plan-daily-mins" style="display:block; font-size:12px; font-weight:700; margin-bottom:4px;">Số phút học / ngày</label>
            <input id="plan-daily-mins" type="number" min="15" max="240" class="input-ctrl" style="width:100%;" value="${cfg.dailyMinutes || 45}" />
          </div>
          <div>
            <label for="plan-daily-qs" style="display:block; font-size:12px; font-weight:700; margin-bottom:4px;">Số câu luyện / ngày</label>
            <input id="plan-daily-qs" type="number" min="1" max="60" class="input-ctrl" style="width:100%;" value="${cfg.dailyQuestions || 15}" />
            ${bundle.allQuestions.length > 0 && (cfg.dailyQuestions || 15) > bundle.allQuestions.length ? `<div style="font-size:11.5px; color:var(--text-muted); margin-top:4px;">Mục tiêu ngày giữ nguyên ${cfg.dailyQuestions || 15} câu; mỗi lượt luyện chọn tối đa ${bundle.allQuestions.length} câu khác nhau.</div>` : ''}
          </div>
        </div>

        <div style="margin-top:10px;">
          <label for="plan-intensity" style="display:block; font-size:12px; font-weight:700; margin-bottom:4px;">Cường độ lộ trình</label>
          <select id="plan-intensity" class="input-ctrl" style="width:100%;">
            ${Object.entries(INTENSITY_LABELS).map(([k, label]) => `<option value="${k}" ${(cfg.intensity || 'balanced') === k ? 'selected' : ''}>${escapeHtml(label)}</option>`).join('')}
          </select>
        </div>

        <div style="margin-top:14px; display:flex; flex-wrap:wrap; gap:8px;">
          <button type="button" id="btn-save-plan" class="btn btn-primary btn-sm">Lưu mục tiêu</button>
          <button type="button" id="btn-adjust-missed" class="btn btn-outline btn-sm">Điều chỉnh khi bỏ lỡ ngày</button>
        </div>
        ${cfg.lastAdjustedAt ? `<div style="margin-top:8px; font-size:12px; color:var(--text-muted);">Đã điều chỉnh khối lượng gần nhất: ${cfg.lastAdjustedAt}</div>` : ''}
      </div>

      <div class="card card-pad" style="display:flex; flex-direction:column; justify-content:space-between;">
        <div>
          <span class="status-pill pill-blue">Hôm nay: ${todayIso}</span>
          <h2 style="margin:8px 0 4px; font-size:20px; font-weight:800;">Tiến độ nhiệm vụ hôm nay</h2>
          <p style="margin:0; font-size:13px; color:var(--text-muted);">
            ${plan.daysLeft !== null ? `Còn <strong>${plan.daysLeft}</strong> ngày tới kỳ thi dự kiến.` : 'Chưa đặt ngày thi — đang hiển thị lộ trình 14 ngày cuốn chiếu.'}
          </p>
        </div>

        <div style="margin-top:16px;">
          <div style="display:flex; justify-content:space-between; font-size:13px; font-weight:700; margin-bottom:6px;">
            <span>Hoàn thành ${plan.doneCount}/${plan.totalTasks} nhiệm vụ</span>
            <span>${plan.completionPct}%</span>
          </div>
          <div style="height:10px; background:var(--border); border-radius:999px; overflow:hidden;">
            <div style="height:100%; width:${plan.completionPct}%; background:#00A651;"></div>
          </div>
        </div>
      </div>
    </section>

    <section class="card card-pad" style="margin-bottom:16px;">
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px;">
        <div>
          <h2 style="margin:0; font-size:17px; font-weight:800;">Lộ trình thích ứng ${schedule.isRolling ? '14 ngày cuốn chiếu' : `${schedule.horizonDays} ngày tới kỳ thi`}</h2>
          <div style="font-size:12.5px; color:var(--text-muted);">Cường độ: <strong>${escapeHtml(schedule.intensityLabel)}</strong> · Gợi ý ${schedule.baseDailyQs} câu/ngày</div>
          <p style="font-size:13px;margin:6px 0">Dành ${schedule.reviewMinutes} phút để sửa bài. ${schedule.belowTarget ? "Điểm gần đây dưới mục tiêu nên lịch dành thêm thời gian ôn lỗi." : ""} Ước tính ${schedule.secondsPerQuestion} giây/câu theo tốc độ thi gần đây (mặc định 90 giây khi chưa đủ 3 bài).</p>
        </div>
        <div class="bank-quick-chips" role="tablist" aria-label="Lọc giai đoạn lộ trình">
          <button type="button" class="bank-chip active" data-phase-filter="all">Tất cả (${schedule.days.length})</button>
          ${Object.values(PHASE_META).map(pm => `<button type="button" class="bank-chip" data-phase-filter="${pm.key}">${escapeHtml(pm.shortLabel)}</button>`).join('')}
        </div>
      </div>
      <div id="planner-timeline-grid" class="plan-timeline-grid"></div>
    </section>

    <section style="display:flex; flex-direction:column; gap:10px;">
      <h2 style="margin:0; font-size:17px; font-weight:800;">Checklist ưu tiên hôm nay</h2>
      ${tasksHtml}
    </section>
  `;

  renderTimelineGrid();

  root.querySelector('#btn-start-smart-session')?.addEventListener('click', () => {
    actions.startSmartStudySession({ mode: 'practice' });
  });
  root.querySelector('#btn-start-smart-exam')?.addEventListener('click', () => {
    actions.startSmartStudySession({ mode: 'exam' });
  });

  root.querySelectorAll('.plan-date-preset').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = root.querySelector('#plan-exam-date');
      if (input) input.value = addDaysIso(todayIso, Number(btn.dataset.days) || 14);
    });
  });

  root.querySelectorAll('[data-phase-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      activePhaseFilter = btn.dataset.phaseFilter;
      root.querySelectorAll('[data-phase-filter]').forEach(b => b.classList.toggle('active', b === btn));
      renderTimelineGrid();
    });
  });

  root.querySelector('#btn-save-plan')?.addEventListener('click', () => {
    actions.updateStudyPlan({
      examDate: root.querySelector('#plan-exam-date')?.value || null,
      targetScore: Number(root.querySelector('#plan-target-score')?.value) || 8.0,
      dailyMinutes: Number(root.querySelector('#plan-daily-mins')?.value) || 45,
      dailyQuestions: Number(root.querySelector('#plan-daily-qs')?.value) || 15,
      intensity: root.querySelector('#plan-intensity')?.value || 'balanced'
    });
  });

  root.querySelector('#btn-adjust-missed')?.addEventListener('click', () => actions.adjustMissedPlan());

  root.querySelectorAll('.planner-task-cb').forEach(cb => {
    cb.addEventListener('change', () => actions.toggleDailyTask(todayIso, cb.dataset.taskId));
  });

  root.querySelectorAll('.planner-go-btn').forEach(btn => {
    btn.addEventListener('click', () => actions.navigate(btn.dataset.go));
  });
  root.querySelectorAll('.planner-prac-btn').forEach(btn => {
    btn.addEventListener('click', () => actions.startTopicPractice(btn.dataset.topic));
  });
  root.querySelectorAll('.planner-learn-btn').forEach(btn => {
    btn.addEventListener('click', () => actions.openLesson(btn.dataset.topic));
  });

  renderMathIn(root);
}
