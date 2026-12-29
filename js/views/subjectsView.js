import {
  buildQuestionsFromImageFiles,
  extractFromPdfBuffer,
  extractFromZipBuffer,
  parseAnswerKeyMap,
  parseQuestionsFromText,
  revalidateStagedItem,
  stageAutoImportBatch
} from '../core/autoImporter.js';
import { computeProgressStats, createEmptyProgress } from '../core/engine.js';
import { renderMathIn } from '../core/math.js';
import { escapeHtml } from '../core/sanitize.js';
import { serializeSubjectPackageForExport } from '../core/studio.js';
import { validateSubjectPackage } from '../core/subjectCatalog.js';
import { JAVA_BASICS } from '../data/javaBasics.js';
import { DEMO_JAVA_PACKAGE } from '../data/demoJavaPackage.js';

const RESERVED_COURSES = ['MAS291', 'NWC204', 'PRO192', 'OSG202', 'WED201c'];

export function pendingCourses(subjects) {
  const used = new Set(subjects.flatMap(s => [s.code, s.id]).map(s => String(s || '').trim().toUpperCase()));
  return RESERVED_COURSES.filter(code => !used.has(code.toUpperCase()));
}

async function showPublishedExams(root) {
  const library = root.querySelector('#published-exams');
  const grid = library.querySelector('.exam-subjects');
  const status = library.querySelector('[role="status"]');
  try {
    const response = await fetch(new URL('../data/ai.json', import.meta.url), {cache:'no-cache'});
    if (!response.ok) throw new Error('Không tải được dữ liệu');
    const sets = await response.json();
    if (!library.isConnected) return;
    const groups = new Map();
    for (const set of sets) {
      if (!set.questions?.length) continue;
      const code = String(set.subject || set.title.match(/^[A-Z]{2,}\d{2,}/)?.[0] || 'Khác').trim().toUpperCase();
      if (!groups.has(code)) groups.set(code, []);
      groups.get(code).push(set);
    }
    if (!groups.size) { library.hidden = true; return; }
    const slots = [...root.querySelectorAll('[data-course-slot]')];
    for (const [code, exams] of groups) {
      const card = document.createElement('article');
      card.className = 'published-course';
      card.dataset.examSubject = code;
      const head = document.createElement('h3');
      head.textContent = code;
      const count = document.createElement('span');
      count.className = 'status-pill pill-blue';
      count.textContent = exams.length+' bộ đề';
      head.append(count);
      card.append(head);
      for (const exam of exams) {
        const link = document.createElement('a');
        const query = exam.id ? {quiz:exam.id} : {course:code,title:exam.title};
        link.href = './ai.html?' + new URLSearchParams(query);
        const label = document.createElement('strong');
        label.textContent = exam.title;
        const action = document.createElement('span');
        action.textContent = exam.questions.length + ' câu · Làm bài →';
        link.append(label, action);
        card.append(link);
      }
      const actionsWrap = document.createElement('div');
      actionsWrap.className = 'published-course-actions';
      const slot = slots.find(b=>b.dataset.courseSlot.toUpperCase()===code);
      if (slot) {
        slot.className = 'btn btn-outline btn-sm';
        slot.textContent = '+ Nhập thêm tài liệu cho '+code;
        actionsWrap.append(slot);
      } else {
        const importBtn = document.createElement('button');
        importBtn.type = 'button';
        importBtn.className = 'btn btn-outline btn-sm';
        importBtn.textContent = '+ Nhập thêm tài liệu cho '+code;
        importBtn.addEventListener('click', () => {
          const sel = root.querySelector('#course-code');
          if (sel) {
            if (![...sel.options].some(o => o.value.toUpperCase() === code)) {
              sel.add(new Option(code, code));
            }
            sel.value = code;
            root.querySelector('#course-target').hidden = false;
            sel.dispatchEvent(new Event('change'));
            sel.focus({preventScroll:true});
          }
          root.querySelector('#auto-import-section')?.scrollIntoView({block:'start'});
        });
        actionsWrap.append(importBtn);
      }
      const ai=document.createElement('a');
      ai.href='http://127.0.0.1:18763/ai.html?subject='+encodeURIComponent(code);
      ai.textContent='Tạo đề AI cho '+code+' ↗';
      ai.title='Dành cho máy đã cài FU Study Studio';
      ai.target='_blank';
      ai.rel='noopener noreferrer';
      actionsWrap.append(ai);
      card.append(actionsWrap);
      grid.append(card);
    }
    const pending = root.querySelector('.course-slots');
    if (pending) {
      pending.closest('section').hidden = !pending.children.length;
      root.querySelector('#pending-title').textContent = 'Thêm tài liệu cho môn khác';
    }
    status.hidden = true;
  } catch {
    status.textContent = 'Chưa tải được danh sách đề. ';
    const retry = document.createElement('button');
    retry.className = 'btn btn-outline btn-sm';
    retry.textContent = 'Thử lại';
    retry.onclick = () => {grid.replaceChildren();status.textContent='Đang tải…';showPublishedExams(root);};
    status.append(retry);
  }
}

