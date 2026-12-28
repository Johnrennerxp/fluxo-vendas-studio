/* ==========================================================================
   FluxoVendas Studio — Exportador Ultra HD (Medição Real, Zero Corte)
   ========================================================================== */
window.FluxoStudio = window.FluxoStudio || {};

(function (FS) {
  // Usa fontes nativas garantidas tanto no canvas.measureText quanto no SVG <img> (sem aspas internas para XML válido)
  const SVG_FONT = 'Segoe UI, Arial, Helvetica, sans-serif';
  const SVG_MONO = 'Consolas, Courier New, monospace';

  let measureCtx = null;
  function getMeasureCtx() {
    if (!measureCtx && typeof document !== 'undefined') {
      const c = document.createElement('canvas');
      measureCtx = c.getContext('2d');
    }
    return measureCtx;
  }

  function measureTextPx(text, fontSize, fontWeight = '400', fontFamily = SVG_FONT) {
    const str = String(text || '');
    const ctx = getMeasureCtx();
    if (ctx) {
      ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
      // Pequena margem de segurança (3%) para diferenças sutis de kerning entre Canvas e SVG
      return ctx.measureText(str).width * 1.03;
    }
    // Fallback em ambiente Node sem DOM
    const factor = fontWeight === '700' || fontWeight === 'bold' ? 0.62 : 0.56;
    return str.length * fontSize * factor;
  }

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

  // Quebra linhas pela LARGURA REAL EM PIXELS (nunca corta palavra no meio nem vaza da borda)
  function wrapByWidth(text, maxWidthPx, fontSize, fontWeight = '400', fontFamily = SVG_FONT) {
    const lines = [];
    let maxLineWidth = 0;

    String(text || '').split('\n').forEach(paragraph => {
      if (!paragraph.trim()) {
        lines.push('');
        return;
      }
      const words = paragraph.trim().split(/\s+/);
      let current = '';

      words.forEach(word => {
        const candidate = current ? current + ' ' + word : word;
        const candW = measureTextPx(candidate, fontSize, fontWeight, fontFamily);

        if (!current) {
          current = word;
        } else if (candW <= maxWidthPx) {
          current = candidate;
        } else {
          lines.push(current);
          maxLineWidth = Math.max(maxLineWidth, measureTextPx(current, fontSize, fontWeight, fontFamily));
          current = word;
        }
      });

      if (current) {
        lines.push(current);
        maxLineWidth = Math.max(maxLineWidth, measureTextPx(current, fontSize, fontWeight, fontFamily));
      }
    });

    return { lines, maxLineWidth };
  }

  // Ajusta automaticamente fontSize e quebra de linhas para caber 100% dentro de uma caixa (w × h)
  function fitTextInBox(text, maxW, maxH, startSize, minSize, fontWeight = '700') {
    for (let size = startSize; size >= minSize; size -= 0.5) {
      const lineH = size * 1.28;
      const { lines, maxLineWidth } = wrapByWidth(text, maxW, size, fontWeight);
      const totalH = lines.length * lineH;
      if (maxLineWidth <= maxW + 1 && totalH <= maxH + 1) {
        return { lines, fontSize: size, lineH, maxLineWidth, totalH };
      }
    }
    const lineH = minSize * 1.25;
    const { lines, maxLineWidth } = wrapByWidth(text, maxW, minSize, fontWeight);
    return { lines, fontSize: minSize, lineH, maxLineWidth, totalH: lines.length * lineH };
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
  // 1. GERADOR DE SVG COMPLETO DO FLUXOGRAMA (AUTO-FIT, ZERO CORTE)
  // =========================================================================
  function buildFlowchartSvg(fc, getEdgePathFn) {
    if (!fc || !fc.nodes || !fc.nodes.length) return null;

    // Pré-calcula layout de texto de cada nó para saber dimensões reais (ex: nota expandida)
    const nodeRenderData = fc.nodes.map(n => {
      const skew = n.shape === 'parallelogram' ? Math.round(n.h * 0.25) : 0;
      let renderH = n.h;
      let textFit = null;

      if (n.shape === 'note') {
        const innerW = Math.max(120, n.w - 30);
        const fontSize = 11.2;
        const lineH = 15.8;
        const wrapped = wrapByWidth(n.title, innerW, fontSize, '400');
        const neededH = wrapped.lines.length * lineH + 30;
        renderH = Math.max(n.h, Math.ceil(neededH));
        textFit = { lines: wrapped.lines, fontSize, lineH };
      } else if (n.shape === 'diamond') {
        textFit = fitTextInBox(n.title, n.w * 0.78, n.h * 0.68, 12, 8.5, '700');
      } else if (n.shape === 'parallelogram') {
        const innerW = Math.max(54, n.w - skew * 2 - 10);
        const innerH = Math.max(24, n.h - 10);
        textFit = fitTextInBox(n.title, innerW, innerH, 11.5, 8.2, '700');
      } else {
        const innerW = Math.max(60, n.w - 22);
        const innerH = Math.max(24, n.h - 12);
        textFit = fitTextInBox(n.title, innerW, innerH, 12, 8.5, '700');
      }

      // Quebra bottomSub em até 2 linhas se for mais largo que o bloco (evita colisão lateral)
      let subLines = [];
      let subMaxW = 0;
      if (n.bottomSub) {
        const subWrap = wrapByWidth(n.bottomSub, Math.max(n.w + 8, 118), 10, '500');
        subLines = subWrap.lines;
        subMaxW = subWrap.maxLineWidth;
      }

      const badgeW = n.topBadge ? measureTextPx(n.topBadge, 10, '700') : 0;

      return { node: n, skew, renderH, textFit, subLines, subMaxW, badgeW };
    });

    // Calcula bounding box EXATO incluindo todos os textos, badges, subtextos e setas
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    nodeRenderData.forEach(item => {
      const n = item.node;
      const cx = n.x + n.w / 2;
      const leftMost = Math.min(n.x, cx - item.subMaxW / 2, n.x + n.w - item.badgeW);
      const rightMost = Math.max(n.x + n.w, cx + item.subMaxW / 2);
      const topMost = n.y - (n.topIcon ? 38 : (n.topBadge ? 24 : 8));
      const extraBottom = item.subLines.length ? (item.subLines.length * 14 + 14) : (n.dangerTag ? 34 : (n.bottomIcon ? 24 : 8));
      const bottomMost = n.y + item.renderH + extraBottom;

      minX = Math.min(minX, leftMost);
      minY = Math.min(minY, topMost);
      maxX = Math.max(maxX, rightMost);
      maxY = Math.max(maxY, bottomMost);
    });

    (fc.annotations || []).forEach(a => {
      minX = Math.min(minX, a.x);
      maxX = Math.max(maxX, a.x + a.w);
      maxY = Math.max(maxY, a.y + 30);
    });

    fc.edges.forEach(e => {
      if (e.routing === 'outer-loop') maxY = Math.max(maxY, 1265);
    });

    const padX = 72;
    const padTop = 76;
    const padBottom = 64;
    const width = Math.ceil(maxX - minX + padX * 2);
    const height = Math.ceil(maxY - minY + padTop + padBottom);
    const ox = -minX + padX;
    const oy = -minY + padTop;

    const parts = [
      `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`,
      `<defs>`,
      `<pattern id="dotGrid" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="rgba(255,255,255,0.06)"/></pattern>`,
      `<marker id="arrExport" markerWidth="9" markerHeight="7" refX="8" refY="3.5" orient="auto"><polygon points="0 0, 9 3.5, 0 7" fill="#94a3b8"/></marker>`,
      `</defs>`,
      `<rect width="100%" height="100%" fill="#1b242f"/>`,
      `<rect width="100%" height="100%" fill="url(#dotGrid)"/>`,
      `<text x="36" y="42" fill="#e2e8f0" font-size="20" font-weight="700" font-family="${SVG_FONT}">${escapeXml(fc.name || 'Fluxograma')}</text>`,
      `<g transform="translate(${ox},${oy})">`
    ];

    // Edges
    fc.edges.forEach(edge => {
      const g = getEdgePathFn(fc, edge);
      if (!g) return;
      const dash = edge.dashed !== false ? '7 6' : 'none';
      parts.push(`<path d="${g.d}" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="${dash}" marker-end="url(#arrExport)"/>`);
      if (edge.label) {
        const textW = measureTextPx(edge.label, 11, '700');
        const bw = Math.max(38, Math.ceil(textW + 18));
        parts.push(`<rect x="${g.lx - bw / 2}" y="${g.ly - 11}" width="${bw}" height="22" rx="5" fill="#1b242f" stroke="rgba(148,163,184,0.35)" stroke-width="1"/>`);
        parts.push(`<text x="${g.lx}" y="${g.ly + 4}" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="700" font-family="${SVG_FONT}">${escapeXml(edge.label)}</text>`);
      }
    });

    // Annotations
    (fc.annotations || []).forEach(ann => {
      if (ann.style === 'split') {
        parts.push(`<line x1="${ann.x}" y1="${ann.y}" x2="${ann.x + ann.w}" y2="${ann.y}" stroke="rgba(148,163,184,0.4)" stroke-width="1.2" stroke-dasharray="5 4"/>`);
        parts.push(`<text x="${ann.x}" y="${ann.y + 16}" fill="#60a5fa" font-size="11" font-weight="700" font-family="${SVG_FONT}">${escapeXml(ann.leftText)}</text>`);
        parts.push(`<text x="${ann.x + ann.w}" y="${ann.y + 16}" text-anchor="end" fill="#94a3b8" font-size="11" font-style="italic" font-family="${SVG_FONT}">${escapeXml(ann.rightText)}</text>`);
      } else {
        parts.push(`<line x1="${ann.x}" y1="${ann.y}" x2="${ann.x + ann.w}" y2="${ann.y}" stroke="rgba(148,163,184,0.3)" stroke-width="1"/>`);
        parts.push(`<text x="${ann.x + ann.w / 2}" y="${ann.y + 16}" text-anchor="middle" fill="#cbd5e1" font-size="11" font-weight="600" font-family="${SVG_FONT}">${escapeXml(ann.leftText)}</text>`);
      }
    });

    // Nodes
    nodeRenderData.forEach(item => {
      const n = item.node;
      const h = item.renderH;
      const cx = n.x + n.w / 2;
      const cy = n.y + h / 2;

      if (n.topIcon) {
        parts.push(`<text x="${cx}" y="${n.y - 20}" text-anchor="middle" font-size="18" font-family="Segoe UI Emoji, Apple Color Emoji, sans-serif">${n.topIcon}</text>`);
      }
      if (n.topBadge) {
        const badgeX = n.topIcon ? cx : (n.x + n.w);
        const badgeAnchor = n.topIcon ? 'middle' : 'end';
        parts.push(`<text x="${badgeX}" y="${n.y - 7}" text-anchor="${badgeAnchor}" fill="#93c5fd" font-size="10" font-weight="700" font-family="${SVG_FONT}">${escapeXml(n.topBadge)}</text>`);
      }

      if (n.shape === 'parallelogram') {
        const s = item.skew;
        const pts = `${n.x + s},${n.y} ${n.x + n.w},${n.y} ${n.x + n.w - s},${n.y + h} ${n.x},${n.y + h}`;
        parts.push(`<polygon points="${pts}" fill="${n.bg}" stroke="${n.border}" stroke-width="1.8"/>`);
      } else if (n.shape === 'diamond') {
        const half = Math.max(n.w, h) * 0.56;
        const pts = `${cx},${cy - half} ${cx + half},${cy} ${cx},${cy + half} ${cx - half},${cy}`;
        parts.push(`<polygon points="${pts}" fill="${n.bg}" stroke="${n.border}" stroke-width="1.8"/>`);
      } else if (n.shape === 'note') {
        parts.push(`<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${h}" rx="10" fill="${n.bg}" stroke="${n.border}" stroke-width="1.6" stroke-dasharray="6 4"/>`);
      } else {
        const rx = n.shape === 'pill' ? h / 2 : 6;
        parts.push(`<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${h}" rx="${rx}" fill="${n.bg}" stroke="${n.border}" stroke-width="1.8"/>`);
      }

      // Render measured text lines inside node
      const tf = item.textFit;
      if (n.shape === 'note') {
        tf.lines.forEach((ln, idx) => {
          parts.push(`<text x="${n.x + 15}" y="${n.y + 23 + idx * tf.lineH}" fill="#cbd5e1" font-size="${tf.fontSize}" font-weight="400" font-family="${SVG_FONT}">${escapeXml(ln)}</text>`);
        });
      } else {
        const startY = cy - ((tf.lines.length - 1) * tf.lineH) / 2 + tf.fontSize * 0.35;
        tf.lines.forEach((ln, idx) => {
          parts.push(`<text x="${cx}" y="${startY + idx * tf.lineH}" text-anchor="middle" fill="#f8fafc" font-size="${tf.fontSize}" font-weight="700" font-family="${SVG_FONT}">${escapeXml(ln)}</text>`);
        });
      }

      if (n.bottomIcon) {
        parts.push(`<text x="${cx}" y="${n.y + h + 5}" text-anchor="middle" font-size="16" font-family="Segoe UI Emoji, Apple Color Emoji, sans-serif">${n.bottomIcon}</text>`);
      }
      if (item.subLines.length) {
        item.subLines.forEach((ln, idx) => {
          parts.push(`<text x="${cx}" y="${n.y + h + 16 + idx * 13}" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="500" font-family="${SVG_FONT}">${escapeXml(ln)}</text>`);
        });
      }
      if (n.dangerTag) {
        const dw = Math.max(96, Math.ceil(measureTextPx(n.dangerTag, 9.5, '700') + 18));
        parts.push(`<rect x="${cx - dw / 2}" y="${n.y + h + 8}" width="${dw}" height="18" rx="4" fill="rgba(225,29,72,0.22)" stroke="rgba(244,63,94,0.65)" stroke-width="1"/>`);
        parts.push(`<text x="${cx}" y="${n.y + h + 20.5}" text-anchor="middle" fill="#fda4af" font-size="9.5" font-weight="700" font-family="${SVG_FONT}">${escapeXml(n.dangerTag)}</text>`);
      }
    });

    parts.push('</g></svg>');
    return { svg: parts.join(''), width, height, bg: '#1b242f' };
  }

  // =========================================================================
  // 2. GERADOR DE SVG DO MAPA MENTAL (LAYOUT AUTÔNOMO MEDIDO EM PIXELS)
  // =========================================================================
  function buildMindmapSvg(mm) {
    if (!mm || !mm.root) return null;

    const gapX = 58;
    const gapY = 16;
    const flatNodes = [];
    const edges = [];

    function measureTree(node, depth, branchColor) {
      const color = depth === 1 ? (node.color || '#3b82f6') : (branchColor || node.color || '#60a5fa');
      const fontSize = depth === 0 ? 16 : (depth === 1 ? 13.5 : 12.2);
      const fontWeight = depth <= 1 ? '700' : '400';
      const lineH = depth === 0 ? 22 : (depth === 1 ? 19 : 18);
      const maxTextW = depth === 0 ? 220 : (depth === 1 ? 230 : 350);

      const wrapped = wrapByWidth(node.text || '', maxTextW, fontSize, fontWeight);
      const subW = node.subtitle ? measureTextPx(node.subtitle, 10.5, '400', SVG_MONO) + 16 : 0;

      const padX = depth === 0 ? 22 : 12;
      const padY = depth === 0 ? 14 : 7;
      const collapsedBadgeExtra = (node.collapsed && node.children && node.children.length) ? 26 : 0;

      const contentW = Math.max(wrapped.maxLineWidth, subW);
      const boxW = Math.ceil(contentW + padX * 2);
      const totalW = boxW + collapsedBadgeExtra;
      const textBlockH = Math.max(1, wrapped.lines.length) * lineH;
      const subBlockH = node.subtitle ? 22 : 0;
      const boxH = Math.ceil(textBlockH + subBlockH + padY * 2);

      const visibleChildren = node.collapsed ? [] : (node.children || []);
      const childItems = visibleChildren.map(c => measureTree(c, depth + 1, color));
      const childrenTotalH = childItems.length
        ? childItems.reduce((acc, c) => acc + c.subtreeH, 0) + gapY * (childItems.length - 1)
        : 0;

      const item = {
        node,
        depth,
        color,
        fontSize,
        fontWeight,
        lineH,
        padX,
        padY,
        lines: wrapped.lines,
        subW,
        boxW,
        totalW,
        h: boxH,
        subtreeH: Math.max(boxH, childrenTotalH),
        childItems
      };
      return item;
    }

    function placeTree(item, x, topY) {
      const cy = topY + item.subtreeH / 2;
      item.x = x;
      item.y = cy;
      flatNodes.push(item);

      if (item.childItems.length) {
        const totalChildrenH = item.childItems.reduce((a, c) => a + c.subtreeH, 0) + gapY * (item.childItems.length - 1);
        let cursorY = cy - totalChildrenH / 2;
        const childX = x + item.totalW + gapX;

        item.childItems.forEach(cl => {
          placeTree(cl, childX, cursorY);
          edges.push({ from: item, to: cl, color: cl.color });
          cursorY += cl.subtreeH + gapY;
        });
      }
    }

    const rootItem = measureTree(mm.root, 0, mm.root.color);
    placeTree(rootItem, 0, 0);

    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    flatNodes.forEach(item => {
      minX = Math.min(minX, item.x);
      minY = Math.min(minY, item.y - item.h / 2);
      maxX = Math.max(maxX, item.x + item.totalW);
      maxY = Math.max(maxY, item.y + item.h / 2);
    });

    const padX = 68;
    const padTop = 76;
    const padBottom = 58;
    const width = Math.ceil(maxX - minX + padX * 2);
    const height = Math.ceil(maxY - minY + padTop + padBottom);
    const ox = -minX + padX;
    const oy = -minY + padTop;

    const parts = [
      `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`,
      `<defs><pattern id="mmGrid" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="rgba(255,255,255,0.04)"/></pattern></defs>`,
      `<rect width="100%" height="100%" fill="#0d131b"/>`,
      `<rect width="100%" height="100%" fill="url(#mmGrid)"/>`,
      `<text x="36" y="40" fill="#cbd5e1" font-size="18" font-weight="700" font-family="${SVG_FONT}">${escapeXml(mm.name || 'Mapa Mental')}</text>`,
      `<g transform="translate(${ox},${oy})">`
    ];

    // Curvas Bezier perfeitas conectando exatamente nas bordas medidas
    edges.forEach(ed => {
      const sx = ed.from.x + ed.from.boxW;
      const sy = ed.from.y;
      const tx = ed.to.x;
      const ty = ed.to.y;
      const dx = Math.max(24, (tx - sx) * 0.55);
      parts.push(`<path d="M ${sx} ${sy} C ${sx + dx} ${sy}, ${tx - dx} ${ty}, ${tx} ${ty}" fill="none" stroke="${ed.color}" stroke-width="${ed.from.depth === 0 ? 2.4 : 1.8}" stroke-opacity="0.92"/>`);
    });

    // Nós com texto 100% medido e sem corte
    flatNodes.forEach(item => {
      const n = item.node;
      const top = item.y - item.h / 2;

      if (item.depth === 0) {
        parts.push(`<rect x="${item.x}" y="${top}" width="${item.boxW}" height="${item.h}" rx="10" fill="#1f2937" stroke="#475569" stroke-width="1.8"/>`);
      } else if (n.highlight) {
        parts.push(`<rect x="${item.x}" y="${top}" width="${item.boxW}" height="${item.h}" rx="6" fill="rgba(250,204,21,0.18)" stroke="rgba(250,204,21,0.32)" stroke-width="1"/>`);
      }

      const fill = n.highlight ? '#fef08a' : (item.depth === 0 ? '#ffffff' : '#e2e8f0');
      const textX = item.depth === 0 ? item.x + item.boxW / 2 : item.x + item.padX;
      const anchor = item.depth === 0 ? 'middle' : 'start';
      const startY = top + item.padY + item.fontSize * 0.88;

      item.lines.forEach((ln, idx) => {
        parts.push(`<text x="${textX}" y="${startY + idx * item.lineH}" text-anchor="${anchor}" fill="${fill}" font-size="${item.fontSize}" font-weight="${item.fontWeight}" font-family="${SVG_FONT}">${escapeXml(ln)}</text>`);
      });

      if (n.subtitle) {
        const subTop = top + item.padY + item.lines.length * item.lineH + 4;
        const subW = Math.ceil(item.subW);
        parts.push(`<rect x="${item.x + item.padX}" y="${subTop}" width="${subW}" height="18" rx="4" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.14)" stroke-width="1"/>`);
        parts.push(`<text x="${item.x + item.padX + 8}" y="${subTop + 12.5}" fill="#94a3b8" font-size="10.5" font-family="${SVG_MONO}">${escapeXml(n.subtitle)}</text>`);
      }

      if (n.collapsed && n.children && n.children.length) {
        const bx = item.x + item.boxW + 13;
        parts.push(`<circle cx="${bx}" cy="${item.y}" r="9" fill="#141c26" stroke="${item.color}" stroke-width="1.5"/>`);
        parts.push(`<text x="${bx}" y="${item.y + 3.5}" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="700" font-family="${SVG_FONT}">${n.children.length}</text>`);
      }
    });

    parts.push('</g></svg>');
    return { svg: parts.join(''), width, height, bg: '#0d131b' };
  }

  // =========================================================================
  // 3. RASTERIZAÇÃO ALTA RESOLUÇÃO RÁPIDA (ATÉ 2.5x / ~240 DPI EM <1s)
  // =========================================================================
  function svgToHighResCanvas(svgObj, preferredScale = 2.5) {
    return new Promise((resolve, reject) => {
      const maxDim = 6400;
      const maxArea = 26000000; // ~26 MP: super nítido e gera em <500ms sem travar a aba
      const areaScale = Math.sqrt(maxArea / (svgObj.width * svgObj.height));
      const dimScale = Math.min(maxDim / svgObj.width, maxDim / svgObj.height);
      const finalScale = Math.max(1.6, Math.min(preferredScale, dimScale, areaScale));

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
    FS.Store.toast('Gerando imagem HD...');
    await new Promise(r => setTimeout(r, 25));
    try {
      const { canvas } = await svgToHighResCanvas(svgObj, 2.5);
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
    FS.Store.toast('Gerando PDF em alta resolução...');
    await new Promise(r => setTimeout(r, 25));
    try {
      const { canvas } = await svgToHighResCanvas(svgObj, 2.5);
      // JPEG 0.96 no PDF embute nativamente em <400ms (100x mais rápido que decodificar PNG 95MP em JS)
      const imgData = canvas.toDataURL('image/jpeg', 0.96);

      let pdfW = svgObj.width * 0.75;
      let pdfH = svgObj.height * 0.75;
      const maxPdfPt = 14000;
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
        pdf.addImage(imgData, 'JPEG', 0, 0, pdfW, pdfH);
        const pdfBlob = pdf.output('blob');
        triggerDownload(pdfBlob, sanitizeFilename(filenameBase) + '-hd.pdf');
        const mmW = Math.round(pdfW * 0.3528);
        const mmH = Math.round(pdfH * 0.3528);
        FS.Store.toast(`PDF HD baixado (${mmW}×${mmH}mm • ${canvas.width}×${canvas.height}px)!`, 'success');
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
  // 4. GERADOR DE PDF EDITORIAL (MONTSERRAT + SVG + CAPA + SUMÁRIO + FLUXO)
  // Paleta editorial: Azul Royal, Azul Marinho, Azul Escuro, Preto, Cinza Fumo, Prata e Branco
  // =========================================================================
  const PDF_FONT = 'Montserrat, "Segoe UI", Arial, sans-serif';
  const PDF_W = 1240; // A4 Portrait @ 150 DPI
  const PDF_H = 1754;

  const PALETTE = {
    black: '#05080F',
    darkBlue: '#091326',
    navy: '#0F1E3D',
    navyMid: '#162A52',
    royal: '#1D4ED8',
    royalBright: '#2563EB',
    smoke: '#334155',
    smokeMid: '#475569',
    smokeLight: '#64748B',
    silver: '#CBD5E1',
    silverLight: '#E2E8F0',
    surface: '#F8FAFC',
    white: '#FFFFFF'
  };

  const SVG_ICONS = {
    whatsapp: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    audio: '<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>',
    video: '<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>',
    meeting: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    flow: '<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="9" y="15" width="6" height="6" rx="1"/><path d="M6 9v3a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9"/><line x1="12" y1="14" x2="12" y2="15"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    check: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>'
  };

  const iconCache = {};
  function loadSvgIcon(name, color = '#1D4ED8') {
    const key = `${name}_${color}`;
    if (iconCache[key]) return Promise.resolve(iconCache[key]);
    const path = SVG_ICONS[name] || SVG_ICONS.whatsapp;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
    return new Promise(resolve => {
      const img = new Image();
      img.onload = () => {
        iconCache[key] = img;
        resolve(img);
      };
      img.onerror = () => resolve(null);
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
  }

  function loadImageSafe(src) {
    if (!src) return Promise.resolve(null);
    return new Promise(resolve => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  // Detecta se a logo enviada é muito escura para garantir contraste elegante na capa escura
  function analyzeLogoLuminance(img) {
    try {
      const c = document.createElement('canvas');
      const w = 48;
      const h = Math.max(1, Math.round((img.height / img.width) * w));
      c.width = w;
      c.height = h;
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      const data = ctx.getImageData(0, 0, w, h).data;
      let sum = 0;
      let count = 0;
      let transparentPixels = 0;
      for (let i = 0; i < data.length; i += 4) {
        const a = data[i + 3];
        if (a < 30) {
          transparentPixels++;
          continue;
        }
        sum += 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
        count++;
      }
      const avgLum = count ? (sum / count) : 255;
      const hasTransparency = transparentPixels > (w * h * 0.08);
      return { avgLum, hasTransparency };
    } catch (e) {
      return { avgLum: 180, hasTransparency: false };
    }
  }

  function channelToIconKey(channel) {
    const c = String(channel || '').toLowerCase();
    if (c.includes('liga')) return 'phone';
    if (c.includes('áudio') || c.includes('audio')) return 'audio';
    if (c.includes('vídeo') || c.includes('video')) return 'video';
    if (c.includes('reuni') || c.includes('call')) return 'meeting';
    if (c.includes('doc') || c.includes('pdf')) return 'doc';
    return 'whatsapp';
  }

  function stageToSectionInfo(sc) {
    const rawKey = sc.stageKey || String(sc.id || '').split('__').pop();
    const st = String(sc.stageTag || '').toLowerCase();
    if (sc.category === 'atendimento' || rawKey.startsWith('sc-at-') || rawKey === 'sc-fechamento' || st.includes('call')) {
      return { key: 'call', title: 'Roteiro de Ligação e Reunião', accent: PALETTE.navy, soft: '#F1F5F9', icon: 'meeting' };
    }
    if (rawKey.startsWith('sc-fu-') || st.includes('follow-up')) {
      return { key: 'followup', title: 'Cadência de Follow-up (Sem Resposta)', accent: PALETTE.smoke, soft: '#F1F5F9', icon: 'clock' };
    }
    if (rawKey === 'sc-noshow' || rawKey.startsWith('sc-rem-') || st.includes('remarca') || st.includes('lembrete')) {
      return { key: 'remarcacao', title: 'Confirmação e Remarcação', accent: PALETTE.navyMid, soft: '#EFF6FF', icon: 'phone' };
    }
    if (rawKey.startsWith('sc-ff-') || rawKey === 'sc-follow-infinito' || st.includes('fechamento') || st.includes('reativa')) {
      return { key: 'fechamento', title: 'Follow de Fechamento e Reativação', accent: PALETTE.royal, soft: '#EFF6FF', icon: 'check' };
    }
    if (sc.category === 'custom') {
      return { key: 'custom', title: 'Scripts Personalizados', accent: PALETTE.smokeMid, soft: '#F8FAFC', icon: 'doc' };
    }
    return { key: 'entrada', title: 'Entrada, Conexão e Qualificação', accent: PALETTE.royal, soft: '#EFF6FF', icon: 'whatsapp' };
  }

  function createA4Canvas() {
    const canvas = document.createElement('canvas');
    canvas.width = PDF_W;
    canvas.height = PDF_H;
    const ctx = canvas.getContext('2d');
    ctx.textBaseline = 'alphabetic';
    return { canvas, ctx };
  }

  function drawRoundRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function wrapCanvasText(ctx, text, maxW, font) {
    ctx.font = font;
    const out = [];
    String(text || '').split('\n').forEach(para => {
      if (!para.trim()) {
        out.push('');
        return;
      }
      const words = para.trim().split(/\s+/);
      let line = '';
      words.forEach(word => {
        const test = line ? line + ' ' + word : word;
        if (ctx.measureText(test).width <= maxW) {
          line = test;
        } else {
          if (line) out.push(line);
          line = word;
        }
      });
      if (line) out.push(line);
    });
    return out;
  }

  function drawArrowLine(ctx, x1, y1, x2, y2, color = '#475569', width = 2) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    const angle = Math.atan2(y2 - y1, x2 - x1);
    const head = 9;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(angle - Math.PI / 6), y2 - head * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - head * Math.cos(angle + Math.PI / 6), y2 - head * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawPageChrome(ctx, opts) {
    const { headerTitle, businessName, logoImg, pageNum, totalPages } = opts;
    ctx.fillStyle = PALETTE.surface;
    ctx.fillRect(0, 0, PDF_W, PDF_H);

    // Cabeçalho editorial limpo
    ctx.fillStyle = PALETTE.white;
    ctx.fillRect(0, 0, PDF_W, 88);
    ctx.fillStyle = PALETTE.silverLight;
    ctx.fillRect(0, 88, PDF_W, 1.5);
    ctx.fillStyle = PALETTE.royal;
    ctx.fillRect(0, 0, PDF_W, 5);

    const mx = 76;
    if (logoImg) {
      const maxH = 38;
      const maxW = 148;
      const r = Math.min(maxW / logoImg.width, maxH / logoImg.height);
      const lw = logoImg.width * r;
      const lh = logoImg.height * r;
      ctx.drawImage(logoImg, mx, 27 + (maxH - lh) / 2, lw, lh);

      ctx.fillStyle = PALETTE.silver;
      ctx.fillRect(mx + lw + 18, 34, 1, 24);
      ctx.font = `600 15.5px ${PDF_FONT}`;
      ctx.fillStyle = PALETTE.smokeMid;
      ctx.fillText(headerTitle, mx + lw + 34, 52);
    } else {
      ctx.font = `700 16.5px ${PDF_FONT}`;
      ctx.fillStyle = PALETTE.navy;
      const bUp = businessName.toUpperCase();
      ctx.fillText(bUp, mx, 52);
      const bw = ctx.measureText(bUp).width;
      ctx.fillStyle = PALETTE.silver;
      ctx.fillRect(mx + bw + 18, 34, 1, 24);
      ctx.font = `600 15.5px ${PDF_FONT}`;
      ctx.fillStyle = PALETTE.smokeMid;
      ctx.fillText(headerTitle, mx + bw + 34, 52);
    }

    // Rodapé fino
    ctx.fillStyle = PALETTE.silverLight;
    ctx.fillRect(mx, PDF_H - 76, PDF_W - mx * 2, 1.2);
    ctx.font = `500 14.5px ${PDF_FONT}`;
    ctx.fillStyle = PALETTE.smokeLight;
    ctx.fillText(businessName, mx, PDF_H - 42);

    const pText = `Página ${pageNum} de ${totalPages}`;
    ctx.font = `700 14.5px ${PDF_FONT}`;
    const pw = ctx.measureText(pText).width;
    ctx.fillStyle = PALETTE.navy;
    ctx.fillText(pText, PDF_W - mx - pw, PDF_H - 42);
  }

  // =========================================================================
  // CAPA EDITORIAL (Paleta exclusiva: Royal, Marinho, Escuro, Preto, Fumo, Prata, Branco)
  // =========================================================================
  function renderCoverPage(opts) {
    const { canvas, ctx } = createA4Canvas();
    const { docTitle, businessName, businessType, attendant, nichesInDoc, scriptsCount, logoImg, logoInfo } = opts;

    // Fundo escuro sofisticado (Preto -> Azul Escuro -> Azul Marinho)
    const grad = ctx.createLinearGradient(0, 0, PDF_W, PDF_H);
    grad.addColorStop(0, PALETTE.black);
    grad.addColorStop(0.55, PALETTE.darkBlue);
    grad.addColorStop(1, PALETTE.navy);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, PDF_W, PDF_H);

    // Elementos gráficos minimalistas em contorno fino (traço 1px em prata/royal)
    ctx.save();
    ctx.strokeStyle = 'rgba(203, 213, 225, 0.14)';
    ctx.lineWidth = 1;
    ctx.strokeRect(46, 46, PDF_W - 92, PDF_H - 92);

    // Linhas geométricas sutis em contorno fino no canto superior direito
    ctx.strokeStyle = 'rgba(29, 78, 216, 0.28)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(PDF_W - 90, 210, 250, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(203, 213, 225, 0.10)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(PDF_W - 90, 210, 320, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Faixa superior fina em Azul Royal
    ctx.fillStyle = PALETTE.royal;
    ctx.fillRect(0, 0, PDF_W, 8);

    const mx = 104;
    const innerW = PDF_W - mx * 2;
    let y = 138;

    // Cabeçalho da marca: COM logo (proporcional e elegante) ou SEM logo (zero ícone, só traço fino)
    if (logoImg) {
      const maxLogoW = 310;
      const maxLogoH = 98;
      const ratio = Math.min(maxLogoW / logoImg.width, maxLogoH / logoImg.height);
      const lw = Math.round(logoImg.width * ratio);
      const lh = Math.round(logoImg.height * ratio);

      // Se a logo for muito escura com fundo transparente, aplica base branca sutil e proporcional para contraste
      const needsLightPlate = logoInfo && logoInfo.hasTransparency && logoInfo.avgLum < 95;
      if (needsLightPlate) {
        const padX = 22;
        const padY = 14;
        drawRoundRect(ctx, mx, y - padY, lw + padX * 2, lh + padY * 2, 10);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
        ctx.fill();
        ctx.drawImage(logoImg, mx + padX, y, lw, lh);
        y += lh + padY + 62;
      } else {
        ctx.drawImage(logoImg, mx, y, lw, lh);
        y += lh + 56;
      }

      // Linha divisória fina em prata
      ctx.fillStyle = 'rgba(203, 213, 225, 0.22)';
      ctx.fillRect(mx, y - 22, innerW, 1);
      y += 28;
    } else {
      // SEM LOGO: zero ícone ao lado do nome, apenas tipografia limpa e linha de contorno fina
      ctx.font = `700 22px ${PDF_FONT}`;
      ctx.fillStyle = PALETTE.white;
      ctx.fillText(businessName.toUpperCase(), mx, y);

      ctx.font = `500 14px ${PDF_FONT}`;
      ctx.fillStyle = PALETTE.silver;
      ctx.fillText(businessType === 'empresa' ? 'EMPRESA' : 'ESCRITÓRIO', mx, y + 28);

      // Traço fino minimalista abaixo da marca
      ctx.fillStyle = 'rgba(203, 213, 225, 0.28)';
      ctx.fillRect(mx, y + 52, innerW, 1);
      y += 126;
    }

    // Título Principal
    const titleLines = wrapCanvasText(ctx, docTitle, innerW, `800 60px ${PDF_FONT}`);
    ctx.font = `800 60px ${PDF_FONT}`;
    ctx.fillStyle = PALETTE.white;
    titleLines.slice(0, 3).forEach(ln => {
      ctx.fillText(ln, mx, y);
      y += 74;
    });

    // Fio de destaque fino em Azul Royal
    y += 10;
    ctx.fillStyle = PALETTE.royalBright;
    ctx.fillRect(mx, y, 96, 4);
    y += 58;

    // Listagem limpa das teses selecionadas (SEM caixinhas arredondadas, SEM descrições longas, uma abaixo da outra)
    const maxList = Math.min(nichesInDoc.length, 10);
    const listTopY = y - 16;
    let listY = y;

    ctx.font = `600 26px ${PDF_FONT}`;
    for (let i = 0; i < maxList; i++) {
      const shortName = nichesInDoc[i].shortLabel || nichesInDoc[i].label;
      ctx.fillStyle = i === 0 ? PALETTE.white : PALETTE.silver;
      const lineTxt = wrapCanvasText(ctx, shortName, innerW - 32, `600 26px ${PDF_FONT}`)[0];
      ctx.fillText(lineTxt, mx + 24, listY);
      listY += 42;
    }
    if (nichesInDoc.length > maxList) {
      ctx.font = `500 20px ${PDF_FONT}`;
      ctx.fillStyle = PALETTE.smokeLight;
      ctx.fillText(`+ ${nichesInDoc.length - maxList} teses adicionais`, mx + 24, listY);
      listY += 36;
    }

    // Fio fino vertical à esquerda da lista de teses
    ctx.fillStyle = PALETTE.royalBright;
    ctx.fillRect(mx, listTopY, 2.5, Math.max(32, listY - listTopY - 14));

    // Bloco de Informações da Capa (Atendente, Empresa/Escritório e Resumo)
    const infoY = PDF_H - 420;
    const infoH = 148;
    ctx.fillStyle = 'rgba(15, 30, 61, 0.55)';
    ctx.fillRect(mx, infoY, innerW, infoH);
    ctx.strokeStyle = 'rgba(203, 213, 225, 0.24)';
    ctx.lineWidth = 1;
    ctx.strokeRect(mx, infoY, innerW, infoH);

    const cols = [
      { label: businessType === 'empresa' ? 'EMPRESA' : 'ESCRITÓRIO', value: businessName },
      { label: 'ATENDENTE', value: attendant || 'Equipe Comercial' },
      { label: 'CONTEÚDO', value: `${scriptsCount} scripts  |  ${nichesInDoc.length} ${nichesInDoc.length === 1 ? 'tese' : 'teses'}` }
    ];
    const colW = (innerW - 64) / 3;
    cols.forEach((col, i) => {
      const cx = mx + 32 + i * colW;
      if (i > 0) {
        ctx.fillStyle = 'rgba(203, 213, 225, 0.16)';
        ctx.fillRect(cx - 16, infoY + 32, 1, infoH - 64);
      }
      ctx.font = `600 12.5px ${PDF_FONT}`;
      ctx.fillStyle = PALETTE.silver;
      ctx.fillText(col.label, cx, infoY + 56);

      ctx.font = `700 20px ${PDF_FONT}`;
      ctx.fillStyle = PALETTE.white;
      const vLn = wrapCanvasText(ctx, col.value, colW - 26, `700 20px ${PDF_FONT}`)[0] || col.value;
      ctx.fillText(vLn, cx, infoY + 94);
    });

    // Subtítulo descritivo movido para a PARTE INFERIOR da capa
    const footLineY = PDF_H - 220;
    ctx.fillStyle = 'rgba(203, 213, 225, 0.22)';
    ctx.fillRect(mx, footLineY, innerW, 1);

    const subText = nichesInDoc.length === 1
      ? `Fluxograma didático e roteiros práticos para ${nichesInDoc[0].shortLabel || nichesInDoc[0].label}, preparados para aplicação imediata por ${businessType === 'empresa' ? 'sua empresa' : 'seu escritório'}.`
      : `Fluxogramas didáticos por tese e roteiros práticos de abordagem, acompanhamento e atendimento preparados para ${businessName}.`;
    const subLines = wrapCanvasText(ctx, subText, innerW, `400 18.5px ${PDF_FONT}`);
    ctx.font = `400 18.5px ${PDF_FONT}`;
    ctx.fillStyle = PALETTE.silver;
    subLines.slice(0, 3).forEach((ln, idx) => {
      ctx.fillText(ln, mx, footLineY + 42 + idx * 30);
    });

    return canvas;
  }

  // =========================================================================
  // SUMÁRIO DIRETO E LIMPO (Sem textos explicativos óbvios)
  // =========================================================================
  function renderTocPage(opts) {
    const { canvas, ctx } = createA4Canvas();
    const { tocItems, businessName, logoImg, totalPages, icons } = opts;

    drawPageChrome(ctx, {
      headerTitle: 'Sumário',
      businessName,
      logoImg,
      pageNum: 2,
      totalPages
    });

    const mx = 76;
    const innerW = PDF_W - mx * 2;
    let y = 166;

    // Título direto do Sumário (sem frases explicativas desnecessárias)
    if (icons.bookRoyal) ctx.drawImage(icons.bookRoyal, mx, y - 34, 38, 38);
    ctx.font = `800 38px ${PDF_FONT}`;
    ctx.fillStyle = PALETTE.navy;
    ctx.fillText('Sumário', mx + 52, y);

    ctx.fillStyle = PALETTE.royal;
    ctx.fillRect(mx, y + 20, 72, 3.5);
    y += 66;

    // Itens do Sumário com hierarquia clara e limpa (escala adaptativa quando há muitas teses)
    const compactToc = tocItems.length > 22;
    const grpH = compactToc ? 46 : 62;
    const subH = compactToc ? 39 : 52;
    const grpFont = compactToc ? 15.5 : 18;
    const subFont = compactToc ? 14 : 16;

    for (let i = 0; i < tocItems.length; i++) {
      const item = tocItems[i];
      const rowH = item.isGroup ? grpH : subH;
      if (y + rowH > PDF_H - 96) break;

      if (item.isGroup) {
        drawRoundRect(ctx, mx, y, innerW, rowH - 7, 10);
        ctx.fillStyle = PALETTE.navy;
        ctx.fill();

        const baseY = y + Math.round((rowH - 7) * 0.62);
        const numStr = String(item.order).padStart(2, '0');
        ctx.font = `800 ${compactToc ? 13.5 : 15}px ${PDF_FONT}`;
        ctx.fillStyle = PALETTE.silver;
        ctx.fillText(numStr, mx + 22, baseY);

        ctx.font = `700 ${grpFont}px ${PDF_FONT}`;
        ctx.fillStyle = PALETTE.white;
        const gLine = wrapCanvasText(ctx, item.title, innerW - 180, `700 ${grpFont}px ${PDF_FONT}`)[0];
        ctx.fillText(gLine, mx + 60, baseY);

        const pgTxt = `Pág. ${String(item.page).padStart(2, '0')}`;
        ctx.font = `700 ${compactToc ? 13 : 14.5}px ${PDF_FONT}`;
        const pgW = ctx.measureText(pgTxt).width;
        ctx.fillStyle = PALETTE.silver;
        ctx.fillText(pgTxt, mx + innerW - pgW - 22, baseY);
      } else {
        drawRoundRect(ctx, mx, y, innerW, rowH - 7, 8);
        ctx.fillStyle = PALETTE.white;
        ctx.fill();
        ctx.strokeStyle = PALETTE.silverLight;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = item.accent || PALETTE.royal;
        ctx.fillRect(mx, y + 7, 4, rowH - 21);

        const baseY = y + Math.round((rowH - 7) * 0.64);
        const titleX = mx + 24;
        ctx.font = `600 ${subFont}px ${PDF_FONT}`;
        ctx.fillStyle = PALETTE.navy;
        const tLine = wrapCanvasText(ctx, item.title, innerW - 160, `600 ${subFont}px ${PDF_FONT}`)[0];
        ctx.fillText(tLine, titleX, baseY);

        const pgLabel = `Pág. ${String(item.page).padStart(2, '0')}`;
        ctx.font = `700 ${compactToc ? 12.5 : 14}px ${PDF_FONT}`;
        const pgW = ctx.measureText(pgLabel).width;
        ctx.fillStyle = PALETTE.smokeMid;
        ctx.fillText(pgLabel, mx + innerW - pgW - 20, baseY);
      }

      y += rowH;
    }

    return canvas;
  }

  // =========================================================================
  // FLUXOGRAMA VISUAL EDITORIAL POR NICHO / TESE
  // =========================================================================
  function renderNicheFlowchartPage(opts) {
    const { canvas, ctx } = createA4Canvas();
    const { niche, businessName, logoImg, pageNum, totalPages, icons } = opts;

    const shortTitle = niche.shortLabel || niche.label;
    drawPageChrome(ctx, {
      headerTitle: `Fluxograma: ${shortTitle}`,
      businessName,
      logoImg,
      pageNum,
      totalPages
    });

    const mx = 72;
    const innerW = PDF_W - mx * 2;
    let y = 156;

    // Cabeçalho limpo do fluxograma
    if (icons.flowRoyal) ctx.drawImage(icons.flowRoyal, mx, y - 31, 34, 34);
    ctx.font = `800 30px ${PDF_FONT}`;
    ctx.fillStyle = PALETTE.navy;
    const headerLine = wrapCanvasText(ctx, shortTitle, innerW - 180, `800 30px ${PDF_FONT}`)[0];
    ctx.fillText(headerLine, mx + 46, y);

    // Selo discreto B2B / B2C
    const badgeTxt = niche.isB2B ? 'ATENDIMENTO B2B' : 'ATENDIMENTO B2C';
    ctx.font = `700 12.5px ${PDF_FONT}`;
    const bW = ctx.measureText(badgeTxt).width + 24;
    drawRoundRect(ctx, PDF_W - mx - bW, y - 26, bW, 30, 6);
    ctx.fillStyle = PALETTE.navy;
    ctx.fill();
    ctx.fillStyle = PALETTE.white;
    ctx.fillText(badgeTxt, PDF_W - mx - bW + 12, y - 6);

    y += 28;
    ctx.font = `500 15px ${PDF_FONT}`;
    ctx.fillStyle = PALETTE.smokeLight;
    ctx.fillText(`${niche.group}  |  Fluxo sequencial de abordagem e momentos de envio`, mx, y);
    y += 40;

    // Helper de nó do fluxograma com hierarquia limpa e respiro editorial
    function drawFlowNode(x, cy, w, h, cfg) {
      drawRoundRect(ctx, x, cy, w, h, 10);
      ctx.fillStyle = cfg.bg || PALETTE.white;
      ctx.fill();
      ctx.strokeStyle = cfg.border || PALETTE.silver;
      ctx.lineWidth = cfg.borderWidth || 1.4;
      ctx.stroke();

      // Acento lateral fino
      ctx.fillStyle = cfg.accent || PALETTE.royal;
      ctx.fillRect(x, cy + 14, 4.5, h - 28);

      // Etiqueta de tempo / passo
      ctx.font = `700 12px ${PDF_FONT}`;
      ctx.fillStyle = cfg.accent || PALETTE.royal;
      ctx.fillText(cfg.timing.toUpperCase(), x + 20, cy + 28);

      if (cfg.iconImg) {
        ctx.drawImage(cfg.iconImg, x + w - 38, cy + 14, 22, 22);
      }

      // Título da etapa
      ctx.font = `700 16.5px ${PDF_FONT}`;
      ctx.fillStyle = cfg.titleColor || PALETTE.navy;
      const tl = wrapCanvasText(ctx, cfg.title, w - 58, `700 16.5px ${PDF_FONT}`)[0];
      ctx.fillText(tl, x + 20, cy + 56);

      // Descrição curta
      ctx.font = `500 13.5px ${PDF_FONT}`;
      ctx.fillStyle = cfg.descColor || PALETTE.smokeMid;
      const dl = wrapCanvasText(ctx, cfg.desc, w - 36, `500 13.5px ${PDF_FONT}`);
      dl.slice(0, 2).forEach((ln, idx) => {
        ctx.fillText(ln, x + 20, cy + 80 + idx * 20);
      });
    }

    // 1. ETAPA DE ENTRADA (TOPO CENTRALIZADO)
    const entryW = 680;
    const entryX = (PDF_W - entryW) / 2;
    const entryH = 112;
    drawFlowNode(entryX, y, entryW, entryH, {
      timing: 'Passo 01  |  SLA 30s a 5 min (Regra 80/10/10)',
      title: 'Boas-Vindas no WhatsApp + Ligação Direta',
      desc: 'Acolhimento + consultor jurídico + pergunta aberta. Se não responder, ligar direto em até 5 min.',
      accent: PALETTE.royal,
      border: PALETTE.royal,
      borderWidth: 1.8,
      bg: '#EFF6FF',
      iconImg: icons.whatsappRoyal
    });

    // Conector até a decisão
    const decY = y + entryH + 34;
    drawArrowLine(ctx, PDF_W / 2, y + entryH, PDF_W / 2, decY, PALETTE.navy, 2);

    // 2. CAIXA DE DECISÃO CENTRAL
    const decW = 340;
    const decH = 52;
    const decX = (PDF_W - decW) / 2;
    drawRoundRect(ctx, decX, decY, decW, decH, 26);
    ctx.fillStyle = PALETTE.navy;
    ctx.fill();
    ctx.font = `700 16px ${PDF_FONT}`;
    ctx.fillStyle = PALETTE.white;
    const dText = 'O lead respondeu?';
    ctx.fillText(dText, PDF_W / 2 - ctx.measureText(dText).width / 2, decY + 32);

    // 3. RAMIFICAÇÃO ORTOGONAL EM 2 COLUNAS ALINHADAS
    const colGap = 48;
    const colW = (innerW - colGap) / 2;
    const leftX = mx;
    const rightX = mx + colW + colGap;
    const leftCenter = leftX + colW / 2;
    const rightCenter = rightX + colW / 2;
    const laneTop = decY + decH + 74;

    // Linha Esquerda (SIM - Azul Royal)
    ctx.strokeStyle = PALETTE.royal;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(decX, decY + decH / 2);
    ctx.lineTo(leftCenter, decY + decH / 2);
    ctx.lineTo(leftCenter, laneTop - 4);
    ctx.stroke();
    drawArrowLine(ctx, leftCenter, laneTop - 16, leftCenter, laneTop, PALETTE.royal, 2);

    // Linha Direita (NÃO - Cinza Fumo)
    ctx.strokeStyle = PALETTE.smokeMid;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(decX + decW, decY + decH / 2);
    ctx.lineTo(rightCenter, decY + decH / 2);
    ctx.lineTo(rightCenter, laneTop - 4);
    ctx.stroke();
    drawArrowLine(ctx, rightCenter, laneTop - 16, rightCenter, laneTop, PALETTE.smokeMid, 2);

    // Etiquetas de cabeçalho de cada caminho (posicionadas com respiro sobre as colunas)
    const badgeY = decY + decH + 16;
    drawRoundRect(ctx, leftCenter - 126, badgeY, 252, 30, 6);
    ctx.fillStyle = PALETTE.royal;
    ctx.fill();
    ctx.font = `700 12.5px ${PDF_FONT}`;
    ctx.fillStyle = PALETTE.white;
    const simLbl = 'SIM  |  CONVERSA ATIVA';
    ctx.fillText(simLbl, leftCenter - ctx.measureText(simLbl).width / 2, badgeY + 20);

    drawRoundRect(ctx, rightCenter - 126, badgeY, 252, 30, 6);
    ctx.fillStyle = PALETTE.smoke;
    ctx.fill();
    ctx.font = `700 12.5px ${PDF_FONT}`;
    ctx.fillStyle = PALETTE.white;
    const naoLbl = 'NÃO  |  CADÊNCIA FOLLOW-UP';
    ctx.fillText(naoLbl, rightCenter - ctx.measureText(naoLbl).width / 2, badgeY + 20);

    const stepH = 118;
    const stepGap = 28;

    const leftSteps = [
      {
        timing: 'Passo 02  |  Na resposta',
        title: 'Conexão e Clareza',
        desc: 'Acolher o relato, trazer ponto relevante da tese e aprofundar.',
        accent: PALETTE.royal, iconImg: icons.whatsappRoyal
      },
      {
        timing: 'Passo 03  |  Qualificação Leve',
        title: 'Baixa Fricção (Sem Documentos)',
        desc: 'Perguntas fáceis sobre rotina e histórico para manter a conversa fluida.',
        accent: PALETTE.royal, iconImg: icons.whatsappRoyal
      },
      {
        timing: 'Passo 04  |  Agendamento',
        title: niche.isB2B ? 'Convite para Reunião' : 'Convite para Ligação ou Vídeo',
        desc: 'Propor dois horários objetivos e confirmar sem exigir papéis antes.',
        accent: PALETTE.navyMid, iconImg: icons.phoneRoyal
      },
      {
        timing: 'Passo 05  |  4h Antes + Call',
        title: 'Lembrete 4h + Pitch de 4 Etapas',
        desc: 'Confirmar 4h antes. Na voz/vídeo: Resumo, Valor, Concordância e Investimento (nunca por texto).',
        accent: PALETTE.navy, bg: '#F1F5F9', iconImg: icons.meetingNavy
      },
      {
        timing: 'Passo 06  |  Fechamento (D0 a D8)',
        title: 'Formalização Online ANTES dos Docs',
        desc: 'Guiar clique na ligação (com cláusula de saída) e só depois coletar os documentos.',
        accent: PALETTE.royal, bg: '#EFF6FF', border: '#93C5FD', iconImg: icons.checkRoyal
      }
    ];

    const rightSteps = [
      {
        timing: 'Dia 0 e Dia 1  |  Áudio 20–40s',
        title: 'Reapresentação + Autoridade',
        desc: 'Retomada leve + áudio curto com experiência e pergunta abaixo para estimular o play.',
        accent: PALETTE.smoke, iconImg: icons.whatsappSmoke
      },
      {
        timing: 'Dia 2  |  Gancho 4–5 palavras',
        title: 'Engajamento de Valor',
        desc: 'Pergunta objetiva ancorada no alívio real logo na primeira linha da notificação.',
        accent: PALETTE.smoke, iconImg: icons.docSmoke
      },
      {
        timing: 'Dia 3  |  Reciprocidade',
        title: 'Informativo com Nota Pessoal',
        desc: 'Conteúdo educativo com toque humano ("Vi isso hoje e lembrei do seu caso").',
        accent: PALETTE.smokeMid, iconImg: icons.clockSmoke
      },
      {
        timing: 'Dias 4, 5 e 6  |  Variação de Estratégias',
        title: 'D4 Barreira • D5 Áudio • D6 Prazo',
        desc: 'D4 quebra barreira 100% online; D5 áudio/ligação; D6 custo da inércia (1 ou 2).',
        accent: PALETTE.smokeMid, iconImg: icons.whatsappSmoke
      },
      {
        timing: 'Dia 7 + Pós-D7  |  Quebra de Ego',
        title: 'Ultimato Educado e Nutrição',
        desc: 'Encerramento direto com porta aberta e nutrição leve periódica.',
        accent: PALETTE.smokeLight, bg: '#F8FAFC', iconImg: icons.clockSmoke
      }
    ];

    let ly = laneTop;
    leftSteps.forEach((st, idx) => {
      drawFlowNode(leftX, ly, colW, stepH, st);
      if (idx < leftSteps.length - 1) {
        drawArrowLine(ctx, leftCenter, ly + stepH, leftCenter, ly + stepH + stepGap, PALETTE.royal, 1.8);
      }
      ly += stepH + stepGap;
    });

    let ry = laneTop;
    rightSteps.forEach((st, idx) => {
      drawFlowNode(rightX, ry, colW, stepH, st);
      if (idx < rightSteps.length - 1) {
        drawArrowLine(ctx, rightCenter, ry + stepH, rightCenter, ry + stepH + stepGap, PALETTE.smokeLight, 1.8);
      }
      ry += stepH + stepGap;
    });

    // 4. FAIXA HORIZONTAL DE REMARCAÇÃO (NO-SHOW)
    const remY = Math.max(ly, ry) + 6;
    drawRoundRect(ctx, mx, remY, innerW, 114, 12);
    ctx.fillStyle = PALETTE.navy;
    ctx.fill();

    ctx.font = `700 13px ${PDF_FONT}`;
    ctx.fillStyle = PALETTE.silver;
    ctx.fillText('FLUXO DE REMARCAÇÃO  |  CASO O LEAD NÃO COMPAREÇA AO HORÁRIO', mx + 22, remY + 28);

    const remStages = [
      { day: 'DIA 1', label: 'Ligação de Acolhimento' },
      { day: 'DIA 2', label: 'Recado em Vídeo' },
      { day: 'DIA 3', label: 'Áudio de Clareza' },
      { day: 'DIA 5', label: 'Pré-encerramento' },
      { day: 'DIA 7', label: 'Liberação de Agenda' }
    ];
    const rGap = 16;
    const rBoxW = (innerW - 44 - rGap * 4) / 5;
    remStages.forEach((rs, idx) => {
      const rx = mx + 22 + idx * (rBoxW + rGap);
      const rby = remY + 42;
      drawRoundRect(ctx, rx, rby, rBoxW, 56, 8);
      ctx.fillStyle = PALETTE.navyMid;
      ctx.fill();
      ctx.strokeStyle = 'rgba(203, 213, 225, 0.22)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.font = `800 11px ${PDF_FONT}`;
      ctx.fillStyle = '#93C5FD';
      ctx.fillText(rs.day, rx + 12, rby + 21);
      ctx.font = `600 12px ${PDF_FONT}`;
      ctx.fillStyle = PALETTE.white;
      const rl = wrapCanvasText(ctx, rs.label, rBoxW - 20, `600 12px ${PDF_FONT}`)[0];
      ctx.fillText(rl, rx + 12, rby + 41);

      if (idx < remStages.length - 1) {
        drawArrowLine(ctx, rx + rBoxW, rby + 28, rx + rBoxW + rGap, rby + 28, PALETTE.silver, 1.5);
      }
    });

    // 5. RODAPÉ TÉCNICO EM 2 COLUNAS (DOCUMENTOS + PRAZO)
    const footY = remY + 130;
    const footH = 114;
    drawRoundRect(ctx, mx, footY, innerW, footH, 10);
    ctx.fillStyle = PALETTE.white;
    ctx.fill();
    ctx.strokeStyle = PALETTE.silver;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    const halfW = (innerW - 48) / 2;
    ctx.font = `700 12px ${PDF_FONT}`;
    ctx.fillStyle = PALETTE.royal;
    ctx.fillText('DOCUMENTOS (PEDIR APENAS NO FECHAMENTO)', mx + 20, footY + 28);
    ctx.font = `500 13.5px ${PDF_FONT}`;
    ctx.fillStyle = PALETTE.smoke;
    const docLns = wrapCanvasText(ctx, niche.context.doc_pedir, halfW - 16, `500 13.5px ${PDF_FONT}`);
    docLns.slice(0, 3).forEach((ln, idx) => ctx.fillText(ln, mx + 20, footY + 52 + idx * 19));

    ctx.fillStyle = PALETTE.silverLight;
    ctx.fillRect(mx + halfW + 20, footY + 18, 1.2, footH - 36);

    ctx.font = `700 12px ${PDF_FONT}`;
    ctx.fillStyle = PALETTE.navy;
    ctx.fillText('PONTO DE ATENÇÃO E PRAZO', mx + halfW + 38, footY + 28);
    ctx.font = `500 13.5px ${PDF_FONT}`;
    ctx.fillStyle = PALETTE.smoke;
    const prLns = wrapCanvasText(ctx, niche.context.prazo_urgencia, halfW - 18, `500 13.5px ${PDF_FONT}`);
    prLns.slice(0, 3).forEach((ln, idx) => ctx.fillText(ln, mx + halfW + 38, footY + 52 + idx * 19));

    return canvas;
  }

  function paginateScriptsForSingleNiche(nicheScripts, niche, context, fillVariablesFn) {
    const probe = createA4Canvas().ctx;
    const mx = 76;
    const innerW = PDF_W - mx * 2;
    const bubbleInnerW = innerW - 76;
    const topStart = 136;
    const bottomLimit = PDF_H - 106;

    const sectionOrder = ['entrada', 'followup', 'remarcacao', 'fechamento', 'call', 'custom'];
    const grouped = {};
    nicheScripts.forEach((sc, idx) => {
      const sec = stageToSectionInfo(sc);
      if (!grouped[sec.key]) grouped[sec.key] = { meta: sec, items: [] };
      const bodyRaw = fillVariablesFn(sc.body, context, false, sc.nicheId);
      const bodyClean = (FS.NichesDB ? FS.NichesDB.sanitizeNoEmDash(bodyRaw) : bodyRaw).trim();
      const bodyLines = wrapCanvasText(probe, bodyClean, bubbleInnerW, `500 17px ${PDF_FONT}`);
      const textBlockH = bodyLines.reduce((acc, ln) => acc + (ln === '' ? 11 : 26), 0);
      const cardH = Math.max(152, 96 + textBlockH + 26);
      grouped[sec.key].items.push({
        index: idx + 1,
        sc,
        nicheShort: niche.shortLabel || niche.label,
        bodyLines,
        cardH
      });
    });

    const pages = [];
    const sectionOffsets = [];
    let currentPage = { niche, blocks: [] };
    let y = topStart;

    sectionOrder.forEach(secKey => {
      const grp = grouped[secKey];
      if (!grp || !grp.items.length) return;

      const secHeaderH = 68;
      const firstCardH = grp.items[0].cardH;

      if (currentPage.blocks.length > 0 && y + secHeaderH + firstCardH > bottomLimit) {
        pages.push(currentPage);
        currentPage = { niche, blocks: [] };
        y = topStart;
      }

      sectionOffsets.push({
        pageOffset: pages.length,
        meta: grp.meta,
        count: grp.items.length
      });

      currentPage.blocks.push({ type: 'section', y, meta: grp.meta, count: grp.items.length });
      y += secHeaderH;

      grp.items.forEach(item => {
        if (y + item.cardH > bottomLimit && currentPage.blocks.length > 0) {
          pages.push(currentPage);
          currentPage = { niche, blocks: [] };
          y = topStart;
        }
        currentPage.blocks.push({ type: 'card', y, item, meta: grp.meta });
        y += item.cardH + 18;
      });
    });

    if (currentPage.blocks.length > 0) pages.push(currentPage);
    return { scriptPages: pages, sectionOffsets };
  }

  function renderScriptPage(opts) {
    const { canvas, ctx } = createA4Canvas();
    const { pageObj, businessName, logoImg, pageNum, totalPages, icons } = opts;
    const nicheShort = pageObj.niche ? (pageObj.niche.shortLabel || pageObj.niche.label) : 'Scripts';

    drawPageChrome(ctx, {
      headerTitle: `Scripts: ${nicheShort}`,
      businessName,
      logoImg,
      pageNum,
      totalPages
    });

    const mx = 76;
    const innerW = PDF_W - mx * 2;

    pageObj.blocks.forEach(blk => {
      if (blk.type === 'section') {
        const { y, meta, count } = blk;
        drawRoundRect(ctx, mx, y, innerW, 52, 10);
        ctx.fillStyle = PALETTE.navy;
        ctx.fill();

        const secIcon = icons[meta.icon + '_#FFFFFF'] || icons.whatsappWhite;
        if (secIcon) ctx.drawImage(secIcon, mx + 18, y + 13, 25, 25);

        ctx.font = `700 19px ${PDF_FONT}`;
        ctx.fillStyle = PALETTE.white;
        ctx.fillText(meta.title, mx + 54, y + 32);

        const cLabel = `${count} ${count === 1 ? 'script' : 'scripts'}`;
        ctx.font = `600 13px ${PDF_FONT}`;
        const cw = ctx.measureText(cLabel).width;
        ctx.fillStyle = PALETTE.silver;
        ctx.fillText(cLabel, mx + innerW - cw - 20, y + 31);
      } else if (blk.type === 'card') {
        const { y, item, meta } = blk;
        const { sc, index, nicheShort: scNicheShort, bodyLines, cardH } = item;

        drawRoundRect(ctx, mx, y, innerW, cardH, 12);
        ctx.fillStyle = PALETTE.white;
        ctx.fill();
        ctx.strokeStyle = PALETTE.silverLight;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Acento lateral fino
        ctx.fillStyle = meta.accent || PALETTE.royal;
        ctx.fillRect(mx, y + 14, 4.5, cardH - 28);

        // Número + Título
        const numBadge = String(index).padStart(2, '0');
        drawRoundRect(ctx, mx + 22, y + 18, 36, 28, 6);
        ctx.fillStyle = '#EFF6FF';
        ctx.fill();
        ctx.font = `800 13.5px ${PDF_FONT}`;
        ctx.fillStyle = PALETTE.royal;
        ctx.fillText(numBadge, mx + 30, y + 37);

        ctx.font = `700 18px ${PDF_FONT}`;
        ctx.fillStyle = PALETTE.navy;
        const titleTxt = wrapCanvasText(ctx, sc.title || 'Script', innerW - 340, `700 18px ${PDF_FONT}`)[0];
        ctx.fillText(titleTxt, mx + 70, y + 38);

        // Canal com ícone SVG à direita
        const chKey = channelToIconKey(sc.channel);
        const chIcon = icons[chKey + '_#475569'] || icons.whatsappSmoke;
        const chText = sc.channel || 'WhatsApp';
        ctx.font = `600 13px ${PDF_FONT}`;
        const chW = ctx.measureText(chText).width;
        if (chIcon) ctx.drawImage(chIcon, mx + innerW - chW - 44, y + 21, 18, 18);
        ctx.fillStyle = PALETTE.smokeMid;
        ctx.fillText(chText, mx + innerW - chW - 20, y + 35);

        // Etapa e Tese curta
        ctx.font = `600 12.5px ${PDF_FONT}`;
        ctx.fillStyle = PALETTE.royal;
        const stageText = sc.stageTag || 'Abordagem';
        ctx.fillText(stageText, mx + 70, y + 61);
        const stW = ctx.measureText(stageText).width;

        if (scNicheShort) {
          ctx.fillStyle = PALETTE.silver;
          ctx.fillText('|', mx + 70 + stW + 10, y + 61);
          ctx.fillStyle = PALETTE.smokeLight;
          const nlTxt = wrapCanvasText(ctx, scNicheShort, innerW - 140 - stW, `600 12.5px ${PDF_FONT}`)[0];
          ctx.fillText(nlTxt, mx + 70 + stW + 24, y + 61);
        }

        // Caixa da mensagem pronta
        const boxY = y + 76;
        const boxH = cardH - 92;
        drawRoundRect(ctx, mx + 22, boxY, innerW - 44, boxH, 10);
        ctx.fillStyle = PALETTE.surface;
        ctx.fill();
        ctx.strokeStyle = PALETTE.silverLight;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.font = `500 17px ${PDF_FONT}`;
        ctx.fillStyle = PALETTE.navy;
        let curLineY = boxY + 32;
        bodyLines.forEach(ln => {
          if (ln === '') {
            curLineY += 11;
          } else {
            ctx.fillText(ln, mx + 40, curLineY);
            curLineY += 26;
          }
        });
      }
    });

    return canvas;
  }

  // =========================================================================
  // PÁGINA DE ENCERRAMENTO POR TESE: OBJEÇÕES, QUEBRAS, GATILHOS E ESTRATÉGIAS
  // =========================================================================
  function renderNicheClosingPage(opts) {
    const { canvas, ctx } = createA4Canvas();
    const { niche, businessName, logoImg, pageNum, totalPages, icons } = opts;
    const shortTitle = niche.shortLabel || niche.label;

    drawPageChrome(ctx, {
      headerTitle: `Objeções e Estratégias: ${shortTitle}`,
      businessName,
      logoImg,
      pageNum,
      totalPages
    });

    const mx = 72;
    const innerW = PDF_W - mx * 2;
    let y = 152;

    // Cabeçalho da página
    if (icons.shieldRoyal) ctx.drawImage(icons.shieldRoyal, mx, y - 31, 34, 34);
    ctx.font = `800 28px ${PDF_FONT}`;
    ctx.fillStyle = PALETTE.navy;
    ctx.fillText('Objeções, Gatilhos e Estratégias', mx + 46, y);

    const badgeTxt = niche.isB2B ? 'ATENDIMENTO B2B' : 'ATENDIMENTO B2C';
    ctx.font = `700 12.5px ${PDF_FONT}`;
    const bW = ctx.measureText(badgeTxt).width + 24;
    drawRoundRect(ctx, PDF_W - mx - bW, y - 26, bW, 30, 6);
    ctx.fillStyle = PALETTE.navy;
    ctx.fill();
    ctx.fillStyle = PALETTE.white;
    ctx.fillText(badgeTxt, PDF_W - mx - bW + 12, y - 6);

    y += 28;
    ctx.font = `600 15px ${PDF_FONT}`;
    ctx.fillStyle = PALETTE.smokeLight;
    const subTxt = `${shortTitle}  |  ${niche.group || 'Atendimento'}`;
    ctx.fillText(wrapCanvasText(ctx, subTxt, innerW, `600 15px ${PDF_FONT}`)[0], mx, y);
    y += 32;

    // SEÇÃO 1: OBJEÇÕES COMUNS E QUEBRA DE OBJEÇÕES
    drawRoundRect(ctx, mx, y, innerW, 48, 10);
    ctx.fillStyle = PALETTE.navy;
    ctx.fill();
    if (icons.shieldWhite) ctx.drawImage(icons.shieldWhite, mx + 18, y + 12, 24, 24);
    ctx.font = `700 17.5px ${PDF_FONT}`;
    ctx.fillStyle = PALETTE.white;
    ctx.fillText('Objeções Comuns e Quebra de Objeções', mx + 52, y + 30);
    y += 62;

    const objecoes = Array.isArray(niche.objecoes) && niche.objecoes.length ? niche.objecoes.slice(0, 3) : [];
    objecoes.forEach((item, idx) => {
      const qLines = wrapCanvasText(ctx, `"${item.objecao}"`, innerW - 92, `700 16px ${PDF_FONT}`).slice(0, 2);
      const rLines = wrapCanvasText(ctx, item.quebra, innerW - 56, `500 15px ${PDF_FONT}`).slice(0, 4);
      const qH = qLines.length * 22;
      const rH = rLines.length * 22;
      const cardH = Math.max(158, 30 + qH + 34 + rH + 22);

      drawRoundRect(ctx, mx, y, innerW, cardH, 11);
      ctx.fillStyle = PALETTE.white;
      ctx.fill();
      ctx.strokeStyle = PALETTE.silverLight;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Acento lateral azul royal
      ctx.fillStyle = PALETTE.royal;
      ctx.fillRect(mx, y + 14, 4.5, cardH - 28);

      // Número da objeção
      drawRoundRect(ctx, mx + 20, y + 16, 34, 26, 6);
      ctx.fillStyle = '#EFF6FF';
      ctx.fill();
      ctx.font = `800 13px ${PDF_FONT}`;
      ctx.fillStyle = PALETTE.royal;
      ctx.fillText(String(idx + 1).padStart(2, '0'), mx + 28, y + 34);

      // Texto da objeção
      ctx.font = `700 16px ${PDF_FONT}`;
      ctx.fillStyle = PALETTE.navy;
      qLines.forEach((ln, li) => {
        ctx.fillText(ln, mx + 66, y + 34 + li * 22);
      });

      const divY = y + 26 + qH + 8;
      ctx.fillStyle = PALETTE.silverLight;
      ctx.fillRect(mx + 22, divY, innerW - 44, 1);

      ctx.font = `700 11.5px ${PDF_FONT}`;
      ctx.fillStyle = PALETTE.royal;
      ctx.fillText('QUEBRA DE OBJEÇÃO SUGERIDA', mx + 24, divY + 22);

      ctx.font = `500 15px ${PDF_FONT}`;
      ctx.fillStyle = PALETTE.smoke;
      rLines.forEach((ln, li) => {
        ctx.fillText(ln, mx + 24, divY + 46 + li * 22);
      });

      y += cardH + 16;
    });

    // SEÇÃO 2: GATILHOS MENTAIS E ESTRATÉGIAS PRÁTICAS (2 COLUNAS EQUILIBRADAS)
    const sec2Top = Math.max(y + 10, 956);
    const colGap = 28;
    const colW = (innerW - colGap) / 2;
    const panelH = Math.min(640, Math.max(460, PDF_H - 102 - sec2Top));

    // Coluna Esquerda: Gatilhos Mentais
    drawRoundRect(ctx, mx, sec2Top, colW, panelH, 12);
    ctx.fillStyle = PALETTE.white;
    ctx.fill();
    ctx.strokeStyle = PALETTE.silver;
    ctx.lineWidth = 1.3;
    ctx.stroke();

    drawRoundRect(ctx, mx, sec2Top, colW, 48, 12);
    ctx.fillStyle = PALETTE.navy;
    ctx.fill();
    ctx.fillRect(mx, sec2Top + 36, colW, 12);
    if (icons.zapWhite) ctx.drawImage(icons.zapWhite, mx + 18, sec2Top + 12, 22, 22);
    ctx.font = `700 16px ${PDF_FONT}`;
    ctx.fillStyle = PALETTE.white;
    ctx.fillText('Gatilhos Mentais', mx + 48, sec2Top + 30);

    const gatilhos = Array.isArray(niche.gatilhos) ? niche.gatilhos.slice(0, 3) : [];
    let gy = sec2Top + 76;
    gatilhos.forEach((g, gi) => {
      if (gi > 0) {
        ctx.fillStyle = PALETTE.silverLight;
        ctx.fillRect(mx + 22, gy - 20, colW - 44, 1);
      }
      ctx.font = `700 15px ${PDF_FONT}`;
      ctx.fillStyle = PALETTE.royal;
      const gTitle = wrapCanvasText(ctx, `${gi + 1}. ${g.nome}`, colW - 44, `700 15px ${PDF_FONT}`)[0];
      ctx.fillText(gTitle, mx + 22, gy);

      ctx.font = `500 14px ${PDF_FONT}`;
      ctx.fillStyle = PALETTE.smoke;
      const gLines = wrapCanvasText(ctx, g.desc, colW - 44, `500 14px ${PDF_FONT}`).slice(0, 4);
      gLines.forEach((ln, li) => {
        ctx.fillText(ln, mx + 22, gy + 24 + li * 21);
      });
      gy += 24 + gLines.length * 21 + 32;
    });

    // Coluna Direita: Estratégias de Condução
    const rx = mx + colW + colGap;
    drawRoundRect(ctx, rx, sec2Top, colW, panelH, 12);
    ctx.fillStyle = PALETTE.white;
    ctx.fill();
    ctx.strokeStyle = PALETTE.silver;
    ctx.lineWidth = 1.3;
    ctx.stroke();

    drawRoundRect(ctx, rx, sec2Top, colW, 48, 12);
    ctx.fillStyle = PALETTE.royal;
    ctx.fill();
    ctx.fillRect(rx, sec2Top + 36, colW, 12);
    if (icons.compassWhite) ctx.drawImage(icons.compassWhite, rx + 18, sec2Top + 12, 22, 22);
    ctx.font = `700 16px ${PDF_FONT}`;
    ctx.fillStyle = PALETTE.white;
    ctx.fillText('Estratégias Práticas', rx + 48, sec2Top + 30);

    const estrategias = Array.isArray(niche.estrategias) ? niche.estrategias.slice(0, 3) : [];
    let sy = sec2Top + 76;
    estrategias.forEach((st, si) => {
      if (si > 0) {
        ctx.fillStyle = PALETTE.silverLight;
        ctx.fillRect(rx + 22, sy - 20, colW - 44, 1);
      }
      drawRoundRect(ctx, rx + 22, sy - 16, 30, 24, 6);
      ctx.fillStyle = '#EFF6FF';
      ctx.fill();
      ctx.font = `800 12px ${PDF_FONT}`;
      ctx.fillStyle = PALETTE.royal;
      ctx.fillText(String(si + 1).padStart(2, '0'), rx + 29, sy);

      ctx.font = `500 14.5px ${PDF_FONT}`;
      ctx.fillStyle = PALETTE.navy;
      const sLines = wrapCanvasText(ctx, st, colW - 88, `500 14.5px ${PDF_FONT}`).slice(0, 5);
      sLines.forEach((ln, li) => {
        ctx.fillText(ln, rx + 64, sy + li * 22);
      });
      sy += Math.max(46, sLines.length * 22) + 32;
    });

    return canvas;
  }

  async function exportScriptsPdf(scriptsList, context, fillVariablesFn, docTitle, options = {}) {
    if (!scriptsList || !scriptsList.length) return;

    FS.Store.toast('Gerando PDF editorial com Montserrat, capa, sumário e fluxograma...');
    await new Promise(r => setTimeout(r, 30));

    try {
      if (document.fonts && document.fonts.load) {
        try {
          await Promise.all([
            document.fonts.load('400 16px Montserrat'),
            document.fonts.load('500 16px Montserrat'),
            document.fonts.load('600 16px Montserrat'),
            document.fonts.load('700 18px Montserrat'),
            document.fonts.load('800 32px Montserrat')
          ]);
          await document.fonts.ready;
        } catch (e) { /* fallback seguro offline */ }
      }

      const activeNicheId = options.activeNicheId || (FS.Store && FS.Store.getState().activeNicheId) || 'marketing_juridico';
      const businessType = (context && context.businessType) || 'escritorio';
      const businessName = (context && context.sua_empresa) || (businessType === 'empresa' ? 'Sua Empresa' : 'Seu Escritório');
      const attendant = (context && context.seu_nome) || 'Equipe Comercial';

      // Ordem sequencial rigorosa das teses: primeiro Tese 1, depois Tese 2, etc.
      const orderedNicheIds = [];
      if (Array.isArray(options.selectedNicheIds) && options.selectedNicheIds.length) {
        options.selectedNicheIds.forEach(id => {
          const rid = FS.NichesDB ? FS.NichesDB.getNiche(id).id : id;
          if (!orderedNicheIds.includes(rid)) orderedNicheIds.push(rid);
        });
      }
      scriptsList.forEach(sc => {
        const nid = sc.nicheId || activeNicheId;
        const rid = FS.NichesDB ? FS.NichesDB.getNiche(nid).id : nid;
        if (rid && !orderedNicheIds.includes(rid)) orderedNicheIds.push(rid);
      });
      if (!orderedNicheIds.length) orderedNicheIds.push(activeNicheId);

      // Filtra apenas teses que realmente possuem scripts na lista exportada
      const nicheBlocks = [];
      orderedNicheIds.forEach(nid => {
        const nScripts = scriptsList.filter(sc => {
          const scRid = FS.NichesDB ? FS.NichesDB.getNiche(sc.nicheId || activeNicheId).id : (sc.nicheId || activeNicheId);
          return scRid === nid;
        });
        if (!nScripts.length) return;
        const niche = FS.NichesDB ? FS.NichesDB.getNiche(nid) : {
          id: nid,
          label: context.nicho || 'Geral',
          shortLabel: context.nicho || 'Geral',
          group: 'Atendimento',
          isB2B: true,
          commType: 'B2B',
          context: context
        };
        nicheBlocks.push({ niche, scripts: nScripts });
      });

      const nichesInDoc = nicheBlocks.map(b => b.niche);

      // Carrega logo opcional e ícones SVG em paleta coerente
      const [
        logoImg,
        bookRoyal, flowRoyal, whatsappRoyal, phoneRoyal, checkRoyal, docNavy, meetingNavy,
        whatsappSmoke, docSmoke, clockSmoke,
        icWppDark, icPhoneDark, icAudioDark, icVideoDark, icMeetingDark, icDocDark,
        wppWhite, clockWhite, phoneWhite, checkWhite, meetWhite, docWhite,
        shieldRoyal, shieldWhite, zapWhite, compassWhite
      ] = await Promise.all([
        loadImageSafe(options.agencyLogo || ''),
        loadSvgIcon('book', PALETTE.royal),
        loadSvgIcon('flow', PALETTE.royal),
        loadSvgIcon('whatsapp', PALETTE.royal),
        loadSvgIcon('phone', PALETTE.royal),
        loadSvgIcon('check', PALETTE.royal),
        loadSvgIcon('doc', PALETTE.navy),
        loadSvgIcon('meeting', PALETTE.navy),
        loadSvgIcon('whatsapp', PALETTE.smokeMid),
        loadSvgIcon('doc', PALETTE.smokeMid),
        loadSvgIcon('clock', PALETTE.smokeMid),
        loadSvgIcon('whatsapp', '#475569'),
        loadSvgIcon('phone', '#475569'),
        loadSvgIcon('audio', '#475569'),
        loadSvgIcon('video', '#475569'),
        loadSvgIcon('meeting', '#475569'),
        loadSvgIcon('doc', '#475569'),
        loadSvgIcon('whatsapp', '#FFFFFF'),
        loadSvgIcon('clock', '#FFFFFF'),
        loadSvgIcon('phone', '#FFFFFF'),
        loadSvgIcon('check', '#FFFFFF'),
        loadSvgIcon('meeting', '#FFFFFF'),
        loadSvgIcon('doc', '#FFFFFF'),
        loadSvgIcon('shield', PALETTE.royal),
        loadSvgIcon('shield', '#FFFFFF'),
        loadSvgIcon('zap', '#FFFFFF'),
        loadSvgIcon('compass', '#FFFFFF')
      ]);

      const logoInfo = logoImg ? analyzeLogoLuminance(logoImg) : null;

      const icons = {
        bookRoyal, flowRoyal, whatsappRoyal, phoneRoyal, checkRoyal, docNavy, meetingNavy,
        whatsappSmoke, docSmoke, clockSmoke,
        shieldRoyal, shieldWhite, zapWhite, compassWhite,
        whatsappWhite: wppWhite,
        'whatsapp_#475569': icWppDark,
        'phone_#475569': icPhoneDark,
        'audio_#475569': icAudioDark,
        'video_#475569': icVideoDark,
        'meeting_#475569': icMeetingDark,
        'doc_#475569': icDocDark,
        'whatsapp_#FFFFFF': wppWhite,
        'clock_#FFFFFF': clockWhite,
        'phone_#FFFFFF': phoneWhite,
        'check_#FFFFFF': checkWhite,
        'meeting_#FFFFFF': meetWhite,
        'doc_#FFFFFF': docWhite
      };

      // Pré-pagina sequencialmente por tese: [Tese 1: Fluxograma + Scripts + Objeções/Estratégias] -> [Tese 2: ...]
      const multiThesis = nicheBlocks.length > 1;
      const tocItems = [];
      const bodyPlan = [];
      let cursorPage = 3; // Pág 1 = Capa, Pág 2 = Sumário

      nicheBlocks.forEach((blk, bIdx) => {
        const shortName = blk.niche.shortLabel || blk.niche.label;
        const flowPageNum = cursorPage;
        cursorPage++;

        const { scriptPages, sectionOffsets } = paginateScriptsForSingleNiche(blk.scripts, blk.niche, context, fillVariablesFn);
        const firstScriptPageOfNiche = cursorPage;
        cursorPage += scriptPages.length;

        const closingPageNum = cursorPage;
        cursorPage++;

        if (multiThesis) {
          tocItems.push({
            isGroup: true,
            order: bIdx + 1,
            title: shortName,
            page: flowPageNum
          });
          tocItems.push({
            title: `Fluxograma de Atendimento: ${shortName}`,
            page: flowPageNum,
            accent: PALETTE.royal
          });
          tocItems.push({
            title: `Scripts de ${shortName} (${blk.scripts.length} mensagens)`,
            page: firstScriptPageOfNiche,
            accent: PALETTE.smoke
          });
          tocItems.push({
            title: `Objeções, Gatilhos e Estratégias: ${shortName}`,
            page: closingPageNum,
            accent: PALETTE.navy
          });
        } else {
          tocItems.push({
            isGroup: true,
            order: 1,
            title: `Fluxograma: ${shortName}`,
            page: flowPageNum
          });
          sectionOffsets.forEach(sec => {
            tocItems.push({
              title: sec.meta.title,
              page: firstScriptPageOfNiche + sec.pageOffset,
              accent: sec.meta.accent
            });
          });
          tocItems.push({
            title: 'Objeções, Gatilhos e Estratégias',
            page: closingPageNum,
            accent: PALETTE.royal
          });
        }

        bodyPlan.push({
          niche: blk.niche,
          flowPageNum,
          firstScriptPageOfNiche,
          scriptPages,
          closingPageNum
        });
      });

      const totalPages = cursorPage - 1;

      // Renderiza todas as páginas em ordem exata
      const pageCanvases = [];
      pageCanvases.push(renderCoverPage({
        docTitle: docTitle || 'Playbook de Scripts Comerciais',
        businessName,
        businessType,
        attendant,
        nichesInDoc,
        scriptsCount: scriptsList.length,
        logoImg,
        logoInfo
      }));

      pageCanvases.push(renderTocPage({
        tocItems,
        businessName,
        logoImg,
        totalPages,
        icons
      }));

      bodyPlan.forEach(plan => {
        pageCanvases.push(renderNicheFlowchartPage({
          niche: plan.niche,
          businessName,
          logoImg,
          pageNum: plan.flowPageNum,
          totalPages,
          icons
        }));

        plan.scriptPages.forEach((pObj, idx) => {
          pageCanvases.push(renderScriptPage({
            pageObj: pObj,
            businessName,
            logoImg,
            pageNum: plan.firstScriptPageOfNiche + idx,
            totalPages,
            icons
          }));
        });

        pageCanvases.push(renderNicheClosingPage({
          niche: plan.niche,
          businessName,
          logoImg,
          pageNum: plan.closingPageNum,
          totalPages,
          icons
        }));
      });

      if (window.jspdf && window.jspdf.jsPDF) {
        const pdf = new window.jspdf.jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
        pageCanvases.forEach((cv, idx) => {
          if (idx > 0) pdf.addPage('a4', 'portrait');
          const imgData = cv.toDataURL('image/jpeg', 0.94);
          pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297);
        });
        const pdfBlob = pdf.output('blob');
        triggerDownload(pdfBlob, sanitizeFilename(docTitle || 'playbook-scripts') + '.pdf');
        FS.Store.toast(`PDF editorial baixado (${totalPages} páginas)!`, 'success');
      } else {
        const imgsHtml = pageCanvases.map(cv => `<img src="${cv.toDataURL('image/jpeg', 0.94)}" style="width:210mm;height:297mm;display:block;page-break-after:always;"/>`).join('');
        openPrintPdfFallback(docTitle || 'Playbook de Scripts', imgsHtml, '#ffffff', 'A4');
      }
    } catch (err) {
      console.error(err);
      FS.Store.toast('Erro ao gerar o PDF. Tente novamente.', 'warning');
    }
  }

  function groupScriptsByNicheOrdered(scriptsList, context, options = {}) {
    const activeNicheId = options.activeNicheId || (FS.Store && FS.Store.getState().activeNicheId) || 'marketing_juridico';
    const orderedIds = [];
    if (Array.isArray(options.selectedNicheIds) && options.selectedNicheIds.length) {
      options.selectedNicheIds.forEach(id => {
        const rid = FS.NichesDB ? FS.NichesDB.getNiche(id).id : id;
        if (rid && !orderedIds.includes(rid)) orderedIds.push(rid);
      });
    }
    scriptsList.forEach(sc => {
      const nid = sc.nicheId || activeNicheId;
      const rid = FS.NichesDB ? FS.NichesDB.getNiche(nid).id : nid;
      if (rid && !orderedIds.includes(rid)) orderedIds.push(rid);
    });
    const blocks = [];
    orderedIds.forEach(nid => {
      const items = scriptsList.filter(sc => {
        const rid = FS.NichesDB ? FS.NichesDB.getNiche(sc.nicheId || activeNicheId).id : (sc.nicheId || activeNicheId);
        return rid === nid;
      });
      if (!items.length) return;
      const niche = FS.NichesDB ? FS.NichesDB.getNiche(nid) : { id: nid, label: context.nicho || 'Geral', shortLabel: context.nicho || 'Geral', objecoes: [], gatilhos: [], estrategias: [] };
      blocks.push({ niche, scripts: items });
    });
    return blocks;
  }

  function exportScriptsTxt(scriptsList, context, fillVariablesFn, docTitle, options = {}) {
    if (!scriptsList || !scriptsList.length) return;
    const bizLabel = (context && context.businessType === 'empresa') ? 'Empresa' : 'Escritório';
    const blocks = groupScriptsByNicheOrdered(scriptsList, context, options);
    const header = [
      docTitle.toUpperCase(),
      `${bizLabel}: ${context.sua_empresa || 'FluxoVendas Studio'} | Atendente: ${context.seu_nome || 'Equipe Comercial'}`,
      '='.repeat(68),
      ''
    ].join('\n');

    const body = blocks.map((blk, bIdx) => {
      const shortName = blk.niche.shortLabel || blk.niche.label;
      const parts = [];
      if (blocks.length > 1) {
        parts.push(`=== TESE ${bIdx + 1}: ${shortName.toUpperCase()} ===`, '');
      }
      blk.scripts.forEach((sc, i) => {
        const text = fillVariablesFn(sc.body, context, false, sc.nicheId);
        parts.push(
          `${blk.scripts.length > 1 ? (i + 1) + '. ' : ''}${sc.title}`,
          `Canal: ${sc.channel || 'WhatsApp'} | Etapa: ${sc.stageTag || 'Geral'}`,
          '-'.repeat(48),
          text,
          ''
        );
      });

      const objecoes = Array.isArray(blk.niche.objecoes) ? blk.niche.objecoes : [];
      const gatilhos = Array.isArray(blk.niche.gatilhos) ? blk.niche.gatilhos : [];
      const estrategias = Array.isArray(blk.niche.estrategias) ? blk.niche.estrategias : [];

      if (objecoes.length || gatilhos.length || estrategias.length) {
        parts.push('-'.repeat(68), `OBJEÇÕES E QUEBRA DE OBJEÇÕES (${shortName.toUpperCase()})`, '');
        objecoes.forEach((o, i) => {
          parts.push(`${i + 1}. Objeção: "${o.objecao}"`, `   Quebra: ${o.quebra}`, '');
        });
        if (gatilhos.length) {
          parts.push('GATILHOS MENTAIS:', '');
          gatilhos.forEach((g, i) => parts.push(`${i + 1}. ${g.nome}: ${g.desc}`));
          parts.push('');
        }
        if (estrategias.length) {
          parts.push('ESTRATÉGIAS PRÁTICAS:', '');
          estrategias.forEach((st, i) => parts.push(`${i + 1}. ${st}`));
          parts.push('');
        }
      }
      return parts.join('\n');
    }).join('\n');

    const blob = new Blob([header + body], { type: 'text/plain;charset=utf-8' });
    triggerDownload(blob, sanitizeFilename(docTitle) + '.txt');
    FS.Store.toast('Arquivo .txt baixado!', 'success');
  }

  function exportScriptsDoc(scriptsList, context, fillVariablesFn, docTitle, options = {}) {
    if (!scriptsList || !scriptsList.length) return;
    const blocks = groupScriptsByNicheOrdered(scriptsList, context, options);
    const sections = blocks.map((blk, bIdx) => {
      const shortName = blk.niche.shortLabel || blk.niche.label;
      const groupHead = blocks.length > 1
        ? `<h1 style="margin:26px 0 14px 0;padding:10px 14px;background:#0F1E3D;color:#ffffff;font-size:14pt;border-radius:6px;">${bIdx + 1}. ${escapeXml(shortName)}</h1>`
        : '';
      const scriptsHtml = blk.scripts.map((sc, i) => {
        const htmlBody = escapeXml(fillVariablesFn(sc.body, context, false, sc.nicheId)).replace(/\n/g, '<br/>');
        return `
          <div style="margin-bottom:20px;padding-bottom:14px;border-bottom:1px solid #cbd5e1;">
            <h2 style="margin:0 0 4px 0;font-size:14pt;color:#0F1E3D;">${blk.scripts.length > 1 ? (i + 1) + '. ' : ''}${escapeXml(sc.title)}</h2>
            <p style="margin:0 0 8px 0;font-size:9.5pt;color:#1D4ED8;font-weight:bold;">Canal: ${escapeXml(sc.channel || 'WhatsApp')} &bull; Etapa: ${escapeXml(sc.stageTag || 'Geral')}</p>
            <p style="margin:0;font-size:11pt;line-height:1.6;color:#1e293b;">${htmlBody}</p>
          </div>
        `;
      }).join('');

      const objecoes = Array.isArray(blk.niche.objecoes) ? blk.niche.objecoes : [];
      const gatilhos = Array.isArray(blk.niche.gatilhos) ? blk.niche.gatilhos : [];
      const estrategias = Array.isArray(blk.niche.estrategias) ? blk.niche.estrategias : [];
      const closingHtml = (objecoes.length || gatilhos.length || estrategias.length) ? `
        <div style="margin:22px 0 28px 0;padding:16px 18px;background:#F8FAFC;border:1px solid #CBD5E1;border-left:4px solid #1D4ED8;border-radius:8px;">
          <h2 style="margin:0 0 12px 0;font-size:13pt;color:#0F1E3D;">Objeções, Gatilhos e Estratégias (${escapeXml(shortName)})</h2>
          ${objecoes.map((o, i) => `
            <p style="margin:0 0 4px 0;font-size:10.5pt;font-weight:bold;color:#0F1E3D;">${i + 1}. "${escapeXml(o.objecao)}"</p>
            <p style="margin:0 0 12px 0;font-size:10.5pt;color:#334155;">${escapeXml(o.quebra)}</p>
          `).join('')}
          ${gatilhos.length ? `<h3 style="margin:12px 0 6px 0;font-size:11pt;color:#1D4ED8;">Gatilhos Mentais</h3>` + gatilhos.map(g => `<p style="margin:0 0 6px 0;font-size:10pt;color:#334155;"><strong>${escapeXml(g.nome)}:</strong> ${escapeXml(g.desc)}</p>`).join('') : ''}
          ${estrategias.length ? `<h3 style="margin:12px 0 6px 0;font-size:11pt;color:#1D4ED8;">Estratégias Práticas</h3>` + estrategias.map((st, i) => `<p style="margin:0 0 6px 0;font-size:10pt;color:#334155;">${i + 1}. ${escapeXml(st)}</p>`).join('') : ''}
        </div>
      ` : '';

      return groupHead + scriptsHtml + closingHtml;
    }).join('');

    const docHtml = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="utf-8"/><title>${escapeXml(docTitle)}</title></head>
      <body style="font-family:Montserrat, Arial, sans-serif;padding:24px;color:#0f172a;">
        <div style="background:#0F1E3D;color:#ffffff;padding:18px 22px;border-radius:8px;margin-bottom:24px;">
          <h1 style="margin:0 0 4px 0;font-size:18pt;">${escapeXml(docTitle)}</h1>
          <p style="margin:0;font-size:10pt;color:#CBD5E1;">${escapeXml(context.sua_empresa || 'FluxoVendas Studio')} &bull; Atendente: ${escapeXml(context.seu_nome || 'Equipe Comercial')}</p>
        </div>
        ${sections}
      </body>
      </html>
    `;
    const blob = new Blob(['\ufeff' + docHtml], { type: 'application/msword;charset=utf-8' });
    triggerDownload(blob, sanitizeFilename(docTitle) + '.doc');
    FS.Store.toast('Documento Word (.doc) baixado!', 'success');
  }

  function buildScriptCardSvg(sc, context, fillVariablesFn) {
    const filledText = fillVariablesFn(sc.body, context, false, sc.nicheId);
    const width = 980;
    const padX = 58;
    const innerW = width - padX * 2;
    const cardFont = 'Montserrat, Segoe UI, Arial, sans-serif';

    const titleWrap = wrapByWidth(sc.title || 'Script', innerW, 23, '700', cardFont);
    const bodyWrap = wrapByWidth(filledText, innerW, 16, '400', cardFont);

    const titleLineH = 31;
    const bodyLineH = 26;
    const headerTop = 98;
    const divY = headerTop + titleWrap.lines.length * titleLineH + 10;
    const bodyStartY = divY + 36;
    const bodyHeight = Math.max(110, bodyWrap.lines.length * bodyLineH);
    const height = Math.ceil(bodyStartY + bodyHeight + 76);

    const parts = [
      `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`,
      `<rect width="100%" height="100%" fill="#0d131b"/>`,
      `<rect x="24" y="24" width="${width - 48}" height="${height - 48}" rx="18" fill="#141c26" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>`,
      `<rect x="24" y="24" width="${width - 48}" height="7" rx="3.5" fill="#3b82f6"/>`
    ];

    const metaLabel = `${sc.channel || 'WhatsApp'}  |  ${sc.stageTag || 'Script'}`;
    parts.push(`<text x="${padX}" y="68" fill="#60a5fa" font-size="13.5" font-weight="700" font-family="${cardFont}">${escapeXml(metaLabel.toUpperCase())}</text>`);

    titleWrap.lines.forEach((ln, idx) => {
      parts.push(`<text x="${padX}" y="${headerTop + idx * titleLineH}" fill="#ffffff" font-size="23" font-weight="700" font-family="${cardFont}">${escapeXml(ln)}</text>`);
    });

    parts.push(`<line x1="${padX}" y1="${divY}" x2="${width - padX}" y2="${divY}" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>`);

    bodyWrap.lines.forEach((ln, idx) => {
      parts.push(`<text x="${padX}" y="${bodyStartY + idx * bodyLineH}" fill="#e2e8f0" font-size="16" font-weight="400" font-family="${cardFont}">${escapeXml(ln)}</text>`);
    });

    const footText = `${context.sua_empresa || 'FluxoVendas Studio'}  |  ${context.nicho || ''}`;
    parts.push(`<text x="${padX}" y="${height - 42}" fill="#64748b" font-size="12.5" font-weight="600" font-family="${cardFont}">${escapeXml(footText)}</text>`);
    parts.push('</svg>');

    return { svg: parts.join(''), width, height, bg: '#0d131b' };
  }

  async function exportScriptPng(sc, context, fillVariablesFn) {
    if (!sc) return;
    FS.Store.toast('Gerando imagem HD do script...');
    const svgObj = buildScriptCardSvg(sc, context, fillVariablesFn);
    try {
      const { canvas } = await svgToHighResCanvas(svgObj, 3);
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

  function cleanPdfText(str) {
    return String(str || '')
      .replace(/1️⃣/g, '1.')
      .replace(/2️⃣/g, '2.')
      .replace(/3️⃣/g, '3.')
      .replace(/4️⃣/g, '4.')
      .replace(/▶/g, '>')
      .replace(/→/g, '->')
      .replace(/—/g, '-')
      .replace(/–/g, '-')
      .replace(/[“”]/g, '"')
      .replace(/[‘’]/g, "'")
      .replace(/•/g, '-')
      .replace(/×/g, 'x')
      .replace(/⭐/g, '*')
      .replace(/[\uFE0E\uFE0F\u200D]/g, '')
      .replace(/[^\x09\x0A\x0D\x20-\xFF]/g, '')
      .replace(/  +/g, ' ')
      .trim();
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
    buildScriptCardSvg,
    downloadBoardSvg,
    downloadBoardPng,
    downloadBoardPdf,
    exportScriptsPdf,
    exportScriptsTxt,
    exportScriptsDoc,
    exportScriptPng
  };
})(window.FluxoStudio);
