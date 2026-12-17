import { displayExplanation } from './displayExplanation.js';
import { escapeHtml, renderSafeText } from './sanitize.js';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

function buildPrintHead(title) {
  return `
    <meta charset="UTF-8" />
    <title>${escapeHtml(title)}</title>
    <link rel="stylesheet" href="./vendor/katex/katex.min.css" />
    <script defer src="./vendor/katex/katex.min.js"></script>
    <script defer src="./vendor/katex/contrib/auto-render.min.js" onload="if(window.renderMathInElement){renderMathInElement(document.body,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}]});}"></script>
    <style>
      @page { size: A4; margin: 15mm; }
      body { font-family: 'Inter', Arial, sans-serif; color: #0f172a; line-height: 1.5; font-size: 13px; margin: 0; padding: 16px; }
      .print-header { border-bottom: 2px solid #0f172a; padding-bottom: 10px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: flex-end; }
      .print-q { break-inside: avoid; page-break-inside: avoid; margin-bottom: 14px; padding-bottom: 10px; border-bottom: 1px dashed #cbd5e1; }
      .print-opts { margin-top: 6px; display: grid; grid-template-columns: 1fr 1fr; gap: 4px 16px; }
      .print-svg svg { max-width: 340px; max-height: 180px; margin: 8px 0; }
      .ans-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; margin-bottom: 16px; padding: 10px; border: 1px solid #94a3b8; border-radius: 6px; }
      @media print { body { padding: 0; } .no-print { display: none; } }
    </style>
  `;
}

export function buildExamPaperHtml(variant, bundle, template) {
  const trusted = Boolean(bundle?.trustedHtml);
  const getDiagramSvg = bundle?.getDiagramSvg || (() => '');
  const questionsHtml = (variant.questionIds || [])
    .map((qId, idx) => {
      const q = variant.questionSnapshots?.[String(qId)] || bundle.allQuestionsById?.[String(qId)];
      if (!q) return '';
      const svgHtml = q.diagramId ? `<div class="print-svg">${getDiagramSvg(q.diagramId, `print_${variant.code}_${q.id}`)}</div>` : '';
      const optsHtml = (q.options || [])
        .map((opt, oIdx) => `<div><strong>${LETTERS[oIdx]}.</strong> ${renderSafeText(opt, trusted)}</div>`)
        .join('');
      return `
        <div class="print-q">
          <div><strong>Câu ${idx + 1}:</strong> ${renderSafeText(q.question, trusted)}</div>
          ${svgHtml}
          <div class="print-opts">${optsHtml}</div>
        </div>
      `;
    })
    .join('');

  return `<!DOCTYPE html><html lang="vi"><head>${buildPrintHead(`${template?.name || variant.templateName} - Mã đề ${variant.code}`)}</head>
  <body>
    <div class="print-header">
      <div>
        <div style="font-size:11px; text-transform:uppercase; font-weight:700;">FU Study • ${escapeHtml(bundle.subjectCode)} · ${escapeHtml(bundle.moduleCode)}</div>
        <h1 style="margin:2px 0; font-size:18px;">${escapeHtml(template?.name || variant.templateName)}</h1>
      </div>
      <div style="text-align:right;">
        <div style="font-size:16px; font-weight:800;">MÃ ĐỀ: ${escapeHtml(variant.code)}</div>
        <div style="font-size:12px;">Thời gian: ${Number(template?.minutes || 30)} phút • ${variant.questionIds.length} câu</div>
      </div>
    </div>
    ${questionsHtml}
  </body></html>`;
}

export function buildAnswerKeyHtml(variant, bundle, template) {
  const trusted = Boolean(bundle?.trustedHtml);
  const quickGrid = (variant.questionIds || [])
    .map((qId, idx) => {
      const q = variant.questionSnapshots?.[String(qId)] || bundle.allQuestionsById?.[String(qId)];
      const letter = q && Number.isInteger(q.answer) ? LETTERS[q.answer] : '?';
      return `<div><strong>Câu ${idx + 1}:</strong> ${letter}</div>`;
    })
    .join('');

  const detailsHtml = (variant.questionIds || [])
    .map((qId, idx) => {
      const q = variant.questionSnapshots?.[String(qId)] || bundle.allQuestionsById?.[String(qId)];
      if (!q) return '';
      const letter = Number.isInteger(q.answer) ? LETTERS[q.answer] : '?';
      return `
        <div class="print-q">
          <div><strong>Câu ${idx + 1} (Đáp án: ${letter}):</strong> ${renderSafeText(q.question, trusted)}</div>
          <div style="margin-top:4px; color:#334155;"><strong>Giải thích:</strong> ${renderSafeText(displayExplanation(q), trusted)}</div>
          ${q.rosenRef ? `<div style="margin-top:3px; font-size:11.5px; color:#475569;"><strong>Tham chiếu giáo trình:</strong> ${escapeHtml(q.rosenRef)}</div>` : ''}
        </div>
      `;
    })
    .join('');

  return `<!DOCTYPE html><html lang="vi"><head>${buildPrintHead(`Đáp án - ${template?.name || variant.templateName} - Mã đề ${variant.code}`)}</head>
  <body>
    <div class="print-header">
      <div>
        <div style="font-size:11px; text-transform:uppercase; font-weight:700;">ĐÁP ÁN &amp; LỜI GIẢI • ${escapeHtml(bundle.subjectCode)} · ${escapeHtml(bundle.moduleCode)}</div>
        <h1 style="margin:2px 0; font-size:18px;">${escapeHtml(template?.name || variant.templateName)}</h1>
      </div>
      <div style="text-align:right; font-size:16px; font-weight:800;">MÃ ĐỀ: ${escapeHtml(variant.code)}</div>
    </div>
    <div class="ans-grid">${quickGrid}</div>
    ${detailsHtml}
  </body></html>`;
}

export function openPrintDocument(html) {
  if (typeof window === 'undefined') return false;
  const win = window.open('', '_blank', 'width=900,height=700');
  if (!win) return false;
  win.document.open();
  win.document.write(html);
  win.document.close();
  win.focus();
  setTimeout(() => {
    try {
      win.print();
    } catch {
      // ignore print dialog errors in headless environments
    }
  }, 350);
  return true;
}