export function renderSubjectsView(root, { workspace, catalog, activeExam, actions }) {
  const subjects = catalog.getSubjects().filter(s=>s.id!=='LIBRARY');
  const existingIds = subjects.map(s => s.id);
  const pending = pendingCourses(subjects);

  const subjectCardsHtml = subjects
    .map(sub => {
      const isSelectedSub = sub.id === workspace.selectedSubjectId;
      const activeMod =
        (isSelectedSub ? sub.modules.find(m => m.moduleId === workspace.selectedModuleId) : null) ||
        sub.modules[0];
      const modProgress = workspace.progressByScope?.[activeMod.scopeKey] || createEmptyProgress(activeMod);
      const stats = computeProgressStats(modProgress, activeMod);
      const coveragePct =
        stats.totalQuestionsInBank > 0
          ? Math.round((stats.uniqueAttemptedCount / stats.totalQuestionsInBank) * 100)
          : 0;
      const examDate = modProgress.studyPlan?.examDate;

      const modulePills = sub.modules
        .map(m => {
          const isCurrMod = isSelectedSub && m.moduleId === activeMod.moduleId;
          return `
            <button
              type="button"
              class="btn btn-sm ${isCurrMod ? 'btn-blue' : 'btn-outline'} subj-mod-btn"
              data-subject-id="${escapeHtml(sub.id)}"
              data-module-id="${escapeHtml(m.moduleId)}"
            >
              ${escapeHtml(m.moduleCode)}
            </button>
          `;
        })
        .join('');

      const hasDraft = Boolean(workspace.studioDrafts?.[sub.id]);
      const sourceBadge = sub.isBuiltin
        ? '<span class="status-pill pill-green">Tích hợp sẵn (Chỉ đọc)</span>'
        : sub.isDemo
          ? '<span class="status-pill pill-amber">Minh họa (JSON)</span>'
          : '<span class="status-pill pill-blue">Nội dung cá nhân</span>';

      return `
        <div class="card card-pad" style="${isSelectedSub ? 'border: 2px solid var(--fpt-blue);' : ''}">
          <div style="display:flex; align-items:flex-start; justify-content:space-between; flex-wrap:wrap; gap:8px;">
            <div>
              <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:4px;">
                <span class="status-pill pill-blue">${escapeHtml(sub.code)}</span>
                ${sourceBadge}
                <span class="status-pill pill-slate">v${escapeHtml(sub.version)}</span>
                ${isSelectedSub ? '<span class="status-pill pill-blue">Đang chọn</span>' : ''}
                ${hasDraft ? '<span class="status-pill pill-amber">Có bản nháp</span>' : ''}
                ${sub.needsFix ? `<span class="status-pill pill-red">Cần sửa dữ liệu (${sub.validationIssues?.length || 1} lỗi)</span>` : ''}
              </div>
              <h2 style="margin:4px 0 2px; font-size:18px; font-weight:800;">${escapeHtml(sub.name)}</h2>
              <div style="font-size:12.5px; color:var(--text-muted);">${escapeHtml(activeMod.moduleName)}</div>
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              ${
                sub.isBuiltin
                  ? `<button type="button" class="btn btn-outline btn-sm subj-mad-custom-btn">+ Học phần tự soạn</button>`
                  : `<button type="button" class="btn btn-blue btn-sm subj-edit-btn" data-edit-subject="${escapeHtml(sub.id)}">Chỉnh sửa (Studio)</button>
                     <button type="button" class="btn btn-outline btn-sm subj-export-btn" data-export-subject="${escapeHtml(sub.id)}">Xuất JSON</button>
                     <button type="button" class="btn btn-danger-soft btn-sm subj-del-btn" data-delete-subject="${escapeHtml(sub.id)}">Xóa môn</button>`
              }
            </div>
          </div>

          <div style="margin-top:12px; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <span style="font-size:12px; font-weight:700; color:var(--text-muted);">Học phần:</span>
            ${modulePills}
          </div>

          <div style="margin-top:12px; padding:10px 12px; border-radius:10px; background:var(--surface-alt); border:1px solid var(--border);">
            <div style="display:flex; justify-content:space-between; font-size:12.5px; font-weight:700;">
              <span>Câu hỏi: ${stats.uniqueAttemptedCount}/${stats.totalQuestionsInBank} (${coveragePct}%)</span>
              <span>Bài học: ${stats.learnedCount}/${stats.totalLessons}</span>
            </div>
            <div style="height:6px; background:var(--border); border-radius:999px; overflow:hidden; margin-top:6px;">
              <div style="height:100%; width:${coveragePct}%; background:var(--fpt-blue);"></div>
            </div>
            <div style="margin-top:6px; font-size:12px; color:var(--text-muted); display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px;">
              <span>${stats.latestExamScore !== null ? `Điểm thi gần nhất: <strong>${stats.latestExamScore.toFixed(2)}/10</strong>` : 'Chưa có lượt thi'}</span>
              <span>${examDate ? `Kỳ thi dự kiến: <strong>${escapeHtml(examDate)}</strong>` : ''}</span>
            </div>
          </div>

          <div style="margin-top:12px; display:flex; justify-content:flex-end;">
            <button type="button" class="btn btn-primary btn-sm subj-open-btn" data-subject-id="${escapeHtml(sub.id)}" data-module-id="${escapeHtml(activeMod.moduleId)}">
              ${isSelectedSub ? 'Vào Trang chủ môn này →' : 'Chuyển sang học →'}
            </button>
          </div>
        </div>
      `;
    })
    .join('');

  const draftsList = Object.values(workspace.studioDrafts || {});
  const draftsSectionHtml =
    draftsList.length > 0
      ? `
      <section class="card card-pad" style="margin-bottom:18px; border:1.5px solid #f59e0b; background:var(--warning-bg);">
        <div style="font-size:14px; font-weight:800; margin-bottom:8px;">Bản nháp đang soạn dở (${draftsList.length})</div>
        <div style="display:flex; flex-direction:column; gap:8px;">
          ${draftsList
            .map(
              d => `
            <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; padding:8px 10px; border-radius:10px; background:var(--surface); border:1px solid var(--border);">
              <div>
                <strong>${escapeHtml(d.subjectCode || 'Môn mới')} — ${escapeHtml(d.subjectName || 'Môn học mới')}</strong>
                <span style="font-size:12px; color:var(--text-muted); margin-left:6px;">Cập nhật: ${new Date(d.updatedAt).toLocaleString('vi-VN')}</span>
              </div>
              <div style="display:flex; gap:6px; flex-wrap:wrap;">
                <button type="button" class="btn btn-primary btn-sm subj-resume-draft-btn" data-draft-key="${escapeHtml(d.draftKey)}">Tiếp tục soạn →</button>
                <button type="button" class="btn btn-outline btn-sm subj-download-draft-btn" data-draft-key="${escapeHtml(d.draftKey)}">Tải nháp JSON</button>
                <button type="button" class="btn btn-danger-soft btn-sm subj-del-draft-btn" data-draft-key="${escapeHtml(d.draftKey)}">Xóa nháp</button>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </section>
    `
      : '';

  root.innerHTML = `
    <section class="card card-pad" style="margin-bottom:18px;">
      <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">
        <div>
          <span class="status-pill pill-blue">FU STUDY  /  THƯ VIỆN</span>
          <h1 style="margin:6px 0 2px; font-size:21px; font-weight:800;">Môn học của tôi</h1>
          <p style="margin:0; font-size:13px; color:var(--text-muted);">Chọn bộ đề để làm bài, đặt thời gian và xem lời giải sau khi nộp.</p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          <button type="button" id="btn-open-studio-create" class="btn btn-primary btn-sm">+ Tạo môn mới</button>
          ${
            activeExam
              ? `<button type="button" id="subj-return-exam" class="btn btn-outline btn-sm">Quay lại bài đang thi →</button>`
              : ''
          }
        </div>
      </div>
    </section>

    <section id="published-exams" class="card card-pad course-waiting" aria-labelledby="exam-library-title">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap"><h2 id="exam-library-title">Đề thi theo môn</h2><a class="btn btn-primary btn-sm" href="./ai.html">Mở thư viện luyện đề AI →</a></div>
      <p role="status">Đang tải đề thi…</p>
      <div class="exam-subjects"></div>
      <p class="studio-local-note" style="margin:12px 0 0; font-size:12px; color:var(--text-muted);">Chủ dự án chạy Studio cục bộ? <a id="studio-local-link" href="http://127.0.0.1:18763/ai.html" target="_blank" rel="noopener noreferrer">Mở Studio trên máy (127.0.0.1:18763) ↗</a></p>
    </section>
    ${draftsSectionHtml}
    ${pending.length ? `<section class="card card-pad course-waiting" aria-labelledby="pending-title">
      <h2 id="pending-title">Chọn môn học</h2>
      <p>Thêm ảnh, PDF hoặc văn bản để tạo ngân hàng câu hỏi của bạn.</p>
      <div class="course-slots">
        ${pending.map(code => `<button type="button" data-course-slot="${code}" aria-controls="auto-import-section">
          <strong>${code}</strong><span>${({MAS291:'Xác suất và thống kê',NWC204:'Mạng máy tính',PRO192:'Lập trình hướng đối tượng',OSG202:'Hệ điều hành',WED201c:'Thiết kế web'})[code]}</span><span>Chờ tài liệu</span><span>Nhập tài liệu →</span>
        </button>`).join('')}
      </div>
    </section>` : ''}


    ${subjects.length ? `<section class="grid-2" style="margin-bottom:18px;">${subjectCardsHtml}</section>` : ''}

    <section class="card card-pad">
      <h2 style="margin:0 0 4px; font-size:18px; font-weight:800;">Nhập gói môn học</h2>
      <p style="margin:0 0 12px; font-size:13px; color:var(--text-muted);">
        Dùng tệp JSON đã có sẵn cấu trúc môn học.
      </p>

      <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
        <label class="btn btn-primary btn-sm" style="cursor:pointer;">
          Chọn tệp JSON môn học
          <input id="input-import-subject-json" type="file" accept=".json,application/json" style="display:none;" />
        </label>
        <a href="./samples/demo-java-package.json" download="demo-java-package.json" class="btn btn-outline btn-sm">Tải tệp mẫu JSON</a>
      </div>

      <div id="import-slot"></div>
      <div id="subject-import-preview" class="is-hidden" style="margin-top:14px; padding:14px; border-radius:12px; border:1px solid var(--border); background:var(--surface-alt); font-size:13px;"></div>

      <details style="margin-top:14px; font-size:13px; color:var(--text-muted);">
        <summary style="cursor:pointer; font-weight:700; color:var(--text);">Hướng dẫn nhanh cấu trúc tệp JSON môn học</summary>
        <div style="margin-top:8px; line-height:1.6;">
          Tệp JSON gồm <code>subject</code> (<code>id</code>, <code>code</code>, <code>name</code>, <code>version</code>) và mảng <code>modules</code>. Mỗi học phần khai báo <code>id</code>, <code>code</code>, <code>name</code>, <code>topics</code>, <code>questions</code> (<code>id</code>, <code>topic</code>, <code>question</code>, <code>options</code>, <code>answer</code>, <code>explanation</code>), và tùy chọn <code>lessons</code>, <code>flashcards</code>, <code>examConfigs</code>. Nội dung nhập được thoát ký tự HTML an toàn trước khi hiển thị.
        </div>
      </details>
    </section>

    <section class="card card-pad" style="margin-top:18px;" id="auto-import-section">
      <span class="status-pill pill-blue">Nhập đề tự động</span>
      <div id="course-target" hidden>
        <label for="course-code">Môn nhận tài liệu</label>
        <select id="course-code" class="input-ctrl">
          <option value="">Môn khác</option>
          ${pending.map(code=>`<option value="${code}">${code}</option>`).join('')}
        </select>
      </div>
      <h2 style="margin:6px 0 4px; font-size:18px; font-weight:800;">Nhập đề từ Ảnh · ZIP · PDF · Văn bản</h2>
      <p style="margin:0 0 12px; font-size:13px; color:var(--text-muted);">
        Tự động tách câu hỏi, ghép đáp án, nén ảnh an toàn trên máy, lọc trùng lặp / xung đột và cho phép sửa trực tiếp câu cần rà soát trước khi nhập.
      </p>

      <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin-bottom:10px;">
        <label class="btn btn-primary btn-sm" style="cursor:pointer;">
          Chọn tệp (ZIP / PDF / Ảnh / TXT / CSV / MD / JSON)
          <input id="input-auto-import-files" type="file" multiple accept=".zip,.pdf,.png,.jpg,.jpeg,.webp,.gif,.svg,.json,.txt,.md,.csv,.tsv,.html,.htm" style="display:none;" />
        </label>
        <span id="auto-import-file-summary" style="font-size:12.5px; color:var(--text-muted);">Chưa chọn tệp nào</span>
      </div>

      <div class="grid-2" style="gap:10px; margin-bottom:10px;">
        <div>
          <div style="margin:0 0 10px; padding:10px; border:1px solid var(--border); border-radius:10px; background:var(--surface-alt);">
            <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin-bottom:8px;">
              <label class="btn btn-outline btn-sm" for="ocr-pages" style="cursor:pointer;">Đọc ảnh hoặc PDF scan</label>
              <input id="ocr-pages" type="file" accept="application/pdf,image/png,image/jpeg,image/webp" multiple style="display:none;">
              <button type="button" class="btn btn-outline btn-sm" id="ocr-stop" hidden>Dừng sau trang này</button>
            </div>
            <div class="grid-2" style="gap:8px; margin-bottom:6px;">
              <div>
                <label for="ocr-range" class="studio-label">Trang PDF cần đọc</label>
                <input id="ocr-range" class="input-ctrl" placeholder="VD: 2-4, 7 · Trống = tất cả" style="width:100%;">
              </div>
              <div>
                <label for="ocr-turn" class="studio-label">Xoay trước khi đọc</label>
                <select id="ocr-turn" class="input-ctrl" style="width:100%;">
                  <option value="0">Giữ nguyên</option>
                  <option value="-90">90° sang trái</option>
                  <option value="90">90° sang phải</option>
                  <option value="180">180°</option>
                </select>
              </div>
            </div>
            <small id="ocr-status" role="status" style="display:block; line-height:1.45;">Nhận diện chữ in Anh và Việt trên thiết bị. Hạn chế với chữ viết tay, biểu thức toán phức tạp và đồ thị — luôn đối chiếu bản gốc trước khi phân tích.</small>
          </div>
          <label for="auto-import-raw-text" class="studio-label">Dán văn bản đề thi / kết quả OCR (tùy chọn)</label>
          <details id="ocr-review" hidden style="margin-bottom:10px">
            <summary style="cursor:pointer">Đối chiếu bản gốc và công thức</summary>
            <select aria-label="Trang cần đối chiếu" id="ocr-source" class="input-ctrl" style="width:100%;margin:8px 0"></select>
            <div style="max-height:340px;overflow:auto"><img id="ocr-preview" alt="Trang gốc đã xoay" style="width:100%;display:block"></div>
            <button id="ocr-zoom" class="btn btn-outline btn-sm" type="button">Phóng to</button>
            <small>Giữ tối đa 10 trang gần nhất để đối chiếu. Hãy kiểm tra số mũ, chỉ số, ký hiệu và hình vẽ trước khi lưu.</small>
          </details>
          <textarea id="auto-import-raw-text" class="input-ctrl" rows="4" style="width:100%;" placeholder="Câu 1: 2 + 2 = ?&#10;A. 3&#10;B. 4&#10;C. 5&#10;D. 6&#10;Đáp án: B"></textarea>
        </div>
        <div>
          <label for="auto-import-answer-key" class="studio-label">Bảng đáp án nhanh (tùy chọn)</label>
          <textarea id="auto-import-answer-key" class="input-ctrl" rows="4" style="width:100%;" placeholder="1.B 2.A 3.C 4.D&#10;hoặc:&#10;Câu 1: B"></textarea>
        </div>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
        <button type="button" id="btn-run-auto-import-parse" class="btn btn-blue btn-sm">Phân tích &amp; Kiểm duyệt lô câu hỏi</button>
        <button type="button" id="btn-clear-auto-import" class="btn btn-outline btn-sm">Xóa lô tạm</button>
      </div>

      <div id="auto-import-warnings" style="margin-top:8px;"></div>
      <div id="auto-import-staging-area" style="margin-top:12px;"></div>
    </section>
  `;

  root.querySelector('#btn-open-studio-create')?.addEventListener('click', () => actions.openStudioCreate());
  root.querySelector('#subj-return-exam')?.addEventListener('click', () => actions.resumeGlobalActiveExam());

  root.querySelectorAll('.subj-mad-custom-btn').forEach(btn => {
    btn.addEventListener('click', () => actions.openStudioMad101Modules());
  });
  root.querySelectorAll('.subj-edit-btn').forEach(btn => {
    btn.addEventListener('click', () => actions.openStudioEdit(btn.dataset.editSubject));
  });
  root.querySelectorAll('.subj-export-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const pkg = (workspace.importedPackages || []).find(p => p.subject?.id === btn.dataset.exportSubject);
      if (!pkg) return;
      const blob = new Blob([serializeSubjectPackageForExport(pkg)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${(pkg.subject.code || pkg.subject.id).toLowerCase()}-package.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
  });

  root.querySelectorAll('.subj-resume-draft-btn').forEach(btn => {
    btn.addEventListener('click', () => actions.openStudioDraft(btn.dataset.draftKey));
  });
  root.querySelectorAll('.subj-del-draft-btn').forEach(btn => {
    btn.addEventListener('click', () => actions.deleteStudioDraft(btn.dataset.draftKey));
  });
  root.querySelectorAll('.subj-download-draft-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const d = workspace.studioDrafts?.[btn.dataset.draftKey];
      if (!d) return;
      const blob = new Blob([serializeSubjectPackageForExport(d.packageData)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${(d.subjectCode || 'draft').toLowerCase()}-draft.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
  });

  root.querySelectorAll('.subj-mod-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      actions.selectSubjectModule(btn.dataset.subjectId, btn.dataset.moduleId, 'subjects');
    });
  });

  root.querySelectorAll('.subj-open-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      actions.selectSubjectModule(btn.dataset.subjectId, btn.dataset.moduleId, 'home');
    });
  });

  root.querySelectorAll('.subj-del-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      actions.deleteImportedSubject(btn.dataset.deleteSubject);
    });
  });

  function showPackagePreview(rawInput) {
    if (rawInput !== JAVA_BASICS) {
      root.querySelector('#import-slot').append(root.querySelector('#subject-import-preview'));
    }
    const box = root.querySelector('#subject-import-preview');
    if (!box) return;
    box.classList.remove('is-hidden');

    const res = validateSubjectPackage(rawInput, existingIds);
    if (!res.valid) {
      box.innerHTML = `
        <div style="color:var(--danger); font-weight:800; margin-bottom:6px;">Gói môn học không hợp lệ (${res.errors.length} lỗi):</div>
        <ul style="margin:0; padding-left:18px; color:var(--danger);">
          ${res.errors.slice(0, 6).map(e => `<li>${escapeHtml(e)}</li>`).join('')}
        </ul>
      `;
      return;
    }

    const p = res.preview;
    const modLines = p.modulesSummary
      .map(m => `<li><strong>${escapeHtml(m.code)}</strong> (${escapeHtml(m.name)}): ${m.lessons} bài học, ${m.questions} câu hỏi, ${m.flashcards} flashcard, ${m.examConfigs} cấu hình đề</li>`)
      .join('');

    box.innerHTML = `
      <div style="font-weight:800; margin-bottom:6px;">Xem trước gói môn học: ${escapeHtml(p.code)} — ${escapeHtml(p.name)} (v${escapeHtml(p.version)})</div>
      <ul style="margin:0 0 12px; padding-left:18px;">
        <li>Số học phần: <strong>${p.moduleCount}</strong></li>
        ${modLines}
      </ul>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button type="button" id="btn-confirm-import-subject" class="btn btn-green btn-sm">Xác nhận nhập môn học</button>
        <button type="button" id="btn-cancel-import-subject" class="btn btn-outline btn-sm">Đóng</button>
      </div>
    `;

    box.querySelector('#btn-confirm-import-subject')?.addEventListener('click', () => {
      actions.importSubjectPackage(res.packageData);
    });
    box.querySelector('#btn-cancel-import-subject')?.addEventListener('click', () => {
      box.classList.add('is-hidden');
    });
  }

  root.querySelector('#java-preview')?.addEventListener('click', () => {
    const box = root.querySelector('#subject-import-preview');
    root.querySelector('#java-slot').append(box);
    showPackagePreview(JAVA_BASICS);
    box.scrollIntoView({ block: 'nearest' });
  });
  root.querySelector('#btn-preview-demo-java')?.addEventListener('click', () => {
    showPackagePreview(DEMO_JAVA_PACKAGE);
  });

  root.querySelector('#input-import-subject-json')?.addEventListener('change', async e => {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    let text = '';
    try {
      text = await file.text();
    } catch {
      input.value = '';
      const box = root.querySelector('#subject-import-preview');
      if (box) {
        box.classList.remove('is-hidden');
        box.innerHTML = '<div style="color:var(--danger); font-weight:800;">Không thể đọc tệp JSON môn học. Vui lòng thử lại.</div>';
      }
      return;
    }
    input.value = '';
    showPackagePreview(text);
  });

  // =========================================================================
  // V5.5 AUTO EXAM IMPORTER (ZIP / PDF / IMAGE / TEXT)
  // =========================================================================
  const review = root.querySelector('#ocr-review');
  const sourceList = root.querySelector('#ocr-source');
  const preview = root.querySelector('#ocr-preview');
  const zoom = root.querySelector('#ocr-zoom');
  const previews = [];
  sourceList.onchange = () => { preview.src = previews[sourceList.selectedIndex]; };
  zoom.onclick = () => {
    const enlarge = preview.style.width !== '200%';
    preview.style.maxWidth = 'none';
    preview.style.width = enlarge ? '200%' : '100%';
    zoom.textContent = enlarge ? 'Thu nhỏ' : 'Phóng to';
  };
  root.querySelector('#ocr-pages')?.addEventListener('change', async e => {
    const input = e.target;
    const files = [...input.files];
    if (!files.length) return;
    const status = root.querySelector('#ocr-status');
    const text = root.querySelector('#auto-import-raw-text');
    const base = new URL('../../assets/ocr/', import.meta.url).href;
    input.disabled = true;
    const range = root.querySelector('#ocr-range').value.trim();
    const stop = root.querySelector('#ocr-stop');
    const turn = Number(root.querySelector('#ocr-turn').value);
    const buttons = ['#btn-clear-auto-import','#btn-run-auto-import-parse'].map(id => root.querySelector(id));
    buttons.forEach(btn => { btn.disabled = true; });
    let cancelled = false;
    stop.hidden = false;
    stop.onclick = () => { cancelled = true; };
    let worker;
    try {
      status.textContent = 'Đang mở bộ nhận diện trên thiết bị…';
      if (!window.Tesseract) await new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = base + 'tesseract.min.js';
        script.onload = resolve;
        script.onerror = reject;
        document.head.append(script);
      });
      worker = await window.Tesseract.createWorker(['eng','vie'], 1, {
        workerPath: base + 'worker.min.js', workerBlobURL: false,
        corePath: base + 'tesseract-core-lstm.wasm.js',
        langPath: base.slice(0,-1), cacheMethod: 'none'
      });
      let weak = 0, count = 0;
      const read = async (source, label) => {
        status.textContent = 'Đang đọc ' + label;
        const bitmap = source instanceof File ? await createImageBitmap(source) : source;
        const ratio = Math.min(1, 2600 / Math.max(bitmap.width,bitmap.height));
        const canvas = document.createElement('canvas');
        const swap = Math.abs(turn) === 90;
        canvas.width = Math.max(1,Math.round((swap ? bitmap.height : bitmap.width)*ratio));
        canvas.height = Math.max(1,Math.round((swap ? bitmap.width : bitmap.height)*ratio));
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#fff';
        ctx.fillRect(0,0,canvas.width,canvas.height);
        ctx.translate(canvas.width/2,canvas.height/2);
        ctx.rotate(turn*Math.PI/180);
        ctx.scale(ratio,ratio);
        ctx.drawImage(bitmap,-bitmap.width/2,-bitmap.height/2);
        bitmap.close?.();
        const { data } = await worker.recognize(canvas);
        if (previews.length >= 10) {
          previews.shift();
          sourceList.remove(0);
        }
        previews.push(canvas.toDataURL('image/jpeg',0.82));
        canvas.width = canvas.height = 0;
        const uncertain = !data.text.trim() || data.confidence < 80;
        sourceList.add(new Option((uncertain ? 'Cần rà · ' : '') + label + ' · ' + Math.round(data.confidence) + '%'));
        sourceList.selectedIndex = previews.length-1;
        sourceList.onchange();
        review.hidden = false;
        count++;
        if (!data.text.trim() || data.confidence < 80) weak++;
        if (data.text.trim()) text.value += (text.value ? '\n\n' : '') + data.text.trim();
      };
      for (const file of files) {
        if (cancelled || !input.isConnected) break;
        if (!/\.pdf$/i.test(file.name) && file.type !== 'application/pdf') {
          await read(file, file.name);
          continue;
        }
        const pdf = await import('../../assets/ocr/pdf.min.mjs');
        pdf.GlobalWorkerOptions.workerSrc = base + 'pdf.worker.min.mjs';
        const task = pdf.getDocument({ data: await file.arrayBuffer(), isEvalSupported: false, useWasm: false });
        try {
          const doc = await task.promise;
          const pages = parseOcrPages(range, doc.numPages);
          for (const number of pages) {
            if (cancelled || !input.isConnected) break;
            const page = await doc.getPage(number);
            const view = page.getViewport({ scale: 1 });
            const scale = Math.min(3, 2400 / Math.max(view.width, view.height));
            const viewport = page.getViewport({ scale });
            const canvas = document.createElement('canvas');
            canvas.width = Math.ceil(viewport.width);
            canvas.height = Math.ceil(viewport.height);
            try {
              await page.render({ canvas, viewport }).promise;
              await read(canvas, file.name + ' · trang ' + number + '/' + doc.numPages);
            } finally {
              canvas.width = canvas.height = 0;
              page.cleanup();
            }
          }
        } finally {
          await task.destroy();
        }
      }
      status.textContent = (cancelled ? 'Đã dừng sau ' : 'Đã xử lý ') + count + ' trang. ' +
        (weak ? weak + ' trang có độ tin cậy thấp. ' : '') + 'Rà lại công thức và đáp án trước khi phân tích.';
      text.focus();
    } catch (err) {
      status.textContent = err instanceof RangeError ? err.message :
        'Không đọc được toàn bộ tài liệu. Phần đã nhận diện vẫn còn trong ô văn bản.';
    } finally {
      buttons.forEach(btn => { btn.disabled = false; });
      stop.hidden = true;
      stop.onclick = null;
      input.value = '';
      input.disabled = false;
      worker?.terminate();
    }
  });

  const courseCode = root.querySelector('#course-code');
  const target = root.querySelector('#course-target');
  target.hidden = !pending.length;
  function useCourse() {
    const code = courseCode.value;
    const studio = root.querySelector('#studio-local-link');
    if (studio) {
      studio.href = 'http://127.0.0.1:18763/ai.html' + (code ? '?subject=' + encodeURIComponent(code) : '');
    }
    const dest = root.querySelector('#auto-import-dest');
    if (dest) {
      dest.value = 'new_subject';
      dest.dispatchEvent(new Event('change'));
      root.querySelector('#auto-import-sub-code').value = code || 'IMP101';
      root.querySelector('#auto-import-sub-name').value = code || 'Đề thi tự nhập';
    }
    root.querySelectorAll('[data-course-slot]').forEach(btn =>
      btn.setAttribute('aria-pressed', String(btn.dataset.courseSlot === code)));
  }
  courseCode.addEventListener('change', useCourse);
  root.querySelectorAll('[data-course-slot]').forEach(btn => btn.addEventListener('click', () => {
    courseCode.value = btn.dataset.courseSlot;
    useCourse();
    courseCode.focus({preventScroll:true});
    root.querySelector('#auto-import-section').scrollIntoView({block:'start'});
  }));

  showPublishedExams(root);
  let selectedAutoFiles = [];
  let stagedItems = [];
  let stageFilter = 'all';

  async function readImageAsCompactDataUrl(file) {
    if (file.type === 'image/svg+xml' || /\.svg$/i.test(file.name)) {
      const txt = await file.text();
      return `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(txt)))}`;
    }
    const rawUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Không thể đọc ảnh'));
      reader.readAsDataURL(file);
    });
    if (typeof document === 'undefined' || rawUrl.length < 180000) return rawUrl;
    try {
      const img = await new Promise((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error('decode_error'));
        el.src = rawUrl;
      });
      const maxW = 1000;
      const scale = img.width > maxW ? maxW / img.width : 1;
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL('image/jpeg', 0.8);
    } catch {
      return rawUrl;
    }
  }

  function renderAutoImportStaging() {
    const area = root.querySelector('#auto-import-staging-area');
    if (!area) return;
    if (stagedItems.length === 0) {
      area.innerHTML = '';
      return;
    }

    const counts = { total: stagedItems.length, ready: 0, quarantine: 0, conflict: 0, duplicate: 0, selectedReady: 0 };
    for (const it of stagedItems) {
      counts[it.status] = (counts[it.status] || 0) + 1;
      if (it.status === 'ready' && it.selected) counts.selectedReady += 1;
    }

    const filtered = stageFilter === 'all' ? stagedItems : stagedItems.filter(it => it.status === stageFilter);
    const customSubs = (workspace.importedPackages || []).filter(p => p?.subject?.id);

    const rowsHtml = filtered.map(it => {
      const statusBadge =
        it.status === 'ready' ? '<span class="status-pill pill-green">Hợp lệ</span>'
          : it.status === 'quarantine' ? '<span class="status-pill pill-amber">Cần rà soát</span>'
            : it.status === 'conflict' ? '<span class="status-pill pill-red">Xung đột</span>'
              : '<span class="status-pill pill-slate">Trùng lặp</span>';
      const opts = [...(it.options || [])];
      while (opts.length < 4) opts.push('');
      return `
        <div class="auto-stage-card" data-temp-id="${escapeHtml(it.tempId)}">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:6px;">
            <label style="display:flex; align-items:center; gap:6px; font-weight:700; font-size:13px; cursor:pointer;">
              <input type="checkbox" class="auto-stage-cb" data-temp-id="${escapeHtml(it.tempId)}" ${it.selected ? 'checked' : ''} ${it.status !== 'ready' ? 'disabled' : ''} />
              Câu #${it.slotNumber} ${statusBadge}
            </label>
            <span style="font-size:11.5px; color:var(--text-muted);">${escapeHtml(it.sourceRef || '')}</span>
          </div>
          ${it.reasons?.length ? `<div style="font-size:12px; color:var(--warning); margin-bottom:6px;">• ${it.reasons.map(escapeHtml).join(' • ')}</div>` : ''}
          ${it.imageDataUrl ? `<img src="${escapeHtml(it.imageDataUrl)}" alt="Preview" style="max-height:110px; max-width:100%; border-radius:6px; border:1px solid var(--border); margin-bottom:6px;" />` : ''}
          <input type="text" class="input-ctrl auto-edit-stem" data-temp-id="${escapeHtml(it.tempId)}" value="${escapeHtml(it.question)}" placeholder="Nội dung câu hỏi..." style="width:100%; margin-bottom:6px;" />
          <div class="grid-2" style="gap:6px; margin-bottom:6px;">
            ${[0, 1, 2, 3].map(oi => `
              <div style="display:flex; align-items:center; gap:4px; min-width:0;">
                <input type="radio" name="auto_ans_${escapeHtml(it.tempId)}" class="auto-edit-ans" data-temp-id="${escapeHtml(it.tempId)}" value="${oi}" ${it.answer === oi ? 'checked' : ''} title="Chọn làm đáp án đúng" />
                <input type="text" class="input-ctrl auto-edit-opt" data-temp-id="${escapeHtml(it.tempId)}" data-opt-idx="${oi}" value="${escapeHtml(opts[oi])}" placeholder="Phương án ${String.fromCharCode(65 + oi)}" style="flex:1; min-width:0;" />
              </div>
            `).join('')}
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:6px;">
            <input type="text" class="input-ctrl auto-edit-topic" data-temp-id="${escapeHtml(it.tempId)}" value="${escapeHtml(it.topic)}" placeholder="Chủ đề" style="flex:1 1 130px; min-width:0;" />
            <input type="text" class="input-ctrl auto-edit-exp" data-temp-id="${escapeHtml(it.tempId)}" value="${escapeHtml(it.explanation)}" placeholder="Lời giải (tùy chọn)" style="flex:2 1 180px; min-width:0;" />
          </div>
        </div>
      `;
    }).join('');

    area.innerHTML = `
      <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px;">
        <button type="button" class="bank-chip ${stageFilter === 'all' ? 'active' : ''}" data-stage-filter="all">Tất cả (${counts.total})</button>
        <button type="button" class="bank-chip ${stageFilter === 'ready' ? 'active' : ''}" data-stage-filter="ready">Hợp lệ (${counts.ready})</button>
        <button type="button" class="bank-chip ${stageFilter === 'quarantine' ? 'active' : ''}" data-stage-filter="quarantine">Cần rà soát (${counts.quarantine})</button>
        <button type="button" class="bank-chip ${stageFilter === 'conflict' ? 'active' : ''}" data-stage-filter="conflict">Xung đột (${counts.conflict})</button>
        <button type="button" class="bank-chip ${stageFilter === 'duplicate' ? 'active' : ''}" data-stage-filter="duplicate">Trùng lặp (${counts.duplicate})</button>
      </div>
      <div style="display:flex; flex-direction:column; gap:8px; max-height:460px; overflow-y:auto; padding-right:2px; margin-bottom:12px;">
        ${rowsHtml || '<div style="font-size:13px; color:var(--text-muted);">Không có câu hỏi nào ở trạng thái này.</div>'}
      </div>
      <div class="auto-commit-bar">
        <div class="grid-3" style="gap:8px; width:100%; margin-bottom:8px;">
          <select id="auto-import-dest" class="input-ctrl" style="width:100%;">
            <option value="new_subject">Tạo môn học mới</option>
            ${customSubs.length > 0 ? `<option value="existing_subject">Thêm vào môn tự nhập có sẵn</option>` : ''}
          </select>
          <input id="auto-import-sub-code" type="text" class="input-ctrl" placeholder="Mã môn / học phần (VD: CSI104)" value="${escapeHtml(courseCode.value || 'IMP101')}" />
          <input id="auto-import-sub-name" type="text" class="input-ctrl" placeholder="Tên môn / học phần" value="${escapeHtml(courseCode.value || 'Đề thi tự nhập')}" />
        </div>
        ${customSubs.length > 0 ? `
          <select id="auto-import-target-sub" class="input-ctrl is-hidden" style="margin-bottom:8px; width:100%;">
            ${customSubs.map(p => `<option value="${escapeHtml(p.subject.id)}">${escapeHtml(p.subject.code)} — ${escapeHtml(p.subject.name)}</option>`).join('')}
          </select>
        ` : ''}
        <button type="button" id="btn-commit-auto-import" class="btn btn-green btn-sm" ${counts.selectedReady === 0 ? 'disabled' : ''}>
          Xác nhận nhập ${counts.selectedReady} câu hợp lệ
        </button>
      </div>
    `;

    area.querySelectorAll('[data-stage-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        stageFilter = btn.dataset.stageFilter;
        renderAutoImportStaging();
      });
    });

    const destSel = area.querySelector('#auto-import-dest');
    const targetSubSel = area.querySelector('#auto-import-target-sub');
    if (destSel && targetSubSel) {
      destSel.addEventListener('change', () => {
        targetSubSel.classList.toggle('is-hidden', destSel.value !== 'existing_subject');
      });
    }

    const updateItem = (tempId, patchFn) => {
      const idx = stagedItems.findIndex(x => x.tempId === tempId);
      if (idx === -1) return;
      const copy = { ...stagedItems[idx], options: [...(stagedItems[idx].options || [])] };
      patchFn(copy);
      stagedItems[idx] = revalidateStagedItem(copy);
      renderAutoImportStaging();
    };

    area.querySelectorAll('.auto-stage-cb').forEach(cb => {
      cb.addEventListener('change', () => {
        const it = stagedItems.find(x => x.tempId === cb.dataset.tempId);
        if (it) {
          it.selected = cb.checked;
          renderAutoImportStaging();
        }
      });
    });
    area.querySelectorAll('.auto-edit-stem').forEach(inp => {
      inp.addEventListener('change', () => updateItem(inp.dataset.tempId, it => { it.question = inp.value; }));
    });
    area.querySelectorAll('.auto-edit-opt').forEach(inp => {
      inp.addEventListener('change', () => updateItem(inp.dataset.tempId, it => {
        const oi = Number(inp.dataset.optIdx);
        while (it.options.length <= oi) it.options.push('');
        it.options[oi] = inp.value;
      }));
    });
    area.querySelectorAll('.auto-edit-ans').forEach(inp => {
      inp.addEventListener('change', () => updateItem(inp.dataset.tempId, it => { it.answer = Number(inp.value); }));
    });
    area.querySelectorAll('.auto-edit-topic').forEach(inp => {
      inp.addEventListener('change', () => {
        const it = stagedItems.find(x => x.tempId === inp.dataset.tempId);
        if (it) it.topic = inp.value.trim() || 'Tổng hợp';
      });
    });
    area.querySelectorAll('.auto-edit-exp').forEach(inp => {
      inp.addEventListener('change', () => {
        const it = stagedItems.find(x => x.tempId === inp.dataset.tempId);
        if (it) it.explanation = inp.value.trim();
      });
    });

    area.querySelector('#btn-commit-auto-import')?.addEventListener('click', () => {
      const dest = destSel?.value || 'new_subject';
      const res = actions.commitAutoImport({
        items: stagedItems,
        destination: dest,
        targetSubjectId: targetSubSel?.value || null,
        newSubjectMeta: {
          code: area.querySelector('#auto-import-sub-code')?.value || 'IMP101',
          name: area.querySelector('#auto-import-sub-name')?.value || 'Đề thi tự nhập'
        }
      });
      if (res?.ok) {
        stagedItems = [];
        selectedAutoFiles = [];
        renderAutoImportStaging();
      }
    });
  }

  root.querySelector('#input-auto-import-files')?.addEventListener('change', e => {
    selectedAutoFiles = [...(e.target.files || [])];
    const sum = root.querySelector('#auto-import-file-summary');
    if (sum) {
      sum.textContent = selectedAutoFiles.length > 0
        ? `Đã chọn ${selectedAutoFiles.length} tệp: ${selectedAutoFiles.map(f => f.name).slice(0, 4).join(', ')}${selectedAutoFiles.length > 4 ? '...' : ''}`
        : 'Chưa chọn tệp nào';
    }
  });

  root.querySelector('#btn-clear-auto-import')?.addEventListener('click', () => {
    selectedAutoFiles = [];
    stagedItems = [];
    const sum = root.querySelector('#auto-import-file-summary');
    if (sum) sum.textContent = 'Chưa chọn tệp nào';
    const warnEl = root.querySelector('#auto-import-warnings');
    if (warnEl) warnEl.innerHTML = '';
    previews.length = 0;
    sourceList.replaceChildren();
    preview.removeAttribute('src');
    review.hidden = true;
    const txt = root.querySelector('#auto-import-raw-text');
    if (txt) txt.value = '';
    const key = root.querySelector('#auto-import-answer-key');
    if (key) key.value = '';
    renderAutoImportStaging();
  });

  root.querySelector('#btn-run-auto-import-parse')?.addEventListener('click', async () => {
    const warnEl = root.querySelector('#auto-import-warnings');
    const rawText = root.querySelector('#auto-import-raw-text')?.value || '';
    const keyText = root.querySelector('#auto-import-answer-key')?.value || '';
    const externalAnswerKey = parseAnswerKeyMap(keyText);
    const warnings = [];
    const candidates = [];
    const imageEntries = [];

    for (const file of selectedAutoFiles) {
      const lower = file.name.toLowerCase();
      try {
        if (lower.endsWith('.zip')) {
          const buf = await file.arrayBuffer();
          const res = await extractFromZipBuffer(buf, { externalAnswerKey });
          candidates.push(...res.items);
          warnings.push(...res.warnings);
        } else if (lower.endsWith('.pdf')) {
          const buf = await file.arrayBuffer();
          const res = await extractFromPdfBuffer(buf, { externalAnswerKey });
          candidates.push(...res.items);
          warnings.push(...res.warnings);
        } else if (/\.(png|jpg|jpeg|webp|gif|svg)$/.test(lower)) {
          const dataUrl = await readImageAsCompactDataUrl(file);
          imageEntries.push({ name: file.name, imageDataUrl: dataUrl });
        } else {
          const txt = await file.text();
          const res = parseQuestionsFromText(txt, { externalAnswerKey, sourceLabel: `file:${file.name}` });
          candidates.push(...res.items);
          warnings.push(...res.warnings);
        }
      } catch (err) {
        warnings.push(`[${file.name}] ${err.message || 'Lỗi đọc tệp.'}`);
      }
    }

    if (imageEntries.length > 0) {
      const imgItems = buildQuestionsFromImageFiles(imageEntries, {
        answerKeyMap: externalAnswerKey,
        ocrText: rawText
      });
      candidates.push(...imgItems);
    } else if (rawText.trim()) {
      const res = parseQuestionsFromText(rawText, { externalAnswerKey, sourceLabel: 'paste' });
      candidates.push(...res.items);
      warnings.push(...res.warnings);
    }

    const staged = stageAutoImportBatch(candidates, []);
    stagedItems = staged.stagedItems;
    stageFilter = 'all';

    if (warnEl) {
      warnEl.innerHTML = warnings.length > 0
        ? `<div class="plan-alert-box">${warnings.slice(0, 5).map(escapeHtml).join('<br/>')}</div>`
        : '';
    }
    renderAutoImportStaging();
  });

  renderMathIn(root);
}

export function parseOcrPages(raw, total) {
  const pages = new Set();
  for (const part of (raw.trim() || '1-' + total).split(',')) {
    const match = /^(\d+)(?:\s*-\s*(\d+))?$/.exec(part.trim());
    const start = Number(match?.[1]);
    const end = Number(match?.[2] ?? start);
    if (!match || start < 1 || end < start || end > total) {
      throw new RangeError('Chọn trang từ 1 đến ' + total + ', ví dụ 1-2, 4.');
    }
    for (let i = start; i <= end; i++) pages.add(i);
  }
  return [...pages];
}
