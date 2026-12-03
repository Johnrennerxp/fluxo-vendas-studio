/* ==========================================================================
   FluxoVendas Studio — Exportador Alta Resolução (PNG 3x HD, PDF e SVG)
   ========================================================================== */
window.FluxoStudio = window.FluxoStudio || {};

(function (FS) {
  function escapeXml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function sanitizeFilename(name) {
    return (name || 'quadro')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'quadro';
  }

  function wrapLines(text, maxChars) {
    const out = [];
    String(text || '').split('\n').forEach(paragraph => {
      if (!paragraph.trim()) {
        out.push('');
        return;
      }
      const words = paragraph.split(/\s+/);
      let line = '';
      words.forEach(w => {
        if (!line) {
          line = w;
        } else if ((line + ' ' + w).length <= maxChars) {
          line += ' ' + w;
        } else {
          out.push(line);
          line = w;
        }
      });
      if (line) out.push(line);
    });
    return out;
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // =========================================================================
  // 1. GERADOR DE SVG COMPLETO DO FLUXOGRAMA
  // =========================================================================
  function buildFlowchartSvg(fc, getEdgePathFn) {
    if (!fc || !fc.nodes || !fc.nodes.length) return null;

    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    fc.nodes.forEach(n => {
      minX = Math.min(minX, n.x - 60);
      minY = Math.min(minY, n.y - 68);
      maxX = Math.max(maxX, n.x + n.w + 60);
      maxY = Math.max(maxY, n.y + n.h + 110);
    });
    (fc.annotations || []).forEach(a => {
      minX = Math.min(minX, a.x - 20);
      maxX = Math.max(maxX, a.x + a.w + 20);
      maxY = Math.max(maxY, a.y + 40);
    });
    // Account for outer-loop edges
    fc.edges.forEach(e => {
      if (e.routing === 'outer-loop') maxY = Math.max(maxY, 1285);
    });

    const padTop = 54;
    const width = Math.ceil(maxX - minX);
    const height = Math.ceil(maxY - minY + padTop);
    const ox = -minX;
    const oy = -minY + padTop;

    const parts = [
      `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`,
      `<defs>`,
      `<pattern id="dotGrid" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="rgba(255,255,255,0.06)"/></pattern>`,
      `<marker id="arrExport" markerWidth="9" markerHeight="7" refX="8" refY="3.5" orient="auto"><polygon points="0 0, 9 3.5, 0 7" fill="#94a3b8"/></marker>`,
      `</defs>`,
      `<rect width="100%" height="100%" fill="#1b242f"/>`,
      `<rect width="100%" height="100%" fill="url(#dotGrid)"/>`,
      `<text x="32" y="36" fill="#cbd5e1" font-size="18" font-weight="700" font-family="Inter, Segoe UI, Arial, sans-serif">${escapeXml(fc.name || 'Fluxograma')}</text>`,
      `<g transform="translate(${ox},${oy})">`
    ];

    // Edges
    fc.edges.forEach(edge => {
      const g = getEdgePathFn(fc, edge);
      if (!g) return;
      const dash = edge.dashed !== false ? '7 6' : 'none';
      parts.push(`<path d="${g.d}" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="${dash}" marker-end="url(#arrExport)"/>`);
      if (edge.label) {
        const bw = Math.max(42, edge.label.length * 7.2 + 16);
        parts.push(`<rect x="${g.lx - bw / 2}" y="${g.ly - 11}" width="${bw}" height="22" rx="5" fill="#1b242f" stroke="rgba(148,163,184,0.3)" stroke-width="1"/>`);
        parts.push(`<text x="${g.lx}" y="${g.ly + 4}" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="700" font-family="Inter, Segoe UI, Arial, sans-serif">${escapeXml(edge.label)}</text>`);
      }
    });

    // Annotations
    (fc.annotations || []).forEach(ann => {
      if (ann.style === 'split') {
        parts.push(`<line x1="${ann.x}" y1="${ann.y}" x2="${ann.x + ann.w}" y2="${ann.y}" stroke="rgba(148,163,184,0.4)" stroke-width="1.2" stroke-dasharray="5 4"/>`);
        parts.push(`<text x="${ann.x}" y="${ann.y + 16}" fill="#60a5fa" font-size="11" font-weight="700" font-family="Inter, Segoe UI, Arial, sans-serif">${escapeXml(ann.leftText)}</text>`);
        parts.push(`<text x="${ann.x + ann.w}" y="${ann.y + 16}" text-anchor="end" fill="#94a3b8" font-size="11" font-style="italic" font-family="Inter, Segoe UI, Arial, sans-serif">${escapeXml(ann.rightText)}</text>`);
      } else {
        parts.push(`<line x1="${ann.x}" y1="${ann.y}" x2="${ann.x + ann.w}" y2="${ann.y}" stroke="rgba(148,163,184,0.3)" stroke-width="1"/>`);
        parts.push(`<text x="${ann.x + ann.w / 2}" y="${ann.y + 16}" text-anchor="middle" fill="#cbd5e1" font-size="11" font-weight="600" font-family="Inter, Segoe UI, Arial, sans-serif">${escapeXml(ann.leftText)}</text>`);
      }
    });

    // Nodes
    fc.nodes.forEach(n => {
      const cx = n.x + n.w / 2;
      const cy = n.y + n.h / 2;

      if (n.topIcon) {
        parts.push(`<text x="${cx}" y="${n.y - 16}" text-anchor="middle" font-size="19" font-family="Segoe UI Emoji, Apple Color Emoji, sans-serif">${n.topIcon}</text>`);
      }
      if (n.topBadge) {
        parts.push(`<text x="${n.x + n.w}" y="${n.y - 7}" text-anchor="end" fill="#93c5fd" font-size="10" font-weight="700" font-family="Inter, Segoe UI, Arial, sans-serif">${escapeXml(n.topBadge)}</text>`);
      }

      if (n.shape === 'parallelogram') {
        const skew = Math.round(n.h * 0.25);
        const pts = `${n.x + skew},${n.y} ${n.x + n.w},${n.y} ${n.x + n.w - skew},${n.y + n.h} ${n.x},${n.y + n.h}`;
        parts.push(`<polygon points="${pts}" fill="${n.bg}" stroke="${n.border}" stroke-width="1.8"/>`);
      } else if (n.shape === 'diamond') {
        const half = Math.max(n.w, n.h) * 0.56;
        const pts = `${cx},${cy - half} ${cx + half},${cy} ${cx},${cy + half} ${cx - half},${cy}`;
        parts.push(`<polygon points="${pts}" fill="${n.bg}" stroke="${n.border}" stroke-width="1.8"/>`);
      } else if (n.shape === 'note') {
        parts.push(`<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="10" fill="${n.bg}" stroke="${n.border}" stroke-width="1.6" stroke-dasharray="6 4"/>`);
      } else {
        const rx = n.shape === 'pill' ? n.h / 2 : 6;
        parts.push(`<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${rx}" fill="${n.bg}" stroke="${n.border}" stroke-width="1.8"/>`);
      }

      // Text inside node
      if (n.shape === 'note') {
        const lines = wrapLines(n.title, Math.floor((n.w - 28) / 6.3));
        lines.forEach((ln, idx) => {
          parts.push(`<text x="${n.x + 14}" y="${n.y + 22 + idx * 15}" fill="#cbd5e1" font-size="11" font-family="Inter, Segoe UI, Arial, sans-serif">${escapeXml(ln)}</text>`);
        });
      } else {
        const maxC = n.shape === 'diamond' ? 8 : Math.max(10, Math.floor((n.w - 22) / 7.2));
        const lines = wrapLines(n.title, maxC);
        const startY = cy - ((lines.length - 1) * 15) / 2 + 4;
        lines.forEach((ln, idx) => {
          parts.push(`<text x="${cx}" y="${startY + idx * 15}" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700" font-family="Inter, Segoe UI, Arial, sans-serif">${escapeXml(ln)}</text>`);
        });
      }

      if (n.bottomIcon) {
        parts.push(`<text x="${cx}" y="${n.y + n.h + 10}" text-anchor="middle" font-size="16" font-family="Segoe UI Emoji, Apple Color Emoji, sans-serif">${n.bottomIcon}</text>`);
      }
      if (n.bottomSub) {
        parts.push(`<text x="${cx}" y="${n.y + n.h + 17}" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="Inter, Segoe UI, Arial, sans-serif">${escapeXml(n.bottomSub)}</text>`);
      }
      if (n.dangerTag) {
        parts.push(`<rect x="${cx - 48}" y="${n.y + n.h + 8}" width="96" height="18" rx="4" fill="rgba(225,29,72,0.22)" stroke="rgba(244,63,94,0.65)" stroke-width="1"/>`);
        parts.push(`<text x="${cx}" y="${n.y + n.h + 20}" text-anchor="middle" fill="#fda4af" font-size="9.5" font-weight="700" font-family="Inter, Segoe UI, Arial, sans-serif">${escapeXml(n.dangerTag)}</text>`);
      }
    });

    parts.push('</g></svg>');
    return { svg: parts.join(''), width, height, bg: '#1b242f' };
  }

  // =========================================================================
  // 2. GERADOR DE SVG COMPLETO DO MAPA MENTAL
  // =========================================================================
  function buildMindmapSvg(mm, layout) {
    if (!mm || !layout || !layout.nodes.length) return null;

    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    layout.nodes.forEach(item => {
      minX = Math.min(minX, item.x - 30);
      minY = Math.min(minY, item.y - item.h / 2 - 30);
      maxX = Math.max(maxX, item.x + item.w + 50);
      maxY = Math.max(maxY, item.y + item.h / 2 + 35);
    });

    const padTop = 48;
    const width = Math.ceil(maxX - minX);
    const height = Math.ceil(maxY - minY + padTop);
    const ox = -minX;
    const oy = -minY + padTop;

    const parts = [
      `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`,
      `<defs><pattern id="mmGrid" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="rgba(255,255,255,0.04)"/></pattern></defs>`,
      `<rect width="100%" height="100%" fill="#0d131b"/>`,
      `<rect width="100%" height="100%" fill="url(#mmGrid)"/>`,
      `<text x="28" y="32" fill="#94a3b8" font-size="16" font-weight="700" font-family="Inter, Segoe UI, Arial, sans-serif">${escapeXml(mm.name || 'Mapa Mental')}</text>`,
      `<g transform="translate(${ox},${oy})">`
    ];

    // Smooth Bezier Curves
    layout.edges.forEach(ed => {
      const sx = ed.from.x + ed.from.w + 2;
      const sy = ed.from.y;
      const tx = ed.to.x;
      const ty = ed.to.y;
      const dx = Math.max(24, (tx - sx) * 0.55);
      parts.push(`<path d="M ${sx} ${sy} C ${sx + dx} ${sy}, ${tx - dx} ${ty}, ${tx} ${ty}" fill="none" stroke="${ed.color}" stroke-width="${ed.from.depth === 0 ? 2.4 : 1.8}" stroke-opacity="0.9"/>`);
    });

    // Nodes with multiline wrapping & highlights
    layout.nodes.forEach(item => {
      const n = item.node;
      const top = item.y - item.h / 2;

      if (item.depth === 0) {
        parts.push(`<rect x="${item.x}" y="${top}" width="${item.w}" height="${item.h}" rx="10" fill="#1f2937" stroke="#475569" stroke-width="1.8"/>`);
      } else if (n.highlight) {
        parts.push(`<rect x="${item.x + 2}" y="${top + 2}" width="${Math.max(40, item.w - 10)}" height="${item.h - 4}" rx="5" fill="rgba(250,204,21,0.18)"/>`);
      }

      const fontSize = item.depth === 0 ? 16 : (item.depth === 1 ? 13.5 : 12.2);
      const fontWeight = item.depth <= 1 ? '700' : '500';
      const fill = n.highlight ? '#fef08a' : (item.depth === 0 ? '#ffffff' : '#e2e8f0');
      const maxChars = item.depth === 0 ? 22 : (item.depth === 1 ? 30 : 52);
      const lines = wrapLines(n.text, maxChars);
      const lineH = item.depth === 0 ? 21 : 17.5;
      const textX = item.depth === 0 ? item.x + item.w / 2 : item.x + 10;
      const anchor = item.depth === 0 ? 'middle' : 'start';
      const totalTextH = lines.length * lineH + (n.subtitle ? 20 : 0);
      const startY = item.y - totalTextH / 2 + fontSize;

      lines.forEach((ln, idx) => {
        parts.push(`<text x="${textX}" y="${startY + idx * lineH}" text-anchor="${anchor}" fill="${fill}" font-size="${fontSize}" font-weight="${fontWeight}" font-family="Inter, Segoe UI, Arial, sans-serif">${escapeXml(ln)}</text>`);
      });

      if (n.subtitle) {
        const subY = startY + lines.length * lineH + 4;
        const subW = Math.max(80, n.subtitle.length * 6.6 + 14);
        parts.push(`<rect x="${item.x + 10}" y="${subY - 12}" width="${subW}" height="18" rx="4" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>`);
        parts.push(`<text x="${item.x + 17}" y="${subY}" fill="#94a3b8" font-size="10.5" font-family="Consolas, monospace">${escapeXml(n.subtitle)}</text>`);
      }

      // Collapsed count indicator
      if (n.collapsed && n.children && n.children.length) {
        const bx = item.x + item.w - 8;
        parts.push(`<circle cx="${bx}" cy="${item.y}" r="9" fill="#141c26" stroke="${item.color}" stroke-width="1.5"/>`);
        parts.push(`<text x="${bx}" y="${item.y + 3.5}" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="700" font-family="Inter, sans-serif">${n.children.length}</text>`);
      }
    });

    parts.push('</g></svg>');
    return { svg: parts.join(''), width, height, bg: '#0d131b' };
  }

  // =========================================================================
  // 3. RASTERIZAÇÃO ALTA RESOLUÇÃO (ATÉ 4x / ~384 DPI SEM PERDA)
  // =========================================================================
  function svgToHighResCanvas(svgObj, preferredScale = 4) {
    return new Promise((resolve, reject) => {
      const maxDim = 12000;
      const maxArea = 95000000; // ~95 MP safe limit across Chrome/Edge/Firefox
      const areaScale = Math.sqrt(maxArea / (svgObj.width * svgObj.height));
      const dimScale = Math.min(maxDim / svgObj.width, maxDim / svgObj.height);
      const finalScale = Math.max(2, Math.min(preferredScale, dimScale, areaScale));

      const canvas = document.createElement('canvas');
      canvas.width = Math.round(svgObj.width * finalScale);
      canvas.height = Math.round(svgObj.height * finalScale);
      const ctx = canvas.getContext('2d');

      const svgBlob = new Blob([svgObj.svg], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);
      const img = new Image();

      img.onload = () => {
        ctx.fillStyle = svgObj.bg || '#1b242f';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        resolve({ canvas, scale: finalScale });
      };
      img.onerror = err => {
        URL.revokeObjectURL(url);
        reject(err);
      };
      img.src = url;
    });
  }

  async function downloadBoardSvg(svgObj, filenameBase) {
    if (!svgObj) return;
    const blob = new Blob([svgObj.svg], { type: 'image/svg+xml;charset=utf-8' });
    triggerDownload(blob, sanitizeFilename(filenameBase) + '.svg');
    FS.Store.toast('Vetor SVG baixado!', 'success');
  }

  async function downloadBoardPng(svgObj, filenameBase) {
    if (!svgObj) return;
    FS.Store.toast('Gerando imagem Ultra HD...');
    try {
      const { canvas } = await svgToHighResCanvas(svgObj, 4);
      canvas.toBlob(blob => {
        if (!blob) {
          FS.Store.toast('Erro ao gerar PNG.', 'warning');
          return;
        }
        triggerDownload(blob, sanitizeFilename(filenameBase) + '-hd.png');
        FS.Store.toast(`Imagem HD (${canvas.width}×${canvas.height}px) baixada!`, 'success');
      }, 'image/png', 1.0);
    } catch (err) {
      console.error(err);
      FS.Store.toast('Erro ao gerar imagem HD.', 'warning');
    }
  }

  async function downloadBoardPdf(svgObj, filenameBase) {
    if (!svgObj) return;
    FS.Store.toast('Gerando PDF em folha personalizada (Ultra HD)...');
    try {
      const { canvas } = await svgToHighResCanvas(svgObj, 4);
      const imgData = canvas.toDataURL('image/png', 1.0);

      // Tamanho de folha personalizado EXATAMENTE do tamanho da página/quadro (1px = 0.75pt)
      let pdfW = svgObj.width * 0.75;
      let pdfH = svgObj.height * 0.75;
      const maxPdfPt = 14000; // Limite máximo oficial do formato PDF (200 polegadas)
      if (pdfW > maxPdfPt || pdfH > maxPdfPt) {
        const shrink = Math.min(maxPdfPt / pdfW, maxPdfPt / pdfH);
        pdfW *= shrink;
        pdfH *= shrink;
      }

      if (window.jspdf && window.jspdf.jsPDF) {
        const orientation = pdfW >= pdfH ? 'landscape' : 'portrait';
        const pdf = new window.jspdf.jsPDF({
          orientation,
          unit: 'pt',
          format: [pdfW, pdfH],
          compress: true
        });
        const isDarkMm = svgObj.bg === '#0d131b';
        pdf.setFillColor(isDarkMm ? 13 : 27, isDarkMm ? 19 : 36, isDarkMm ? 27 : 47);
        pdf.rect(0, 0, pdfW, pdfH, 'F');
        // Sem compressão destrutiva para máxima nitidez ao dar zoom no PDF
        pdf.addImage(imgData, 'PNG', 0, 0, pdfW, pdfH);
        pdf.save(sanitizeFilename(filenameBase) + '-hd.pdf');
        const mmW = Math.round(pdfW * 0.3528);
        const mmH = Math.round(pdfH * 0.3528);
        FS.Store.toast(`PDF Ultra HD baixado (${mmW}×${mmH}mm • ${canvas.width}×${canvas.height}px)!`, 'success');
      } else {
        openPrintPdfFallback(
          filenameBase,
          `<img src="${imgData}" style="width:100%;height:auto;display:block;"/>`,
          svgObj.bg,
          `${Math.ceil(pdfW)}pt ${Math.ceil(pdfH)}pt`
        );
      }
    } catch (err) {
      console.error(err);
      FS.Store.toast('Erro ao gerar PDF.', 'warning');
    }
  }

  // =========================================================================
  // 4. EXPORTAR SCRIPTS EM PDF (INDIVIDUAL OU PLAYBOOK COMPLETO)
  // =========================================================================
  function exportScriptsPdf(scriptsList, context, fillVariablesFn, docTitle) {
    if (!scriptsList || !scriptsList.length) return;

    if (window.jspdf && window.jspdf.jsPDF) {
      const pdf = new window.jspdf.jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const pageW = 210;
      const pageH = 297;
      const margin = 16;
      const contentW = pageW - margin * 2;
      let y = 20;

      // Header Banner
      pdf.setFillColor(18, 25, 35);
      pdf.rect(0, 0, pageW, 28, 'F');
      pdf.setTextColor(255, 255, 255);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(15);
      pdf.text(cleanPdfText(docTitle), margin, 14);
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(9);
      pdf.setTextColor(148, 163, 184);
      const subLine = `${context.sua_empresa || 'FluxoVendas Studio'}  |  Nicho: ${context.nicho || 'Geral'}  |  Tom: ${context.tom || 'Consultivo'}`;
      pdf.text(cleanPdfText(subLine), margin, 21);

      y = 38;

      scriptsList.forEach((sc, idx) => {
        const filledBody = cleanPdfText(fillVariablesFn(sc.body, context, false));
        const bodyLines = pdf.splitTextToSize(filledBody, contentW);
        const neededH = 18 + bodyLines.length * 5.2;

        if (idx > 0 && y + Math.min(neededH, 45) > pageH - 18) {
          pdf.addPage();
          y = 20;
        }

        // Script Title
        pdf.setTextColor(15, 23, 42);
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(12);
        const titleLines = pdf.splitTextToSize(cleanPdfText(sc.title), contentW);
        pdf.text(titleLines, margin, y);
        y += titleLines.length * 5.5;

        // Meta line
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(8.5);
        pdf.setTextColor(59, 130, 246);
        pdf.text(cleanPdfText(`Canal: ${sc.channel || 'WhatsApp'}   •   Etapa: ${sc.stageTag || 'Geral'}`), margin, y);
        y += 6;

        // Body text with pagination
        pdf.setTextColor(30, 41, 59);
        pdf.setFontSize(10);
        bodyLines.forEach(line => {
          if (y > pageH - 16) {
            pdf.addPage();
            y = 20;
          }
          pdf.text(line, margin, y);
          y += 5.2;
        });

        // Divider between scripts
        y += 5;
        if (idx < scriptsList.length - 1) {
          if (y > pageH - 18) {
            pdf.addPage();
            y = 20;
          } else {
            pdf.setDrawColor(226, 232, 240);
            pdf.line(margin, y, pageW - margin, y);
            y += 8;
          }
        }
      });

      pdf.save(sanitizeFilename(docTitle) + '.pdf');
      FS.Store.toast('PDF de scripts baixado!', 'success');
    } else {
      const blocks = scriptsList.map(sc => {
        const txt = escapeXml(fillVariablesFn(sc.body, context, false)).replace(/\n/g, '<br/>');
        return `<div style="margin-bottom:24px;padding-bottom:18px;border-bottom:1px solid #e2e8f0;page-break-inside:avoid;">
          <h2 style="margin:0 0 4px;font-size:16px;color:#0f172a;">${escapeXml(sc.title)}</h2>
          <div style="font-size:11px;color:#2563eb;margin-bottom:10px;">${escapeXml(sc.channel)} • ${escapeXml(sc.stageTag || '')}</div>
          <div style="font-size:13px;line-height:1.65;color:#1e293b;">${txt}</div>
        </div>`;
      }).join('');
      openPrintPdfFallback(docTitle, `<div style="padding:28px;font-family:Inter,Arial,sans-serif;">${blocks}</div>`, '#ffffff');
    }
  }

  // =========================================================================
  // 5. EXPORTAR SCRIPTS EM TEXTO (.TXT), WORD (.DOC) E IMAGEM HD (.PNG)
  // =========================================================================
  function exportScriptsTxt(scriptsList, context, fillVariablesFn, docTitle) {
    if (!scriptsList || !scriptsList.length) return;
    const header = [
      docTitle.toUpperCase(),
      `Empresa: ${context.sua_empresa || 'FluxoVendas Studio'} | Nicho: ${context.nicho || 'Geral'} | Tom: ${context.tom || 'Consultivo'}`,
      '='.repeat(68),
      ''
    ].join('\n');

    const body = scriptsList.map((sc, i) => {
      const text = fillVariablesFn(sc.body, context, false);
      return [
        `${scriptsList.length > 1 ? (i + 1) + '. ' : ''}${sc.title}`,
        `Canal: ${sc.channel || 'WhatsApp'} | Etapa: ${sc.stageTag || 'Geral'}`,
        '-'.repeat(48),
        text,
        ''
      ].join('\n');
    }).join('\n');

    const blob = new Blob([header + body], { type: 'text/plain;charset=utf-8' });
    triggerDownload(blob, sanitizeFilename(docTitle) + '.txt');
    FS.Store.toast('Arquivo .txt baixado!', 'success');
  }

  function exportScriptsDoc(scriptsList, context, fillVariablesFn, docTitle) {
    if (!scriptsList || !scriptsList.length) return;
    const sections = scriptsList.map((sc, i) => {
      const htmlBody = escapeXml(fillVariablesFn(sc.body, context, false)).replace(/\n/g, '<br/>');
      return `
        <div style="margin-bottom:22px;padding-bottom:16px;border-bottom:1px solid #cbd5e1;">
          <h2 style="margin:0 0 4px 0;font-size:15pt;color:#0f172a;">${scriptsList.length > 1 ? (i + 1) + '. ' : ''}${escapeXml(sc.title)}</h2>
          <p style="margin:0 0 10px 0;font-size:9.5pt;color:#2563eb;font-weight:bold;">Canal: ${escapeXml(sc.channel || 'WhatsApp')} &bull; Etapa: ${escapeXml(sc.stageTag || 'Geral')}</p>
          <p style="margin:0;font-size:11pt;line-height:1.6;color:#1e293b;">${htmlBody}</p>
        </div>
      `;
    }).join('');

    const docHtml = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="utf-8"/><title>${escapeXml(docTitle)}</title></head>
      <body style="font-family:Calibri, Arial, sans-serif;padding:24px;color:#0f172a;">
        <div style="background:#121923;color:#ffffff;padding:18px 22px;border-radius:8px;margin-bottom:24px;">
          <h1 style="margin:0 0 4px 0;font-size:18pt;">${escapeXml(docTitle)}</h1>
          <p style="margin:0;font-size:10pt;color:#94a3b8;">${escapeXml(context.sua_empresa || 'FluxoVendas Studio')} &bull; Nicho: ${escapeXml(context.nicho || 'Geral')} &bull; Tom: ${escapeXml(context.tom || 'Consultivo')}</p>
        </div>
        ${sections}
      </body>
      </html>
    `;
    const blob = new Blob(['\ufeff' + docHtml], { type: 'application/msword;charset=utf-8' });
    triggerDownload(blob, sanitizeFilename(docTitle) + '.doc');
    FS.Store.toast('Documento Word (.doc) baixado!', 'success');
  }

  async function exportScriptPng(sc, context, fillVariablesFn) {
    if (!sc) return;
    FS.Store.toast('Gerando imagem HD do script...');
    const filledText = fillVariablesFn(sc.body, context, false);
    const width = 960;
    const padX = 52;
    const titleLines = wrapLines(sc.title || 'Script', 44);
    const bodyLines = wrapLines(filledText, 76);

    const headerH = 92 + titleLines.length * 30;
    const bodyH = Math.max(180, bodyLines.length * 26 + 40);
    const footerH = 56;
    const height = headerH + bodyH + footerH;

    const parts = [
      `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`,
      `<rect width="100%" height="100%" fill="#0d131b"/>`,
      `<rect x="24" y="24" width="${width - 48}" height="${height - 48}" rx="18" fill="#141c26" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>`,
      `<rect x="24" y="24" width="${width - 48}" height="8" rx="4" fill="#3b82f6"/>`
    ];

    // Badge
    const metaLabel = `${sc.channel || 'WhatsApp'}  •  ${sc.stageTag || 'Script'}`;
    parts.push(`<text x="${padX}" y="68" fill="#60a5fa" font-size="14" font-weight="700" font-family="Inter, Segoe UI, Arial, sans-serif">${escapeXml(metaLabel.toUpperCase())}</text>`);

    // Title
    titleLines.forEach((ln, idx) => {
      parts.push(`<text x="${padX}" y="${102 + idx * 30}" fill="#ffffff" font-size="24" font-weight="700" font-family="Inter, Segoe UI, Arial, sans-serif">${escapeXml(ln)}</text>`);
    });

    const divY = headerH - 6;
    parts.push(`<line x1="${padX}" y1="${divY}" x2="${width - padX}" y2="${divY}" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>`);

    // Body
    let curY = divY + 34;
    bodyLines.forEach(ln => {
      parts.push(`<text x="${padX}" y="${curY}" fill="#e2e8f0" font-size="16" font-weight="400" font-family="Inter, Segoe UI, Arial, sans-serif">${escapeXml(ln)}</text>`);
      curY += 26;
    });

    // Footer
    const footText = `${context.sua_empresa || 'FluxoVendas Studio'}  •  ${context.nicho || ''}`;
    parts.push(`<text x="${padX}" y="${height - 42}" fill="#64748b" font-size="12.5" font-weight="600" font-family="Inter, Segoe UI, Arial, sans-serif">${escapeXml(footText)}</text>`);
    parts.push('</svg>');

    try {
      const { canvas } = await svgToHighResCanvas({ svg: parts.join(''), width, height, bg: '#0d131b' }, 3);
      canvas.toBlob(blob => {
        if (!blob) {
          FS.Store.toast('Erro ao gerar imagem do script.', 'warning');
          return;
        }
        triggerDownload(blob, sanitizeFilename(sc.title || 'script') + '-hd.png');
        FS.Store.toast(`Imagem HD (${canvas.width}×${canvas.height}px) baixada!`, 'success');
      }, 'image/png', 1.0);
    } catch (err) {
      console.error(err);
      FS.Store.toast('Erro ao gerar imagem do script.', 'warning');
    }
  }

  // Strip emojis unsupported by standard PDF Helvetica font cleanly
  function cleanPdfText(str) {
    return String(str || '')
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
      .replace(/1️⃣/g, '1.')
      .replace(/2️⃣/g, '2.')
      .replace(/3️⃣/g, '3.')
      .replace(/4️⃣/g, '4.')
      .replace(/  +/g, ' ');
  }

  function openPrintPdfFallback(title, innerHtml, bg, pageSize = 'auto') {
    const win = window.open('', '_blank');
    if (!win) {
      FS.Store.toast('Permita pop-ups para gerar PDF offline.', 'warning');
      return;
    }
    win.document.write(`<!DOCTYPE html><html><head><title>${escapeXml(title)}</title>
      <style>@page{size:${pageSize};margin:0;}body{margin:0;background:${bg};-webkit-print-color-adjust:exact;print-color-adjust:exact;}</style>
      </head><body>${innerHtml}<script>window.onload=()=>{window.print();};<\/script></body></html>`);
    win.document.close();
  }

  FS.Exporter = {
    buildFlowchartSvg,
    buildMindmapSvg,
    downloadBoardSvg,
    downloadBoardPng,
    downloadBoardPdf,
    exportScriptsPdf,
    exportScriptsTxt,
    exportScriptsDoc,
    exportScriptPng
  };
})(window.FluxoStudio);
