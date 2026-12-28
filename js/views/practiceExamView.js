import { renderQuestionCardHtml } from '../components/questionRenderer.js';
import { compareTemplateAttempts } from '../core/examBuilder.js';
import {
  ERROR_CAUSE_OPTIONS,
  computeRemainingSeconds,
  filterCustomQuestions,
  resolveSessionQuestion,
  summarizeAttemptErrorCauses
} from '../core/engine.js';
import { renderExamBuilderSection } from './examBuilderView.js';
import { renderMathIn } from '../core/math.js';
import { escapeHtml } from '../core/sanitize.js';
import { DEFAULT_MAD101_BUNDLE, getDefaultExamConfig } from '../core/subjectCatalog.js';
import { EXAM_WARNING_SECONDS, formatMmSs } from '../core/timerSync.js';

let mobilePaletteOpen = false;
let lastPaletteAttemptId = null;

export { EXAM_WARNING_SECONDS, formatMmSs };

export function renderPracticeHubView(
  root,
  { activeSession, bundle = DEFAULT_MAD101_BUNDLE, nowMs, practiceDraftSelection, actions }
) {
  const allQuestions = bundle.allQuestions;
  const topics = bundle.topics;
  const hasOrigins = allQuestions.some(q => q.origin === 'self_authored');
  const originFilter = practiceDraftSelection.originFilter || 'all';
  const selectedChapters = new Set((practiceDraftSelection.chapters || []).map(Number));
  const selectedSet = new Set(practiceDraftSelection.topics);

  const originFilteredQuestions = hasOrigins
    ? allQuestions.filter(q => {
        if (originFilter === 'official') return q.origin === 'official';
        if (originFilter === 'self_authored') return q.origin === 'self_authored';
        return true;
      })
    : allQuestions;

  const availablePool = originFilteredQuestions.filter(q => {
    if (selectedChapters.size > 0 && !selectedChapters.has(q.chapter)) return false;
    if (selectedSet.size > 0 && !selectedSet.has(q.topic)) return false;
    return true;
  });
  const availableCount = availablePool.length;

  const requestedCount = Math.max(1, Number(practiceDraftSelection.count) || 10);
  const clampNote =
    requestedCount > availableCount
      ? `<div style="margin-top: 8px; font-size: 12.5px; color: #b45309; font-weight: 600;">Lưu ý: Chủ đề đang chọn chỉ có thực tế <strong>${availableCount}</strong> câu hỏi. Lượt luyện sẽ lấy tối đa ${availableCount} câu.</div>`
      : '';

  const originFilterHtml = hasOrigins
    ? `<div id="prac-origin-filter" style="display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-bottom:12px; padding:10px 12px; border:1px solid var(--border); border-radius:10px; background:var(--surface-alt); font-size:13px;">
        <strong style="margin-right:4px;">Nguồn câu:</strong>
        ${[
          ['all', `Tất cả (${allQuestions.length})`],
          ['official', `Đề gốc (${allQuestions.filter(q => q.origin === 'official').length})`],
          ['self_authored', `Tự luyện (${allQuestions.filter(q => q.origin === 'self_authored').length})`]
        ]
          .map(
            ([val, label]) => `<button type="button" class="btn btn-sm ${originFilter === val ? 'btn-primary' : 'btn-outline'} prac-origin-btn" data-origin="${val}">${label}</button>`
          )
          .join('')}
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:10px; margin-bottom:12px; font-size:12.5px;">
        ${bundle.chapters
          .map(
            ch => `<label style="display:flex; align-items:center; gap:5px; cursor:pointer;"><input type="checkbox" class="prac-ch-cb" value="${ch.id}" ${selectedChapters.has(Number(ch.id)) ? 'checked' : ''} /><span>${escapeHtml(ch.title)}</span></label>`
          )
          .join('')}
      </div>`
    : '';

  const topicCheckboxes = topics.map(t => {
    const countInTopic = originFilteredQuestions.filter(q => q.topic === t.topic).length;
    const checked = selectedSet.has(t.topic) ? 'checked' : '';
    return `
      <label style="display: flex; align-items: center; gap: 8px; padding: 8px 10px; border: 1px solid var(--border); border-radius: 10px; background: var(--surface); cursor: pointer; font-size: 13px;">
        <input type="checkbox" class="prac-topic-cb" value="${t.topic}" ${checked} />
        <span style="flex: 1; font-weight: 600;">${t.topic}</span>
        <span class="status-pill pill-slate">${countInTopic} câu</span>
      </label>
    `;
  }).join('');

  const resumeBanner = activeSession
    ? `
      <div class="card card-pad" style="margin-bottom: 18px; border: 1.5px solid #f59e0b; background: var(--warning-bg); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;">
        <div>
          <div style="font-size: 13px; font-weight: 800; color: #92400e;">Bạn đang có một phiên làm bài dở: ${activeSession.title}</div>
          <div style="font-size: 12.5px; color: #78350f;">Đang ở câu ${(activeSession.currentIndex || 0) + 1}/${activeSession.questionIds.length}${activeSession.kind === 'exam' ? (() => { const rem = computeRemainingSeconds(activeSession, nowMs); return `<span data-exam-timer-banner="practice_hub" class="${rem <= EXAM_WARNING_SECONDS ? 'timer-inline-warning' : ''}"> • Còn <strong data-exam-timer-digits="practice_hub">${formatMmSs(rem)}</strong></span>`; })() : ' • Luyện tập không giới hạn giờ'}</div>
        </div>
        <div style="display: flex; gap: 8px;">
          <button type="button" id="btn-resume-draft" class="btn btn-primary btn-sm">Tiếp tục làm →</button>
          <button type="button" id="btn-discard-draft" class="btn btn-outline btn-sm">Hủy bản dở</button>
        </div>
      </div>
    `
    : '';

  root.innerHTML = `
    ${resumeBanner}

    <section class="card card-pad">
      <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-bottom: 12px;">
        <div>
          <span class="status-pill pill-green">Không giới hạn thời gian • Có phản hồi ngay</span>
          <h1 style="margin: 6px 0 2px; font-size: 20px; font-weight: 800;">Luyện tập theo chủ đề (${allQuestions.length} câu)</h1>
          <p style="margin: 0; font-size: 13px; color: var(--text-muted);">Chọn một hoặc nhiều chủ đề bên dưới (để trống nếu muốn trộn toàn bộ ${allQuestions.length} câu), chọn số câu rồi bấm Kiểm tra ở từng câu.</p>
        </div>
        <div style="display: flex; gap: 8px;">
          <button type="button" id="btn-prac-select-all" class="btn btn-outline btn-sm">Chọn tất cả</button>
          <button type="button" id="btn-prac-clear-all" class="btn btn-outline btn-sm">Bỏ chọn</button>
        </div>
      </div>

      ${originFilterHtml}

      <div class="grid-3" style="gap: 8px;">${topicCheckboxes}</div>

      <div style="margin-top: 14px; padding-top: 14px; border-top: 1px solid var(--border); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;">
        <div>
          <label for="prac-count-input" style="font-size: 13px; font-weight: 700; margin-right: 8px;">Số câu muốn luyện:</label>
          <input id="prac-count-input" type="number" min="1" max="${allQuestions.length}" value="${requestedCount}" class="input-ctrl" style="width: 82px;" />
          <span style="font-size: 12.5px; color: var(--text-muted); margin-left: 8px;">Thực có: <strong>${availableCount}</strong> câu</span>
          ${clampNote}
        </div>
        <button type="button" id="btn-start-practice" class="btn btn-green">Bắt đầu luyện tập →</button>
      </div>
    </section>
  `;

  root.querySelector('#btn-resume-draft')?.addEventListener('click', () => actions.resumeActiveSession());
  root.querySelector('#btn-discard-draft')?.addEventListener('click', () => actions.discardActiveSession());

  root.querySelectorAll('.prac-origin-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      actions.updatePracticeSelection({ originFilter: btn.dataset.origin });
    });
  });

  root.querySelectorAll('.prac-ch-cb').forEach(cb => {
    cb.addEventListener('change', () => {
      const checkedChapters = [...root.querySelectorAll('.prac-ch-cb:checked')].map(x => Number(x.value));
      actions.updatePracticeSelection({ chapters: checkedChapters });
    });
  });

  root.querySelectorAll('.prac-topic-cb').forEach(cb => {
    cb.addEventListener('change', () => {
      const checkedTopics = [...root.querySelectorAll('.prac-topic-cb:checked')].map(x => x.value);
      actions.updatePracticeSelection({ topics: checkedTopics });
    });
  });

  root.querySelector('#btn-prac-select-all')?.addEventListener('click', () => {
    actions.updatePracticeSelection({ topics: topics.map(t => t.topic) });
  });

  root.querySelector('#btn-prac-clear-all')?.addEventListener('click', () => {
    actions.updatePracticeSelection({ topics: [], chapters: [] });
  });

  root.querySelector('#prac-count-input')?.addEventListener('change', e => {
    actions.updatePracticeSelection({ count: Number(e.target.value) || 1 });
  });

  root.querySelector('#btn-start-practice')?.addEventListener('click', () => {
    const checkedTopics = [...root.querySelectorAll('.prac-topic-cb:checked')].map(x => x.value);
    const checkedChapters = [...root.querySelectorAll('.prac-ch-cb:checked')].map(x => Number(x.value));
    const countVal = Number(root.querySelector('#prac-count-input')?.value) || 10;
    actions.startPractice({ topics: checkedTopics, chapters: checkedChapters, originFilter, count: countVal });
  });

  renderMathIn(root);
}

