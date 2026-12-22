// Pure-JS PDF 1.4 generator (no external dependencies) for downloadable plant reports

const sanitizePdfText = (value) => {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/[^\x20-\x7E]/g, (ch) => {
      if (ch === '°') return ' deg ';
      if (ch === '•') return '-';
      if (ch === '—' || ch === '–') return '-';
      return ' ';
    })
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
};

const wrapText = (text, maxChars = 84) => {
  const paragraphs = String(text || '').split(/\r?\n/);
  const lines = [];
  for (const para of paragraphs) {
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push('');
      continue;
    }
    let current = '';
    for (const word of words) {
      if (!current) {
        current = word;
      } else if (current.length + 1 + word.length <= maxChars) {
        current += ' ' + word;
      } else {
        lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
  }
  return lines;
};

export const buildPdfBlob = ({ title, subtitle, reportId, date, machineName, category, sections = [] }) => {
  const pageLines = [];
  const addLine = (text, opts = {}) => {
    pageLines.push({
      text: sanitizePdfText(text),
      bold: !!opts.bold,
      size: opts.size || 10,
      gap: opts.gap || 15
    });
  };

  addLine('NeuroTwin AI - Smart Manufacturing Platform', { bold: true, size: 15, gap: 22 });
  addLine(title || 'Plant Intelligence Report', { bold: true, size: 13, gap: 18 });
  if (subtitle) {
    addLine(subtitle, { size: 10, gap: 16 });
  }
  addLine('--------------------------------------------------------------------------------', { size: 9, gap: 14 });
  addLine(`Report ID: ${reportId || 'REP-2026'}   |   Date: ${date || new Date().toISOString().split('T')[0]}   |   Category: ${category || 'Executive'}`, { bold: true, size: 9.5, gap: 15 });
  addLine(`Target Scope / Machine: ${machineName || 'All Plant Machines'}`, { bold: true, size: 10, gap: 20 });

  for (const section of sections) {
    if (!section) continue;
    if (section.heading) {
      addLine(section.heading, { bold: true, size: 11, gap: 16 });
    }
    if (Array.isArray(section.rows)) {
      for (const row of section.rows) {
        for (const wrapped of wrapText(row, 86)) {
          addLine(wrapped, { size: 9.5, gap: 14 });
        }
      }
    } else if (section.body) {
      for (const wrapped of wrapText(section.body, 86)) {
        addLine(wrapped, { size: 9.5, gap: 14 });
      }
    }
    addLine('', { size: 9, gap: 8 });
  }

  // Paginate lines (y from 755 down to 55)
  const pages = [];
  let currentCommands = [];
  let y = 755;

  const flushPage = () => {
    if (currentCommands.length > 0) {
      pages.push(currentCommands.join('\n'));
      currentCommands = [];
      y = 755;
    }
  };

  for (const line of pageLines) {
    if (y < 60) {
      flushPage();
    }
    if (line.text) {
      const font = line.bold ? '/F2' : '/F1';
      currentCommands.push(`BT ${font} ${line.size} Tf 48 ${y} Td (${line.text}) Tj ET`);
    }
    y -= line.gap;
  }
  flushPage();

  if (pages.length === 0) {
    pages.push('BT /F1 11 Tf 48 750 Td (NeuroTwin AI Report) Tj ET');
  }

  // Construct PDF objects:
  // 1: Catalog, 2: Pages, 3: Font F1 (Helvetica), 4: Font F2 (Helvetica-Bold)
  // Then for each page i: (5 + 2*i) = Page, (6 + 2*i) = Content stream
  const objects = [];
  const pageObjIds = pages.map((_, idx) => 5 + idx * 2);

  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  objects.push(`2 0 obj\n<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pages.length} >>\nendobj\n`);
  objects.push('3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n');
  objects.push('4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n');

  pages.forEach((streamText, idx) => {
    const pageId = 5 + idx * 2;
    const contentId = 6 + idx * 2;
    objects.push(`${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`);
    objects.push(`${contentId} 0 obj\n<< /Length ${streamText.length} >>\nstream\n${streamText}\nendstream\nendobj\n`);
  });

  const encoder = new TextEncoder();
  const chunks = [];
  const offsets = [0];
  let totalBytes = 0;

  const pushStr = (str) => {
    const bytes = encoder.encode(str);
    chunks.push(bytes);
    totalBytes += bytes.length;
  };

  pushStr('%PDF-1.4\n');
  for (const objStr of objects) {
    offsets.push(totalBytes);
    pushStr(objStr);
  }

  const xrefOffset = totalBytes;
  pushStr(`xref\n0 ${objects.length + 1}\n`);
  pushStr('0000000000 65535 f \n');
  for (let i = 1; i < offsets.length; i++) {
    pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }
  pushStr(`trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);

  return new Blob(chunks, { type: 'application/pdf' });
};

export const downloadPdfReport = (options) => {
  const blob = buildPdfBlob(options);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const safeName = (options.filename || options.reportId || 'neurotwin-report')
    .replace(/[^a-zA-Z0-9._-]+/g, '-');
  a.href = url;
  a.download = safeName.endsWith('.pdf') ? safeName : `${safeName}.pdf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return a.download;
};
