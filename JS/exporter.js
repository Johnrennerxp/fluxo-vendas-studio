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
  // 4. EXPORTAR SCRIPTS EM PDF, TEXTO (.TXT), WORD (.DOC) E IMAGEM HD (.PNG)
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

      pdf.setFillColor(18, 25, 35);
      pdf.rect(0, 0, pageW, 28, 'F');
      pdf.setTextColor(255, 255, 255);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(14.5);
      const headerTitle = pdf.splitTextToSize(cleanPdfText(docTitle), contentW);
      pdf.text(headerTitle[0], margin, 13.5);
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(8.8);
      pdf.setTextColor(148, 163, 184);
      const subLine = `${context.sua_empresa || 'FluxoVendas Studio'}  |  Nicho: ${context.nicho || 'Geral'}  |  Tom: ${context.tom || 'Consultivo'}`;
      pdf.text(pdf.splitTextToSize(cleanPdfText(subLine), contentW)[0], margin, 21);

      y = 38;

      scriptsList.forEach((sc, idx) => {
        const filledBody = cleanPdfText(fillVariablesFn(sc.body, context, false));

        // Define fonte/tamanho ANTES de splitTextToSize para cálculo exato de largura!
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(12);
        const titleLines = pdf.splitTextToSize(cleanPdfText(sc.title), contentW);

        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(10);
        const bodyLines = pdf.splitTextToSize(filledBody, contentW);

        const neededH = titleLines.length * 6 + 14 + Math.min(bodyLines.length, 4) * 5.2;

        if (idx > 0 && y + neededH > pageH - 18) {
          pdf.addPage();
          y = 20;
        }

        pdf.setTextColor(15, 23, 42);
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(12);
        pdf.text(titleLines, margin, y);
        y += titleLines.length * 5.8;

        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(8.5);
        pdf.setTextColor(59, 130, 246);
        pdf.text(cleanPdfText(`Canal: ${sc.channel || 'WhatsApp'}   •   Etapa: ${sc.stageTag || 'Geral'}`), margin, y);
        y += 6.5;

        pdf.setTextColor(30, 41, 59);
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(10);
        bodyLines.forEach(line => {
          if (y > pageH - 16) {
            pdf.addPage();
            y = 20;
          }
          pdf.text(line, margin, y);
          y += 5.2;
        });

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

      const pdfBlob = pdf.output('blob');
      triggerDownload(pdfBlob, sanitizeFilename(docTitle) + '.pdf');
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
      openPrintPdfFallback(docTitle, `<div style="padding:28px;font-family:Segoe UI,Arial,sans-serif;">${blocks}</div>`, '#ffffff', 'A4');
    }
  }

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

  function buildScriptCardSvg(sc, context, fillVariablesFn) {
    const filledText = fillVariablesFn(sc.body, context, false);
    const width = 980;
    const padX = 58;
    const innerW = width - padX * 2;

    const titleWrap = wrapByWidth(sc.title || 'Script', innerW, 23, '700');
    const bodyWrap = wrapByWidth(filledText, innerW, 15.5, '400');

    const titleLineH = 31;
    const bodyLineH = 25;
    const headerTop = 98;
    const divY = headerTop + titleWrap.lines.length * titleLineH + 10;
    const bodyStartY = divY + 36;
    const bodyHeight = Math.max(120, bodyWrap.lines.length * bodyLineH);
    const height = Math.ceil(bodyStartY + bodyHeight + 76);

    const parts = [
      `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`,
      `<rect width="100%" height="100%" fill="#0d131b"/>`,
      `<rect x="24" y="24" width="${width - 48}" height="${height - 48}" rx="18" fill="#141c26" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>`,
      `<rect x="24" y="24" width="${width - 48}" height="7" rx="3.5" fill="#3b82f6"/>`
    ];

    const metaLabel = `${sc.channel || 'WhatsApp'}  •  ${sc.stageTag || 'Script'}`;
    parts.push(`<text x="${padX}" y="68" fill="#60a5fa" font-size="13.5" font-weight="700" font-family="${SVG_FONT}">${escapeXml(metaLabel.toUpperCase())}</text>`);

    titleWrap.lines.forEach((ln, idx) => {
      parts.push(`<text x="${padX}" y="${headerTop + idx * titleLineH}" fill="#ffffff" font-size="23" font-weight="700" font-family="${SVG_FONT}">${escapeXml(ln)}</text>`);
    });

    parts.push(`<line x1="${padX}" y1="${divY}" x2="${width - padX}" y2="${divY}" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>`);

    bodyWrap.lines.forEach((ln, idx) => {
      parts.push(`<text x="${padX}" y="${bodyStartY + idx * bodyLineH}" fill="#e2e8f0" font-size="15.5" font-weight="400" font-family="${SVG_FONT}">${escapeXml(ln)}</text>`);
    });

    const footText = `${context.sua_empresa || 'FluxoVendas Studio'}  •  ${context.nicho || ''}`;
    parts.push(`<text x="${padX}" y="${height - 42}" fill="#64748b" font-size="12.5" font-weight="600" font-family="${SVG_FONT}">${escapeXml(footText)}</text>`);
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
