import { renderQuestionCardHtml } from '../components/questionRenderer.js';
import { renderMathIn } from '../core/math.js';
import { escapeHtml, renderSafeText } from '../core/sanitize.js';
import {
  addQuestionToModule,
  duplicateQuestionInModule,
  findNearDuplicateQuestions,
  generateStableId,
  moveQuestionOption,
  removeQuestionOption,
  renameTopicInModule,
  serializeSubjectPackageForExport,
  toggleArchiveQuestion
} from '../core/studio.js';

function downloadJson(filename, obj) {
  const blob = new Blob([serializeSubjectPackageForExport(obj)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function getFieldErr(fieldErrors, pathPrefix) {
  if (!Array.isArray(fieldErrors)) return '';
  const found = fieldErrors.find(e => e.path === pathPrefix || e.path.startsWith(pathPrefix + '.'));
  return found ? `<div class="studio-field-error">${escapeHtml(found.message)}</div>` : '';
}

export function renderStudioView(root, { studio, actions }) {
  const pkg = studio.packageData;
  const mods = pkg.modules || [];
  const modIdx = Math.min(Math.max(0, studio.activeModuleIdx || 0), Math.max(0, mods.length - 1));
  const mod = mods[modIdx];
  const modPrefix = `modules[${modIdx}]`;
  const fieldErrors = studio.validationResult?.fieldErrors || [];
  const isMadMode = studio.mode === 'mad101_module';

  const sectionTabs = [
    { id: 'structure', label: '1. Cấu trúc' },
    { id: 'lessons', label: `2. Bài học (${mod?.lessons?.length || 0})` },
    { id: 'questions', label: `3. Câu hỏi (${(mod?.questions || []).filter(q => !q.archived).length})` },
    { id: 'flashcards', label: `4. Flashcards (${mod?.flashcards?.length || 0})` },
    { id: 'exams', label: `5. Đề thi (${mod?.examConfigs?.length || 0})` },
    { id: 'preview', label: '6. Xem trước' }
  ];

  const errorBannerHtml =
    studio.validationResult && !studio.validationResult.valid
      ? `
      <div class="card card-pad studio-error-banner" style="margin-bottom:14px;">
        <div style="font-weight:800; color:var(--danger); margin-bottom:6px;">
          Phát hiện ${studio.validationResult.errors.length} lỗi dữ liệu cần sửa trước khi áp dụng:
        </div>
        <ul style="margin:0; padding-left:18px; font-size:13px; color:var(--danger);">
          ${studio.validationResult.errors.slice(0, 6).map(e => `<li>${escapeHtml(e)}</li>`).join('')}
        </ul>
      </div>
    `
      : '';

  const saveErrorBannerHtml = studio.saveError
    ? `
      <div class="card card-pad" style="margin-bottom:14px; border:1.5px solid var(--danger); background:var(--danger-bg);">
        <div style="font-weight:800; color:var(--danger);">Không thể ghi vào bộ nhớ trình duyệt (bộ nhớ đầy hoặc bị chặn).</div>
        <div style="font-size:13px; margin-top:4px;">Nội dung đang dùng vẫn được giữ nguyên. Hãy tải bản nháp JSON về máy để tránh mất dữ liệu:</div>
        <button type="button" id="studio-download-emergency" class="btn btn-primary btn-sm" style="margin-top:8px;">Tải bản nháp JSON về máy</button>
      </div>
    `
    : '';

  let bodyHtml = '';

  if (studio.activeSection === 'structure') {
    const chRows = (mod?.chapters || [])
      .map(
        (ch, cIdx) => `
      <div class="studio-row-card">
        <span class="status-pill pill-slate">Phần ${ch.id}</span>
        <input type="text" class="input-ctrl studio-ch-title" data-idx="${cIdx}" value="${escapeHtml(ch.title)}" style="flex:1; min-width:180px;" />
        ${(mod.chapters || []).length > 1 ? `<button type="button" class="btn btn-danger-soft btn-sm studio-ch-del" data-idx="${cIdx}">×</button>` : ''}
      </div>
    `
      )
      .join('');

    const topicRows = (mod?.topics || [])
      .map(
        (t, tIdx) => `
      <div class="studio-row-card">
        <input type="text" class="input-ctrl studio-topic-name" data-idx="${tIdx}" value="${escapeHtml(t.topic)}" style="flex:1; min-width:180px;" />
        <select class="input-ctrl studio-topic-ch" data-idx="${tIdx}" style="width:130px;">
          ${(mod.chapters || []).map(ch => `<option value="${ch.id}" ${ch.id === t.chapter ? 'selected' : ''}>Phần ${ch.id}</option>`).join('')}
        </select>
        ${(mod.topics || []).length > 1 ? `<button type="button" class="btn btn-danger-soft btn-sm studio-topic-del" data-idx="${tIdx}">×</button>` : ''}
      </div>
    `
      )
      .join('');

    bodyHtml = `
      <div class="grid-2" style="gap:16px;">
        <section class="card card-pad">
          <h2 style="margin:0 0 10px; font-size:16px; font-weight:800;">Thông tin môn học</h2>
          <div style="display:flex; flex-direction:column; gap:10px;">
            <div>
              <label class="studio-label">Mã định danh ổn định (ID)</label>
              <input id="st-sub-id" type="text" class="input-ctrl" style="width:100%;" value="${escapeHtml(pkg.subject.id)}" ${studio.mode !== 'create' ? 'disabled' : ''} />
              ${getFieldErr(fieldErrors, 'subject.id')}
            </div>
            <div>
              <label class="studio-label">Mã hiển thị (Code)</label>
              <input id="st-sub-code" type="text" class="input-ctrl" style="width:100%;" value="${escapeHtml(pkg.subject.code || '')}" ${isMadMode ? 'disabled' : ''} />
            </div>
            <div>
              <label class="studio-label">Tên môn học</label>
              <input id="st-sub-name" type="text" class="input-ctrl" style="width:100%;" value="${escapeHtml(pkg.subject.name || '')}" ${isMadMode ? 'disabled' : ''} />
              ${getFieldErr(fieldErrors, 'subject.name')}
            </div>
            <div>
              <label class="studio-label">Mô tả ngắn</label>
              <textarea id="st-sub-desc" class="input-ctrl" rows="2" style="width:100%;" ${isMadMode ? 'disabled' : ''}>${escapeHtml(pkg.subject.description || '')}</textarea>
            </div>
          </div>
        </section>

        <section class="card card-pad">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <h2 style="margin:0; font-size:16px; font-weight:800;">Học phần đang soạn</h2>
            <button type="button" id="st-add-module" class="btn btn-outline btn-sm">+ Thêm học phần</button>
          </div>
          ${isMadMode ? '<div class="status-pill pill-green" style="margin-bottom:8px;">Học phần PT3 và FE tích hợp được khóa chỉ đọc — chỉ thêm/sửa học phần tự soạn.</div>' : ''}
          <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:12px;">
            ${mods.map((m, i) => `<button type="button" class="btn btn-sm ${i === modIdx ? 'btn-blue' : 'btn-outline'} st-select-mod" data-idx="${i}">${escapeHtml(m.code || m.id)}</button>`).join('')}
          </div>
          ${
            mod
              ? `<div style="display:flex; flex-direction:column; gap:8px;">
                  <div>
                    <label class="studio-label">Mã học phần (ID)</label>
                    <input id="st-mod-id" type="text" class="input-ctrl" style="width:100%;" value="${escapeHtml(mod.id)}" />
                    ${getFieldErr(fieldErrors, `${modPrefix}.id`)}
                  </div>
                  <div>
                    <label class="studio-label">Tên học phần</label>
                    <input id="st-mod-name" type="text" class="input-ctrl" style="width:100%;" value="${escapeHtml(mod.name || '')}" />
                  </div>
                </div>`
              : ''
          }
        </section>
      </div>

      ${
        mod
          ? `<div class="grid-2" style="gap:16px; margin-top:16px;">
              <section class="card card-pad">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                  <h2 style="margin:0; font-size:16px; font-weight:800;">Chương / Phần (${mod.chapters?.length || 0})</h2>
                  <button type="button" id="st-add-ch" class="btn btn-outline btn-sm">+ Thêm chương</button>
                </div>
                <div style="display:flex; flex-direction:column; gap:8px;">${chRows}</div>
              </section>

              <section class="card card-pad">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                  <h2 style="margin:0; font-size:16px; font-weight:800;">Chủ đề (${mod.topics?.length || 0})</h2>
                  <button type="button" id="st-add-topic" class="btn btn-outline btn-sm">+ Thêm chủ đề</button>
                </div>
                <div style="display:flex; flex-direction:column; gap:8px;">${topicRows}</div>
                ${getFieldErr(fieldErrors, `${modPrefix}.topics`)}
              </section>
            </div>`
          : ''
      }
    `;
  } else if (studio.activeSection === 'lessons' && mod) {
    const lessons = mod.lessons || [];
    const lIdx = studio.selectedLessonIdx !== null && lessons[studio.selectedLessonIdx] ? studio.selectedLessonIdx : lessons.length > 0 ? 0 : null;
    const lesson = lIdx !== null ? lessons[lIdx] : null;
    const lp = `${modPrefix}.lessons[${lIdx}]`;

    bodyHtml = `
      <div class="studio-split">
        <aside class="card card-pad">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <strong style="font-size:14px;">Bài học (${lessons.length})</strong>
            <button type="button" id="st-add-lesson" class="btn btn-primary btn-sm">+ Thêm bài</button>
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            ${
              lessons.length === 0
                ? '<div style="font-size:12.5px; color:var(--text-muted);">Chưa có bài học nào.</div>'
                : lessons
                    .map(
                      (l, i) => `<button type="button" class="lesson-item-btn ${i === lIdx ? 'active' : ''} st-sel-lesson" data-idx="${i}">${escapeHtml(l.title || l.topic || `Bài ${i + 1}`)}</button>`
                    )
                    .join('')
            }
          </div>
        </aside>

        <section class="card card-pad">
          ${
            !lesson
              ? '<div style="text-align:center; color:var(--text-muted); padding:24px;">Chọn hoặc bấm "+ Thêm bài" để soạn bài học mới. Hỗ trợ công thức KaTeX dạng <code>$...$</code> và <code>$$...$$</code>.</div>'
              : `
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                  <h2 style="margin:0; font-size:17px; font-weight:800;">Soạn bài học</h2>
                  <button type="button" id="st-del-lesson" class="btn btn-danger-soft btn-sm">Xóa bài này</button>
                </div>
                <div style="display:flex; flex-direction:column; gap:10px;">
                  <div>
                    <label class="studio-label">Chủ đề</label>
                    <select id="st-l-topic" class="input-ctrl" style="width:100%;">
                      ${(mod.topics || []).map(t => `<option value="${escapeHtml(t.topic)}" ${t.topic === lesson.topic ? 'selected' : ''}>${escapeHtml(t.topic)}</option>`).join('')}
                    </select>
                  </div>
                  <div>
                    <label class="studio-label">Tiêu đề bài học (hỗ trợ KaTeX $...$)</label>
                    <input id="st-l-title" type="text" class="input-ctrl" style="width:100%;" value="${escapeHtml(lesson.title || '')}" />
                    ${getFieldErr(fieldErrors, `${lp}.title`)}
                  </div>
                  <div>
                    <label class="studio-label">Tóm tắt ngắn</label>
                    <textarea id="st-l-summary" class="input-ctrl" rows="2" style="width:100%;">${escapeHtml(lesson.summary || '')}</textarea>
                  </div>
                  <div>
                    <label class="studio-label">Mục tiêu cần đạt (mỗi dòng 1 mục tiêu)</label>
                    <textarea id="st-l-objectives" class="input-ctrl" rows="2" style="width:100%;">${escapeHtml((lesson.objectives || []).join('\n'))}</textarea>
                  </div>
                  <div>
                    <label class="studio-label">Thuật ngữ Anh – Việt (mỗi dòng: <code>English | Tiếng Việt | Ghi chú</code>)</label>
                    <textarea id="st-l-glossary" class="input-ctrl" rows="2" style="width:100%;">${escapeHtml((lesson.glossary || []).map(g => `${g.en || ''} | ${g.vi || ''} | ${g.note || ''}`).join('\n'))}</textarea>
                  </div>
                  <div>
                    <label class="studio-label">Quy tắc trọng tâm (mỗi dòng: <code>Tên quy tắc | Nội dung</code>)</label>
                    <textarea id="st-l-rules" class="input-ctrl" rows="2" style="width:100%;">${escapeHtml((lesson.rules || []).map(r => `${r.title || ''} | ${r.content || ''}`).join('\n'))}</textarea>
                  </div>
                  <div>
                    <label class="studio-label">Ví dụ minh họa — Đề bài</label>
                    <input id="st-l-ex-prompt" type="text" class="input-ctrl" style="width:100%;" value="${escapeHtml(lesson.workedExample?.prompt || '')}" />
                  </div>
                  <div>
                    <label class="studio-label">Ví dụ — Các bước giải (mỗi dòng 1 bước)</label>
                    <textarea id="st-l-ex-steps" class="input-ctrl" rows="2" style="width:100%;">${escapeHtml((lesson.workedExample?.steps || []).join('\n'))}</textarea>
                  </div>
                  <div>
                    <label class="studio-label">Ví dụ — Kết luận</label>
                    <input id="st-l-ex-conc" type="text" class="input-ctrl" style="width:100%;" value="${escapeHtml(lesson.workedExample?.conclusion || '')}" />
                  </div>
                  <div class="grid-2" style="gap:10px;">
                    <div>
                      <label class="studio-label">Lỗi thường gặp</label>
                      <input id="st-l-mistake" type="text" class="input-ctrl" style="width:100%;" value="${escapeHtml(lesson.commonMistake?.mistake || '')}" />
                    </div>
                    <div>
                      <label class="studio-label">Cách tránh</label>
                      <input id="st-l-fix" type="text" class="input-ctrl" style="width:100%;" value="${escapeHtml(lesson.commonMistake?.fix || '')}" />
                    </div>
                  </div>
                </div>
              `
          }
        </section>
      </div>
    `;
  } else if (studio.activeSection === 'questions' && mod) {
    const allQs = mod.questions || [];
    const search = (studio.questionSearch || '').toLowerCase().trim();
    const filteredQs = allQs.filter(q => {
      if (studio.questionStatusFilter === 'active' && q.archived) return false;
      if (studio.questionStatusFilter === 'archived' && !q.archived) return false;
      if (studio.questionTopicFilter !== 'all' && q.topic !== studio.questionTopicFilter) return false;
      if (search && !String(q.question || '').toLowerCase().includes(search) && !String(q.id).toLowerCase().includes(search)) return false;
      return true;
    });

    const selectedQ = allQs.find(q => String(q.id) === String(studio.selectedQuestionId)) || filteredQs[0] || null;
    const qIdx = selectedQ ? allQs.findIndex(q => String(q.id) === String(selectedQ.id)) : -1;
    const qp = `${modPrefix}.questions[${qIdx}]`;
    const nearDups = findNearDuplicateQuestions(allQs);

    bodyHtml = `
      ${
        nearDups.length > 0
          ? `<div class="card card-pad" style="margin-bottom:12px; background:var(--warning-bg); border:1px solid #f59e0b; font-size:12.5px;">
              <strong>Cảnh báo gần trùng (${nearDups.length}):</strong> ${escapeHtml(nearDups[0].message)}
            </div>`
          : ''
      }
      <div class="studio-split">
        <aside class="card card-pad">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <strong style="font-size:14px;">Ngân hàng (${filteredQs.length}/${allQs.length})</strong>
            <button type="button" id="st-add-question" class="btn btn-primary btn-sm">+ Thêm câu</button>
          </div>
          <input id="st-q-search" type="search" class="input-ctrl" style="width:100%; margin-bottom:6px;" placeholder="Tìm theo đề hoặc ID..." value="${escapeHtml(studio.questionSearch || '')}" />
          <div style="display:flex; gap:6px; margin-bottom:8px; flex-wrap:wrap;">
            <select id="st-q-topic-filter" class="input-ctrl" style="flex:1; min-width:120px; font-size:12px;">
              <option value="all">Tất cả chủ đề</option>
              ${(mod.topics || []).map(t => `<option value="${escapeHtml(t.topic)}" ${studio.questionTopicFilter === t.topic ? 'selected' : ''}>${escapeHtml(t.topic)}</option>`).join('')}
            </select>
            <select id="st-q-status-filter" class="input-ctrl" style="width:110px; font-size:12px;">
              <option value="active" ${studio.questionStatusFilter === 'active' ? 'selected' : ''}>Hoạt động</option>
              <option value="archived" ${studio.questionStatusFilter === 'archived' ? 'selected' : ''}>Lưu trữ</option>
              <option value="all" ${studio.questionStatusFilter === 'all' ? 'selected' : ''}>Tất cả</option>
            </select>
          </div>
          ${
            (studio.questionSearch || '').trim() || studio.questionTopicFilter !== 'all' || studio.questionStatusFilter !== 'active'
              ? `<div style="display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:8px; font-size:11.5px;">
                  <span class="status-pill pill-amber">Đang lọc (${filteredQs.length}/${allQs.length})</span>
                  <button type="button" id="st-q-clear-filters" class="btn btn-outline btn-sm" style="padding:2px 8px; font-size:11.5px;">Xóa lọc</button>
                </div>`
              : ''
          }
          <div style="display:flex; flex-direction:column; gap:6px; max-height:420px; overflow-y:auto;">
            ${
              filteredQs.length === 0
                ? '<div style="font-size:12.5px; color:var(--text-muted);">Không có câu hỏi nào.</div>'
                : filteredQs
                    .map(
                      q => `<button type="button" class="lesson-item-btn ${selectedQ && String(q.id) === String(selectedQ.id) ? 'active' : ''} st-sel-q" data-qid="${escapeHtml(q.id)}">
                        <span style="font-family:monospace; font-size:11px;">#${escapeHtml(q.id)}</span>
                        <span style="flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(q.question || '(Chưa nhập đề)')}</span>
                        ${['easy','medium','hard'].includes(q.difficulty) ? `<span class="status-pill ${({easy:'pill-green',medium:'pill-amber',hard:'pill-red'})[q.difficulty]}" style="font-size:10px; padding:1px 6px;">${({easy:'Dễ',medium:'Vừa',hard:'Khó'})[q.difficulty]}</span>` : ''}
                        ${q.archived ? '<span class="status-pill pill-slate">Lưu trữ</span>' : ''}
                      </button>`
                    )
                    .join('')
            }
          </div>
        </aside>

        <section class="card card-pad">
          ${
            !selectedQ
              ? '<div style="text-align:center; color:var(--text-muted); padding:24px;">Chọn hoặc bấm "+ Thêm câu" để tạo câu hỏi mới.</div>'
              : `
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="status-pill pill-blue">ID: ${escapeHtml(selectedQ.id)}</span>
                    ${selectedQ.archived ? '<span class="status-pill pill-amber">Đã lưu trữ</span>' : ''}
                  </div>
                  <div style="display:flex; gap:6px; flex-wrap:wrap;">
                    <button type="button" id="st-dup-q" class="btn btn-outline btn-sm">Nhân bản</button>
                    <button type="button" id="st-archive-q" class="btn btn-sm ${selectedQ.archived ? 'btn-green' : 'btn-danger-soft'}">
                      ${selectedQ.archived ? 'Khôi phục' : 'Lưu trữ'}
                    </button>
                  </div>
                </div>
                <div style="display:flex; flex-direction:column; gap:10px;">
                  <div class="grid-2" style="gap:10px;">
                    <div>
                      <label class="studio-label">Chủ đề</label>
                      <select id="st-q-topic" class="input-ctrl" style="width:100%;">
                        ${(mod.topics || []).map(t => `<option value="${escapeHtml(t.topic)}" ${t.topic === selectedQ.topic ? 'selected' : ''}>${escapeHtml(t.topic)}</option>`).join('')}
                      </select>
                    </div>
                    <div>
                      <label class="studio-label">Độ khó</label>
                      <select id="st-q-difficulty" class="input-ctrl" style="width:100%;">
                        <option value="unclassified" ${!selectedQ.difficulty || selectedQ.difficulty === 'unclassified' ? 'selected' : ''}>Chưa phân loại</option>
                        <option value="easy" ${selectedQ.difficulty === 'easy' ? 'selected' : ''}>Dễ</option>
                        <option value="medium" ${selectedQ.difficulty === 'medium' ? 'selected' : ''}>Trung bình</option>
                        <option value="hard" ${selectedQ.difficulty === 'hard' ? 'selected' : ''}>Khó</option>
                      </select>
                    </div>
                  </div>
                  <label style="font-size:12.5px; display:flex; align-items:center; gap:6px;">
                    <input id="st-q-lock-opt" type="checkbox" ${selectedQ.lockOptionOrder ? 'checked' : ''} />
                    <span>Khóa thứ tự lựa chọn (không trộn A/B/C/D khi tạo mã đề)</span>
                  </label>
                  <div>
                    <label class="studio-label">Nội dung câu hỏi (hỗ trợ KaTeX $...$)</label>
                    <textarea id="st-q-prompt" class="input-ctrl" rows="3" style="width:100%;">${escapeHtml(selectedQ.question || '')}</textarea>
                    ${getFieldErr(fieldErrors, `${qp}.question`)}
                  </div>
                  <div>
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                      <label class="studio-label" style="margin:0;">Các lựa chọn (2–6 lựa chọn, chọn nút tròn cho đáp án đúng)</label>
                      ${(selectedQ.options || []).length < 6 ? '<button type="button" id="st-q-add-opt" class="btn btn-outline btn-sm">+ Thêm lựa chọn</button>' : ''}
                    </div>
                    <div style="display:flex; flex-direction:column; gap:6px;">
                      ${(selectedQ.options || [])
                        .map(
                          (opt, oIdx) => `
                        <div>
                          <div class="studio-opt-row">
                            <input type="radio" name="st-q-ans" class="st-q-ans-radio" value="${oIdx}" ${selectedQ.answer === oIdx ? 'checked' : ''} aria-label="Đáp án đúng ${String.fromCharCode(65 + oIdx)}" />
                            <span style="font-weight:800; width:20px;">${String.fromCharCode(65 + oIdx)}.</span>
                            <input type="text" class="input-ctrl st-q-opt-input" data-opt-idx="${oIdx}" style="flex:1 1 130px; min-width:0;" value="${escapeHtml(opt)}" />
                            <button type="button" class="btn btn-outline btn-sm st-q-opt-up" data-opt-idx="${oIdx}" ${oIdx === 0 ? 'disabled' : ''}>↑</button>
                            <button type="button" class="btn btn-outline btn-sm st-q-opt-down" data-opt-idx="${oIdx}" ${oIdx === selectedQ.options.length - 1 ? 'disabled' : ''}>↓</button>
                            <button type="button" class="btn btn-danger-soft btn-sm st-q-opt-del" data-opt-idx="${oIdx}" ${selectedQ.options.length <= 2 ? 'disabled' : ''}>×</button>
                          </div>
                          ${getFieldErr(fieldErrors, `${qp}.options[${oIdx}]`)}
                        </div>
                      `
                        )
                        .join('')}
                    </div>
                    ${getFieldErr(fieldErrors, `${qp}.answer`)}
                  </div>
                  <div>
                    <label class="studio-label">Giải thích chi tiết</label>
                    <textarea id="st-q-explain" class="input-ctrl" rows="2" style="width:100%;">${escapeHtml(selectedQ.explanation || '')}</textarea>
                    ${getFieldErr(fieldErrors, `${qp}.explanation`)}
                  </div>
                </div>
              `
          }
        </section>
      </div>
    `;
  } else if (studio.activeSection === 'flashcards' && mod) {
    const cards = mod.flashcards || [];
    const selCard = cards.find(c => String(c.id) === String(studio.selectedFlashcardId)) || cards[0] || null;
    const fcIdx = selCard ? cards.findIndex(c => String(c.id) === String(selCard.id)) : -1;
    const cp = `${modPrefix}.flashcards[${fcIdx}]`;

    bodyHtml = `
      <div class="studio-split">
        <aside class="card card-pad">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <strong style="font-size:14px;">Flashcards (${cards.length})</strong>
            <button type="button" id="st-add-fc" class="btn btn-primary btn-sm">+ Thêm thẻ</button>
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            ${
              cards.length === 0
                ? '<div style="font-size:12.5px; color:var(--text-muted);">Chưa có flashcard nào.</div>'
                : cards.map(c => `<button type="button" class="lesson-item-btn ${selCard && String(c.id) === String(selCard.id) ? 'active' : ''} st-sel-fc" data-fcid="${escapeHtml(c.id)}">${escapeHtml(c.front || `#${c.id}`)}</button>`).join('')
            }
          </div>
        </aside>

        <section class="card card-pad">
          ${
            !selCard
              ? '<div style="text-align:center; color:var(--text-muted); padding:24px;">Chọn hoặc bấm "+ Thêm thẻ" để tạo flashcard mới.</div>'
              : `
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                  <span class="status-pill pill-blue">Thẻ #${escapeHtml(selCard.id)}</span>
                  <button type="button" id="st-del-fc" class="btn btn-danger-soft btn-sm">Xóa thẻ</button>
                </div>
                <div style="display:flex; flex-direction:column; gap:10px;">
                  <div class="grid-2" style="gap:10px;">
                    <div>
                      <label class="studio-label">Chủ đề</label>
                      <select id="st-fc-topic" class="input-ctrl" style="width:100%;">
                        ${(mod.topics || []).map(t => `<option value="${escapeHtml(t.topic)}" ${t.topic === selCard.topic ? 'selected' : ''}>${escapeHtml(t.topic)}</option>`).join('')}
                      </select>
                    </div>
                    <div>
                      <label class="studio-label">Loại thẻ</label>
                      <input id="st-fc-type" type="text" class="input-ctrl" style="width:100%;" value="${escapeHtml(selCard.type || 'Khái niệm')}" />
                    </div>
                  </div>
                  <div>
                    <label class="studio-label">Mặt trước (Front)</label>
                    <textarea id="st-fc-front" class="input-ctrl" rows="2" style="width:100%;">${escapeHtml(selCard.front || '')}</textarea>
                    ${getFieldErr(fieldErrors, `${cp}.front`)}
                  </div>
                  <div>
                    <label class="studio-label">Mặt sau (Back)</label>
                    <textarea id="st-fc-back" class="input-ctrl" rows="3" style="width:100%;">${escapeHtml(selCard.back || '')}</textarea>
                    ${getFieldErr(fieldErrors, `${cp}.back`)}
                  </div>
                  <div>
                    <label class="studio-label">Ví dụ (Tùy chọn)</label>
                    <input id="st-fc-example" type="text" class="input-ctrl" style="width:100%;" value="${escapeHtml(selCard.example || '')}" />
                  </div>
                </div>
              `
          }
        </section>
      </div>
    `;
  } else if (studio.activeSection === 'exams' && mod) {
    const cfgs = mod.examConfigs || [];
    const eIdx = studio.selectedExamIdx !== null && cfgs[studio.selectedExamIdx] ? studio.selectedExamIdx : cfgs.length > 0 ? 0 : null;
    const cfg = eIdx !== null ? cfgs[eIdx] : null;
    const ep = `${modPrefix}.examConfigs[${eIdx}]`;

    bodyHtml = `
      <div class="studio-split">
        <aside class="card card-pad">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <strong style="font-size:14px;">Cấu hình đề (${cfgs.length})</strong>
            <button type="button" id="st-add-exam" class="btn btn-primary btn-sm">+ Thêm đề</button>
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            ${
              cfgs.length === 0
                ? '<div style="font-size:12.5px; color:var(--text-muted);">Chưa có cấu hình đề thi.</div>'
                : cfgs.map((c, i) => `<button type="button" class="lesson-item-btn ${i === eIdx ? 'active' : ''} st-sel-exam" data-idx="${i}">${escapeHtml(c.title || c.key)} (${c.questionCount}c)</button>`).join('')
            }
          </div>
        </aside>

        <section class="card card-pad">
          ${
            !cfg
              ? '<div style="text-align:center; color:var(--text-muted); padding:24px;">Chọn hoặc bấm "+ Thêm đề" để tạo cấu hình đề thi.</div>'
              : `
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                  <span class="status-pill pill-blue">Mã: ${escapeHtml(cfg.key)}</span>
                  <button type="button" id="st-del-exam" class="btn btn-danger-soft btn-sm">Xóa đề</button>
                </div>
                <div style="display:flex; flex-direction:column; gap:10px;">
                  <div>
                    <label class="studio-label">Tên đề thi</label>
                    <input id="st-ex-title" type="text" class="input-ctrl" style="width:100%;" value="${escapeHtml(cfg.title || '')}" />
                    ${getFieldErr(fieldErrors, `${ep}.title`)}
                  </div>
                  <div>
                    <label class="studio-label">Mô tả</label>
                    <input id="st-ex-desc" type="text" class="input-ctrl" style="width:100%;" value="${escapeHtml(cfg.description || '')}" />
                  </div>
                  <div class="grid-2" style="gap:10px;">
                    <div>
                      <label class="studio-label">Số câu hỏi (tối đa ${(mod.questions || []).filter(q => !q.archived).length} câu hoạt động)</label>
                      <input id="st-ex-count" type="number" min="1" class="input-ctrl" style="width:100%;" value="${cfg.questionCount || 1}" />
                      ${getFieldErr(fieldErrors, `${ep}.questionCount`)}
                    </div>
                    <div>
                      <label class="studio-label">Thời gian (phút)</label>
                      <input id="st-ex-mins" type="number" min="1" class="input-ctrl" style="width:100%;" value="${cfg.minutes || 10}" />
                      ${getFieldErr(fieldErrors, `${ep}.minutes`)}
                    </div>
                  </div>
                  <div style="display:flex; gap:16px; flex-wrap:wrap; font-size:13px;">
                    <label><input id="st-ex-ordered" type="checkbox" ${cfg.selection?.ordered ? 'checked' : ''} /> Giữ đúng thứ tự câu (không trộn)</label>
                    <label><input id="st-ex-default" type="checkbox" ${cfg.isDefault ? 'checked' : ''} /> Đặt làm đề mặc định của học phần</label>
                  </div>
                </div>
              `
          }
        </section>
      </div>
    `;
  } else if (studio.activeSection === 'preview' && mod) {
    const activeQs = (mod.questions || []).filter(q => !q.archived);
    const prevQ = activeQs[0] || null;
    const prevLesson = (mod.lessons || [])[0] || null;
    const prevFc = (mod.flashcards || [])[0] || null;

    let previewContent = '';
    if (studio.previewKind === 'question') {
      if (!prevQ) {
        previewContent = '<div style="color:var(--text-muted);">Chưa có câu hỏi hoạt động để xem trước.</div>';
      } else {
        const showRes = studio.previewMode === 'answer';
        const cardParts = renderQuestionCardHtml({
          question: prevQ,
          displayNumber: 1,
          totalCount: activeQs.length,
          userAnswer: studio.previewAnswers?.[prevQ.id] ?? null,
          mode: 'exam',
          showResult: showRes,
          showExplanation: showRes,
          trustedHtml: false
        });
        previewContent = `${cardParts.headerHtml}${cardParts.bodyHtml}`;
      }
    } else if (studio.previewKind === 'lesson') {
      if (!prevLesson) {
        previewContent = '<div style="color:var(--text-muted);">Chưa có bài học để xem trước.</div>';
      } else {
        previewContent = `
          <h2 style="margin:0 0 6px; font-size:20px; font-weight:800;">${renderSafeText(prevLesson.title, false)}</h2>
          <p style="margin:0 0 12px; color:var(--text-muted);">${renderSafeText(prevLesson.summary, false)}</p>
          ${(prevLesson.objectives || []).length ? `<ul>${prevLesson.objectives.map(o => `<li>${renderSafeText(o, false)}</li>`).join('')}</ul>` : ''}
        `;
      }
    } else if (studio.previewKind === 'flashcard') {
      if (!prevFc) {
        previewContent = '<div style="color:var(--text-muted);">Chưa có flashcard để xem trước.</div>';
      } else {
        previewContent = `
          <div id="st-prev-fc-face" class="flashcard-face">
            <div style="font-size:12px; font-weight:700; color:var(--text-muted); margin-bottom:6px;">
              ${studio.previewFlipped ? 'Mặt sau' : 'Mặt trước (Bấm để lật)'}
            </div>
            <div style="font-size:17px; font-weight:700;">${renderSafeText(studio.previewFlipped ? prevFc.back : prevFc.front, false)}</div>
          </div>
        `;
      }
    }

    bodyHtml = `
      <section class="card card-pad">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; padding-bottom:12px; border-bottom:1px solid var(--border); margin-bottom:14px;">
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="btn btn-sm ${studio.previewKind === 'question' ? 'btn-blue' : 'btn-outline'} st-prev-kind" data-kind="question">Câu hỏi</button>
            <button type="button" class="btn btn-sm ${studio.previewKind === 'lesson' ? 'btn-blue' : 'btn-outline'} st-prev-kind" data-kind="lesson">Bài học</button>
            <button type="button" class="btn btn-sm ${studio.previewKind === 'flashcard' ? 'btn-blue' : 'btn-outline'} st-prev-kind" data-kind="flashcard">Flashcard</button>
          </div>
          ${
            studio.previewKind === 'question'
              ? `<div style="display:flex; gap:6px;">
                  <button type="button" class="btn btn-sm ${studio.previewMode === 'exam' ? 'btn-primary' : 'btn-outline'} st-prev-mode" data-mode="exam">Xem như người thi</button>
                  <button type="button" class="btn btn-sm ${studio.previewMode === 'answer' ? 'btn-primary' : 'btn-outline'} st-prev-mode" data-mode="answer">Xem đáp án</button>
                </div>`
              : ''
          }
        </div>
        <div style="font-size:12px; color:var(--text-muted); margin-bottom:10px;">Chế độ xem trước an toàn (sandbox): không lưu điểm, không ghi lịch sử, không thực thi HTML/script.</div>
        ${previewContent}
      </section>
    `;
  }

  root.innerHTML = `
    <section class="card card-pad" style="margin-bottom:14px;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div>
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <button type="button" id="st-back-subjects" class="btn btn-outline btn-sm">← Môn học của tôi</button>
            <span class="status-pill pill-blue">${escapeHtml(pkg.subject.code || pkg.subject.id)}</span>
            <span class="status-pill pill-amber">Bản nháp Studio</span>
            ${studio.lastSavedAt ? `<span style="font-size:12px; color:var(--text-muted);">Đã tự lưu lúc ${new Date(studio.lastSavedAt).toLocaleTimeString('vi-VN')}</span>` : ''}
          </div>
          <h1 style="margin:6px 0 0; font-size:20px; font-weight:800;">FU Study Studio — ${escapeHtml(pkg.subject.name || 'Môn học mới')}</h1>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" id="st-save-draft" class="btn btn-outline btn-sm">Lưu nháp</button>
          <button type="button" id="st-export-json" class="btn btn-outline btn-sm">Xuất JSON</button>
          <button type="button" id="st-discard" class="btn btn-danger-soft btn-sm">Hủy thay đổi</button>
          <button type="button" id="st-publish" class="btn btn-green btn-sm">Áp dụng vào thư viện →</button>
        </div>
      </div>

      <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:12px; padding-top:12px; border-top:1px solid var(--border);">
        ${sectionTabs.map(t => `<button type="button" class="btn btn-sm ${studio.activeSection === t.id ? 'btn-primary' : 'btn-outline'} st-sec-btn" data-sec="${t.id}">${t.label}</button>`).join('')}
      </div>
    </section>

    ${saveErrorBannerHtml}
    ${errorBannerHtml}
    ${bodyHtml}
  `;

  // Global toolbar events
  root.querySelector('#st-back-subjects')?.addEventListener('click', () => actions.closeStudio());
  root.querySelector('#st-save-draft')?.addEventListener('click', () => actions.mutateStudioDraft(() => {}, { render: true }));
  root.querySelector('#st-export-json')?.addEventListener('click', () => downloadJson(`${(pkg.subject.code || pkg.subject.id).toLowerCase()}-studio.json`, pkg));
  root.querySelector('#studio-download-emergency')?.addEventListener('click', () => downloadJson(`${(pkg.subject.code || 'draft').toLowerCase()}-draft.json`, pkg));
  root.querySelector('#st-discard')?.addEventListener('click', () => actions.discardStudioChanges());
  root.querySelector('#st-publish')?.addEventListener('click', () => actions.requestPublishStudio());

  root.querySelectorAll('.st-sec-btn').forEach(btn => {
    btn.addEventListener('click', () => actions.updateStudioState({ activeSection: btn.dataset.sec }));
  });

  // Structure events
  root.querySelector('#st-sub-id')?.addEventListener('change', e => actions.mutateStudioDraft(p => { p.subject.id = e.target.value.trim(); }, { render: Boolean(studio.validationResult || studio.saveError) }));
  root.querySelector('#st-sub-code')?.addEventListener('change', e => actions.mutateStudioDraft(p => { p.subject.code = e.target.value.trim(); }, { render: Boolean(studio.validationResult || studio.saveError) }));
  root.querySelector('#st-sub-name')?.addEventListener('change', e => actions.mutateStudioDraft(p => { p.subject.name = e.target.value; }, { render: Boolean(studio.validationResult || studio.saveError) }));
  root.querySelector('#st-sub-desc')?.addEventListener('change', e => actions.mutateStudioDraft(p => { p.subject.description = e.target.value; }, { render: Boolean(studio.validationResult || studio.saveError) }));

  root.querySelectorAll('.st-select-mod').forEach(btn => {
    btn.addEventListener('click', () => actions.updateStudioState({ activeModuleIdx: Number(btn.dataset.idx) }));
  });
  root.querySelector('#st-add-module')?.addEventListener('click', () => {
    actions.mutateStudioDraft(p => {
      const newId = generateStableId('M', ['PT3', 'FE', 'ALL', ...(p.modules || []).map(m => m.id)]);
      p.modules.push({
        id: newId,
        code: newId,
        name: `Học phần ${newId}`,
        bankId: `${p.subject.id.toLowerCase()}-${newId.toLowerCase()}`,
        bankVersion: 1,
        chapters: [{ id: 1, title: 'Phần 1' }],
        topics: [{ topic: `Chủ đề ${newId}`, chapter: 1, code: 'T1', shortTitle: 'Chủ đề 1' }],
        lessons: [],
        questions: [],
        flashcards: [],
        examConfigs: []
      });
      studio.activeModuleIdx = p.modules.length - 1;
    });
  });
  root.querySelector('#st-mod-id')?.addEventListener('change', e => actions.mutateStudioDraft(p => { p.modules[modIdx].id = e.target.value.trim(); p.modules[modIdx].code = e.target.value.trim(); }));
  root.querySelector('#st-mod-name')?.addEventListener('change', e => actions.mutateStudioDraft(p => { p.modules[modIdx].name = e.target.value; }));

  root.querySelector('#st-add-ch')?.addEventListener('click', () => {
    actions.mutateStudioDraft(p => {
      const chs = p.modules[modIdx].chapters;
      const nextId = chs.length ? Math.max(...chs.map(c => Number(c.id) || 0)) + 1 : 1;
      chs.push({ id: nextId, title: `Phần ${nextId}` });
    });
  });
  root.querySelectorAll('.studio-ch-title').forEach(inp => {
    inp.addEventListener('change', e => actions.mutateStudioDraft(p => { p.modules[modIdx].chapters[Number(inp.dataset.idx)].title = e.target.value; }));
  });
  root.querySelectorAll('.studio-ch-del').forEach(btn => {
    btn.addEventListener('click', () => actions.mutateStudioDraft(p => { p.modules[modIdx].chapters.splice(Number(btn.dataset.idx), 1); }));
  });

  root.querySelector('#st-add-topic')?.addEventListener('click', () => {
    actions.mutateStudioDraft(p => {
      const ts = p.modules[modIdx].topics;
      const name = `Chủ đề ${ts.length + 1}`;
      ts.push({ topic: name, chapter: p.modules[modIdx].chapters[0]?.id || 1, code: `T${ts.length + 1}`, shortTitle: name });
    });
  });
  root.querySelectorAll('.studio-topic-name').forEach(inp => {
    inp.addEventListener('change', e => {
      actions.mutateStudioDraft(p => {
        const oldName = p.modules[modIdx].topics[Number(inp.dataset.idx)]?.topic;
        renameTopicInModule(p.modules[modIdx], oldName, e.target.value);
      });
    });
  });
  root.querySelectorAll('.studio-topic-ch').forEach(sel => {
    sel.addEventListener('change', e => actions.mutateStudioDraft(p => { p.modules[modIdx].topics[Number(sel.dataset.idx)].chapter = Number(e.target.value); }));
  });
  root.querySelectorAll('.studio-topic-del').forEach(btn => {
    btn.addEventListener('click', () => actions.mutateStudioDraft(p => { p.modules[modIdx].topics.splice(Number(btn.dataset.idx), 1); }));
  });

  // Lessons events
  root.querySelectorAll('.st-sel-lesson').forEach(btn => btn.addEventListener('click', () => actions.updateStudioState({ selectedLessonIdx: Number(btn.dataset.idx) })));
  root.querySelector('#st-add-lesson')?.addEventListener('click', () => {
    actions.mutateStudioDraft((p, st) => {
      const m = p.modules[modIdx];
      m.lessons.push({
        topic: m.topics[0]?.topic || '',
        chapter: m.topics[0]?.chapter || 1,
        order: m.lessons.length + 1,
        title: `Bài ${m.lessons.length + 1}: Lý thuyết trọng tâm`,
        summary: '',
        objectives: [],
        glossary: [],
        rules: [],
        workedExample: { prompt: '', steps: [], conclusion: '' },
        commonMistake: { mistake: '', fix: '' }
      });
      st.selectedLessonIdx = m.lessons.length - 1;
    });
  });
  root.querySelector('#st-del-lesson')?.addEventListener('click', () => {
    actions.mutateStudioDraft((p, st) => {
      p.modules[modIdx].lessons.splice(st.selectedLessonIdx || 0, 1);
      st.selectedLessonIdx = p.modules[modIdx].lessons.length > 0 ? 0 : null;
    });
  });
  const bindLessonField = (sel, fn) => root.querySelector(sel)?.addEventListener('change', e => actions.mutateStudioDraft((p, st) => {
    const l = p.modules[modIdx].lessons[st.selectedLessonIdx || 0];
    if (l) fn(l, e.target.value);
  }));
  bindLessonField('#st-l-topic', (l, v) => { l.topic = v; });
  bindLessonField('#st-l-title', (l, v) => { l.title = v; });
  bindLessonField('#st-l-summary', (l, v) => { l.summary = v; });
  bindLessonField('#st-l-objectives', (l, v) => { l.objectives = v.split('\n').map(s => s.trim()).filter(Boolean); });
  bindLessonField('#st-l-glossary', (l, v) => {
    l.glossary = v.split('\n').map(s => s.trim()).filter(Boolean).map(line => {
      const [en = '', vi = '', note = ''] = line.split('|').map(x => x.trim());
      return { en, vi, note };
    });
  });
  bindLessonField('#st-l-rules', (l, v) => {
    l.rules = v.split('\n').map(s => s.trim()).filter(Boolean).map(line => {
      const [title = '', content = ''] = line.split('|').map(x => x.trim());
      return { title, content };
    });
  });
  bindLessonField('#st-l-ex-prompt', (l, v) => { l.workedExample = { ...(l.workedExample || {}), prompt: v }; });
  bindLessonField('#st-l-ex-steps', (l, v) => { l.workedExample = { ...(l.workedExample || {}), steps: v.split('\n').map(s => s.trim()).filter(Boolean) }; });
  bindLessonField('#st-l-ex-conc', (l, v) => { l.workedExample = { ...(l.workedExample || {}), conclusion: v }; });
  bindLessonField('#st-l-mistake', (l, v) => { l.commonMistake = { ...(l.commonMistake || {}), mistake: v }; });
  bindLessonField('#st-l-fix', (l, v) => { l.commonMistake = { ...(l.commonMistake || {}), fix: v }; });

  // Questions events
  root.querySelector('#st-q-search')?.addEventListener('input', e => actions.updateStudioState({ questionSearch: e.target.value }));
  root.querySelector('#st-q-topic-filter')?.addEventListener('change', e => actions.updateStudioState({ questionTopicFilter: e.target.value }));
  root.querySelector('#st-q-status-filter')?.addEventListener('change', e => actions.updateStudioState({ questionStatusFilter: e.target.value }));
  root.querySelector('#st-q-clear-filters')?.addEventListener('click', () => actions.updateStudioState({ questionSearch: '', questionTopicFilter: 'all', questionStatusFilter: 'active' }));
  root.querySelectorAll('.st-sel-q').forEach(btn => btn.addEventListener('click', () => actions.updateStudioState({ selectedQuestionId: btn.dataset.qid })));
  root.querySelector('#st-add-question')?.addEventListener('click', () => {
    actions.mutateStudioDraft((p, st) => {
      const q = addQuestionToModule(p.modules[modIdx], st.questionTopicFilter !== 'all' ? st.questionTopicFilter : p.modules[modIdx].topics[0]?.topic);
      if (q) st.selectedQuestionId = q.id;
    });
  });
  root.querySelector('#st-dup-q')?.addEventListener('click', () => {
    actions.mutateStudioDraft((p, st) => {
      const copy = duplicateQuestionInModule(p.modules[modIdx], st.selectedQuestionId);
      if (copy) st.selectedQuestionId = copy.id;
    });
  });
  root.querySelector('#st-archive-q')?.addEventListener('click', () => {
    actions.mutateStudioDraft((p, st) => {
      const q = p.modules[modIdx].questions.find(x => String(x.id) === String(st.selectedQuestionId));
      if (q) toggleArchiveQuestion(p.modules[modIdx], q.id, !q.archived);
    });
  });

  const mutateSelectedQ = fn => actions.mutateStudioDraft((p, st) => {
    const q = p.modules[modIdx].questions.find(x => String(x.id) === String(st.selectedQuestionId));
    if (q) fn(q);
  });
  root.querySelector('#st-q-topic')?.addEventListener('change', e => mutateSelectedQ(q => { q.topic = e.target.value; }));
  root.querySelector('#st-q-difficulty')?.addEventListener('change', e => mutateSelectedQ(q => { q.difficulty = e.target.value; }));
  root.querySelector('#st-q-lock-opt')?.addEventListener('change', e => mutateSelectedQ(q => { q.lockOptionOrder = Boolean(e.target.checked); }));
  root.querySelector('#st-q-prompt')?.addEventListener('change', e => mutateSelectedQ(q => { q.question = e.target.value; }));
  root.querySelector('#st-q-explain')?.addEventListener('change', e => mutateSelectedQ(q => { q.explanation = e.target.value; }));
  root.querySelector('#st-q-add-opt')?.addEventListener('click', () => mutateSelectedQ(q => { if (q.options.length < 6) q.options.push(''); }));
  root.querySelectorAll('.st-q-ans-radio').forEach(r => r.addEventListener('change', () => mutateSelectedQ(q => { q.answer = Number(r.value); })));
  root.querySelectorAll('.st-q-opt-input').forEach(inp => inp.addEventListener('change', e => mutateSelectedQ(q => { q.options[Number(inp.dataset.optIdx)] = e.target.value; })));
  root.querySelectorAll('.st-q-opt-up').forEach(btn => btn.addEventListener('click', () => mutateSelectedQ(q => { const i = Number(btn.dataset.optIdx); moveQuestionOption(q, i, i - 1); })));
  root.querySelectorAll('.st-q-opt-down').forEach(btn => btn.addEventListener('click', () => mutateSelectedQ(q => { const i = Number(btn.dataset.optIdx); moveQuestionOption(q, i, i + 1); })));
  root.querySelectorAll('.st-q-opt-del').forEach(btn => btn.addEventListener('click', () => mutateSelectedQ(q => { removeQuestionOption(q, Number(btn.dataset.optIdx)); })));

  // Flashcards events
  root.querySelectorAll('.st-sel-fc').forEach(btn => btn.addEventListener('click', () => actions.updateStudioState({ selectedFlashcardId: btn.dataset.fcid })));
  root.querySelector('#st-add-fc')?.addEventListener('click', () => {
    actions.mutateStudioDraft((p, st) => {
      const m = p.modules[modIdx];
      const newId = generateStableId('fc', m.flashcards.map(c => c.id));
      m.flashcards.push({ id: newId, chapter: m.topics[0]?.chapter || 1, topic: m.topics[0]?.topic || '', type: 'Khái niệm', front: '', back: '', example: '' });
      st.selectedFlashcardId = newId;
    });
  });
  root.querySelector('#st-del-fc')?.addEventListener('click', () => {
    actions.mutateStudioDraft((p, st) => {
      const m = p.modules[modIdx];
      m.flashcards = m.flashcards.filter(c => String(c.id) !== String(st.selectedFlashcardId));
      st.selectedFlashcardId = m.flashcards[0]?.id ?? null;
    });
  });
  const mutateSelectedFc = fn => actions.mutateStudioDraft((p, st) => {
    const c = p.modules[modIdx].flashcards.find(x => String(x.id) === String(st.selectedFlashcardId));
    if (c) fn(c);
  });
  root.querySelector('#st-fc-topic')?.addEventListener('change', e => mutateSelectedFc(c => { c.topic = e.target.value; }));
  root.querySelector('#st-fc-type')?.addEventListener('change', e => mutateSelectedFc(c => { c.type = e.target.value; }));
  root.querySelector('#st-fc-front')?.addEventListener('change', e => mutateSelectedFc(c => { c.front = e.target.value; }));
  root.querySelector('#st-fc-back')?.addEventListener('change', e => mutateSelectedFc(c => { c.back = e.target.value; }));
  root.querySelector('#st-fc-example')?.addEventListener('change', e => mutateSelectedFc(c => { c.example = e.target.value; }));

  // Exams events
  root.querySelectorAll('.st-sel-exam').forEach(btn => btn.addEventListener('click', () => actions.updateStudioState({ selectedExamIdx: Number(btn.dataset.idx) })));
  root.querySelector('#st-add-exam')?.addEventListener('click', () => {
    actions.mutateStudioDraft((p, st) => {
      const m = p.modules[modIdx];
      const key = generateStableId('exam', m.examConfigs.map(c => c.key));
      const activeCnt = (m.questions || []).filter(q => !q.archived).length;
      m.examConfigs.push({
        key,
        tag: m.code || 'Tự luyện',
        title: `Đề kiểm tra ${m.examConfigs.length + 1}`,
        description: 'Đề thi tạo từ FU Study Studio.',
        questionCount: Math.max(1, Math.min(5, activeCnt || 1)),
        minutes: 10,
        selection: { total: Math.max(1, Math.min(5, activeCnt || 1)), shuffle: true },
        isDefault: m.examConfigs.length === 0
      });
      st.selectedExamIdx = m.examConfigs.length - 1;
    });
  });
  root.querySelector('#st-del-exam')?.addEventListener('click', () => {
    actions.mutateStudioDraft((p, st) => {
      p.modules[modIdx].examConfigs.splice(st.selectedExamIdx || 0, 1);
      st.selectedExamIdx = p.modules[modIdx].examConfigs.length > 0 ? 0 : null;
    });
  });
  const mutateSelectedExam = fn => actions.mutateStudioDraft((p, st) => {
    const cfg = p.modules[modIdx].examConfigs[st.selectedExamIdx || 0];
    if (cfg) fn(cfg, p.modules[modIdx]);
  });
  root.querySelector('#st-ex-title')?.addEventListener('change', e => mutateSelectedExam(c => { c.title = e.target.value; }));
  root.querySelector('#st-ex-desc')?.addEventListener('change', e => mutateSelectedExam(c => { c.description = e.target.value; }));
  root.querySelector('#st-ex-count')?.addEventListener('change', e => mutateSelectedExam(c => {
    const n = Math.max(1, Number(e.target.value) || 1);
    c.questionCount = n;
    c.selection = { ...(c.selection || {}), total: n };
  }));
  root.querySelector('#st-ex-mins')?.addEventListener('change', e => mutateSelectedExam(c => { c.minutes = Math.max(1, Number(e.target.value) || 1); }));
  root.querySelector('#st-ex-ordered')?.addEventListener('change', e => mutateSelectedExam(c => {
    c.selection = { ...(c.selection || {}), ordered: Boolean(e.target.checked), shuffle: !e.target.checked };
  }));
  root.querySelector('#st-ex-default')?.addEventListener('change', e => mutateSelectedExam((c, m) => {
    for (const item of m.examConfigs) item.isDefault = false;
    c.isDefault = Boolean(e.target.checked);
  }));

  // Preview events (sandboxed, zero mutation to learner progress)
  root.querySelectorAll('.st-prev-kind').forEach(btn => btn.addEventListener('click', () => actions.updateStudioState({ previewKind: btn.dataset.kind })));
  root.querySelectorAll('.st-prev-mode').forEach(btn => btn.addEventListener('click', () => actions.updateStudioState({ previewMode: btn.dataset.mode })));
  root.querySelectorAll('.option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const qId = btn.dataset.questionId;
      const optIdx = Number(btn.dataset.optionIndex);
      actions.updateStudioState({ previewAnswers: { ...(studio.previewAnswers || {}), [qId]: optIdx } });
    });
  });
  root.querySelector('#st-prev-fc-face')?.addEventListener('click', () => actions.updateStudioState({ previewFlipped: !studio.previewFlipped }));

  renderMathIn(root);
}
