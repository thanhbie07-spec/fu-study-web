import { getLocalDateIso } from '../core/engine.js';
import { renderMathIn } from '../core/math.js';
import { generateStudyPlan } from '../core/planner.js';
import { DEFAULT_MAD101_BUNDLE } from '../core/subjectCatalog.js';

export function renderPlannerView(root, { progress, bundle = DEFAULT_MAD101_BUNDLE, nowMs, actions }) {
  const todayIso = getLocalDateIso(nowMs);
  const plan = generateStudyPlan(progress, bundle.flashcards, todayIso, bundle);
  const cfg = plan.planCfg;

  const tasksHtml = plan.tasks
    .map(t => {
      let actionBtn = '';
      if (t.actionType === 'flashcards_due' || t.actionType === 'flashcards') {
        actionBtn = `<button type="button" class="btn btn-outline btn-sm planner-go-btn" data-go="flashcards">Mở Flashcards →</button>`;
      } else if (t.actionType === 'mistakes') {
        actionBtn = `<button type="button" class="btn btn-outline btn-sm planner-go-btn" data-go="mistakes">Mở Sổ câu sai →</button>`;
      } else if (t.actionType === 'practice_topic') {
        actionBtn = `<button type="button" class="btn btn-outline btn-sm planner-prac-btn" data-topic="${t.topic}">Luyện ngay →</button>`;
      } else if (t.actionType === 'learn_topic') {
        actionBtn = `<button type="button" class="btn btn-outline btn-sm planner-learn-btn" data-topic="${t.topic}">Học bài →</button>`;
      } else if (t.actionType === 'practice_all') {
        actionBtn = `<button type="button" class="btn btn-outline btn-sm planner-go-btn" data-go="practice">Luyện tập →</button>`;
      } else {
        actionBtn = `<button type="button" class="btn btn-outline btn-sm planner-go-btn" data-go="exam">Vào Thi thử →</button>`;
      }

      return `
        <div class="card card-pad" style="display:flex; align-items:flex-start; justify-content:space-between; flex-wrap:wrap; gap:10px; ${t.done ? 'opacity:0.72;' : ''}">
          <label style="display:flex; align-items:flex-start; gap:10px; flex:1; min-width:220px; cursor:pointer;">
            <input type="checkbox" class="planner-task-cb" data-task-id="${t.id}" ${t.done ? 'checked' : ''} style="margin-top:4px; width:17px; height:17px;" />
            <div>
              <div style="font-weight:700; font-size:14px; ${t.done ? 'text-decoration:line-through;' : ''}">
                [Ưu tiên ${t.priority}] ${t.title}
              </div>
              <div style="font-size:12.5px; color:var(--text-muted); margin-top:2px;">${t.detail}</div>
            </div>
          </label>
          <div>${actionBtn}</div>
        </div>
      `;
    })
    .join('');

  root.innerHTML = `
    <section class="grid-2" style="margin-bottom:18px;">
      <div class="card card-pad">
        <h1 style="margin:0 0 4px; font-size:20px; font-weight:800;">Thiết lập mục tiêu học tập</h1>
        <p style="margin:0 0 14px; font-size:13px; color:var(--text-muted);">Kế hoạch hằng ngày được tính từ tiến độ thực tế và ngày thi của bạn.</p>

        <div class="grid-2" style="gap:10px;">
          <div>
            <label for="plan-exam-date" style="display:block; font-size:12px; font-weight:700; margin-bottom:4px;">Ngày thi dự kiến</label>
            <input id="plan-exam-date" type="date" class="input-ctrl" style="width:100%;" value="${cfg.examDate || ''}" />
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
            ${plan.daysLeft !== null ? `Còn <strong>${plan.daysLeft}</strong> ngày tới kỳ thi dự kiến.` : 'Chưa đặt ngày thi dự kiến.'}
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

    <section style="display:flex; flex-direction:column; gap:10px;">
      <h2 style="margin:0; font-size:17px; font-weight:800;">Checklist ưu tiên hôm nay</h2>
      ${tasksHtml}
    </section>
  `;

  root.querySelector('#btn-save-plan')?.addEventListener('click', () => {
    actions.updateStudyPlan({
      examDate: root.querySelector('#plan-exam-date')?.value || null,
      targetScore: Number(root.querySelector('#plan-target-score')?.value) || 8.0,
      dailyMinutes: Number(root.querySelector('#plan-daily-mins')?.value) || 45,
      dailyQuestions: Number(root.querySelector('#plan-daily-qs')?.value) || 15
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