export function renderExamHubView(
  root,
  { progress, activeSession, customExamDraft, examBuilder, bundle = DEFAULT_MAD101_BUNDLE, isTestMode, nowMs, actions }
) {
  const configs = isTestMode && bundle.testExamConfig
    ? [...bundle.examConfigs, bundle.testExamConfig]
    : bundle.examConfigs;
  const allQuestions = bundle.allQuestions;
  const topics = bundle.topics;

  const defaultExamCfg = getDefaultExamConfig(bundle);
  const examCards = configs
    .map(cfg => {
      const badgeHtml = cfg.badge ? `<span class="status-pill pill-amber" style="margin-left: auto;">${cfg.badge}</span>` : '';
      const timeLabel = cfg.durationSeconds
    ? `${cfg.durationSeconds} giây`
    : `${cfg.minutes} phút${cfg.isSimulatedDuration ? ' (mô phỏng)' : ''}`;
      return `
        <div class="card card-pad" style="display: flex; flex-direction: column; justify-content: space-between; gap: 12px; ${cfg.key === defaultExamCfg?.key ? 'border: 2px solid #f37021;' : ''}">
          <div>
            <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 6px;">
              <span class="status-pill pill-blue">${cfg.tag}</span>
              ${badgeHtml}
            </div>
            <h3 style="margin: 0 0 6px; font-size: 17px; font-weight: 800;">${cfg.title}</h3>
            <p style="margin: 0; font-size: 13px; color: var(--text-muted);">${cfg.description}</p>
          </div>
          <div style="display: flex; align-items: center; justify-content: space-between; padding-top: 10px; border-top: 1px solid var(--border); gap: 8px;">
            <span style="font-size: 12.5px; font-weight: 700;">${cfg.questionCount} câu • ${timeLabel}</span>
            <button type="button" class="btn btn-primary btn-sm start-exam-btn" data-mode="${cfg.key}">Bắt đầu thi →</button>
          </div>
        </div>
      `;
    })
    .join('');

  const hasOrigins = allQuestions.some(q => q.origin === 'self_authored');
  const feSetsBanner = '';
  const availableCustom = filterCustomQuestions(allQuestions, customExamDraft, progress).length;
  const savedPresets = progress.savedCustomExams || [];

  root.innerHTML = `
    ${
      activeSession
        ? `<div class="card card-pad" style="margin-bottom: 16px; border: 1.5px solid #f59e0b; background: var(--warning-bg); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <div><strong>Đang có phiên dở:</strong> ${activeSession.title} (Câu ${(activeSession.currentIndex || 0) + 1}/${activeSession.questionIds.length}${activeSession.kind === 'exam' ? (() => { const rem = computeRemainingSeconds(activeSession, nowMs); return `<span data-exam-timer-banner="exam_hub" class="${rem <= EXAM_WARNING_SECONDS ? 'timer-inline-warning' : ''}"> • Còn <strong data-exam-timer-digits="exam_hub">${formatMmSs(rem)}</strong></span>`; })() : ' • Luyện tập không giới hạn giờ'})</div>
            <div style="display:flex; gap:8px;">
              <button type="button" id="btn-exam-resume" class="btn btn-primary btn-sm">Tiếp tục →</button>
              <button type="button" id="btn-exam-discard" class="btn btn-outline btn-sm">Hủy bản dở</button>
            </div>
          </div>`
        : ''
    }

    ${feSetsBanner}

    ${
      configs.length > 0
        ? `<section style="margin-bottom: 22px;">
            <div style="margin-bottom: 12px;">
              <h1 style="margin: 0 0 2px; font-size: 20px; font-weight: 800;">Thi thử tính giờ (${bundle.examConfigs.length} cấu hình • ${escapeHtml(bundle.subjectCode)})</h1>
              <p style="margin: 0; font-size: 13px; color: var(--text-muted);">Thời gian tính theo mốc hết hạn thực tế; tải lại trang không cộng thêm giờ và tự động nộp khi hết giờ.</p>
            </div>
            <div class="grid-3">${examCards}</div>
          </section>`
        : ''
    }

    <section class="card card-pad">
      <h2 style="margin: 0 0 4px; font-size: 18px; font-weight: 800;">Tạo đề thi tùy chỉnh (Custom Exam)</h2>
      <p style="margin: 0 0 12px; font-size: 13px; color: var(--text-muted);">Chọn lọc theo chương, chuyên đề, câu chưa làm / từng sai / đánh sao. Không tạo câu trùng và không tự ý thêm câu ngoài bộ lọc.</p>

      <div class="grid-3" style="gap: 10px; margin-bottom: 12px;">
        <div>
          <label style="display:block; font-size:12px; font-weight:700; margin-bottom:4px;">Tên đề tùy chỉnh</label>
          <input id="ce-name" type="text" class="input-ctrl" style="width:100%;" value="${customExamDraft.name}" />
        </div>
        <div>
          <label style="display:block; font-size:12px; font-weight:700; margin-bottom:4px;">Số câu hỏi</label>
          <input id="ce-count" type="number" min="1" max="${allQuestions.length}" class="input-ctrl" style="width:100%;" value="${customExamDraft.questionCount}" />
        </div>
        <div>
          <label style="display:block; font-size:12px; font-weight:700; margin-bottom:4px;">Thời gian (phút)</label>
          <input id="ce-minutes" type="number" min="1" max="120" class="input-ctrl" style="width:100%;" value="${customExamDraft.minutes}" />
        </div>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:12px; margin-bottom:12px; font-size:13px;">
        ${bundle.chapters.map(ch => `<label><input type="checkbox" class="ce-ch-cb" value="${ch.id}" ${customExamDraft.chapters.includes(ch.id) ? 'checked' : ''} /> ${escapeHtml(ch.title)}</label>`).join('')}
        <label><input type="checkbox" id="ce-unseen" ${customExamDraft.onlyUnseen ? 'checked' : ''} /> Chỉ câu chưa từng làm</label>
        <label><input type="checkbox" id="ce-wrong" ${customExamDraft.onlyWrong ? 'checked' : ''} /> Chỉ câu từng sai (Cần ôn)</label>
        <label><input type="checkbox" id="ce-starred" ${customExamDraft.onlyStarred ? 'checked' : ''} /> Chỉ câu đánh sao</label>
        <label><input type="checkbox" id="ce-shuffle" ${customExamDraft.shuffle ? 'checked' : ''} /> Trộn thứ tự câu</label>
        ${
          hasOrigins
            ? `<label style="display:flex; align-items:center; gap:6px;">
                <span>Nguồn câu:</span>
                <select id="ce-origin" class="input-ctrl" style="font-size:12.5px; padding:2px 6px;">
                  <option value="all" ${(customExamDraft.originFilter || 'all') === 'all' ? 'selected' : ''}>Tất cả (${allQuestions.length})</option>
                  <option value="official" ${customExamDraft.originFilter === 'official' ? 'selected' : ''}>Đề gốc (${allQuestions.filter(q => q.origin === 'official').length})</option>
                  <option value="self_authored" ${customExamDraft.originFilter === 'self_authored' ? 'selected' : ''}>Tự luyện (${allQuestions.filter(q => q.origin === 'self_authored').length})</option>
                </select>
              </label>`
            : ''
        }
      </div>

      <div class="grid-3" style="gap: 6px; margin-bottom: 12px;">
        ${topics.map(
          t => `<label style="font-size:12.5px; display:flex; align-items:center; gap:6px; padding:6px 8px; border:1px solid var(--border); border-radius:8px;">
            <input type="checkbox" class="ce-topic-cb" value="${escapeHtml(t.topic)}" ${customExamDraft.topics.includes(t.topic) ? 'checked' : ''} />
            <span>${escapeHtml(t.topic)}</span>
          </label>`
        ).join('')}
      </div>

      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; padding-top:10px; border-top:1px solid var(--border);">
        <span class="status-pill ${availableCustom > 0 ? 'pill-green' : 'pill-red'}">Số câu khả dụng: ${availableCustom}</span>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" id="btn-save-custom-preset" class="btn btn-outline btn-sm">Lưu cấu hình yêu thích</button>
          <button type="button" id="btn-start-custom-exam" class="btn btn-primary btn-sm" ${availableCustom === 0 ? 'disabled' : ''}>Bắt đầu đề tùy chỉnh →</button>
        </div>
      </div>

      ${
        savedPresets.length > 0
          ? `<div style="margin-top:14px; padding-top:12px; border-top:1px solid var(--border);">
              <div style="font-size:12.5px; font-weight:800; margin-bottom:8px;">Cấu hình đã lưu</div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${savedPresets
                  .map(
                    p => `<div style="display:flex; align-items:center; gap:6px; padding:6px 10px; border:1px solid var(--border); border-radius:8px; font-size:12.5px;">
                    <strong>${p.name}</strong> (${p.questionCount}c/${p.minutes}p)
                    <button type="button" class="btn btn-blue btn-sm run-preset-btn" data-id="${p.id}">Thi</button>
                    <button type="button" class="btn btn-outline btn-sm del-preset-btn" data-id="${p.id}">×</button>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }
    </section>
  `;

  root.querySelector('#btn-exam-resume')?.addEventListener('click', () => actions.resumeActiveSession());
  root.querySelector('#btn-exam-discard')?.addEventListener('click', () => actions.discardActiveSession());
  root.querySelectorAll('.start-exam-btn').forEach(btn => {
    btn.addEventListener('click', () => actions.startExam(btn.dataset.mode));
  });

  root.querySelector('#btn-fe-go-home-sets')?.addEventListener('click', () => actions.navigate('home'));

  const syncCustom = () => {
    actions.updateCustomExamDraft({
      name: root.querySelector('#ce-name')?.value || 'Đề tùy chỉnh',
      questionCount: Number(root.querySelector('#ce-count')?.value) || 15,
      minutes: Number(root.querySelector('#ce-minutes')?.value) || 25,
      originFilter: root.querySelector('#ce-origin')?.value || 'all',
      chapters: [...root.querySelectorAll('.ce-ch-cb:checked')].map(x => Number(x.value)),
      topics: [...root.querySelectorAll('.ce-topic-cb:checked')].map(x => x.value),
      onlyUnseen: Boolean(root.querySelector('#ce-unseen')?.checked),
      onlyWrong: Boolean(root.querySelector('#ce-wrong')?.checked),
      onlyStarred: Boolean(root.querySelector('#ce-starred')?.checked),
      shuffle: Boolean(root.querySelector('#ce-shuffle')?.checked)
    });
  };

  root.querySelectorAll('#ce-name, #ce-count, #ce-minutes, #ce-origin, .ce-ch-cb, .ce-topic-cb, #ce-unseen, #ce-wrong, #ce-starred, #ce-shuffle').forEach(el => {
    el.addEventListener('change', syncCustom);
  });

  root.querySelector('#btn-save-custom-preset')?.addEventListener('click', () => {
    actions.saveCustomExamPreset(root.querySelector('#ce-name')?.value);
  });
  root.querySelector('#btn-start-custom-exam')?.addEventListener('click', () => actions.startCustomExam());

  root.querySelectorAll('.run-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = savedPresets.find(x => x.id === btn.dataset.id);
      if (p) actions.startCustomExam(p);
    });
  });
  root.querySelectorAll('.del-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => actions.deleteCustomExamPreset(btn.dataset.id));
  });

  if (examBuilder) {
    const builderMount = document.createElement('div');
    builderMount.id = 'exam-builder-mount';
    root.appendChild(builderMount);
    renderExamBuilderSection(builderMount, { progress, builder: examBuilder, bundle, actions });
  }
}

