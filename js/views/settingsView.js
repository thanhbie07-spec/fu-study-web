import { escapeHtml } from '../core/sanitize.js';
import {
  exportWorkspaceBackupPayload,
  validateWorkspaceBackupPayload
} from '../core/storage.js';
import { DEFAULT_MAD101_BUNDLE } from '../core/subjectCatalog.js';

export function renderSettingsView(
  root,
  { workspace, progress, bundle = DEFAULT_MAD101_BUNDLE, isTestMode = false, actions }
) {
  const isDark = (workspace?.preferences?.theme || progress?.preferences?.theme) === 'dark';
  const curation = bundle.curationReport;

  root.innerHTML = `
    <section class="grid-2" style="margin-bottom:16px;">
      <div class="card card-pad">
        <h1 style="margin:0 0 6px; font-size:20px; font-weight:800;">Giao diện &amp; Hiển thị</h1>
        <p style="margin:0 0 14px; font-size:13px; color:var(--text-muted);">Chuyển đổi giữa giao diện Sáng và giao diện Tối cho toàn bộ các môn học.</p>
        <button type="button" id="btn-settings-theme" class="btn btn-blue btn-sm">
          ${isDark ? '☀ Chuyển sang giao diện sáng' : '☾ Chuyển sang giao diện tối'}
        </button>
      </div>

      <div class="card card-pad">
        <h2 style="margin:0 0 6px; font-size:18px; font-weight:800;">Sao lưu &amp; Khôi phục tiến độ học tập</h2>
        <p style="margin:0 0 14px; font-size:13px; color:var(--text-muted);">
          Xuất toàn bộ tiến độ đa môn (kèm các gói môn tự nhập) thành JSON hoặc khôi phục từ tệp sao lưu.${isTestMode ? ' <strong>(Đang ở chế độ kiểm thử — chỉ tác động vùng nhớ kiểm thử)</strong>.' : ''}
        </p>
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          <button type="button" id="btn-export-json" class="btn btn-primary btn-sm">Xuất dữ liệu JSON</button>
          <label class="btn btn-outline btn-sm" style="cursor:pointer;">
            Chọn tệp JSON để khôi phục
            <input id="input-import-json" type="file" accept=".json,application/json" style="display:none;" />
          </label>
          <button type="button" id="btn-reset-v2" class="btn btn-danger-soft btn-sm">Xóa dữ liệu học tập mới</button>
        </div>
        <div id="import-preview-box" class="is-hidden" style="margin-top:12px; padding:12px; border-radius:10px; border:1px solid var(--border); background:var(--surface-alt); font-size:13px;"></div>
      </div>
    </section>

    ${
      curation
        ? `<section class="card card-pad">
            <h2 style="margin:0 0 6px; font-size:17px; font-weight:800;">Báo cáo kiểm duyệt ngân hàng câu hỏi ${escapeHtml(bundle.subjectCode)} (${curation.totalActiveCount} câu hoạt động)</h2>
            <p style="margin:0 0 12px; font-size:13px; color:var(--text-muted);">
              Bộ lõi FUFLEX: <strong>${curation.coreCount}</strong> câu • Bổ sung từ index.html: <strong>${curation.importedCount}</strong> câu • Loại do trùng: <strong>${curation.excludedDuplicates.length}</strong> câu • Giữ lại chờ duyệt: <strong>${curation.heldForReview.length}</strong> câu.
            </p>
            <div class="table-scroll">
              <table class="data-table">
                <thead><tr><th>ID nguồn</th><th>Trạng thái</th><th>Lý do kiểm duyệt</th></tr></thead>
                <tbody>
                  ${curation.heldForReview
                    .map(r => `<tr><td><code>${escapeHtml(r.sourceId)}</code></td><td><span class="status-pill pill-amber">Giữ lại</span></td><td>${escapeHtml(r.reason)}</td></tr>`)
                    .join('')}
                  ${curation.excludedDuplicates
                    .map(r => `<tr><td><code>${escapeHtml(r.sourceId)}</code></td><td><span class="status-pill pill-slate">Trùng #${r.matchedCoreId}</span></td><td>${escapeHtml(r.reason)}</td></tr>`)
                    .join('')}
                </tbody>
              </table>
            </div>
          </section>`
        : ''
    }
  `;

  root.querySelector('#btn-settings-theme')?.addEventListener('click', () => actions.toggleTheme());
  root.querySelector('#btn-reset-v2')?.addEventListener('click', () => actions.confirmClearStudyData());

  root.querySelector('#btn-export-json')?.addEventListener('click', () => {
    const payload = workspace
      ? exportWorkspaceBackupPayload(workspace)
      : JSON.stringify({ format: 'mad101-study-backup', schemaVersion: 2, progress }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fu-study-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  root.querySelector('#input-import-json')?.addEventListener('change', async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = validateWorkspaceBackupPayload(text);
    const box = root.querySelector('#import-preview-box');
    if (!box) return;
    box.classList.remove('is-hidden');

    if (!res.valid) {
      box.innerHTML = `<div style="color:var(--danger); font-weight:700;">Lỗi kiểm tra tệp: ${escapeHtml(res.error)}</div>`;
      return;
    }

    const p = res.preview;
    const importedListHtml =
      p.importedSubjectNames && p.importedSubjectNames.length > 0
        ? `<li>Môn tự nhập: <strong>${p.importedSubjectNames.map(escapeHtml).join(', ')}</strong></li>`
        : '';

    box.innerHTML = `
      <div style="font-weight:700; margin-bottom:6px;">Xem trước dữ liệu sao lưu (Schema v${p.schemaVersion}):</div>
      ${p.note ? `<div style="margin-bottom:6px; color:var(--fpt-blue); font-weight:600;">${escapeHtml(p.note)}</div>` : ''}
      <ul style="margin:0 0 10px; padding-left:18px;">
        <li>Số môn học: <strong>${p.subjectCount}</strong></li>
        ${importedListHtml}
        <li>Tổng số lượt thi: <strong>${p.examCount}</strong></li>
        <li>Câu trong Sổ câu sai: <strong>${p.mistakeCount}</strong></li>
        <li>Flashcard đã học: <strong>${p.flashcardCount}</strong></li>
      </ul>
      <button type="button" id="btn-confirm-import" class="btn btn-green btn-sm">Xác nhận khôi phục dữ liệu này</button>
    `;

    box.querySelector('#btn-confirm-import')?.addEventListener('click', () => {
      actions.importWorkspaceBackup(res);
    });
  });
}
