import { computeProgressStats, createEmptyProgress } from '../core/engine.js';
import { renderMathIn } from '../core/math.js';
import { escapeHtml } from '../core/sanitize.js';
import { serializeSubjectPackageForExport } from '../core/studio.js';
import { validateSubjectPackage } from '../core/subjectCatalog.js';
import { JAVA_BASICS } from '../data/javaBasics.js';
import { DEMO_JAVA_PACKAGE } from '../data/demoJavaPackage.js';

export function renderSubjectsView(root, { workspace, catalog, activeExam, actions }) {
  const subjects = catalog.getSubjects();
  const existingIds = subjects.map(s => s.id);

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
          <span class="status-pill pill-blue">Thư viện môn học • FU Study V5.0</span>
          <h1 style="margin:6px 0 2px; font-size:21px; font-weight:800;">Môn học của tôi (${subjects.length} môn)</h1>
          <p style="margin:0; font-size:13px; color:var(--text-muted);">Mỗi môn học và học phần (PT1, PT2, PT3, FE) lưu tiến độ, sổ câu sai, flashcard và lịch sử thi hoàn toàn độc lập.</p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          <button type="button" id="btn-open-studio-create" class="btn btn-primary btn-sm">+ Tạo môn mới (Studio)</button>
          ${
            activeExam
              ? `<button type="button" id="subj-return-exam" class="btn btn-outline btn-sm">Quay lại bài đang thi →</button>`
              : ''
          }
        </div>
      </div>
    </section>

    ${draftsSectionHtml}
    ${existingIds.includes(JAVA_BASICS.subject.id) ? '' : `
      <section class="card card-pad" style="margin-bottom:18px">
        <h2 style="margin:0;font-size:18px">Lập trình Java căn bản</h2>
        <p>Biểu thức, điều kiện, vòng lặp và mảng · 4 bài học · 20 câu tự luyện · 8 flashcard</p>
        <button type="button" class="btn btn-blue" id="java-preview">Xem trước và thêm môn Java</button>
        <div id="java-slot"></div>
      </section>`}

    <section class="grid-2" style="margin-bottom:18px;">
      ${subjectCardsHtml}
    </section>

    <section class="card card-pad">
      <h2 style="margin:0 0 4px; font-size:18px; font-weight:800;">Nhập nội dung môn học mới (JSON)</h2>
      <p style="margin:0 0 12px; font-size:13px; color:var(--text-muted);">
        Chức năng này dùng để <strong>thêm môn học / bộ câu hỏi mới</strong> vào danh mục (khác với chức năng <em>Khôi phục tiến độ</em> trong mục Cài đặt).
      </p>

      <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
        <label class="btn btn-primary btn-sm" style="cursor:pointer;">
          Chọn tệp JSON môn học
          <input id="input-import-subject-json" type="file" accept=".json,application/json" style="display:none;" />
        </label>
        <button type="button" id="btn-preview-demo-java" class="btn btn-blue btn-sm">Xem trước gói mẫu Java (DEMO-JAVA)</button>
        <a href="./samples/demo-java-package.json" download="demo-java-package.json" class="btn btn-outline btn-sm">Tải tệp mẫu JSON</a>
      </div>

      <div id="import-slot"></div>
      <div id="subject-import-preview" class="is-hidden" style="margin-top:14px; padding:14px; border-radius:12px; border:1px solid var(--border); background:var(--surface-alt); font-size:13px;"></div>

      <details style="margin-top:14px; font-size:13px; color:var(--text-muted);">
        <summary style="cursor:pointer; font-weight:700; color:var(--text);">Hướng dẫn nhanh cấu trúc tệp JSON môn học</summary>
        <div style="margin-top:8px; line-height:1.6;">
          Tệp JSON gồm <code>subject</code> (<code>id</code>, <code>code</code>, <code>name</code>, <code>version</code>) và mảng <code>modules</code>. Mỗi học phần khai báo <code>id</code>, <code>code</code>, <code>name</code>, <code>topics</code>, <code>questions</code> (<code>id</code>, <code>topic</code>, <code>question</code>, <code>options</code>, <code>answer</code>, <code>explanation</code>), và tùy chọn <code>lessons</code>, <code>flashcards</code>, <code>examConfigs</code>. Nội dung nhập được thoát ký tự HTML an toàn trước khi hiển thị. Xem chi tiết tại <code>study/SUBJECT_AUTHORING_GUIDE.md</code>.
        </div>
      </details>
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
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    showPackagePreview(text);
  });

  renderMathIn(root);
}