export function renderActiveSessionView(
  root,
  { session, progress, bundle = DEFAULT_MAD101_BUNDLE, nowMs, actions }
) {
  if (session.attemptId !== lastPaletteAttemptId) {
    lastPaletteAttemptId = session.attemptId;
    mobilePaletteOpen = false;
  }
  const isExam = session.kind === 'exam';
  const idx = session.currentIndex || 0;
  const total = session.questionIds.length;
  const qId = session.questionIds[idx];
  const resolvedQ = resolveSessionQuestion(session, qId, bundle);
  const question = resolvedQ.question;
  if (!question) {
    root.innerHTML = `
      <div class="card card-pad" style="border:1.5px solid #f59e0b; background:var(--warning-bg);">
        <h2 style="margin:0 0 6px; font-size:18px; font-weight:800;">Không thể xác định phiên bản câu hỏi gốc</h2>
        <p style="margin:0 0 12px; font-size:13.5px; color:var(--text-muted);">Bản làm dở này thiếu bản chụp câu hỏi gốc và ngân hàng đã thay đổi phiên bản. Hệ thống giữ nguyên bản dở và không tự chấm sai.</p>
        <button type="button" id="btn-fallback-back-home" class="btn btn-outline btn-sm">← Về Trang chủ</button>
      </div>
    `;
    root.querySelector('#btn-fallback-back-home')?.addEventListener('click', () => actions.navigate('home'));
    return;
  }
  const userAnswer = session.answers ? session.answers[qId] : undefined;
  const checkedEntry = !isExam && session.checked ? session.checked[qId] : null;
  const isFlagged = isExam ? Boolean(session.flags && session.flags[qId]) : false;
  const isStarred = Boolean(progress.starred && progress.starred[qId]);

  const hasTimer = Number.isFinite(session.expiresAt);
  const remaining = hasTimer ? computeRemainingSeconds(session, nowMs) : 0;
  const isWarning = hasTimer && remaining <= 180;

  const answeredCount = Object.keys(session.answers || {}).length;
  const flaggedCount = isExam ? Object.values(session.flags || {}).filter(Boolean).length : 0;
  const checkedCount = !isExam ? Object.keys(session.checked || {}).length : 0;

  const pendingSlots = Array.isArray(session.pendingSlots) ? session.pendingSlots : [];
  let paletteHtml = '';
  if (session.preserveSlotNumbers && pendingSlots.length > 0 && Number.isInteger(session.sourceTotal)) {
    const slotToActiveIdx = new Map();
    session.questionIds.forEach((id, i) => {
      const snap = session.questionSnapshots?.[String(id)];
      if (snap && Number.isInteger(snap.sourceSlotNumber)) {
        slotToActiveIdx.set(snap.sourceSlotNumber, i);
      }
    });
    const pendingMap = new Map(pendingSlots.map(p => [p.slotNumber, p]));
    const items = [];
    for (let slotNum = 1; slotNum <= session.sourceTotal; slotNum++) {
      const activeIdx = slotToActiveIdx.get(slotNum);
      if (activeIdx !== undefined) {
        const id = session.questionIds[activeIdx];
        const isCurr = activeIdx === idx;
        let cls = '';
        if (isExam) {
          if (session.answers && session.answers[id] !== undefined) cls = 'answered';
        } else if (session.checked && session.checked[id]) {
          cls = session.checked[id].isCorrect ? 'correct' : 'wrong';
        } else if (session.answers && session.answers[id] !== undefined) {
          cls = 'answered';
        }
        const star = isExam && session.flags && session.flags[id] ? '<span class="palette-star">★</span>' : '';
        items.push(`
          <button type="button" class="palette-btn ${cls} ${isCurr ? 'current' : ''}" data-jump-idx="${activeIdx}" aria-label="Câu ${slotNum}">
            ${slotNum}
            ${star}
          </button>
        `);
      } else if (pendingMap.has(slotNum)) {
        const p = pendingMap.get(slotNum);
        items.push(`
          <button type="button" class="palette-btn" disabled title="Câu ${slotNum}: ${escapeHtml(p.label || 'Đang cập nhật')} (không tính điểm)" style="opacity: 0.45; border-style: dashed; cursor: not-allowed;" aria-label="Câu ${slotNum} Đang cập nhật">
            ${slotNum}
          </button>
        `);
      }
    }
    paletteHtml = items.join('');
  } else {
    paletteHtml = session.questionIds
      .map((id, i) => {
        const isCurr = i === idx;
        let cls = '';
        if (isExam) {
          if (session.answers && session.answers[id] !== undefined) cls = 'answered';
        } else if (session.checked && session.checked[id]) {
          cls = session.checked[id].isCorrect ? 'correct' : 'wrong';
        } else if (session.answers && session.answers[id] !== undefined) {
          cls = 'answered';
        }
        const star = isExam && session.flags && session.flags[id] ? '<span class="palette-star">★</span>' : '';
        return `
          <button type="button" class="palette-btn ${cls} ${isCurr ? 'current' : ''}" data-jump-idx="${i}" aria-label="Câu ${i + 1}">
            ${i + 1}
            ${star}
          </button>
        `;
      })
      .join('');
  }

  const pendingNoteHtml =
    pendingSlots.length > 0
      ? `<div style="margin-top: 8px; font-size: 11.5px; color: var(--text-muted);">Không tính điểm (Cần xác minh / Gây tranh cãi): Câu ${pendingSlots.map(p => p.slotNumber).join(', ')}</div>`
      : '';

  const cardParts = renderQuestionCardHtml({
    question,
    displayNumber: idx + 1,
    totalCount: total,
    userAnswer: userAnswer !== undefined ? userAnswer : null,
    isStarred,
    mode: isExam ? 'exam' : 'practice',
    showResult: Boolean(checkedEntry),
    showExplanation: Boolean(checkedEntry),
    statusLabel: checkedEntry
      ? checkedEntry.isCorrect
        ? '<span class="status-pill pill-green">✓ Chính xác</span>'
        : '<span class="status-pill pill-red">✕ Chưa đúng</span>'
      : null,
    instanceKey: 'active',
    trustedHtml: bundle.trustedHtml,
    getDiagramSvg: bundle.getDiagramSvg
  });

  const sidebarHeader = isExam
    ? `
      <div id="exam-timer-card" class="timer-card ${isWarning ? 'warning' : ''}" data-exam-timer-card="palette">
        <div style="font-size: 11.5px; font-weight: 700; text-transform: uppercase;">Thời gian còn lại</div>
        <div id="exam-timer-digits" class="timer-digits" data-exam-timer-digits="palette">${formatMmSs(remaining)}</div>
      </div>
      <div style="display: flex; justify-content: space-between; font-size: 12.5px; font-weight: 600; background: var(--surface-alt); border: 1px solid var(--border); padding: 8px 10px; border-radius: 8px; margin-top: 10px;">
        <span>Đã chọn: <strong>${answeredCount}/${total}</strong></span>
        <span>Đánh sao: <strong>${flaggedCount}</strong></span>
      </div>
    `
    : hasTimer
      ? `
        <div id="exam-timer-card" class="timer-card ${isWarning ? 'warning' : ''}" data-exam-timer-card="palette">
          <div style="font-size: 11.5px; font-weight: 700; text-transform: uppercase;">Luyện tập tính giờ</div>
          <div id="exam-timer-digits" class="timer-digits" data-exam-timer-digits="palette">${formatMmSs(remaining)}</div>
          <div style="font-size: 12.5px; font-weight: 700; color: var(--text-muted); margin-top: 4px;">Đã kiểm tra: ${checkedCount}/${total}</div>
        </div>
      `
      : `
        <div class="timer-card" style="background: var(--success-bg); border-color: var(--fpt-green);">
          <div style="font-size: 11.5px; font-weight: 700; text-transform: uppercase; color: var(--fpt-green);">Luyện tập tự do</div>
          <div style="font-size: 15px; font-weight: 800; color: var(--text); margin-top: 4px;">Đã kiểm tra: ${checkedCount}/${total}</div>
        </div>
      `;

  const sidebarFooterBtn = isExam
    ? `<button type="button" id="btn-submit-exam" class="btn btn-green" style="width: 100%; margin-top: 14px;">✓ Nộp bài thi</button>`
    : `<button type="button" id="btn-finish-practice" class="btn btn-outline" style="width: 100%; margin-top: 14px;">← Kết thúc lượt luyện</button>`;

  const practiceCheckRow = !isExam
    ? `
      <div style="margin-top: 14px; display: flex; flex-wrap: wrap; align-items: center; gap: 10px;">
        <button type="button" id="btn-check-practice" class="btn btn-primary" ${checkedEntry || userAnswer === undefined ? 'disabled' : ''}>
          ${checkedEntry ? '✓ Đã kiểm tra câu này' : 'Kiểm tra đáp án'}
        </button>
        ${
          checkedEntry
            ? bundle.lessonsByTopic?.[question.topic] ? `<button type="button" id="btn-open-topic-lesson" class="btn btn-outline btn-sm">Mở lý thuyết: ${escapeHtml(question.topic)} →</button>` : ''
            : '<span style="font-size: 12.5px; color: var(--text-muted);">Chọn một đáp án rồi bấm "Kiểm tra đáp án" để xem lời giải.</span>'
        }
      </div>
    `
    : '';

  root.innerHTML = `
    <div class="exam-mobile-bar">
      <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
        ${
          hasTimer
            ? `<span id="exam-mobile-timer" class="status-pill ${isWarning ? 'pill-red' : 'pill-blue'}" data-exam-timer-pill="mobile" aria-label="Thời gian còn lại ${formatMmSs(remaining)}">⏱ <span data-exam-timer-digits="mobile">${formatMmSs(remaining)}</span></span>`
            : `<span id="practice-mobile-counter" class="status-pill pill-green" data-practice-counter="mobile">Luyện ${checkedCount}/${total}</span>`
        }
        <span style="font-size:13px; font-weight:800;">Câu ${idx + 1}/${total}</span>
      </div>
      ${isExam ? '<button type="button" id="mobile-submit" class="btn btn-green btn-sm">Nộp bài</button>' : ''}
      <button type="button" id="btn-toggle-mobile-palette" aria-expanded="${mobilePaletteOpen}" aria-controls="session-palette" class="btn btn-outline btn-sm">
        ${mobilePaletteOpen ? 'Ẩn bảng câu' : `Bảng câu (${answeredCount}/${total})`}
      </button>
    </div>

    <div class="workspace-layout">
      <aside id="session-palette" class="card card-pad sidebar-sticky exam-palette-panel ${mobilePaletteOpen ? '' : 'is-collapsed-mobile'}">
        ${sidebarHeader}
        <div style="margin-top: 14px;">
          <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; color: var(--text-muted); margin-bottom: 8px;">Danh sách câu hỏi</div>
          <div class="palette-grid">${paletteHtml}</div>
          <div style="font-size:12px;display:flex;gap:10px;flex-wrap:wrap;margin-top:10px">
            <span><span style="color:#3986ed">■</span> Đã chọn</span>
            ${isExam ? '' : '<span><span style="color:#16a566">■</span> Đúng</span><span><span style="color:#ef4444">■</span> Sai</span>'}
            <span>□ Chưa chọn</span>
          </div>
          ${pendingNoteHtml}
        </div>
        ${sidebarFooterBtn}
      </aside>

      <section class="card card-pad">
        <div style="font-size: 13px; font-weight: 800; color: var(--text); margin-bottom: 8px;">${session.title}</div>
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; padding-bottom: 12px; border-bottom: 1px solid var(--border);">
          <div style="flex: 1;">${cardParts.headerHtml}</div>
          <div style="display: flex; gap: 8px;">
            ${
              isExam
                ? `<button type="button" id="btn-flag-q" class="btn btn-sm ${isFlagged ? 'btn-primary' : 'btn-outline'}">${isFlagged ? '★ Đã đánh sao' : '☆ Đánh sao'}</button>`
                : `<button type="button" id="btn-star-q" class="btn btn-sm ${isStarred ? 'btn-primary' : 'btn-outline'}">${isStarred ? '★ Đã đánh sao' : '☆ Đánh sao'}</button>`
            }
          </div>
        </div>

        ${cardParts.bodyHtml}
        ${practiceCheckRow}
        ${isExam ? '' : `<details style="margin-top:14px" id="practice-notebook">
          <summary style="cursor:pointer;font-weight:600">Ghi chú của tôi</summary>
          <textarea class="input-ctrl" id="practice-note" aria-label="Ghi chú câu hỏi" maxlength="3000" rows="4" style="width:100%;margin:8px 0" placeholder="Ghi lại công thức hoặc bước dễ nhầm">${escapeHtml(progress.questionNotes?.[qId]?.text || '')}</textarea>
          <small id="practice-note-status" role="status">Tự lưu khi rời ô ghi chú</small>
        </details>`}

        <div style="margin-top: 18px; padding-top: 14px; border-top: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;">
          <button type="button" id="btn-prev-q" class="btn btn-outline btn-sm" ${idx === 0 ? 'disabled' : ''}>← Câu trước</button>
          <button type="button" id="btn-clear-q" class="btn btn-outline btn-sm" ${!isExam && checkedEntry ? 'disabled' : ''}>Xóa lựa chọn</button>
          <button type="button" id="btn-next-q" class="btn btn-blue btn-sm" ${idx === total - 1 ? 'disabled' : ''}>Câu tiếp theo →</button>
        </div>
      </section>
    </div>
  `;

  function showCurrentNumber() {
    const grid = root.querySelector('.palette-grid');
    const current = grid?.querySelector('.current');
    if (!current) return;
    current.setAttribute('aria-current','step');
    grid.scrollTop += current.getBoundingClientRect().top - grid.getBoundingClientRect().top
      - (grid.clientHeight-current.offsetHeight)/2;
  }
  showCurrentNumber();
  root.querySelector('#btn-toggle-mobile-palette')?.addEventListener('click', () => {
    mobilePaletteOpen = !mobilePaletteOpen;
    const panel = root.querySelector('.exam-palette-panel');
    const btn = root.querySelector('#btn-toggle-mobile-palette');
    if (panel) panel.classList.toggle('is-collapsed-mobile', !mobilePaletteOpen);
    btn?.setAttribute('aria-expanded',String(mobilePaletteOpen));
    if (mobilePaletteOpen) {
      showCurrentNumber();
      panel?.scrollIntoView({block:'start'});
    }
    if (btn) btn.textContent = mobilePaletteOpen ? 'Ẩn bảng câu' : `Bảng câu (${answeredCount}/${total})`;
  });

  root.querySelectorAll('[data-jump-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      mobilePaletteOpen = false;
      actions.jumpToQuestion(Number(btn.dataset.jumpIdx));
    });
  });

  root.querySelectorAll('.option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!isExam && checkedEntry) return;
      actions.selectOption(qId, Number(btn.dataset.optionIndex));
    });
  });

  root.querySelector('#btn-prev-q')?.addEventListener('click', () => actions.jumpToQuestion(idx - 1));
  root.querySelector('#btn-next-q')?.addEventListener('click', () => actions.jumpToQuestion(idx + 1));
  root.querySelector('#btn-clear-q')?.addEventListener('click', () => actions.clearOption(qId));
  root.querySelector('#btn-flag-q')?.addEventListener('click', () => actions.toggleExamFlag(qId));
  root.querySelector('#practice-note')?.addEventListener('change', e => {
    const ok = actions.savePracticeNote(qId, e.target.value);
    root.querySelector('#practice-note-status').textContent = ok ? 'Đã lưu' : 'Chưa lưu được. Hãy sao chép nội dung trước khi rời trang.';
  });
  root.querySelector('#btn-star-q')?.addEventListener('click', () => actions.toggleStar(qId));
  root.querySelector('#mobile-submit')?.addEventListener('click', () => actions.confirmSubmitExam());
  root.querySelector('#btn-submit-exam')?.addEventListener('click', () => actions.confirmSubmitExam());
  root.querySelector('#btn-check-practice')?.addEventListener('click', () => actions.checkPracticeQuestion(qId));
  root.querySelector('#btn-finish-practice')?.addEventListener('click', () => actions.finishPractice());
  root.querySelector('#btn-open-topic-lesson')?.addEventListener('click', () => actions.openLesson(question.topic));

  renderMathIn(root);
}

