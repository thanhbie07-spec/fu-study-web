import { renderQuestionCardHtml } from '../components/questionRenderer.js';
import {
  DIFFICULTY_LABELS,
  evaluateFixedTemplate,
  evaluateMatrixTemplate,
  getEligibleQuestions,
  getQuestionDifficulty
} from '../core/examBuilder.js';
import { buildAnswerKeyHtml, buildExamPaperHtml, openPrintDocument } from '../core/examPrint.js';
import { renderMathIn } from '../core/math.js';
import { escapeHtml } from '../core/sanitize.js';

export function renderExamBuilderSection(
  container,
  { progress, builder, bundle, actions }
) {
  if (!container) return;
  const templates = progress.examTemplates || [];
  const eligible = getEligibleQuestions(bundle, builder.filters || {}, progress);
  const evalRes =
    builder.mode === 'fixed'
      ? evaluateFixedTemplate(builder, bundle)
      : evaluateMatrixTemplate(builder, bundle, progress);

  const variants = builder.generatedVariants || [];
  const activeVar = variants.find(v => v.code === builder.activePreviewCode) || variants[0] || null;
  const canSeeAnswers = actions.canPrintAnswerKey ? actions.canPrintAnswerKey(builder.id) : true;

  const savedListHtml =
    templates.length === 0
      ? '<div style="font-size:12.5px; color:var(--text-muted);">Chưa có mẫu đề nào được lưu cho học phần này.</div>'
      : templates
          .map(
            t => `
          <div class="eb-template-chip">
            <button type="button" class="btn btn-sm ${t.favorite ? 'btn-primary' : 'btn-outline'} eb-fav-tmpl" data-id="${escapeHtml(t.id)}" title="Đánh dấu yêu thích">${t.favorite ? '★' : '☆'}</button>
            <div style="flex:1; min-width:140px;">
              <div style="font-weight:700; font-size:13px;">${escapeHtml(t.name)} <span class="status-pill pill-slate">v${t.version || 1}</span></div>
              <div style="font-size:11.5px; color:var(--text-muted);">${t.mode === 'fixed' ? `${t.selectedQuestionIds?.length || 0} câu cố định` : 'Theo ma trận'} • ${t.minutes} phút • ${t.savedVariants?.length || 1} mã đề</div>
            </div>
            <div style="display:flex; gap:4px; flex-wrap:wrap;">
              <button type="button" class="btn btn-blue btn-sm eb-load-tmpl" data-id="${escapeHtml(t.id)}">Mở</button>
              <button type="button" class="btn btn-outline btn-sm eb-dup-tmpl" data-id="${escapeHtml(t.id)}">Nhân bản</button>
              <button type="button" class="btn btn-danger-soft btn-sm eb-del-tmpl" data-id="${escapeHtml(t.id)}">×</button>
            </div>
          </div>
        `
          )
          .join('');

  const matrixHtml = (builder.matrixRows || [])
    .map((row, idx) => {
      const st = evalRes.rowStatuses?.[idx] || { requested: row.count, available: 0, deficit: 0 };
      return `
        <div class="eb-matrix-row">
          <input type="text" class="input-ctrl eb-row-label" data-idx="${idx}" value="${escapeHtml(row.label || '')}" placeholder="Tên nhóm" style="min-width:130px; flex:1;" />
          <select class="input-ctrl eb-row-ch" data-idx="${idx}" style="width:120px;">
            <option value="all" ${row.chapter === 'all' || row.chapter === undefined ? 'selected' : ''}>Mọi chương</option>
            ${(bundle.chapters || []).map(ch => `<option value="${ch.id}" ${Number(row.chapter) === ch.id ? 'selected' : ''}>Chương ${ch.id}</option>`).join('')}
          </select>
          <select class="input-ctrl eb-row-topic" data-idx="${idx}" style="min-width:150px; flex:1;">
            <option value="all" ${!row.topic || row.topic === 'all' ? 'selected' : ''}>Mọi chuyên đề</option>
            ${(bundle.topics || []).map(t => `<option value="${escapeHtml(t.topic)}" ${row.topic === t.topic ? 'selected' : ''}>${escapeHtml(t.topic)}</option>`).join('')}
          </select>
          <select class="input-ctrl eb-row-diff" data-idx="${idx}" style="width:125px;">
            <option value="all" ${!row.difficulty || row.difficulty === 'all' ? 'selected' : ''}>Mọi độ khó</option>
            ${Object.entries(DIFFICULTY_LABELS).map(([k, v]) => `<option value="${k}" ${row.difficulty === k ? 'selected' : ''}>${v}</option>`).join('')}
          </select>
          <input type="number" min="0" class="input-ctrl eb-row-count" data-idx="${idx}" value="${row.count}" style="width:72px;" aria-label="Số câu yêu cầu" />
          <span class="status-pill ${st.deficit > 0 ? 'pill-red' : 'pill-green'}">Có ${st.available}${st.deficit > 0 ? ` • Thiếu ${st.deficit}` : ''}</span>
          ${(builder.matrixRows || []).length > 1 ? `<button type="button" class="btn btn-danger-soft btn-sm eb-row-del" data-idx="${idx}">×</button>` : ''}
        </div>
      `;
    })
    .join('');

  const selectedSet = new Set((builder.selectedQuestionIds || []).map(String));
  const fixedPickerHtml = `
    <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
      <input id="eb-fixed-search" type="search" class="input-ctrl" style="flex:1; min-width:180px;" placeholder="Tìm câu hỏi theo ID hoặc nội dung..." value="${escapeHtml(builder.filters?.search || '')}" />
      <span class="status-pill pill-blue">Khả dụng: ${eligible.length} • Đã chọn: ${selectedSet.size}</span>
    </div>
    <div class="eb-fixed-grid">
      <div class="eb-list-box">
        <div style="font-size:12px; font-weight:800; margin-bottom:6px;">Ngân hàng câu hỏi</div>
        ${eligible.slice(0, 40).map(q => {
          const isSel = selectedSet.has(String(q.id));
          return `<div class="eb-q-item">
            <span style="font-family:monospace; font-size:11px;">#${escapeHtml(q.id)}</span>
            <span style="flex:1; font-size:12.5px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(q.question)}</span>
            <button type="button" class="btn btn-sm ${isSel ? 'btn-danger-soft' : 'btn-blue'} eb-toggle-fixed-q" data-qid="${escapeHtml(q.id)}">${isSel ? 'Bỏ' : '+ Thêm'}</button>
          </div>`;
        }).join('')}
      </div>
      <div class="eb-list-box">
        <div style="font-size:12px; font-weight:800; margin-bottom:6px;">Thứ tự câu trong đề (${(builder.selectedQuestionIds || []).length})</div>
        ${(builder.selectedQuestionIds || []).map((id, idx) => {
          const q = bundle.allQuestionsById?.[String(id)];
          return `<div class="eb-q-item">
            <span style="font-weight:700; font-size:12px;">${idx + 1}. #${escapeHtml(id)}</span>
            <span style="flex:1; font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(q ? q.question : '(Đã lưu trữ/thiếu)')}</span>
            <button type="button" class="btn btn-outline btn-sm eb-move-fixed-q" data-idx="${idx}" data-dir="-1" ${idx === 0 ? 'disabled' : ''}>↑</button>
            <button type="button" class="btn btn-outline btn-sm eb-move-fixed-q" data-idx="${idx}" data-dir="1" ${idx === builder.selectedQuestionIds.length - 1 ? 'disabled' : ''}>↓</button>
          </div>`;
        }).join('')}
      </div>
    </div>
  `;

  const previewHtml = activeVar
    ? `
      <div style="margin-top:14px; padding-top:14px; border-top:1px solid var(--border);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
            <strong style="font-size:13.5px;">Xem trước mã đề:</strong>
            ${variants.map(v => `<button type="button" class="btn btn-sm ${v.code === activeVar.code ? 'btn-blue' : 'btn-outline'} eb-sel-var" data-code="${escapeHtml(v.code)}">Mã ${escapeHtml(v.code)}</button>`).join('')}
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${canSeeAnswers ? `<button type="button" id="eb-toggle-prev-ans" class="btn btn-outline btn-sm">${builder.previewShowAnswers ? 'Ẩn đáp án' : 'Hiện đáp án'}</button>` : ''}
            <button type="button" id="eb-print-paper" class="btn btn-outline btn-sm">In / PDF Đề thi</button>
            ${canSeeAnswers ? `<button type="button" id="eb-print-key" class="btn btn-outline btn-sm">In / PDF Đáp án</button>` : ''}
            <button type="button" id="eb-start-variant" class="btn btn-primary btn-sm">Bắt đầu thi Mã ${escapeHtml(activeVar.code)} →</button>
          </div>
        </div>
        <div style="display:flex; flex-direction:column; gap:10px; max-height:360px; overflow-y:auto;">
          ${activeVar.questionIds.slice(0, 3).map((qId, i) => {
            const q = activeVar.questionSnapshots?.[String(qId)];
            if (!q) return '';
            const card = renderQuestionCardHtml({
              question: q,
              displayNumber: i + 1,
              totalCount: activeVar.questionIds.length,
              showResult: Boolean(builder.previewShowAnswers && canSeeAnswers),
              showExplanation: Boolean(builder.previewShowAnswers && canSeeAnswers),
              trustedHtml: bundle.trustedHtml,
              getDiagramSvg: bundle.getDiagramSvg
            });
            return `<div class="card card-pad">${card.headerHtml}${card.bodyHtml}</div>`;
          }).join('')}
        </div>
      </div>
    `
    : '';

  container.innerHTML = `
    <section class="card card-pad" style="margin-top:20px;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
        <div>
          <span class="status-pill pill-blue">Exam Builder V3.2</span>
          <h2 style="margin:4px 0 2px; font-size:19px; font-weight:800;">Trình tạo đề thi nâng cao — ${escapeHtml(bundle.subjectCode)} · ${escapeHtml(bundle.moduleCode)}</h2>
          <p style="margin:0; font-size:13px; color:var(--text-muted);">Thiết kế đề theo ma trận hoặc chọn thủ công từng câu, sinh mã đề A/B/C, trộn đáp án an toàn và xuất PDF khổ A4.</p>
        </div>
        ${bundle.subjectId === 'MAD101' ? `<button type="button" id="eb-preset-mad15" class="btn btn-outline btn-sm">Mẫu chuẩn 15c (8 Ch.10 + 7 Ch.11)</button>` : ''}
      </div>

      <div style="margin-bottom:14px; padding:10px 12px; border-radius:10px; background:var(--surface-alt); border:1px solid var(--border);">
        <div style="font-size:12.5px; font-weight:800; margin-bottom:8px;">Mẫu đề đã lưu (${templates.length})</div>
        <div style="display:flex; flex-direction:column; gap:6px;">${savedListHtml}</div>
      </div>

      <div class="grid-3" style="gap:10px; margin-bottom:12px;">
        <div>
          <label class="studio-label">Tên đề thi</label>
          <input id="eb-name" type="text" class="input-ctrl" style="width:100%;" value="${escapeHtml(builder.name || '')}" />
        </div>
        <div>
          <label class="studio-label">Thời gian (phút)</label>
          <input id="eb-minutes" type="number" min="1" max="180" class="input-ctrl" style="width:100%;" value="${builder.minutes || 30}" />
        </div>
        <div>
          <label class="studio-label">Số mã đề (A, B, C...)</label>
          <input id="eb-var-count" type="number" min="1" max="5" class="input-ctrl" style="width:100%;" value="${builder.variantCount || 3}" />
        </div>
      </div>

      <div style="display:flex; gap:12px; flex-wrap:wrap; align-items:center; margin-bottom:12px; font-size:13px;">
        <button type="button" class="btn btn-sm ${builder.mode === 'matrix' ? 'btn-blue' : 'btn-outline'} eb-mode-btn" data-mode="matrix">Sinh đề theo ma trận</button>
        <button type="button" class="btn btn-sm ${builder.mode === 'fixed' ? 'btn-blue' : 'btn-outline'} eb-mode-btn" data-mode="fixed">Chọn thủ công từng câu</button>
        <label><input id="eb-shuf-q" type="checkbox" ${builder.shuffleQuestions ? 'checked' : ''} /> Trộn thứ tự câu</label>
        <label><input id="eb-shuf-opt" type="checkbox" ${builder.shuffleOptions ? 'checked' : ''} /> Trộn đáp án</label>
        ${builder.mode === 'matrix' ? `<label><input id="eb-progressive" type="checkbox" ${builder.progressive ? 'checked' : ''} /> Tăng dần độ khó (30/40/30)</label>` : ''}
        <label><input id="eb-resample" type="checkbox" ${builder.resamplePerAttempt ? 'checked' : ''} /> Lấy mẫu mới mỗi lần thi</label>
      </div>

      <div style="display:flex; gap:12px; flex-wrap:wrap; margin-bottom:12px; font-size:12.5px;">
        <label><input id="eb-f-unseen" type="checkbox" ${builder.filters?.onlyUnseen ? 'checked' : ''} /> Chỉ câu chưa làm</label>
        <label><input id="eb-f-wrong" type="checkbox" ${builder.filters?.onlyWrong ? 'checked' : ''} /> Chỉ câu từng sai</label>
        <label><input id="eb-f-starred" type="checkbox" ${builder.filters?.onlyStarred ? 'checked' : ''} /> Chỉ câu đánh sao</label>
      </div>

      ${
        builder.mode === 'matrix'
          ? `<div style="margin-bottom:12px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                <strong style="font-size:13.5px;">Ma trận phân bổ câu hỏi (Tổng yêu cầu: ${evalRes.totalRequested || 0} câu)</strong>
                <button type="button" id="eb-add-row" class="btn btn-outline btn-sm">+ Thêm hàng</button>
              </div>
              <div style="display:flex; flex-direction:column; gap:8px;">${matrixHtml}</div>
            </div>`
          : fixedPickerHtml
      }

      ${
        !evalRes.ok
          ? `<div class="card card-pad studio-error-banner" style="margin-bottom:12px; font-size:13px; color:var(--danger);">
              ${evalRes.errors.map(e => `<div>• ${escapeHtml(e)}</div>`).join('')}
            </div>`
          : ''
      }

      <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center; justify-content:space-between; padding-top:10px; border-top:1px solid var(--border);">
        <span class="status-pill ${evalRes.ok ? 'pill-green' : 'pill-red'}">
          ${evalRes.ok ? `Sẵn sàng sinh ${evalRes.totalRequested} câu` : 'Chưa đủ điều kiện sinh đề'}
        </span>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" id="eb-generate-btn" class="btn btn-blue btn-sm">Tạo mã đề &amp; Xem trước</button>
          <button type="button" id="eb-save-tmpl-btn" class="btn btn-outline btn-sm">Lưu mẫu đề</button>
          <button type="button" id="eb-start-direct-btn" class="btn btn-primary btn-sm" ${!evalRes.ok ? 'disabled' : ''}>Bắt đầu thi →</button>
        </div>
      </div>

      ${previewHtml}
    </section>
  `;

  container.querySelector('#eb-preset-mad15')?.addEventListener('click', () => {
    actions.updateExamBuilder({
      name: 'Đề chuẩn PT3 (8 Ch.10 + 7 Ch.11)',
      mode: 'matrix',
      minutes: 30,
      variantCount: 3,
      matrixRows: [
        { id: 'r_ch10', label: 'Chương 10: Graphs', chapter: 10, topic: 'all', difficulty: 'all', count: 8 },
        { id: 'r_ch11', label: 'Chương 11: Trees', chapter: 11, topic: 'all', difficulty: 'all', count: 7 }
      ],
      generatedVariants: []
    });
  });

  container.querySelector('#eb-name')?.addEventListener('change', e => actions.updateExamBuilder({ name: e.target.value }));
  container.querySelector('#eb-minutes')?.addEventListener('change', e => actions.updateExamBuilder({ minutes: Math.max(1, Number(e.target.value) || 1) }));
  container.querySelector('#eb-var-count')?.addEventListener('change', e => actions.updateExamBuilder({ variantCount: Math.max(1, Math.min(5, Number(e.target.value) || 1)) }));
  container.querySelectorAll('.eb-mode-btn').forEach(btn => btn.addEventListener('click', () => actions.updateExamBuilder({ mode: btn.dataset.mode, generatedVariants: [] })));
  container.querySelector('#eb-shuf-q')?.addEventListener('change', e => actions.updateExamBuilder({ shuffleQuestions: Boolean(e.target.checked), generatedVariants: [] }));
  container.querySelector('#eb-shuf-opt')?.addEventListener('change', e => actions.updateExamBuilder({ shuffleOptions: Boolean(e.target.checked), generatedVariants: [] }));
  container.querySelector('#eb-progressive')?.addEventListener('change', e => actions.updateExamBuilder({ progressive: Boolean(e.target.checked), generatedVariants: [] }));
  container.querySelector('#eb-resample')?.addEventListener('change', e => actions.updateExamBuilder({ resamplePerAttempt: Boolean(e.target.checked) }));

  const syncFilter = (key, val) => actions.updateExamBuilder({ filters: { ...(builder.filters || {}), [key]: val }, generatedVariants: [] });
  container.querySelector('#eb-f-unseen')?.addEventListener('change', e => syncFilter('onlyUnseen', Boolean(e.target.checked)));
  container.querySelector('#eb-f-wrong')?.addEventListener('change', e => syncFilter('onlyWrong', Boolean(e.target.checked)));
  container.querySelector('#eb-f-starred')?.addEventListener('change', e => syncFilter('onlyStarred', Boolean(e.target.checked)));
  container.querySelector('#eb-fixed-search')?.addEventListener('input', e => syncFilter('search', e.target.value));

  container.querySelector('#eb-add-row')?.addEventListener('click', () => {
    const rows = [...(builder.matrixRows || []), { id: `r_${Date.now()}`, label: `Nhóm ${(builder.matrixRows || []).length + 1}`, chapter: 'all', topic: 'all', difficulty: 'all', count: 1 }];
    actions.updateExamBuilder({ matrixRows: rows, generatedVariants: [] });
  });
  const updateRow = (idx, patch) => {
    const rows = (builder.matrixRows || []).map((r, i) => (i === idx ? { ...r, ...patch } : r));
    actions.updateExamBuilder({ matrixRows: rows, generatedVariants: [] });
  };
  container.querySelectorAll('.eb-row-label').forEach(el => el.addEventListener('change', e => updateRow(Number(el.dataset.idx), { label: e.target.value })));
  container.querySelectorAll('.eb-row-ch').forEach(el => el.addEventListener('change', e => updateRow(Number(el.dataset.idx), { chapter: el.value === 'all' ? 'all' : Number(el.value) })));
  container.querySelectorAll('.eb-row-topic').forEach(el => el.addEventListener('change', e => updateRow(Number(el.dataset.idx), { topic: e.target.value })));
  container.querySelectorAll('.eb-row-diff').forEach(el => el.addEventListener('change', e => updateRow(Number(el.dataset.idx), { difficulty: e.target.value })));
  container.querySelectorAll('.eb-row-count').forEach(el => el.addEventListener('change', e => updateRow(Number(el.dataset.idx), { count: Math.max(0, Number(e.target.value) || 0) })));
  container.querySelectorAll('.eb-row-del').forEach(btn => btn.addEventListener('click', () => {
    const rows = (builder.matrixRows || []).filter((_, i) => i !== Number(btn.dataset.idx));
    actions.updateExamBuilder({ matrixRows: rows, generatedVariants: [] });
  }));

  container.querySelectorAll('.eb-toggle-fixed-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.qid;
      const list = [...(builder.selectedQuestionIds || [])];
      const idx = list.findIndex(x => String(x) === String(qid));
      if (idx >= 0) list.splice(idx, 1);
      else list.push(qid);
      actions.updateExamBuilder({ selectedQuestionIds: list, generatedVariants: [] });
    });
  });
  container.querySelectorAll('.eb-move-fixed-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      const dir = Number(btn.dataset.dir);
      const list = [...(builder.selectedQuestionIds || [])];
      const target = idx + dir;
      if (target < 0 || target >= list.length) return;
      [list[idx], list[target]] = [list[target], list[idx]];
      actions.updateExamBuilder({ selectedQuestionIds: list, generatedVariants: [] });
    });
  });

  container.querySelector('#eb-generate-btn')?.addEventListener('click', () => actions.generateBuilderVariants());
  container.querySelector('#eb-save-tmpl-btn')?.addEventListener('click', () => actions.saveExamTemplate());
  container.querySelector('#eb-start-direct-btn')?.addEventListener('click', () => actions.startExamFromBuilderVariant());

  container.querySelectorAll('.eb-load-tmpl').forEach(btn => btn.addEventListener('click', () => actions.loadExamTemplate(btn.dataset.id)));
  container.querySelectorAll('.eb-dup-tmpl').forEach(btn => btn.addEventListener('click', () => actions.duplicateExamTemplate(btn.dataset.id)));
  container.querySelectorAll('.eb-fav-tmpl').forEach(btn => btn.addEventListener('click', () => actions.toggleFavoriteExamTemplate(btn.dataset.id)));
  container.querySelectorAll('.eb-del-tmpl').forEach(btn => btn.addEventListener('click', () => actions.deleteExamTemplate(btn.dataset.id)));

  container.querySelectorAll('.eb-sel-var').forEach(btn => btn.addEventListener('click', () => actions.updateExamBuilder({ activePreviewCode: btn.dataset.code })));
  container.querySelector('#eb-toggle-prev-ans')?.addEventListener('click', () => actions.updateExamBuilder({ previewShowAnswers: !builder.previewShowAnswers }));
  container.querySelector('#eb-start-variant')?.addEventListener('click', () => activeVar && actions.startExamFromBuilderVariant(activeVar.code));
  container.querySelector('#eb-print-paper')?.addEventListener('click', () => activeVar && openPrintDocument(buildExamPaperHtml(activeVar, bundle, builder)));
  container.querySelector('#eb-print-key')?.addEventListener('click', () => activeVar && openPrintDocument(buildAnswerKeyHtml(activeVar, bundle, builder)));

  renderMathIn(container);
}
