import {
  computeProgressStats,
  computeScoreTrend,
  getHomeRecommendation,
  getLocalDateIso
} from '../core/engine.js';
import { computeGradedPlan, filterBankQuestions, parsePositiveIntStrict } from '../core/questionBank.js';
import { renderMathIn } from '../core/math.js';
import { generateStudyPlan } from '../core/planner.js';
import { escapeHtml } from '../core/sanitize.js';
import { getFlashcardStats } from '../core/srs.js';
import { DEFAULT_MAD101_BUNDLE, getDefaultExamConfig } from '../core/subjectCatalog.js';
import { EXAM_WARNING_SECONDS, formatMmSs } from '../core/timerSync.js';

export function renderHomeView(
  root,
  { progress, searchBundles = [], progressByScope = {}, activeSession, expiredNotice = null, bundle = DEFAULT_MAD101_BUNDLE, bankContext = null, nowMs, actions }
) {
  const stats = computeProgressStats(progress, bundle);
  const fcStats =
    bundle.flashcards.length > 0
      ? getFlashcardStats(progress.flashcards || {}, bundle.flashcards, nowMs)
      : { total: 0, learned: 0, newCount: 0, due: 0, masteredLongTerm: 0, favorites: 0 };
  const rec = getHomeRecommendation(progress, activeSession, bundle.flashcards, nowMs, expiredNotice, bundle);
  const todayIso = getLocalDateIso(nowMs);
  const plan = generateStudyPlan(progress, bundle.flashcards, todayIso, bundle);
  const trend = computeScoreTrend(progress.examHistory || []);

  let actionBadge = 'Hành động đề xuất';
  let actionTitle = '';
  let actionDesc = '';
  let actionBtnLabel = '';
  let secondaryBtnHtml = '';
  let onPrimary = null;

  if (rec.type === 'expired_result') {
    actionBadge = 'Bài thi đã hết giờ';
    const scopePrefix = rec.subjectCode ? `[${escapeHtml(rec.subjectCode)} · ${escapeHtml(rec.moduleCode || '')}] ` : '';
    actionTitle = `Xem kết quả: ${scopePrefix}${escapeHtml(rec.title)}`;
    actionDesc = `Bài thi đã tự động nộp khi hết thời gian (${rec.score10.toFixed(2)} / 10).`;
    actionBtnLabel = 'Xem kết quả ngay →';
    onPrimary = () => actions.openExpiredNoticeResult();
  } else if (rec.type === 'expired_active_exam') {
    actionBadge = 'Bài thi đã hết giờ';
    actionTitle = `Bài thi "${escapeHtml(rec.title)}" đã kết thúc`;
    actionDesc = 'Bấm để hệ thống hoàn tất chấm điểm và hiển thị kết quả.';
    actionBtnLabel = 'Xem kết quả →';
    onPrimary = () => actions.resumeActiveSession();
  } else if (rec.type === 'resume') {
    actionBadge = rec.kind === 'exam' ? 'Đang thi dở' : 'Đang luyện dở';
    actionTitle = `Tiếp tục: ${escapeHtml(rec.title)}`;
    const timePart =
      rec.remainingSeconds !== null
        ? `<span data-exam-timer-banner="home" class="${rec.remainingSeconds <= EXAM_WARNING_SECONDS ? 'timer-inline-warning' : ''}"> • Còn <strong data-exam-timer-digits="home">${formatMmSs(rec.remainingSeconds)}</strong></span>`
        : '';
    actionDesc = `Đang ở câu ${rec.currentNumber}/${rec.totalCount} (đã chọn ${rec.answeredCount}/${rec.totalCount} câu${timePart}).`;
    actionBtnLabel = `Tiếp tục câu ${rec.currentNumber} →`;
    secondaryBtnHtml = `<button type="button" id="home-discard-draft-btn" class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.12); color:#fff; border-color:rgba(255,255,255,0.28);">Hủy bản dở</button>`;
    onPrimary = () => actions.resumeActiveSession();
  } else if (rec.type === 'flashcards_due') {
    actionBadge = 'Ôn tập theo lịch';
    actionTitle = `Ôn ${rec.dueCount} flashcard đến hạn`;
    actionDesc = 'Củng cố ghi nhớ công thức và khái niệm trước khi chuyển sang bài mới.';
    actionBtnLabel = 'Ôn flashcard ngay →';
    onPrimary = () => actions.openDueFlashcards();
  } else if (rec.type === 'review_mistakes') {
    actionBadge = 'Củng cố lỗi sai';
    actionTitle = `Làm lại ${rec.batchSize} câu cần ôn (trong ${rec.totalNeedsReview} câu)`;
    actionDesc = 'Trả lời đúng ở lượt ôn lại sẽ tự động chuyển trạng thái sang "Đã sửa".';
    actionBtnLabel = `Ôn ${rec.batchSize} câu ngay →`;
    onPrimary = () => actions.startMistakePractice(rec.questionIds);
  } else if (rec.type === 'learn_topic') {
    const meta = bundle.topicMetaMap[rec.topic];
    const codeLabel = meta ? meta.code : rec.topic;
    if (rec.isNewUser) {
      actionBadge = 'Bắt đầu lộ trình';
      actionTitle = `Bắt đầu từ bài ${escapeHtml(codeLabel)}: ${escapeHtml(meta ? meta.shortTitle : rec.topic)}`;
      actionDesc = 'Đọc lý thuyết trọng tâm, xem ví dụ minh họa và làm ngay câu hỏi củng cố.';
      actionBtnLabel = `Bắt đầu bài ${escapeHtml(codeLabel)} →`;
    } else {
      actionBadge = 'Bài học tiếp theo';
      actionTitle = `Học bài ${escapeHtml(rec.topic)}`;
      actionDesc = meta ? `${escapeHtml(meta.shortTitle)}.` : 'Đọc lý thuyết trọng tâm và luyện tập ngay.';
      actionBtnLabel = 'Mở bài học →';
    }
    onPrimary = () => actions.openLesson(rec.topic);
  } else if (rec.type === 'mock_exam') {
    const cfg = bundle.examConfigMap[rec.modeKey] || bundle.examConfigs[0];
    actionBadge = 'Kiểm tra tổng hợp';
    actionTitle = `Làm ${escapeHtml(cfg?.title || 'đề thi thử')} (${cfg?.questionCount || bundle.allQuestions.length} câu)`;
    actionDesc = 'Bạn đã hoàn thành các bài lý thuyết và không còn câu cần ôn. Hãy thử sức với bài kiểm tra tổng hợp.';
    actionBtnLabel = 'Bắt đầu thi →';
    onPrimary = () => actions.startExam(rec.modeKey);
  } else {
    actionBadge = 'Luyện tập tổng hợp';
    actionTitle = `Luyện tập ${bundle.allQuestions.length} câu hỏi`;
    actionDesc = 'Làm và kiểm tra đáp án từng câu kèm giải thích chi tiết.';
    actionBtnLabel = 'Bắt đầu luyện →';
    onPrimary = () => actions.startPractice({ topics: [], count: bundle.allQuestions.length });
  }

  const coveragePct =
    stats.totalQuestionsInBank > 0
      ? Math.round((stats.uniqueAttemptedCount / stats.totalQuestionsInBank) * 100)
      : 0;

  let trendHtml = '';
  if (trend) {
    if (trend.direction === 'up') {
      trendHtml = `<span class="status-pill pill-green">↑ +${trend.delta.toFixed(2)}</span>`;
    } else if (trend.direction === 'down') {
      trendHtml = `<span class="status-pill pill-red">↓ ${trend.delta.toFixed(2)}</span>`;
    } else {
      trendHtml = `<span class="status-pill pill-slate">Ổn định</span>`;
    }
  }

  const roadmapGroupsHtml = bundle.chapters
    .map(ch => {
      const items = bundle.topics.filter(t => t.chapter === ch.id);
      if (items.length === 0) return '';
      const hasLessons = bundle.lessons.length > 0;
      const doneLessons = items.filter(t => Boolean(progress.learnedLessons?.[t.topic])).length;

      const rowsHtml = items
        .map(t => {
          const hasLesson = Boolean(bundle.lessonsByTopic[t.topic]);
          const isRead = Boolean(progress.learnedLessons?.[t.topic]);
          const prac = stats.practiceTopicStats[t.topic];
          const ex = stats.examTopicStats[t.topic];
          const pracText = prac && prac.attempted > 0 ? `Luyện: ${prac.correct}/${prac.attempted}` : 'Chưa luyện';
          const examText = ex && ex.attempted > 0 ? ` • Thi: ${ex.correct}/${ex.attempted}` : '';

          return `
            <div class="roadmap-row">
              <div class="roadmap-meta">
                <div style="font-size: 13.5px; font-weight: 700; color: var(--text);">${escapeHtml(t.topic)}</div>
                <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-top: 4px;">
                  ${hasLesson ? `<span class="status-pill ${isRead ? 'pill-green' : 'pill-slate'}">${isRead ? '✓ Đã đọc' : '○ Chưa đọc'}</span>` : ''}
                  <span style="font-size: 12px; color: var(--text-muted);">${pracText}${examText}</span>
                </div>
              </div>
              <div class="roadmap-actions">
                ${hasLesson ? `<button type="button" class="btn btn-outline btn-sm home-learn-btn" data-topic="${escapeHtml(t.topic)}">Học bài</button>` : ''}
                <button type="button" class="btn btn-blue btn-sm home-prac-btn" data-topic="${escapeHtml(t.topic)}">Luyện</button>
              </div>
            </div>
          `;
        })
        .join('');

      return `
        <div class="roadmap-chapter">
          <div class="roadmap-chapter-head">
            <span>${escapeHtml(ch.title)}</span>
            ${hasLessons ? `<span class="status-pill pill-blue">${doneLessons}/${items.length} bài</span>` : `<span class="status-pill pill-slate">${items.length} chủ đề</span>`}
          </div>
          <div>${rowsHtml}</div>
        </div>
      `;
    })
    .join('');

  const todayTasksHtml = plan.tasks
    .slice(0, 4)
    .map(t => {
      return `
        <label style="display:flex; align-items:flex-start; gap:8px; padding:8px 10px; border:1px solid var(--border); border-radius:10px; cursor:pointer; background:var(--surface-alt);">
          <input type="checkbox" class="home-task-cb" data-task-id="${escapeHtml(t.id)}" ${t.done ? 'checked' : ''} style="margin-top:3px;" />
          <span style="font-size:12.5px; font-weight:600; color:var(--text); ${t.done ? 'text-decoration:line-through; opacity:0.65;' : ''}">${escapeHtml(t.title)}</span>
        </label>
      `;
    })
    .join('');

  const firstExamCfg = getDefaultExamConfig(bundle);

  const bCtx = bankContext || {
    bankScope: bundle.moduleId || 'PT3',
    bankBundle: bundle,
    bankProgress: progress,
    bankConfig: {
      countRaw: '15',
      minutesRaw: '20',
      unlimitedTime: false,
      shuffleQuestions: true,
      shuffleOptions: true,
      advancedOpen: false,
      filters: { chapters: [], topics: [], onlyUnseen: false, onlyWrong: false, onlyStarred: false, originFilter: 'all' }
    },
    availableCount: (bundle.bankQuestions || bundle.allQuestions || []).length,
    totalInScope: (bundle.bankQuestions || bundle.allQuestions || []).length,
    bankValidationError: null,
    mad101ScopeCounts: null
  };

  const bCfg = bCtx.bankConfig;
  const bBundle = bCtx.bankBundle || bundle;
  const bFilters = bCfg.filters || {};
  const availableCount = bCtx.availableCount;
  const fullScopePool = bBundle.bankQuestions || bBundle.allQuestions || [];
  const filteredPool = filterBankQuestions(fullScopePool, bFilters, bCtx.bankProgress || progress);
  const activeFilterCount =
    (bFilters.chapters?.length || 0) +
    (bFilters.topics?.length || 0) +
    Number(Boolean(bFilters.balanceTopics)) +
    Number(Boolean(bFilters.notebookOnly) && bCtx.bankScope !== 'PT3') +
    (bFilters.onlyUnseen ? 1 : 0) +
    (bFilters.onlyWrong ? 1 : 0) +
    (bFilters.onlyStarred ? 1 : 0) +
    (bFilters.originFilter && bFilters.originFilter !== 'all' ? 1 : 0);

  const scopeLabel =
    bCtx.bankScope === 'ALL'
      ? 'Toàn bộ MAD101'
      : bBundle.moduleCode || bBundle.subjectCode || 'MAD101';

  const formatScopeName = scopeKey => {
    if (scopeKey === 'MAD101::ALL') return 'MAD101 · Toàn bộ MAD101';
    return String(scopeKey || '').replace('::', ' · ');
  };

  const getStrategyLabel = () => {
    if (bCfg.shuffleQuestions === false) {
      return bFilters.prioritizeReview ? 'ôn thông minh · giữ thứ tự gốc' : 'giữ thứ tự gốc';
    }
    const parts = [];
    if (bFilters.prioritizeReview) {
      parts.push(bFilters.progressive ? 'ôn thông minh (dễ → khó theo nhóm)' : 'ôn thông minh');
    } else if (bFilters.progressive) {
      parts.push('tăng dần độ khó (30/40/30)');
    }
    if (bFilters.balanceTopics) parts.push('cân bằng chuyên đề');
    return parts.length > 0 ? parts.join(' · ') : 'ngẫu nhiên';
  };

  const buildGradedPreviewHtml = countRaw => {
    if (!bFilters.progressive || bFilters.prioritizeReview || bCfg.shuffleQuestions === false || availableCount === 0) {
      return '';
    }
    const c = parsePositiveIntStrict(countRaw);
    if (c === null || c > availableCount) return '';
    const plan = computeGradedPlan(filteredPool, c);
    const shortageHtml = plan.hasShortage
      ? `<div class="bank-shortage-note">⚠ Thiếu nguồn: ${plan.shortages.map(s => `${escapeHtml(s.label)} có ${s.available}/${s.wanted}`).join(' · ')} — đã tự bù theo sức chứa còn lại.</div>`
      : '';
    return `<div class="bank-graded-preview" role="status" aria-live="polite">
      <div class="bank-graded-preview-row">
        <span style="font-weight:700;">Dự kiến phân bổ (${plan.actualCount} câu):</span>
        <span class="status-pill pill-green diff-badge" data-difficulty="easy">Dễ: ${plan.planned.easy}/${plan.available.easy}</span>
        <span class="status-pill pill-amber diff-badge" data-difficulty="medium">Trung bình: ${plan.planned.medium}/${plan.available.medium}</span>
        <span class="status-pill pill-red diff-badge" data-difficulty="hard">Khó: ${plan.planned.hard}/${plan.available.hard}</span>
      </div>
      ${shortageHtml}
    </div>`;
  };

  const buildSummaryText = (countRaw, minutesRaw, unlimitedTime) => {
    const c = parsePositiveIntStrict(countRaw);
    const m = parsePositiveIntStrict(minutesRaw);
    if (availableCount === 0) return 'Không có câu hỏi phù hợp · Hãy xóa hoặc nới lỏng bộ lọc';
    if (c === null) return 'Chưa hợp lệ · Nhập số câu nguyên dương';
    if (c > availableCount) return `Vượt quá số câu hiện có (${c}/${availableCount} câu) · ${scopeLabel}`;
    const timePart = unlimitedTime ? 'Không giới hạn' : m !== null ? `${m} phút` : 'Chưa nhập thời gian hợp lệ';
    return `${c} câu ${getStrategyLabel()} · ${timePart} · ${scopeLabel}`;
  };

  const buildValidationHtml = (countRaw, errObj) => {
    if (availableCount === 0) {
      return `<div class="bank-error-box">
        <span>Không có câu hỏi nào khớp với bộ lọc hiện tại.</span>
        <button type="button" id="bank-err-reset-filters" class="btn btn-outline btn-sm">Xóa bộ lọc</button>
      </div>`;
    }
    const c = parsePositiveIntStrict(countRaw);
    if (c !== null && c > availableCount) {
      return `<div class="bank-error-box">
        <span>Ngân hàng sau khi lọc chỉ có <strong>${availableCount}</strong> câu (bạn đang nhập ${c} câu).</span>
        <button type="button" id="bank-err-use-all" class="btn btn-outline btn-sm">Dùng toàn bộ ${availableCount} câu</button>
      </div>`;
    }
    if (errObj && errObj.message) {
      return `<div class="bank-error-box"><span>${escapeHtml(errObj.message)}</span></div>`;
    }
    return '';
  };

  const scopeTabsHtml =
    bundle.subjectId === 'MAD101' && bCtx.mad101ScopeCounts
      ? `<div class="bank-scope-tabs" role="tablist" aria-label="Phạm vi ngân hàng MAD101">
          <button type="button" class="bank-scope-btn ${bCtx.bankScope === 'PT3' ? 'active' : ''}" data-bank-scope="PT3">PT3 (${bCtx.mad101ScopeCounts.PT3})</button>
          <button type="button" class="bank-scope-btn ${bCtx.bankScope === 'FE' ? 'active' : ''}" data-bank-scope="FE">FE (${bCtx.mad101ScopeCounts.FE})</button>
          <button type="button" class="bank-scope-btn ${bCtx.bankScope === 'ALL' ? 'active' : ''}" data-bank-scope="ALL">Toàn bộ MAD101 (${bCtx.mad101ScopeCounts.ALL})</button>
        </div>`
      : '';

  const hasOrigins = (bBundle.bankQuestions || []).some(q => q.origin === 'self_authored');
  const excludedSlots = Array.isArray(bBundle.excludedSlots) ? bBundle.excludedSlots : [];
  const excludedNoteHtml =
    excludedSlots.length > 0
      ? `<details style="margin-top: 10px; font-size: 12px; color: var(--text-muted);">
          <summary style="cursor: pointer; font-weight: 600;">Thông tin kiểm toán: ${excludedSlots.length} vị trí đề nguồn chưa đưa vào ngân hàng tính điểm</summary>
          <ul style="margin: 6px 0 0; padding-left: 18px;">
            ${excludedSlots.map(s => `<li><strong>${escapeHtml(s.sourceSet)} Câu ${s.slotNumber}</strong> (${escapeHtml(s.status)}): ${escapeHtml(s.reason)}</li>`).join('')}
          </ul>
        </details>`
      : '';

  const attempts = Object.entries(progressByScope).flatMap(([scope, data]) =>
    ['exam','practice'].flatMap(kind =>
      (kind === 'exam' ? data.examHistory || [] : data.practiceSessions || [])
        .map((record,index) => ({scope,kind,record,index}))
        .filter(a => a.record?.details?.length)
    )).sort((a,b) => b.record.submittedAt - a.record.submittedAt);
  const historyHtml = `
    <section class="card card-pad" id="attempt-history" tabindex="-1">
      <h2 style="margin:0 0 8px;font-size:18px">Lịch sử làm bài (${attempts.length})</h2>
      <div style="max-height:360px;overflow:auto">
        ${attempts.map(({scope,kind,record},i)=>`
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;border-top:1px solid var(--border);padding:12px 0">
            <div style="flex:1 1 210px;overflow-wrap:anywhere">
              <strong>${kind==='exam'?'Thi thử':'Luyện tập'} · ${escapeHtml(formatScopeName(scope))}</strong>
              <div>${escapeHtml(record.title || 'Bài làm')}</div>
              <small>${new Date(record.submittedAt).toLocaleString('vi-VN')} · Đúng ${Number(record.correctCount)}/${record.details.length}</small>
            </div>
            <button class="btn btn-outline btn-sm" data-attempt="${i}">Xem lại</button>
          </div>`).join('') || 'Chưa có bài đã nộp hoặc lượt luyện đã kết thúc trên trình duyệt này.'}
      </div>
    </section>`;
  const bankGeneratorHtml = `
    <section class="card card-pad" id="bank-generator-section">
      <div style="display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-bottom: 12px;">
        <div>
          <div style="font-size: 11.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.04em; color: var(--fpt-orange);">Ngân hàng câu hỏi ${escapeHtml(bundle.subjectCode)} · Tạo đề tùy chỉnh</div>
          <h2 style="margin: 2px 0 0; font-size: 18px; font-weight: 800;">Chọn số câu &amp; thời gian để bắt đầu ngay</h2>
        </div>
        <span class="status-pill ${availableCount > 0 ? 'pill-green' : 'pill-red'}" id="bank-available-pill">Có ${availableCount} câu phù hợp sau khi lọc</span>
      </div>

      ${scopeTabsHtml}
      ${bCtx.mad101ScopeCounts ? `<div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:12px">
        <label><input id="bank-progressive" type="checkbox" ${bFilters.progressive?'checked':''}> Tăng dần độ khó · hạn chế lặp dạng</label>
        ${bCtx.bankScope!=='PT3'?`<label><input id="bank-notes" type="checkbox" ${bFilters.notebookOnly?'checked':''}> Chỉ câu soạn theo vở</label>`:''}
        <small>${
          bCfg.shuffleQuestions === false
            ? 'Đang tắt trộn câu: giữ nguyên thứ tự gốc của bộ câu.'
            : bFilters.prioritizeReview
              ? (bFilters.progressive ? 'Ôn thông minh: ưu tiên câu sai, chủ đề yếu; sắp dễ → khó trong từng nhóm.' : 'Ôn thông minh: ưu tiên câu sai, rồi đến chủ đề yếu.')
              : 'Mục tiêu 30% dễ, 40% trung bình, 30% khó (Largest Remainder, hòa ưu tiên dễ). Tự bù khi thiếu nguồn.'
        }</small>
      </div>`:''}
      <div style="margin:12px 0; font-size:14px">
        <label style="cursor:pointer;font-weight:700"><input type="checkbox" id="bank-f-review" ${bFilters.prioritizeReview ? 'checked' : ''}> Ôn thông minh</label>
        <span style="color:var(--text-muted)">Ưu tiên câu sai, rồi đến chuyên đề đúng dưới 70%.</span>
        ${bCtx.review ? `<div style="margin-top:6px" role="status">
          ${bCtx.review.mistakes} câu sai cần ôn trong bộ lọc · ${bCtx.review.topics.length} chuyên đề yếu.
          ${bCtx.review.topics.length ? `<ul style="margin:6px 0">${bCtx.review.topics.slice(0,3).map(t =>
            `<li>${escapeHtml(t.topic)} · đúng ${t.correct}/${t.total} câu</li>`).join('')}</ul>
            Tính theo lần làm gần nhất của từng câu trong phạm vi đang chọn.` :
            'Các vị trí còn lại được chọn ngẫu nhiên từ bộ lọc hiện tại.'}
        </div>` : ''}
      </div>

      <div class="bank-form-grid">
        <div class="bank-field-card">
          <label for="bank-count-input" class="bank-field-label">Số câu muốn làm</label>
          <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
            <input id="bank-count-input" type="text" inputmode="numeric" class="input-ctrl" style="width: 88px; font-weight: 700;" value="${escapeHtml(bCfg.countRaw ?? '15')}" />
            <div class="bank-quick-chips">
              ${[10, 15, 30, 50].map(n => `<button type="button" class="bank-chip ${String(bCfg.countRaw) === String(n) ? 'active' : ''}" data-quick-count="${n}">${n}</button>`).join('')}
              <button type="button" class="bank-chip ${String(bCfg.countRaw) === String(availableCount) && availableCount > 0 ? 'active' : ''}" data-quick-count="all" ${availableCount === 0 ? 'disabled' : ''}>Tất cả</button>
            </div>
          </div>
        </div>

        <div class="bank-field-card">
          <label for="bank-minutes-input" class="bank-field-label">Thời gian làm bài</label>
          <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
            <div style="display: flex; align-items: center; gap: 6px;">
              <input id="bank-minutes-input" type="text" inputmode="numeric" class="input-ctrl" style="width: 84px; font-weight: 700;" value="${escapeHtml(bCfg.minutesRaw ?? '20')}" ${bCfg.unlimitedTime ? 'disabled' : ''} />
              <span style="font-size: 13px; font-weight: 600; color: var(--text-muted);">phút</span>
            </div>
            <label style="display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; cursor: pointer;">
              <input id="bank-unlimited-cb" type="checkbox" ${bCfg.unlimitedTime ? 'checked' : ''} />
              <span>Không giới hạn</span>
            </label>
          </div>
        </div>
      </div>

      <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 12px;">
        <div style="display: flex; flex-wrap: wrap; gap: 14px; font-size: 13px; font-weight: 600;">
          <label style="display: flex; align-items: center; gap: 6px; cursor: pointer;">
            <input id="bank-shuf-q" type="checkbox" ${bCfg.shuffleQuestions !== false ? 'checked' : ''} />
            <span>Trộn thứ tự câu</span>
          </label>
          <label style="display: flex; align-items: center; gap: 6px; cursor: pointer;">
            <input id="bank-shuf-opt" type="checkbox" ${bCfg.shuffleOptions !== false ? 'checked' : ''} />
            <span>Trộn đáp án</span>
          </label>
        </div>
        <button type="button" id="bank-toggle-advanced" class="btn btn-outline btn-sm">
          ${bCfg.advancedOpen ? '▾' : '▸'} Bộ lọc nâng cao${activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
        </button>
      </div>

      ${
        bCfg.advancedOpen
          ? `<div class="bank-advanced-panel" id="bank-advanced-panel">
              <div style="display: flex; flex-wrap: wrap; gap: 12px; font-size: 12.5px; font-weight: 600; margin-bottom: 10px;">
                <label><input type="checkbox" id="bank-balance" ${bFilters.balanceTopics ? 'checked' : ''} /> Phân bổ đều theo chuyên đề trong từng nhóm ưu tiên</label>
                <label style="display:flex; align-items:center; gap:5px; cursor:pointer;"><input type="checkbox" id="bank-f-unseen" ${bFilters.onlyUnseen ? 'checked' : ''} /> Chỉ câu chưa làm</label>
                <label style="display:flex; align-items:center; gap:5px; cursor:pointer;"><input type="checkbox" id="bank-f-wrong" ${bFilters.onlyWrong ? 'checked' : ''} /> Chỉ câu sai cần ôn</label>
                <label style="display:flex; align-items:center; gap:5px; cursor:pointer;"><input type="checkbox" id="bank-f-starred" ${bFilters.onlyStarred ? 'checked' : ''} /> Chỉ câu đánh sao</label>
                ${
                  hasOrigins
                    ? `<label style="display:flex; align-items:center; gap:6px;">
                        <span>Nguồn:</span>
                        <select id="bank-f-origin" class="input-ctrl" style="font-size:12px; padding:2px 6px;">
                          <option value="all" ${(bFilters.originFilter || 'all') === 'all' ? 'selected' : ''}>Tất cả</option>
                          <option value="official" ${bFilters.originFilter === 'official' ? 'selected' : ''}>Đề gốc</option>
                          <option value="self_authored" ${bFilters.originFilter === 'self_authored' ? 'selected' : ''}>Tự luyện</option>
                        </select>
                      </label>`
                    : ''
                }
                <button type="button" id="bank-reset-filters" class="btn btn-outline btn-sm" style="margin-left: auto;">Xóa bộ lọc</button>
              </div>
              <div style="font-size: 12px; font-weight: 700; color: var(--text-muted); margin-bottom: 6px;">Theo chương:</div>
              <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px;">
                ${(bBundle.chapters || [])
                  .map(
                    ch => `<label style="font-size: 12.5px; display: flex; align-items: center; gap: 5px; padding: 4px 8px; border: 1px solid var(--border); border-radius: 8px; cursor: pointer; background: var(--surface);">
                      <input type="checkbox" class="bank-ch-cb" value="${ch.id}" ${(bFilters.chapters || []).map(Number).includes(Number(ch.id)) ? 'checked' : ''} />
                      <span>${escapeHtml(ch.title)}</span>
                    </label>`
                  )
                  .join('')}
              </div>
              <div style="font-size: 12px; font-weight: 700; color: var(--text-muted); margin-bottom: 6px;">Theo chuyên đề:</div>
              <div class="grid-3" style="gap: 6px;">
                ${(bBundle.topics || [])
                  .map(
                    t => `<label style="font-size: 12px; display: flex; align-items: center; gap: 6px; padding: 5px 8px; border: 1px solid var(--border); border-radius: 8px; cursor: pointer; background: var(--surface);">
                      <input type="checkbox" class="bank-topic-cb" value="${escapeHtml(t.topic)}" ${(bFilters.topics || []).includes(t.topic) ? 'checked' : ''} />
                      <span>${escapeHtml(t.topic)}</span>
                    </label>`
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }

      <div id="bank-graded-preview">${buildGradedPreviewHtml(bCfg.countRaw)}</div>
      <div id="bank-validation-box">${buildValidationHtml(bCfg.countRaw, bCtx.bankValidationError)}</div>

      <div class="bank-summary-bar">
        <div id="bank-live-summary" style="font-size: 13.5px; font-weight: 700; color: var(--text);">
          ${escapeHtml(buildSummaryText(bCfg.countRaw, bCfg.minutesRaw, bCfg.unlimitedTime))}
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 8px;">
          <button type="button" id="bank-start-practice" class="btn btn-green">Bắt đầu luyện tập</button>
          <button type="button" id="bank-start-exam" class="btn btn-primary">Bắt đầu thi thử</button>
        </div>
      </div>

      ${excludedNoteHtml}
    </section>
  `;

  root.innerHTML = `
    <div class="dash-grid">
      <div class="dash-main">
        <section class="card card-pad" style="min-width:0;margin-bottom:14px">
          <label for="library-query" style="font-weight:700">Tra cứu tài liệu</label>
          <input id="library-query" type="search" class="input-ctrl" style="margin-top:8px;width:100%" placeholder="Tìm câu hỏi, bài học, công thức, ghi chú…">
          <label style="display:flex;gap:6px;align-items:center;font-size:13px;margin-top:8px"><input type="checkbox" id="notes-only"> Sổ tay của tôi</label>
          <div id="library-results" style="overflow-wrap:anywhere;max-height:360px;overflow:auto" aria-live="polite"></div>
        </section>
        <section class="hero-box">
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;">
            <div class="hero-pill"><span>FU Study • ${escapeHtml(bundle.subjectCode)} · ${escapeHtml(bundle.moduleCode)}</span></div>
            ${
              bundle.subjectId === 'MAD101'
                ? `<button type="button" id="home-switch-mad-module" class="btn btn-outline btn-sm" style="background: rgba(255,255,255,0.14); color: #fff; border-color: rgba(255,255,255,0.32);">${bundle.moduleId === 'FE' ? '← Quay lại PT3' : 'Chuyển sang Ôn thi FE →'}</button>`
                : ''
            }
          </div>
          <h1 class="hero-title">${escapeHtml(bundle.subjectName)} — ${escapeHtml(bundle.moduleName)}</h1>
          <p class="hero-desc">${escapeHtml(
            bundle.subjectId === 'MAD101'
              ? `Ngân hàng ${bCtx.totalInScope} câu hỏi ${scopeLabel} đã chuẩn hóa và kiểm chứng (Rosen 7th Ed.). Tự chọn số câu, thời gian và bộ lọc để luyện tập hoặc thi thử ngay.`
              : bundle.subjectDescription || `${(bundle.bankQuestions || bundle.allQuestions).length} câu hỏi • ${bundle.lessons.length} bài học`
          )}</p>

          <div class="primary-action-card">
            <div style="flex: 1; min-width: 220px;">
              <div style="font-size: 11.5px; font-weight: 700; text-transform: uppercase; color: #fed7aa;">${actionBadge}</div>
              <div style="font-size: 17px; font-weight: 800; margin-top: 3px;">${actionTitle}</div>
              <div style="font-size: 13px; color: #cbd5e1; margin-top: 4px;">${actionDesc}</div>
            </div>
            <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
              <button type="button" id="home-primary-action-btn" class="btn btn-primary">${actionBtnLabel}</button>
              ${secondaryBtnHtml}
            </div>
          </div>
        </section>

        <button class="btn btn-outline" id="go-history">Lịch sử làm bài (${attempts.length}) ↓</button>
        ${bankGeneratorHtml}
        ${historyHtml}

        <section class="card card-pad">
          <h2 style="margin: 0 0 12px; font-size: 16px; font-weight: 800;">Tiến độ thực tế</h2>
          <div class="dash-progress-grid">
            <div style="padding: 12px; border: 1px solid var(--border); border-radius: 12px; background: var(--surface-alt);">
              <div class="stat-label">Độ phủ câu hỏi</div>
              <div style="font-size: 22px; font-weight: 800; margin-top: 4px;">${stats.uniqueAttemptedCount} / ${stats.totalQuestionsInBank}</div>
              <div style="height: 6px; background: var(--border); border-radius: 999px; overflow: hidden; margin-top: 8px;">
                <div style="height: 100%; width: ${coveragePct}%; background: var(--fpt-blue);"></div>
              </div>
              <div class="stat-sub" style="margin-top: 6px;">${coveragePct}% ngân hàng đã thử</div>
            </div>

            <div style="padding: 12px; border: 1px solid var(--border); border-radius: 12px; background: var(--surface-alt);">
              <div class="stat-label">Lý thuyết đã đọc</div>
              <div style="font-size: 22px; font-weight: 800; margin-top: 4px;">${stats.learnedCount} / ${stats.totalLessons}</div>
              <div class="stat-sub" style="margin-top: 6px;">${stats.totalLessons === 0 ? 'Môn chưa có bài lý thuyết' : stats.totalLessons - stats.learnedCount === 0 ? 'Đã hoàn thành toàn bộ bài học' : `Còn ${stats.totalLessons - stats.learnedCount} bài chưa đọc`}</div>
            </div>

            <div style="padding: 12px; border: 1px solid var(--border); border-radius: 12px; background: var(--surface-alt);">
              <div class="stat-label">Thi thử gần nhất</div>
              ${
                stats.latestExamScore !== null
                  ? `<div style="display:flex; align-items:center; gap:8px; margin-top:4px; flex-wrap:wrap;">
                      <span style="font-size: 22px; font-weight: 800;">${stats.latestExamScore.toFixed(2)} / 10</span>
                      ${trendHtml}
                    </div>
                    <div style="margin-top: 8px;">
                      <button type="button" id="home-open-latest-exam" class="btn btn-outline btn-sm">Xem chi tiết →</button>
                    </div>`
                  : firstExamCfg
                    ? `<div style="font-size: 12.5px; color: var(--text-muted); margin-top: 6px;">Chưa có điểm thi thử. Hãy thử ${escapeHtml(firstExamCfg.title)} (${firstExamCfg.questionCount} câu).</div>
                      <div style="margin-top: 8px;">
                        <button type="button" id="home-start-std-exam" class="btn btn-outline btn-sm" data-mode="${escapeHtml(firstExamCfg.key)}">Thi thử ${firstExamCfg.questionCount} câu →</button>
                      </div>`
                    : bundle.allQuestions.length > 0
                      ? `<div style="font-size: 12.5px; color: var(--text-muted); margin-top: 6px;">Học phần chưa có đề thi thử định sẵn.</div>
                        <div style="margin-top: 8px;">
                          <button type="button" id="home-start-practice-fallback" class="btn btn-outline btn-sm">Luyện tập ${Math.min(10, bundle.allQuestions.length)} câu →</button>
                        </div>`
                      : `<div style="font-size: 12.5px; color: var(--text-muted); margin-top: 6px;">Chưa có lượt kiểm tra nào.</div>`
              }
            </div>
          </div>
        </section>

        <section class="card card-pad">
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; margin-bottom: 12px;">
            <div>
              <h2 style="margin: 0; font-size: 16px; font-weight: 800;">Lộ trình ${bundle.topics.length} chuyên đề — ${escapeHtml(bundle.subjectCode)}</h2>
              <p style="margin: 2px 0 0; font-size: 12.5px; color: var(--text-muted);">Phân tách trạng thái đọc lý thuyết và kết quả luyện tập từng chuyên đề.</p>
            </div>
          </div>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            ${roadmapGroupsHtml}
          </div>
        </section>
      </div>

      <aside class="dash-today">
        <section class="card card-pad">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px;">
            <h2 style="margin: 0; font-size: 16px; font-weight: 800;">Hôm nay</h2>
            <span class="status-pill pill-blue">${plan.doneCount}/${plan.totalTasks} xong</span>
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            ${todayTasksHtml}
          </div>
          <div style="margin-top: 10px; display: flex; justify-content: flex-end;">
            <button type="button" id="home-open-planner" class="btn btn-outline btn-sm">Mở lịch học →</button>
          </div>
        </section>

        <section class="card card-pad" style="display: flex; flex-direction: column; gap: 12px;">
          <h2 style="margin: 0; font-size: 16px; font-weight: 800;">Cần ôn tập ngay</h2>

          ${
            bundle.flashcards.length > 0
              ? `<div style="padding: 12px; border: 1px solid var(--border); border-radius: 12px; background: var(--surface-alt);">
                  <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
                    <span style="font-size: 13px; font-weight: 700;">Flashcards đến hạn</span>
                    <span class="status-pill ${fcStats.due > 0 ? 'pill-amber' : 'pill-green'}">${fcStats.due} thẻ</span>
                  </div>
                  <div style="font-size: 12px; color: var(--text-muted); margin-top: 4px;">Đã học ${fcStats.learned}/${fcStats.total} thẻ.</div>
                  <button type="button" id="home-open-due-fc" class="btn btn-outline btn-sm" style="margin-top: 8px; width: 100%;">
                    ${fcStats.due > 0 ? 'Ôn thẻ đến hạn →' : 'Mở Flashcards →'}
                  </button>
                </div>`
              : ''
          }

          <div style="padding: 12px; border: 1px solid var(--border); border-radius: 12px; background: var(--surface-alt);">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
              <span style="font-size: 13px; font-weight: 700;">Sổ câu sai cần ôn</span>
              <span class="status-pill ${stats.needsReviewCount > 0 ? 'pill-red' : 'pill-green'}">${stats.needsReviewCount} câu</span>
            </div>
            <div style="font-size: 12px; color: var(--text-muted); margin-top: 4px;">${stats.fixedCount} câu đã sửa • ${stats.starredCount} đánh sao.</div>
            <button type="button" id="home-open-mistakes" class="btn btn-outline btn-sm" style="margin-top: 8px; width: 100%;">
              Mở Sổ câu sai →
            </button>
          </div>
        </section>
      </aside>
    </div>
  `;

  const query = root.querySelector('#library-query');
  const only = root.querySelector('#notes-only');
  const results = root.querySelector('#library-results');
  let entries;
  const normalize = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('đ','d');
  function search() {
    const term = normalize(query.value.trim());
    results.replaceChildren();
    if (!term && !only.checked) return;
    if (!entries) {
      entries = [];
      const sources = new Map([...searchBundles,bBundle].map(b => [b.scopeKey,b]));
      for (const b of sources.values()) {
        const key = b.scopeKey;
        const prefix = b.subjectCode + ' · ' + b.moduleCode;
        const notes = progressByScope[key]?.questionNotes || {};
        for (const lesson of b.lessons || []) {
          entries.push({ key, type:'Bài học', prefix, title:lesson.title || lesson.topic, topic:lesson.topic,
            index:normalize([prefix,lesson.title,lesson.topic,lesson.summary,JSON.stringify(lesson.rules)].join(' ')) });
        }
        for (const q of b.bankQuestions || b.allQuestions || []) {
          const note = notes[q.id]?.text || '';
          if (key==='MAD101::ALL' && !note) continue;
          entries.push({key, type:'Câu hỏi', prefix, title:q.question, id:q.id, note,
            index:normalize([prefix,q.topic,q.question,note].join(' '))});
        }
      }
    }
    const found = entries.filter(row => (!only.checked || row.note) && row.index.includes(term));
    const info = document.createElement('p');
    info.textContent = found.length ? found.length + ' kết quả' : 'Chưa có kết quả phù hợp.';
    results.append(info);
    let cursor = 0;
    const more = document.createElement('button');
    more.type = 'button';
    more.className = 'btn btn-sm btn-outline';
    more.textContent = 'Xem thêm';
    function appendPage() {
      more.remove();
      for (const row of found.slice(cursor,cursor+12)) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn btn-outline';
        btn.style.cssText = 'display:block;white-space:normal;text-align:left;width:100%;margin:6px 0;overflow-wrap:anywhere';
        btn.textContent = row.prefix + ' · ' + row.type + ' · ' + row.title + (row.note ? ' — ' + row.note : '');
        btn.onclick = () => row.topic ? actions.openLesson(row.topic,{scopeKey:row.key}) :
          actions.restartSameBankQuestions([row.id],{countRaw:'1',unlimitedTime:true},'practice',row.key);
        results.append(btn);
      }
      cursor += 12;
      if (cursor < found.length) results.append(more);
    }
    more.onclick = appendPage;
    appendPage();
  }
  query.addEventListener('input',search);
  only.addEventListener('change',search);

  root.querySelector('#home-primary-action-btn')?.addEventListener('click', () => {
    if (onPrimary) onPrimary();
  });
  root.querySelector('#home-discard-draft-btn')?.addEventListener('click', () => {
    actions.discardActiveSession();
  });
  root.querySelector('#go-history')?.addEventListener('click', () => {
    const section = root.querySelector('#attempt-history');
    section.focus();
    section.scrollIntoView({block:'center'});
  });
  root.querySelectorAll('[data-attempt]').forEach(btn=>btn.addEventListener('click',()=>{
    const {scope,kind,index} = attempts[Number(btn.dataset.attempt)];
    actions.openSavedAttempt(scope,kind,index);
  }));
  root.querySelector('#home-open-latest-exam')?.addEventListener('click', () => actions.openExamHistory(0));
  root.querySelector('#home-start-std-exam')?.addEventListener('click', e => actions.startExam(e.currentTarget.dataset.mode));
  root.querySelector('#home-start-practice-fallback')?.addEventListener('click', () => actions.startPractice({ topics: [], count: Math.min(10, bundle.allQuestions.length) }));
  root.querySelector('#home-open-planner')?.addEventListener('click', () => actions.navigate('planner'));
  root.querySelector('#home-open-due-fc')?.addEventListener('click', () => actions.openDueFlashcards());
  root.querySelector('#home-open-mistakes')?.addEventListener('click', () => actions.openMistakesNeedsReview());

  root.querySelectorAll('.home-task-cb').forEach(cb => {
    cb.addEventListener('change', () => actions.toggleDailyTask(todayIso, cb.dataset.taskId));
  });
  root.querySelectorAll('.home-learn-btn').forEach(btn => {
    btn.addEventListener('click', () => actions.openLesson(btn.dataset.topic));
  });
  root.querySelectorAll('.home-prac-btn').forEach(btn => {
    btn.addEventListener('click', () => actions.startTopicPractice(btn.dataset.topic));
  });
  root.querySelectorAll('.bank-scope-btn').forEach(btn => {
    btn.addEventListener('click', () => actions.setBankScope(btn.dataset.bankScope));
  });

  const syncBankInputsLive = () => {
    const countRaw = root.querySelector('#bank-count-input')?.value ?? '';
    const minutesRaw = root.querySelector('#bank-minutes-input')?.value ?? '';
    const unlimitedTime = Boolean(root.querySelector('#bank-unlimited-cb')?.checked);
    actions.updateBankGenerator({ countRaw, minutesRaw, unlimitedTime }, { silent: true });
    const summaryEl = root.querySelector('#bank-live-summary');
    if (summaryEl) summaryEl.textContent = buildSummaryText(countRaw, minutesRaw, unlimitedTime);
    const previewBox = root.querySelector('#bank-graded-preview');
    if (previewBox) previewBox.innerHTML = buildGradedPreviewHtml(countRaw);
    const valBox = root.querySelector('#bank-validation-box');
    if (valBox) {
      valBox.innerHTML = buildValidationHtml(countRaw, null);
      valBox.querySelector('#bank-err-use-all')?.addEventListener('click', () => actions.useAllAvailableBankCount(availableCount));
      valBox.querySelector('#bank-err-reset-filters')?.addEventListener('click', () => actions.resetBankFilters());
    }
  };

  root.querySelector('#bank-count-input')?.addEventListener('input', syncBankInputsLive);
  root.querySelector('#bank-minutes-input')?.addEventListener('input', syncBankInputsLive);
  root.querySelector('#bank-count-input')?.addEventListener('change', e => {
    actions.updateBankGenerator({ countRaw: e.target.value });
  });
  root.querySelector('#bank-minutes-input')?.addEventListener('change', e => {
    actions.updateBankGenerator({ minutesRaw: e.target.value });
  });
  root.querySelector('#bank-unlimited-cb')?.addEventListener('change', e => {
    actions.updateBankGenerator({ unlimitedTime: Boolean(e.target.checked) });
  });
  root.querySelectorAll('[data-quick-count]').forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.quickCount === 'all' ? String(availableCount) : btn.dataset.quickCount;
      actions.updateBankGenerator({ countRaw: val });
    });
  });
  root.querySelector('#bank-shuf-q')?.addEventListener('change', e => {
    actions.updateBankGenerator({ shuffleQuestions: Boolean(e.target.checked) });
  });
  root.querySelector('#bank-shuf-opt')?.addEventListener('change', e => {
    actions.updateBankGenerator({ shuffleOptions: Boolean(e.target.checked) });
  });
  root.querySelector('#bank-toggle-advanced')?.addEventListener('click', () => {
    actions.updateBankGenerator({ advancedOpen: !bCfg.advancedOpen });
  });
  root.querySelector('#bank-balance')?.addEventListener('change', e => {
    actions.updateBankGenerator({ filters: { balanceTopics: e.target.checked } });
  });
  for (const [id,key] of [['bank-progressive','progressive'],['bank-notes','notebookOnly']]) {
    root.querySelector('#'+id)?.addEventListener('change',e=>actions.updateBankGenerator({filters:{[key]:e.target.checked}}));
  }
  root.querySelector('#bank-f-review')?.addEventListener('change', e => {
    actions.updateBankGenerator({ filters: { prioritizeReview: e.target.checked } });
  });
  root.querySelector('#bank-f-unseen')?.addEventListener('change', e => {
    actions.updateBankGenerator({ filters: { onlyUnseen: e.target.checked, onlyWrong: false } });
  });
  root.querySelector('#bank-f-wrong')?.addEventListener('change', e => {
    actions.updateBankGenerator({ filters: { onlyWrong: e.target.checked, onlyUnseen: false } });
  });
  root.querySelector('#bank-f-starred')?.addEventListener('change', e => {
    actions.updateBankGenerator({ filters: { onlyStarred: Boolean(e.target.checked) } });
  });
  root.querySelector('#bank-f-origin')?.addEventListener('change', e => {
    actions.updateBankGenerator({ filters: { originFilter: e.target.value } });
  });
  root.querySelectorAll('.bank-ch-cb').forEach(cb => {
    cb.addEventListener('change', () => {
      const chapters = [...root.querySelectorAll('.bank-ch-cb:checked')].map(x => Number(x.value));
      actions.updateBankGenerator({ filters: { chapters } });
    });
  });
  root.querySelectorAll('.bank-topic-cb').forEach(cb => {
    cb.addEventListener('change', () => {
      const topics = [...root.querySelectorAll('.bank-topic-cb:checked')].map(x => x.value);
      actions.updateBankGenerator({ filters: { topics } });
    });
  });
  root.querySelector('#bank-reset-filters')?.addEventListener('click', () => actions.resetBankFilters());
  root.querySelector('#bank-err-reset-filters')?.addEventListener('click', () => actions.resetBankFilters());
  root.querySelector('#bank-err-use-all')?.addEventListener('click', () => actions.useAllAvailableBankCount(availableCount));
  root.querySelector('#bank-start-practice')?.addEventListener('click', () => actions.startBankSession('practice'));
  root.querySelector('#bank-start-exam')?.addEventListener('click', () => actions.startBankSession('exam'));
  root.querySelector('#home-switch-mad-module')?.addEventListener('click', () => {
    actions.selectSubjectModule('MAD101', bundle.moduleId === 'FE' ? 'PT3' : 'FE', 'home');
  });

  renderMathIn(root);
}