export function renderExamResultView(
  root,
  { examRecord, filter, isLegacy = false, progress, bundle = DEFAULT_MAD101_BUNDLE, actions }
) {
  const reviewMode = examRecord.kind === 'practice' ? 'practice' : 'exam';
  const reviewScopeKey = examRecord.scopeKey || bundle.scopeKey;
  const wrongOrBlankIds = examRecord.details.filter(d => !d.isCorrect).map(d => d.questionId);
  const qLookup = bundle.resolvedQuestionsById || bundle.allQuestionsById;
  const activeWrongOrBlankIds = wrongOrBlankIds.filter(id => Boolean(qLookup[String(id)]));
  const needsCount = activeWrongOrBlankIds.length;
  const causeSummary = !isLegacy && examRecord.attemptId && wrongOrBlankIds.length > 0
    ? summarizeAttemptErrorCauses(examRecord, progress, qLookup)
    : null;
  const attemptCausesMap = (examRecord.attemptId && progress?.attemptErrorCauses?.[String(examRecord.attemptId)]) || {};

  const filteredDetails = examRecord.details
    .map((d, idx) => ({ ...d, orderIndex: idx }))
    .filter(d => {
      if (filter === 'correct') return d.status === 'correct';
      if (filter === 'wrong') return d.status === 'wrong';
      if (filter === 'blank') return d.status === 'blank';
      if (filter === 'flagged') return Boolean(d.flagged);
      return true;
    });

  const topicCards = Object.entries(examRecord.topicBreakdown || {})
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([topic, stat]) => {
      const pct = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
      const pillCls = pct >= 80 ? 'pill-green' : pct >= 50 ? 'pill-amber' : 'pill-red';
      return `
        <div style="padding: 10px 12px; border: 1px solid var(--border); border-radius: 10px; background: var(--surface-alt);">
          <div style="display: flex; justify-content: space-between; gap: 6px; font-size: 12.5px; font-weight: 700;">
            <span>${topic}</span>
            <span class="status-pill ${pillCls}">${stat.correct}/${stat.total} (${pct}%)</span>
          </div>
        </div>
      `;
    })
    .join('');

  const filterButtonsList = [
    { key: 'all', label: `Tất cả (${examRecord.totalQuestions})` },
    { key: 'correct', label: `Đúng (${examRecord.correctCount})` },
    { key: 'wrong', label: `Sai (${examRecord.wrongCount})` },
    { key: 'blank', label: `Bỏ trống (${examRecord.blankCount})` }
  ];
  if (examRecord.hasFlags !== false) {
    filterButtonsList.push({ key: 'flagged', label: `Đã đánh sao (${examRecord.flaggedCount ?? 0})` });
  }

  const filterButtons = filterButtonsList
    .map(
      f => `
      <button type="button" class="btn btn-sm ${filter === f.key ? 'btn-blue' : 'btn-outline'}" data-review-filter="${f.key}">
        ${f.label}
      </button>
    `
    )
    .join('');

  const pendingResultNoteHtml =
    Array.isArray(examRecord.pendingSlots) && examRecord.pendingSlots.length > 0
      ? `<div style="margin-top: 10px; padding: 8px 12px; border-radius: 8px; background: var(--warning-bg); border: 1px solid #f59e0b; font-size: 12.5px; color: #92400e;">
          Lưu ý: Câu ${examRecord.pendingSlots.map(p => p.slotNumber).join(', ')} không tính vào điểm (chấm trên ${examRecord.totalQuestions}/${examRecord.totalQuestions} câu đã kiểm toán).
        </div>`
      : '';

  const reviewCards =
    filteredDetails.length === 0
      ? `<div class="card card-pad" style="text-align: center; color: var(--text-muted);">Không có câu hỏi nào khớp bộ lọc đang chọn.</div>`
      : filteredDetails
          .map(item => {
            const q =
              item.questionSnapshot ||
              (bundle.resolvedQuestionsById || bundle.allQuestionsById)[String(item.questionId)] ||
              bundle.allQuestionsIncludingArchivedById?.[String(item.questionId)];
            if (!q) return '';

            const statusPill =
              item.status === 'correct'
                ? '<span class="status-pill pill-green">✓ Đúng</span>'
                : item.status === 'blank'
                  ? '<span class="status-pill pill-amber">○ Bỏ trống</span>'
                  : '<span class="status-pill pill-red">✕ Sai</span>';

            const flagPill = item.flagged ? '<span class="status-pill pill-amber">★ Đánh sao trong bài</span>' : '';
            const isStarred = Boolean(progress.starred && progress.starred[q.id]);

            const rendered = renderQuestionCardHtml({
              question: q,
              displayNumber: item.orderIndex + 1,
              totalCount: examRecord.totalQuestions,
              userAnswer: item.userAnswer,
              isStarred,
              mode: 'review',
              showResult: true,
              showExplanation: true,
              statusLabel: `<div style="display: flex; gap: 6px; flex-wrap: wrap;">${flagPill}${statusPill}</div>`,
              instanceKey: `rev_${item.orderIndex}`,
              trustedHtml: bundle.trustedHtml,
              getDiagramSvg: bundle.getDiagramSvg
            });

            const selectedCause = !isLegacy && !item.isCorrect
              ? (attemptCausesMap[String(item.questionId)]?.cause || null)
              : null;
            const causeBarHtml = !isLegacy && !item.isCorrect && examRecord.attemptId
              ? `<div class="error-cause-bar" role="group" aria-label="Phân loại nguyên nhân sai câu ${item.orderIndex + 1}">
                  <span style="font-size:12px; font-weight:700; color:var(--text-muted);">Nguyên nhân tự chọn:</span>
                  ${ERROR_CAUSE_OPTIONS.map(opt => `
                    <button type="button" class="btn btn-sm ${selectedCause === opt.key ? 'btn-primary' : 'btn-outline'}"
                      data-tag-cause="${opt.key}" data-tag-qid="${escapeHtml(String(item.questionId))}"
                      aria-pressed="${selectedCause === opt.key ? 'true' : 'false'}">${escapeHtml(opt.label)}</button>
                  `).join('')}
                  <button type="button" class="btn btn-sm btn-outline"
                    data-tag-cause="" data-tag-qid="${escapeHtml(String(item.questionId))}"
                    ${!selectedCause ? 'disabled' : ''}>Bỏ phân loại</button>
                </div>`
              : '';

            return `
              <div class="card card-pad" style="margin-bottom: 14px;">
                ${rendered.headerHtml}
                ${rendered.bodyHtml}
                ${causeBarHtml}
                <div style="margin-top: 10px; display: flex; justify-content: flex-end;">
                  ${bundle.lessonsByTopic?.[q.topic] ? `<button type="button" class="btn btn-outline btn-sm" data-open-lesson="${escapeHtml(q.topic)}">Xem lý thuyết: ${escapeHtml(q.topic)} →</button>` : ''}
                </div>
              </div>
            `;
          })
          .join('');

  const practiceWrongBtn =
    !isLegacy && needsCount > 0
      ? `<button type="button" id="btn-practice-wrong-blank" class="btn btn-primary btn-sm">Ôn các câu sai và bỏ trống (${needsCount} câu) →</button>`
      : !isLegacy && wrongOrBlankIds.length > 0 && needsCount === 0
        ? `<span class="status-pill pill-slate">Các câu sai/bỏ trống trong lượt này hiện đã được lưu trữ.</span>`
        : !isLegacy && wrongOrBlankIds.length === 0
          ? `<span class="status-pill pill-green">Tuyệt vời! Bạn đã trả lời đúng toàn bộ ${examRecord.totalQuestions}/${examRecord.totalQuestions} câu.</span>`
          : '';

  const timestampText = examRecord.timestampLabel
    ? examRecord.timestampLabel
    : Number.isFinite(examRecord.submittedAt)
      ? new Date(examRecord.submittedAt).toLocaleString('vi-VN')
      : 'Không có dữ liệu';

  const spentText = examRecord.timeSpentLabel
    ? examRecord.timeSpentLabel
    : Number.isFinite(examRecord.spentSeconds)
      ? formatMmSs(examRecord.spentSeconds)
      : 'Không có dữ liệu';

  const matrixCards = examRecord.matrixBreakdown
    ? Object.entries(examRecord.matrixBreakdown)
        .map(([group, stat]) => {
          const pct = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
          const pillCls = pct >= 80 ? 'pill-green' : pct >= 50 ? 'pill-amber' : 'pill-red';
          return `<div style="padding:10px 12px; border:1px solid var(--border); border-radius:10px; background:var(--surface-alt);">
            <div style="display:flex; justify-content:space-between; gap:6px; font-size:12.5px; font-weight:700;">
              <span>${escapeHtml(group)}</span>
              <span class="status-pill ${pillCls}">${stat.correct}/${stat.total} (${pct}%)</span>
            </div>
          </div>`;
        })
        .join('')
    : '';

  const templateAttempts = examRecord.templateId ? compareTemplateAttempts(progress.examHistory || [], examRecord.templateId) : [];
  const compareHtml =
    templateAttempts.length > 0
      ? `<div style="margin-top:14px;">
          <div style="font-size:12.5px; font-weight:800; text-transform:uppercase; color:var(--text-muted); margin-bottom:8px;">So sánh các lần làm cùng mẫu đề</div>
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>Thời gian</th><th>Mã đề</th><th>Phiên bản</th><th>Đúng</th><th>Điểm</th><th>Chênh lệch</th></tr></thead>
              <tbody>
                ${templateAttempts.map(a => `<tr>
                  <td>${new Date(a.submittedAt).toLocaleString('vi-VN')}</td>
                  <td><strong>Mã ${escapeHtml(a.variantCode)}</strong></td>
                  <td>v${a.templateVersion} (${a.samplingMode === 'resampled' ? 'Lấy mẫu lại' : 'Giữ nguyên'})</td>
                  <td>${a.correctCount}/${a.totalQuestions}</td>
                  <td><strong>${a.score10.toFixed(2)}</strong></td>
                  <td>${a.delta === null ? '—' : a.delta >= 0 ? `+${a.delta}` : a.delta}</td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>`
      : '';

  root.innerHTML = `
    <section class="card card-pad" style="margin-bottom: 18px;">
      <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px; padding-bottom: 14px; border-bottom: 1px solid var(--border);">
        <div>
          <span class="status-pill ${isLegacy ? 'pill-slate' : 'pill-green'}">${isLegacy ? 'Lịch sử FUFLEX cũ (Chỉ đọc)' : `${reviewMode === 'practice' ? 'Xem lại lượt luyện' : 'Hoàn thành bài thi'} • ${escapeHtml(bundle.subjectCode)} · ${escapeHtml(bundle.moduleCode)}`}</span>
          ${examRecord.variantCode ? `<span class="status-pill pill-blue">Mã đề ${escapeHtml(examRecord.variantCode)} (v${examRecord.templateVersion || 1})</span>` : ''}
          <h1 style="margin: 6px 0 4px; font-size: 22px; font-weight: 800;">${escapeHtml(examRecord.title)}</h1>
          <div style="font-size: 12.5px; color: var(--text-muted);">Nộp lúc: ${timestampText} • Thời gian làm: ${spentText}</div>
        </div>

        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
          <div class="card" style="padding: 10px 16px; text-align: center; background: var(--surface-alt); border-color: var(--fpt-blue);">
            <div style="font-size: 11px; font-weight: 700; color: var(--text-muted);">${reviewMode === 'practice' ? 'ĐIỂM THAM KHẢO' : 'ĐIỂM SỐ'}</div>
            <div style="font-size: 26px; font-weight: 900; color: var(--text);">${examRecord.score10.toFixed(2)} / 10</div>
          </div>
          <div class="card" style="padding: 10px 14px; text-align: center;">
            <div style="font-size: 11px; font-weight: 700; color: var(--text-muted);">CHI TIẾT</div>
            <div style="font-size: 13px; font-weight: 700; margin-top: 4px;">
              <span style="color:var(--result-ok);">${examRecord.correctCount} đúng</span> •
              <span style="color:var(--result-bad);">${examRecord.wrongCount} sai</span> •
              <span style="color:var(--result-blank);">${examRecord.blankCount} trống</span>
            </div>
          </div>
        </div>
      </div>

      ${
        matrixCards
          ? `<div style="margin-top: 14px;"><div style="font-size: 12.5px; font-weight: 800; text-transform: uppercase; color: var(--text-muted); margin-bottom: 8px;">Phân tích theo ma trận đề thi</div><div class="grid-3" style="gap: 8px;">${matrixCards}</div></div>`
          : ''
      }
      ${compareHtml}
      ${
        topicCards
          ? `<div style="margin-top: 14px;"><div style="font-size: 12.5px; font-weight: 800; text-transform: uppercase; color: var(--text-muted); margin-bottom: 8px;">Phân tích theo chuyên đề</div><div class="grid-3" style="gap: 8px;">${topicCards}</div></div>`
          : ''
      }

      ${
        causeSummary
          ? `<div class="error-cause-summary" style="margin-top: 14px;">
              <div style="font-size: 12.5px; font-weight: 800; text-transform: uppercase; color: var(--text-muted); margin-bottom: 6px;">Phân loại nguyên nhân sai / bỏ trống (tự chọn)</div>
              <div style="font-size: 12.5px; color: var(--text-muted); margin-bottom: 8px;">
                Đã phân loại <strong>${causeSummary.taggedCount}/${causeSummary.totalWrongOrBlank}</strong> câu · Chưa phân loại: <strong>${causeSummary.untaggedCount}</strong> câu. Hệ thống không tự phỏng đoán nguyên nhân.
              </div>
              ${causeSummary.groups.length > 0
                ? `<div style="display:flex; flex-wrap:wrap; gap:8px;">
                    ${causeSummary.groups.map(g => `
                      <button type="button" class="btn btn-outline btn-sm" data-practice-cause="${g.key}" ${g.activeQuestionIds.length === 0 ? 'disabled' : ''}>
                        Luyện lại nhóm ${escapeHtml(g.label)} (${g.activeQuestionIds.length})
                      </button>
                    `).join('')}
                  </div>`
                : `<div style="font-size:12px; color:var(--text-muted);">Chọn nguyên nhân ở từng câu sai/bỏ trống bên dưới để gom nhóm luyện lại.</div>`}
            </div>`
          : ''
      }
      <div style="margin-top: 16px; padding-top: 14px; border-top: 1px solid var(--border); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;">
        <div style="display: flex; flex-wrap: wrap; gap: 6px;">${filterButtons}</div>
        <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center;">
          ${practiceWrongBtn}
          ${
            !isLegacy && examRecord.bankConfig
              ? `<button type="button" id="btn-bank-new-same-cfg" class="btn btn-blue btn-sm">Tạo đề mới cùng cấu hình</button>
                 <button type="button" id="btn-bank-retry-same-qs" class="btn btn-outline btn-sm">Làm lại đề này</button>`
              : ''
          }
          <button type="button" id="btn-back-practice-hub" class="btn btn-outline btn-sm">← Về trang chủ</button>
        </div>
      </div>
    </section>

    ${reviewMode === 'practice' ? '<p>Điểm tham khảo tính theo tất cả đáp án đã chọn, kể cả câu chưa bấm kiểm tra. Kết quả này không cộng vào điểm thi thử.</p>' : ''}
    ${pendingResultNoteHtml}
    <section>${reviewCards}</section>
  `;

  root.querySelectorAll('[data-review-filter]').forEach(btn => {
    btn.addEventListener('click', () => actions.setReviewFilter(btn.dataset.reviewFilter));
  });

  root.querySelectorAll('[data-open-lesson]').forEach(btn => {
    btn.addEventListener('click', () => actions.openLesson(btn.dataset.openLesson, { scopeKey: reviewScopeKey }));
  });

  root.querySelector('#btn-practice-wrong-blank')?.addEventListener('click', () => {
    actions.startMistakePractice(activeWrongOrBlankIds, { scopeKey: reviewScopeKey });
  });

  root.querySelector('#btn-bank-new-same-cfg')?.addEventListener('click', () => {
    actions.generateNewBankWithSameConfig(examRecord.bankConfig, reviewMode, reviewScopeKey);
  });

  root.querySelector('#btn-bank-retry-same-qs')?.addEventListener('click', () => {
    const qIds = examRecord.questionIds || examRecord.details.map(d => d.questionId);
    actions.restartSameBankQuestions(qIds, examRecord.bankConfig, reviewMode, reviewScopeKey);
  });

  root.querySelectorAll('[data-tag-cause]').forEach(btn => {
    btn.addEventListener('click', () => {
      const cause = btn.dataset.tagCause || null;
      actions.setExamErrorCause(reviewScopeKey, examRecord.attemptId, btn.dataset.tagQid, cause);
    });
  });

  root.querySelectorAll('[data-practice-cause]').forEach(btn => {
    btn.addEventListener('click', () => {
      const grp = causeSummary?.groups.find(g => g.key === btn.dataset.practiceCause);
      if (!grp || grp.activeQuestionIds.length === 0) return;
      actions.startMistakePractice(grp.activeQuestionIds, {
        scopeKey: reviewScopeKey,
        title: `Ôn nhóm ${grp.label} (${grp.activeQuestionIds.length} câu)`
      });
    });
  });

  root.querySelector('#btn-back-practice-hub')?.addEventListener('click', () => {
    actions.navigate('home');
  });

  renderMathIn(root);
}

export function renderPracticeSummaryView(root, { summary, actions }) {
  if (!summary) return;
  root.innerHTML = `
    <section class="card card-pad" style="max-width: 720px; margin: 0 auto;">
      <span class="status-pill ${summary.reason === 'timeout' ? 'pill-amber' : 'pill-green'}">
        ${summary.reason === 'timeout' ? 'Đã hết thời gian luyện tập' : 'Hoàn thành lượt luyện tập'}
      </span>
      <h1 style="margin: 8px 0 4px; font-size: 21px; font-weight: 800;">${escapeHtml(summary.title)}</h1>
      <div style="font-size: 13px; color: var(--text-muted); margin-bottom: 16px;">
        Thời gian đã làm: ${formatMmSs(summary.spentSeconds)}
      </div>
      <div class="grid-3" style="gap: 10px; margin-bottom: 18px;">
        <div class="card card-pad" style="text-align: center; background: var(--surface-alt);">
          <div class="stat-label">Đã kiểm tra</div>
          <div style="font-size: 22px; font-weight: 800; margin-top: 4px;">${summary.checkedCount} / ${summary.totalQuestions}</div>
        </div>
        <div class="card card-pad" style="text-align: center; background: var(--surface-alt);">
          <div class="stat-label">Đúng</div>
          <div style="font-size: 22px; font-weight: 800; color: var(--result-ok); margin-top: 4px;">${summary.correctCount}</div>
        </div>
        <div class="card card-pad" style="text-align: center; background: var(--surface-alt);">
          <div class="stat-label">Sai / Chưa kiểm tra</div>
          <div style="font-size: 22px; font-weight: 800; color: var(--result-bad); margin-top: 4px;">${summary.wrongCount} / ${summary.unansweredCount}</div>
        </div>
      </div>
      <div style="display: flex; flex-wrap: wrap; gap: 8px;">
        ${
          summary.bankConfig
            ? `<button type="button" id="btn-prac-new-same-cfg" class="btn btn-blue btn-sm">Tạo đề mới cùng cấu hình</button>
               <button type="button" id="btn-prac-retry-same-qs" class="btn btn-outline btn-sm">Làm lại đề này</button>`
            : ''
        }
        ${
          summary.wrongIds?.length > 0
            ? `<button type="button" id="btn-prac-review-mistakes" class="btn btn-primary btn-sm">Ôn ${summary.wrongIds.length} câu vừa sai →</button>`
            : ''
        }
        <button type="button" id="review-practice" class="btn btn-blue btn-sm">Xem lại từng câu và lời giải</button>
        <button type="button" id="btn-prac-back-home" class="btn btn-outline btn-sm">← Về Trang chủ</button>
      </div>
    </section>
  `;

  root.querySelector('#review-practice')?.addEventListener('click', () => {
    actions.openSavedAttempt(summary.scopeKey, 'practice', 0);
  });
  root.querySelector('#btn-prac-new-same-cfg')?.addEventListener('click', () => {
    actions.generateNewBankWithSameConfig(summary.bankConfig, 'practice', summary.scopeKey);
  });
  root.querySelector('#btn-prac-retry-same-qs')?.addEventListener('click', () => {
    actions.restartSameBankQuestions(summary.questionIds, summary.bankConfig, 'practice', summary.scopeKey);
  });
  root.querySelector('#btn-prac-review-mistakes')?.addEventListener('click', () => {
    actions.startMistakePractice(summary.wrongIds, { scopeKey: summary.scopeKey });
  });
  root.querySelector('#btn-prac-back-home')?.addEventListener('click', () => {
    actions.navigate('home');
  });
}
