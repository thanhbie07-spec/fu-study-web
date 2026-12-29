import { mountDijkstraLab } from '../components/dijkstraLab.js';
import { renderMathIn } from '../core/math.js';
import { escapeHtml, renderSafeText } from '../core/sanitize.js';
import { DEFAULT_MAD101_BUNDLE } from '../core/subjectCatalog.js';

export function renderLearnView(root, { progress, selectedTopic, bundle = DEFAULT_MAD101_BUNDLE, actions }) {
  const lessons = bundle.lessons;
  if (lessons.length === 0) {
    root.innerHTML = `<div class="card card-pad" style="text-align:center; color:var(--text-muted);">Học phần <strong>${escapeHtml(bundle.subjectCode)} · ${escapeHtml(bundle.moduleCode)}</strong> chưa có bài học lý thuyết.</div>`;
    return;
  }
  const activeTopic = bundle.lessonsByTopic[selectedTopic] ? selectedTopic : lessons[0].topic;
  const lesson = bundle.lessonsByTopic[activeTopic];
  const isLearned = Boolean(progress.learnedLessons && progress.learnedLessons[lesson.topic]);
  const topicQuestionCount = bundle.allQuestions.filter(q => q.topic === lesson.topic).length;
  const trusted = bundle.trustedHtml;

  const sidebarItems = lessons.map(item => {
    const done = Boolean(progress.learnedLessons && progress.learnedLessons[item.topic]);
    const isActive = item.topic === lesson.topic;
    return `
      <button type="button" class="lesson-item-btn ${isActive ? 'active' : ''}" data-select-topic="${escapeHtml(item.topic)}">
        <span style="flex: 1; line-height: 1.35;">${renderSafeText(item.title, trusted)}</span>
        ${done ? '<span class="status-pill pill-green">✓ Đã học</span>' : '<span class="status-pill pill-slate">Chưa học</span>'}
      </button>
    `;
  }).join('');

  const glossaryRows = (lesson.glossary || [])
    .map(
      g => `
      <tr>
        <td><strong>${renderSafeText(g.en, trusted)}</strong></td>
        <td>${renderSafeText(g.vi, trusted)}</td>
        <td style="color: var(--text-muted);">${renderSafeText(g.note, trusted)}</td>
      </tr>
    `
    )
    .join('');

  const rulesHtml = (lesson.rules || [])
    .map(
      r => `
      <div style="padding: 12px 14px; background: var(--surface-alt); border: 1px solid var(--border); border-radius: 10px;">
        <div style="font-weight: 700; font-size: 14px; color: var(--text); margin-bottom: 4px;">${renderSafeText(r.title, trusted)}</div>
        <div style="font-size: 13.5px; color: var(--text-muted);">${renderSafeText(r.content, trusted)}</div>
      </div>
    `
    )
    .join('');

  const worked = lesson.workedExample || { prompt: '', steps: [], conclusion: '' };
  const stepsHtml = (worked.steps || []).map(s => `<li style="margin-bottom: 4px;">${renderSafeText(s, trusted)}</li>`).join('');
  const commonMistake = lesson.commonMistake || { mistake: '', fix: '' };

  root.innerHTML = `
    <div class="learn-layout">
      <aside class="card card-pad">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px;">
          <h2 style="margin: 0; font-size: 15px; font-weight: 800;">${lessons.length} chuyên đề ${escapeHtml(bundle.subjectCode)}</h2>
          <span class="status-pill pill-blue">${Object.keys(progress.learnedLessons || {}).filter(k => bundle.lessonsByTopic[k]).length}/${lessons.length}</span>
        </div>
        ${lessons.length > 15 ? '<input id="lesson-search" class="input-ctrl" type="search" aria-label="Tìm chuyên đề" placeholder="Tìm tên hoặc số mục…" style="width:100%;margin-bottom:10px">' : ''}
        <div class="lesson-list" style="max-height:48vh;overflow:auto">${sidebarItems}</div>
      </aside>

      <article class="card card-pad lesson-article">
        <div style="display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 12px; padding-bottom: 14px; border-bottom: 1px solid var(--border);">
          <div>
            <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
              ${lesson.pdfPage ? `<span class="status-pill pill-slate">Rosen 7e · PDF tr. ${Number(lesson.pdfPage)}</span>` : ''}
              <span class="status-pill pill-blue">Chương ${lesson.chapter}</span>
              <span class="status-pill pill-slate">${topicQuestionCount} câu trong ngân hàng</span>
              ${isLearned ? '<span class="status-pill pill-green">✓ Đã học</span>' : '<span class="status-pill pill-amber">Chưa xác nhận đã học</span>'}
            </div>
            <h1 style="margin: 8px 0 4px; font-size: 22px; font-weight: 800;">${renderSafeText(lesson.title, trusted)}</h1>
            <p style="margin: 0; font-size: 14px; color: var(--text-muted);">${renderSafeText(lesson.summary, trusted)}</p>
          </div>

          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <button type="button" id="btn-toggle-learned" class="btn ${isLearned ? 'btn-green' : 'btn-outline'} btn-sm">
              ${isLearned ? '✓ Đã học (Bấm để bỏ đánh dấu)' : 'Đánh dấu đã học'}
            </button>
            <button type="button" id="btn-practice-topic" class="btn btn-primary btn-sm">
              Luyện chủ đề này (${topicQuestionCount} câu) →
            </button>
            ${
              bundle.flashcards.length > 0
                ? `<button type="button" id="btn-topic-flashcards" class="btn btn-outline btn-sm">Flashcards chủ đề này</button>`
                : ''
            }
          </div>
        </div>

        ${(() => {
          const sections = [];
          const objectives = (lesson.objectives || []).filter(o => String(o || '').trim());
          if (objectives.length) {
            sections.push({
              title: 'Mục tiêu cần đạt',
              body: `<ul style="margin: 0; padding-left: 20px; font-size: 14px; color: var(--text);">${objectives.map(o => `<li style="margin-bottom: 4px;">${renderSafeText(o, trusted)}</li>`).join('')}</ul>`
            });
          }
          const hasGlossary = (lesson.glossary || []).some(g => g && (String(g.en || '').trim() || String(g.vi || '').trim() || String(g.note || '').trim()));
          if (hasGlossary) {
            sections.push({
              title: 'Thuật ngữ Anh – Việt trọng tâm',
              body: `<div class="table-scroll"><table class="data-table" style="border: 1px solid var(--border);"><thead><tr><th>Thuật ngữ tiếng Anh</th><th>Nghĩa tiếng Việt</th><th>Ghi chú nhanh</th></tr></thead><tbody>${glossaryRows}</tbody></table></div>`
            });
          }
          const hasRules = (lesson.rules || []).some(r => r && (String(r.title || '').trim() || String(r.content || '').trim()));
          if (hasRules) {
            sections.push({
              title: 'Quy tắc &amp; Điều kiện áp dụng',
              body: `<div style="display: flex; flex-direction: column; gap: 10px;">${rulesHtml}</div>`
            });
          }
          const hasWorked = Boolean(String(worked.prompt || '').trim() || stepsHtml || String(worked.conclusion || '').trim());
          if (hasWorked) {
            sections.push({
              title: 'Ví dụ minh họa từng bước',
              body: `<div class="explanation-box">${String(worked.prompt || '').trim() ? `<div style="font-weight: 700; font-size: 14px; margin-bottom: 8px;">${renderSafeText(worked.prompt, trusted)}</div>` : ''}${stepsHtml ? `<ol style="margin: 0; padding-left: 20px; font-size: 13.5px;">${stepsHtml}</ol>` : ''}${String(worked.conclusion || '').trim() ? `<div style="margin-top: 8px; font-size: 13.5px; font-weight: 700;">Kết luận: ${renderSafeText(worked.conclusion, trusted)}</div>` : ''}</div>`
            });
          }
          const hasMistake = Boolean(String(commonMistake.mistake || '').trim() || String(commonMistake.fix || '').trim());
          if (hasMistake) {
            sections.push({
              title: 'Lỗi dễ mắc &amp; Cách tránh',
              body: `<div style="padding: 12px 14px; border-radius: 12px; background: var(--warning-bg); border: 1px solid var(--warning); font-size: 13.5px;">${String(commonMistake.mistake || '').trim() ? `<div style="color: var(--warning); font-weight: 700;">Lỗi hay gặp: ${renderSafeText(commonMistake.mistake, trusted)}</div>` : ''}${String(commonMistake.fix || '').trim() ? `<div style="color: var(--text); margin-top: 4px;"><strong>Cách tránh:</strong> ${renderSafeText(commonMistake.fix, trusted)}</div>` : ''}</div>`
            });
          }
          return sections.map((sec, idx) => `<section style="margin-top: ${idx === 0 ? 16 : 18}px;"><h2 style="font-size: 15px; font-weight: 800; margin: 0 0 8px;">${idx + 1}. ${sec.title}</h2>${sec.body}</section>`).join('');
        })()}

        ${lesson.hasDijkstraLab && bundle.hasAlgorithmLab ? '<div id="dijkstra-lab-mount"></div>' : ''}
      </article>
    </div>
  `;

  const list = root.querySelector('.lesson-list');
  const active = list?.querySelector('.active');
  if (active) list.scrollTop = active.offsetTop - list.offsetTop;
  root.querySelector('#lesson-search')?.addEventListener('input', e => {
    const normalize = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d');
    const search = normalize(e.target.value.trim());
    list.querySelectorAll('[data-select-topic]').forEach((btn,i) => {
      const match = normalize(lessons[i].title+' '+btn.dataset.selectTopic).includes(search);
      btn.style.display = match ? '' : 'none';
    });
    list.scrollTop = 0;
  });
  root.querySelectorAll('[data-select-topic]').forEach(btn => {
    btn.addEventListener('click', () => actions.selectTopic(btn.dataset.selectTopic));
  });

  root.querySelector('#btn-toggle-learned')?.addEventListener('click', () => {
    actions.toggleLearned(lesson.topic);
  });

  root.querySelector('#btn-practice-topic')?.addEventListener('click', () => {
    actions.startTopicPractice(lesson.topic);
  });

  root.querySelector('#btn-topic-flashcards')?.addEventListener('click', () => {
    actions.openTopicFlashcards(lesson.topic);
  });

  if (lesson.hasDijkstraLab && bundle.hasAlgorithmLab) {
    mountDijkstraLab(root.querySelector('#dijkstra-lab-mount'));
  }

  renderMathIn(root);
}
