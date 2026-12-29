import { escapeHtml } from '../core/sanitize.js';
import {
  TEST_V3_STATE_KEY, V3_STATE_KEY,
  exportWorkspaceBackupPayload,
  validateWorkspaceBackupPayload
} from '../core/storage.js';
import {
  exportPortableSyncPackage,
  importPortableSyncPackage,
  mergeWorkspaces
} from '../core/syncManager.js';
import { DEFAULT_MAD101_BUNDLE } from '../core/subjectCatalog.js';

export function renderSettingsView(
  root,
  {
    workspace,
    progress,
    bundle = DEFAULT_MAD101_BUNDLE,
    isTestMode = false,
    pwaState = null,
    pwaManager = null,
    syncState = null,
    syncManager = null,
    actions
  }
) {
  const isDark = (workspace?.preferences?.theme || progress?.preferences?.theme) === 'dark';
  const curation = bundle.curationReport;
  const ss = syncState || { status: 'signed_out', token: null, devices: [], deviceName: 'Trình duyệt hiện tại', autoSync: true, syncRevision: 0 };
  const ps = pwaState || { supported: false, online: true, installable: false, standalone: false, swStatus: 'idle', cachedCount: 0 };
  const isLocalHost = typeof location !== 'undefined' && (location.hostname === '127.0.0.1' || location.hostname === 'localhost');

  const syncCardHtml = `
    <section class="card card-pad" style="margin-bottom:16px;" id="v60-sync-card">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
        <div>
          <span class="status-pill pill-blue">Tài khoản &amp; Đồng bộ thiết bị</span>
          <h2 style="margin:6px 0 2px; font-size:18px; font-weight:800;">
            ${ss.token ? `Đã đăng nhập: ${escapeHtml(ss.user?.displayName || ss.user?.username || '')}` : 'Đăng nhập để đồng bộ đa thiết bị'}
          </h2>
        </div>
        <span class="status-pill ${ss.status === 'synced' ? 'pill-green' : ss.status === 'error' ? 'pill-red' : ss.status === 'offline_queued' ? 'pill-amber' : 'pill-slate'}">
          ${ss.status === 'synced' ? `Đã đồng bộ (rev #${ss.syncRevision})`
            : ss.status === 'syncing' ? 'Đang đồng bộ...'
              : ss.status === 'offline_queued' ? 'Chờ kết nối mạng'
                : ss.status === 'error' ? 'Lỗi đồng bộ'
                  : ss.token ? `Sẵn sàng (rev #${ss.syncRevision})` : 'Chế độ khách (cục bộ)'}
        </span>
      </div>
      ${ss.lastError ? `<div class="plan-alert-box" style="margin-bottom:10px; border-color:var(--danger); color:var(--danger); background:var(--danger-bg);">${escapeHtml(ss.lastError)}</div>` : ''}

      ${!isLocalHost && !ss.token ? `<details style="margin-bottom:10px; font-size:13px;"><summary style="cursor:pointer; font-weight:700;">Đăng nhập máy chủ cục bộ (serve.py)</summary><div style="margin-top:10px;">` : ''}
      ${ss.token ? `
        <div class="grid-2" style="gap:10px; margin-bottom:10px;">
          <div>
            <div style="font-size:12.5px; color:var(--text-muted);">Tài khoản: <strong>${escapeHtml(ss.user?.username || '')}</strong></div>
            <div style="font-size:12.5px; color:var(--text-muted);">Lần đồng bộ gần nhất: <strong>${ss.lastSyncedAt ? new Date(ss.lastSyncedAt).toLocaleString('vi-VN') : 'Chưa đồng bộ'}</strong></div>
          </div>
          <div>
            <label for="sync-device-name" class="studio-label">Tên thiết bị này</label>
            <input id="sync-device-name" type="text" class="input-ctrl" style="width:100%;" value="${escapeHtml(ss.deviceName || '')}" />
          </div>
        </div>
        ${(ss.devices || []).length > 0 ? `
          <div style="font-size:12px; color:var(--text-muted); margin-bottom:10px;">
            Thiết bị đã kết nối: ${(ss.devices || []).map(d => `<span class="status-pill pill-slate" style="margin-right:4px;">${escapeHtml(d.deviceName || d.deviceId)}</span>`).join('')}
          </div>
        ` : ''}
        <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
          <button type="button" id="btn-sync-now" class="btn btn-primary btn-sm">↻ Đồng bộ ngay</button>
          <label style="display:flex; align-items:center; gap:6px; font-size:12.5px; cursor:pointer;">
            <input id="cb-auto-sync" type="checkbox" ${ss.autoSync ? 'checked' : ''} /> Tự động đồng bộ khi có mạng
          </label>
          <button type="button" id="btn-sync-logout" class="btn btn-outline btn-sm">Đăng xuất</button>
        </div>
      ` : `
        <div class="grid-2" style="gap:10px; margin-bottom:10px;">
          <div>
            <label for="auth-username" class="studio-label">Tên tài khoản</label>
            <input id="auth-username" type="text" class="input-ctrl" style="width:100%;" placeholder="vd: student01" />
          </div>
          <div>
            <label for="auth-password" class="studio-label">Mật khẩu (≥ 6 ký tự)</label>
            <input id="auth-password" type="password" class="input-ctrl" style="width:100%;" placeholder="••••••" />
          </div>
          <div>
            <label for="auth-display-name" class="studio-label">Tên hiển thị (khi đăng ký)</label>
            <input id="auth-display-name" type="text" class="input-ctrl" style="width:100%;" placeholder="Tên của bạn" />
          </div>
          <div>
            <label for="auth-device-name" class="studio-label">Tên thiết bị</label>
            <input id="auth-device-name" type="text" class="input-ctrl" style="width:100%;" value="${escapeHtml(ss.deviceName || 'Trình duyệt hiện tại')}" />
          </div>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          <button type="button" id="btn-auth-login" class="btn btn-primary btn-sm">Đăng nhập &amp; Gộp tiến độ</button>
          <button type="button" id="btn-auth-register" class="btn btn-blue btn-sm">Tạo tài khoản mới</button>
        </div>
      `}
      ${!isLocalHost && !ss.token ? `</div></details>` : ''}

      <details style="margin-top:12px; font-size:13px;">
        <summary style="cursor:pointer; font-weight:700;">Gói đồng bộ gộp 2 thiết bị (không cần máy chủ · hỗ trợ mã hóa AES-GCM)</summary>
        <div style="margin-top:8px; display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
          <input id="portable-sync-pass" type="password" class="input-ctrl" placeholder="Mật khẩu mã hóa (tùy chọn)" style="flex:1 1 180px; min-width:0;" />
          <button type="button" id="btn-export-sync-pkg" class="btn btn-outline btn-sm">Xuất gói đồng bộ</button>
          <label class="btn btn-outline btn-sm" style="cursor:pointer;">
            Nhập &amp; gộp gói đồng bộ
            <input id="input-import-sync-pkg" type="file" accept=".json,application/json" style="display:none;" />
          </label>
        </div>
        <div id="portable-sync-status" style="margin-top:6px; font-size:12.5px;"></div>
      </details>
      <p style="margin:10px 0 0; font-size:12px; color:var(--text-muted); line-height:1.5;">
        <strong>Lưu ý:</strong> Đồng bộ trực tuyến không tự bật. API tài khoản (<code>/study/api/*</code>) chỉ hoạt động khi chạy qua máy chủ Python cục bộ (<code>serve.py</code>); trên bản host tĩnh hãy dùng <em>Xuất/Nhập JSON</em> hoặc <em>Gói đồng bộ gộp 2 thiết bị</em>.
      </p>
    </section>
  `;

  const pwaCardHtml = `
    <section class="card card-pad" style="margin-bottom:16px;" id="v56-pwa-card">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
        <div>
          <span class="status-pill pill-blue">Ứng dụng &amp; Ngoại tuyến (PWA)</span>
          <h2 style="margin:6px 0 2px; font-size:18px; font-weight:800;">Cài đặt ứng dụng &amp; Học không cần mạng</h2>
          <p style="margin:0; font-size:13px; color:var(--text-muted);">
            Trạng thái mạng: <strong>${ps.online ? 'Trực tuyến' : 'Ngoại tuyến'}</strong> ·
            Service Worker: <strong>${ps.swStatus === 'active' ? `Đang hoạt động (${ps.cachedCount} tệp đã lưu)` : ps.swStatus === 'refresh-failed' ? 'Chưa làm mới được. Kiểm tra kết nối rồi thử lại.' : ps.swStatus === 'updating' ? 'Đang tải tài liệu…' : ps.swStatus === 'unsupported' ? 'Tắt / không hỗ trợ' : ps.swStatus}</strong>
          </p>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          ${ps.installable ? `<button type="button" id="btn-pwa-install" class="btn btn-primary btn-sm">Cài đặt FU Study</button>` : ''}
          <button type="button" id="btn-pwa-refresh-cache" class="btn btn-outline btn-sm">Làm mới bộ nhớ ngoại tuyến</button>
          <button type="button" id="btn-pwa-clear-cache" class="btn btn-danger-soft btn-sm">Xóa bộ nhớ đệm</button>
        </div>
      </div>
    </section>
  `;

  root.innerHTML = `
    <section class="card card-pad" style="margin-bottom:16px;">
      <h1 style="margin:0 0 4px; font-size:21px; font-weight:800;">Cài đặt</h1>
      <p style="margin:0; font-size:13px; color:var(--text-muted);">Tùy chỉnh giao diện, sao lưu tiến độ học tập, bộ nhớ ngoại tuyến và đồng bộ thiết bị.</p>
    </section>

    <section class="grid-2" style="margin-bottom:16px;">
      <div class="card card-pad">
        <h2 style="margin:0 0 6px; font-size:18px; font-weight:800;">Giao diện &amp; Hiển thị</h2>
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
          <button type="button" id="btn-reset-v2" class="btn btn-danger-soft btn-sm">Xóa toàn bộ dữ liệu học tập</button>
        </div>
        <div id="restore-point" style="margin-top:10px" hidden>
          <button id="undo-import" type="button" class="btn btn-outline btn-sm">Xem bản trước khi nhập</button>
          <button id="forget-import" type="button" class="btn btn-outline btn-sm">Bỏ bản tạm</button>
          <p style="font-size:13px">Chỉ giữ một phiên bản trong tab này. Bản tạm không bao gồm bài thi đang làm và nháp luyện tập.</p>
        </div>
        <div id="import-preview-box" class="is-hidden" style="margin-top:12px; padding:12px; border-radius:10px; border:1px solid var(--border); background:var(--surface-alt); font-size:13px;"></div>
      </div>
    </section>

    ${pwaCardHtml}
    ${syncCardHtml}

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

  // V6.0 Sync handlers
  root.querySelector('#btn-auth-login')?.addEventListener('click', () => {
    syncManager?.login({
      username: root.querySelector('#auth-username')?.value || '',
      password: root.querySelector('#auth-password')?.value || '',
      deviceName: root.querySelector('#auth-device-name')?.value || 'Trình duyệt hiện tại'
    });
  });
  root.querySelector('#btn-auth-register')?.addEventListener('click', () => {
    syncManager?.register({
      username: root.querySelector('#auth-username')?.value || '',
      displayName: root.querySelector('#auth-display-name')?.value || '',
      password: root.querySelector('#auth-password')?.value || '',
      deviceName: root.querySelector('#auth-device-name')?.value || 'Trình duyệt hiện tại'
    });
  });
  root.querySelector('#btn-sync-now')?.addEventListener('click', () => syncManager?.syncNow());
  root.querySelector('#btn-sync-logout')?.addEventListener('click', () => {
    const warnings = [];
    if (ss.pendingSync) {
      warnings.push('Còn thay đổi cục bộ chưa gửi lên tài khoản. Đăng xuất ngay sẽ giữ dữ liệu trên trình duyệt này nhưng chưa gửi lên máy chủ.');
    }
    if (!ps.online) {
      warnings.push('Bạn đang ngoại tuyến — phiên đăng nhập trên máy chủ sẽ chưa thể thu hồi từ xa ngay lúc này.');
    }
    if (warnings.length > 0 && typeof actions.confirmDialog === 'function') {
      actions.confirmDialog({
        title: 'Xác nhận đăng xuất?',
        html: warnings.map(w => `<p style="margin:0 0 8px;">${escapeHtml(w)}</p>`).join(''),
        confirmLabel: 'Vẫn đăng xuất',
        confirmCls: 'btn-danger-soft',
        onConfirm: () => syncManager?.logout()
      });
      return;
    }
    syncManager?.logout();
  });
  root.querySelector('#cb-auto-sync')?.addEventListener('change', e => {
    syncManager?.updateSettings({ autoSync: e.target.checked });
  });
  root.querySelector('#sync-device-name')?.addEventListener('change', e => {
    syncManager?.updateSettings({ deviceName: e.target.value });
  });

  root.querySelector('#btn-export-sync-pkg')?.addEventListener('click', async () => {
    const pass = root.querySelector('#portable-sync-pass')?.value || '';
    const payload = await exportPortableSyncPackage(workspace, { passphrase: pass });
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fu-study-sync-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  root.querySelector('#input-import-sync-pkg')?.addEventListener('change', async e => {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    const statusEl = root.querySelector('#portable-sync-status');
    const pass = root.querySelector('#portable-sync-pass')?.value || '';
    try {
      const txt = await file.text();
      const res = await importPortableSyncPackage(txt, { passphrase: pass });
      if (!res.ok) {
        if (statusEl) statusEl.innerHTML = `<span style="color:var(--danger);">${escapeHtml(res.error)}</span>`;
      } else {
        const merged = mergeWorkspaces(workspace, res.workspace);
        actions.applySyncedWorkspace(merged);
        if (statusEl) statusEl.innerHTML = `<span style="color:var(--success); font-weight:700;">Đã gộp dữ liệu đồng bộ an toàn!</span>`;
      }
    } catch {
      if (statusEl) statusEl.innerHTML = `<span style="color:var(--danger);">Không thể đọc tệp đồng bộ.</span>`;
    }
    input.value = '';
  });

  // V5.6 PWA handlers
  root.querySelector('#btn-pwa-install')?.addEventListener('click', () => pwaManager?.promptInstall());
  root.querySelector('#btn-pwa-refresh-cache')?.addEventListener('click', () => pwaManager?.refreshOfflineCache());
  root.querySelector('#btn-pwa-clear-cache')?.addEventListener('click', () => pwaManager?.clearOfflineCache());

  // Existing Theme & Backup handlers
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

  const undoKey = (isTestMode ? TEST_V3_STATE_KEY : V3_STATE_KEY) + '_restore';
  const undoArea = root.querySelector('#restore-point');
  function readUndo() {
    try { return sessionStorage.getItem(undoKey); } catch { return null; }
  }
  undoArea.hidden = !readUndo();
  root.querySelector('#forget-import').onclick = () => {
    try { sessionStorage.removeItem(undoKey); } catch { return; }
    undoArea.hidden = true;
  };
  root.querySelector('#undo-import').onclick = () => previewRestore(readUndo());

  root.querySelector('#input-import-json')?.addEventListener('change', async e => {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    const box = root.querySelector('#import-preview-box');
    let text = '';
    try {
      text = await file.text();
    } catch {
      input.value = '';
      if (box) {
        box.classList.remove('is-hidden');
        box.innerHTML = '<div style="color:var(--danger); font-weight:700;">Không thể đọc tệp JSON. Vui lòng thử chọn lại.</div>';
      }
      return;
    }
    input.value = '';
    previewRestore(text);
  });

  function previewRestore(text) {
    const box = root.querySelector('#import-preview-box');
    const res = validateWorkspaceBackupPayload(text);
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
      ${ss.token && ss.pendingSync ? `<div class="plan-alert-box" data-overwrite-warning="unsynced" style="margin-bottom:8px;"><strong>Cảnh báo ghi đè:</strong> Tài khoản đang còn thay đổi chưa đồng bộ lên máy chủ. Khôi phục JSON sẽ ghi đè toàn bộ tiến độ cục bộ hiện tại (bao gồm thay đổi chưa gửi) và xếp hàng bản khôi phục để đồng bộ lại. Hãy xuất JSON dự phòng hoặc đồng bộ trước khi tiếp tục.</div>` : ''}
      ${ss.token && !ps.online ? `<div class="plan-alert-box" data-overwrite-warning="offline" style="margin-bottom:8px;">Bạn đang ngoại tuyến — bản khôi phục sẽ chờ mạng để đồng bộ vào tài khoản.</div>` : ''}
      <p>Khôi phục sẽ thay thế tiến độ và kết thúc bài đang làm. Hãy xuất JSON nếu cần giữ bản sao lâu dài.</p>
      <button type="button" id="btn-confirm-import" class="btn btn-green btn-sm">Xác nhận khôi phục dữ liệu này</button>
    `;

    box.querySelector('#btn-confirm-import')?.addEventListener('click', () => {
      const previous = readUndo();
      let saved = false;
      try {
        sessionStorage.setItem(undoKey, exportWorkspaceBackupPayload(workspace));
        saved = true;
      } catch {
        if (!window.confirm('Không thể lưu bản tạm để hoàn tác. Bạn vẫn muốn khôi phục?')) return;
        try { sessionStorage.removeItem(undoKey); } catch { /* unavailable */ }
      }
      const result = actions.importWorkspaceBackup(res);
      if (!result?.ok && saved) {
        if (previous) sessionStorage.setItem(undoKey, previous);
        else sessionStorage.removeItem(undoKey);
      }
    });
  }
}
