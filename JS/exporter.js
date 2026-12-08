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
  // 4. NOVO GERADOR DE PDF MODERNO (MONTSERRAT + SVG + CAPA + SUMÁRIO + FLUXO)
  // =========================================================================
  const PDF_FONT = 'Montserrat, "Segoe UI", Arial, sans-serif';
  const PDF_W = 1240; // A4 Portrait @ 150 DPI
  const PDF_H = 1754;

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
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>'
  };

  const iconCache = {};
  function loadSvgIcon(name, color = '#2563EB') {
    const key = `${name}_${color}`;
    if (iconCache[key]) return Promise.resolve(iconCache[key]);
    const path = SVG_ICONS[name] || SVG_ICONS.whatsapp;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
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
    const id = String(sc.id || '');
    const st = String(sc.stageTag || '').toLowerCase();
    if (sc.category === 'atendimento' || id.startsWith('sc-at-') || id === 'sc-fechamento' || st.includes('call')) {
      return { key: 'call', title: 'Roteiro de Ligação e Reunião', accent: '#059669', soft: '#ECFDF5', icon: 'meeting' };
    }
    if (id.startsWith('sc-fu-') || st.includes('follow-up')) {
      return { key: 'followup', title: 'Cadência de Follow-up (Sem Resposta)', accent: '#0D9488', soft: '#F0FDFA', icon: 'clock' };
    }
    if (id === 'sc-noshow' || id.startsWith('sc-rem-') || st.includes('remarca') || st.includes('lembrete')) {
      return { key: 'remarcacao', title: 'Confirmação e Fluxo de Remarcação', accent: '#7C3AED', soft: '#F5F3FF', icon: 'phone' };
    }
    if (id.startsWith('sc-ff-') || id === 'sc-follow-infinito' || st.includes('fechamento') || st.includes('reativa')) {
      return { key: 'fechamento', title: 'Follow de Fechamento e Reativação', accent: '#0284C7', soft: '#F0F9FF', icon: 'check' };
    }
    if (sc.category === 'custom') {
      return { key: 'custom', title: 'Scripts Personalizados', accent: '#D97706', soft: '#FFFBEB', icon: 'doc' };
    }
    return { key: 'entrada', title: 'Entrada, Conexão e Qualificação', accent: '#2563EB', soft: '#EFF6FF', icon: 'whatsapp' };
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

  function drawArrowLine(ctx, x1, y1, x2, y2, color = '#94A3B8', width = 2.5) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    const angle = Math.atan2(y2 - y1, x2 - x1);
    const head = 10;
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
    // Fundo claro editorial
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, PDF_W, PDF_H);

    // Barra superior sutil
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, PDF_W, 88);
    ctx.fillStyle = '#E2E8F0';
    ctx.fillRect(0, 88, PDF_W, 1.5);

    // Barra lateral fina de acento no topo
    ctx.fillStyle = '#2563EB';
    ctx.fillRect(0, 0, PDF_W, 6);

    const mx = 74;
    if (logoImg) {
      const maxH = 42;
      const maxW = 150;
      const r = Math.min(maxW / logoImg.width, maxH / logoImg.height);
      const lw = logoImg.width * r;
      const lh = logoImg.height * r;
      ctx.drawImage(logoImg, mx, 26 + (maxH - lh) / 2, lw, lh);

      ctx.font = `600 17px ${PDF_FONT}`;
      ctx.fillStyle = '#64748B';
      ctx.fillText(headerTitle, mx + lw + 22, 54);
    } else {
      ctx.font = `800 18px ${PDF_FONT}`;
      ctx.fillStyle = '#0F172A';
      ctx.fillText(businessName.toUpperCase(), mx, 53);
      const bw = ctx.measureText(businessName.toUpperCase()).width;
      ctx.fillStyle = '#CBD5E1';
      ctx.fillRect(mx + bw + 16, 36, 1.5, 22);
      ctx.font = `600 16px ${PDF_FONT}`;
      ctx.fillStyle = '#64748B';
      ctx.fillText(headerTitle, mx + bw + 32, 53);
    }

    // Rodapé limpo
    ctx.fillStyle = '#E2E8F0';
    ctx.fillRect(mx, PDF_H - 76, PDF_W - mx * 2, 1.5);
    ctx.font = `500 15px ${PDF_FONT}`;
    ctx.fillStyle = '#64748B';
    ctx.fillText(`${businessName}  |  Playbook Comercial`, mx, PDF_H - 42);

    const pText = `Página ${pageNum} de ${totalPages}`;
    const pw = ctx.measureText(pText).width;
    ctx.font = `700 15px ${PDF_FONT}`;
    ctx.fillStyle = '#0F172A';
    ctx.fillText(pText, PDF_W - mx - pw, PDF_H - 42);
  }

  function renderCoverPage(opts) {
    const { canvas, ctx } = createA4Canvas();
    const { docTitle, businessName, businessType, attendant, nichesInDoc, scriptsCount, logoImg, icons } = opts;

    // Fundo escuro moderno com degradê
    const grad = ctx.createLinearGradient(0, 0, PDF_W, PDF_H);
    grad.addColorStop(0, '#0B1220');
    grad.addColorStop(0.55, '#111C33');
    grad.addColorStop(1, '#0F172A');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, PDF_W, PDF_H);

    // Formas geométricas sutis de fundo
    ctx.save();
    ctx.fillStyle = 'rgba(37, 99, 235, 0.14)';
    ctx.beginPath();
    ctx.arc(PDF_W - 110, 220, 320, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(14, 165, 233, 0.10)';
    ctx.beginPath();
    ctx.arc(140, PDF_H - 220, 280, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Faixa superior de destaque
    const barGrad = ctx.createLinearGradient(0, 0, PDF_W, 0);
    barGrad.addColorStop(0, '#2563EB');
    barGrad.addColorStop(0.5, '#0EA5E9');
    barGrad.addColorStop(1, '#10B981');
    ctx.fillStyle = barGrad;
    ctx.fillRect(0, 0, PDF_W, 14);

    const mx = 96;
    const innerW = PDF_W - mx * 2;
    let y = 135;

    // Cabeçalho adaptativo: COM logo da agência ou SEM logo (equilibrado e limpo)
    if (logoImg) {
      const maxLogoW = 360;
      const maxLogoH = 128;
      const r = Math.min(maxLogoW / logoImg.width, maxLogoH / logoImg.height);
      const lw = logoImg.width * r;
      const lh = logoImg.height * r;

      drawRoundRect(ctx, mx, y - 16, lw + 44, lh + 32, 20);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
      ctx.fill();
      ctx.drawImage(logoImg, mx + 22, y, lw, lh);
      y += lh + 72;
    } else {
      // Layout editorial sem logo (zero espaço vazio ou caixa quebrada)
      drawRoundRect(ctx, mx, y, 64, 64, 16);
      ctx.fillStyle = 'rgba(37, 99, 235, 0.22)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(96, 165, 250, 0.55)';
      ctx.lineWidth = 2;
      ctx.stroke();
      if (icons.layersWhite) ctx.drawImage(icons.layersWhite, mx + 15, y + 15, 34, 34);

      ctx.font = `700 22px ${PDF_FONT}`;
      ctx.fillStyle = '#93C5FD';
      ctx.fillText(businessName.toUpperCase(), mx + 84, y + 29);

      ctx.font = `500 16px ${PDF_FONT}`;
      ctx.fillStyle = '#94A3B8';
      ctx.fillText(businessType === 'empresa' ? 'PLAYBOOK COMERCIAL EMPRESARIAL' : 'PLAYBOOK DE ATENDIMENTO DO ESCRITÓRIO', mx + 84, y + 54);
      y += 140;
    }

    // Pill superior de categoria
    const pillLabel = nichesInDoc.length > 1
      ? `GUIA ESTRATÉGICO COM ${nichesInDoc.length} TESES`
      : `${(nichesInDoc[0]?.group || 'PLAYBOOK COMERCIAL').toUpperCase()}`;
    ctx.font = `700 17px ${PDF_FONT}`;
    const pillW = Math.min(innerW, ctx.measureText(pillLabel).width + 44);
    drawRoundRect(ctx, mx, y, pillW, 42, 21);
    ctx.fillStyle = 'rgba(37, 99, 235, 0.22)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(96, 165, 250, 0.5)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#93C5FD';
    ctx.fillText(pillLabel, mx + 22, y + 27);
    y += 96;

    // Título Principal
    const titleLines = wrapCanvasText(ctx, docTitle, innerW, `800 62px ${PDF_FONT}`);
    ctx.font = `800 62px ${PDF_FONT}`;
    ctx.fillStyle = '#FFFFFF';
    titleLines.slice(0, 3).forEach(ln => {
      ctx.fillText(ln, mx, y);
      y += 76;
    });

    // Linha de acento
    y += 12;
    ctx.fillStyle = '#3B82F6';
    drawRoundRect(ctx, mx, y, 130, 7, 3.5);
    ctx.fill();
    y += 54;

    // Subtítulo com foco prático
    const subText = nichesInDoc.length === 1
      ? `Fluxograma didático e roteiros práticos para ${nichesInDoc[0].label}, preparados para aplicação imediata por ${businessType === 'empresa' ? 'sua empresa' : 'seu escritório'}.`
      : `Fluxogramas didáticos por nicho e roteiros objetivos de abordagem, follow-up e fechamento preparados para ${businessName}.`;
    const subLines = wrapCanvasText(ctx, subText, innerW - 40, `500 24px ${PDF_FONT}`);
    ctx.font = `500 24px ${PDF_FONT}`;
    ctx.fillStyle = '#CBD5E1';
    subLines.forEach(ln => {
      ctx.fillText(ln, mx, y);
      y += 38;
    });

    // Pills de Teses cobertas
    y += 28;
    let px = mx;
    const maxShow = Math.min(nichesInDoc.length, 6);
    for (let i = 0; i < maxShow; i++) {
      const n = nichesInDoc[i];
      const txt = `${n.label} (${n.commType})`;
      ctx.font = `600 16px ${PDF_FONT}`;
      const tw = ctx.measureText(txt).width + 32;
      if (px + tw > PDF_W - mx) {
        px = mx;
        y += 48;
      }
      drawRoundRect(ctx, px, y, tw, 36, 18);
      ctx.fillStyle = n.isB2B ? 'rgba(59, 130, 246, 0.2)' : 'rgba(16, 185, 129, 0.18)';
      ctx.fill();
      ctx.strokeStyle = n.isB2B ? 'rgba(96, 165, 250, 0.45)' : 'rgba(52, 211, 153, 0.45)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.fillStyle = n.isB2B ? '#BFDBFE' : '#A7F3D0';
      ctx.fillText(txt, px + 16, y + 23);
      px += tw + 12;
    }
    if (nichesInDoc.length > maxShow) {
      const extraTxt = `+ ${nichesInDoc.length - maxShow} teses`;
      ctx.font = `600 16px ${PDF_FONT}`;
      const tw = ctx.measureText(extraTxt).width + 28;
      drawRoundRect(ctx, px, y, tw, 36, 18);
      ctx.fillStyle = 'rgba(255,255,255,0.1)';
      ctx.fill();
      ctx.fillStyle = '#E2E8F0';
      ctx.fillText(extraTxt, px + 14, y + 23);
    }

    // Card inferior de metadados limpos
    const cardY = PDF_H - 340;
    const cardH = 220;
    drawRoundRect(ctx, mx, cardY, innerW, cardH, 22);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    const dateStr = new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
    const cols = [
      { label: businessType === 'empresa' ? 'EMPRESA' : 'ESCRITÓRIO', value: businessName, icon: icons.briefcaseBlue },
      { label: 'ATENDENTE', value: attendant || 'Equipe Comercial', icon: icons.userBlue },
      { label: 'CONTEÚDO', value: `${scriptsCount} scripts | ${nichesInDoc.length} ${nichesInDoc.length === 1 ? 'tese' : 'teses'}`, icon: icons.bookBlue },
      { label: 'DATA DE EMISSÃO', value: dateStr, icon: icons.clockBlue }
    ];

    const colW = (innerW - 72) / 2;
    cols.forEach((col, i) => {
      const cx = mx + 36 + (i % 2) * colW;
      const cy = cardY + 52 + Math.floor(i / 2) * 92;
      if (col.icon) ctx.drawImage(col.icon, cx, cy - 22, 26, 26);
      ctx.font = `700 13px ${PDF_FONT}`;
      ctx.fillStyle = '#94A3B8';
      ctx.fillText(col.label, cx + 38, cy - 10);
      ctx.font = `700 21px ${PDF_FONT}`;
      ctx.fillStyle = '#FFFFFF';
      const valLine = wrapCanvasText(ctx, col.value, colW - 54, `700 21px ${PDF_FONT}`)[0] || col.value;
      ctx.fillText(valLine, cx + 38, cy + 18);
    });

    return canvas;
  }

  function renderTocPage(opts) {
    const { canvas, ctx } = createA4Canvas();
    const { tocItems, nichesInDoc, businessName, logoImg, totalPages, icons } = opts;

    drawPageChrome(ctx, {
      headerTitle: 'Sumário do Playbook',
      businessName,
      logoImg,
      pageNum: 2,
      totalPages
    });

    const mx = 74;
    const innerW = PDF_W - mx * 2;
    let y = 160;

    // Cabeçalho da página
    if (icons.bookBlue) ctx.drawImage(icons.bookBlue, mx, y - 34, 40, 40);
    ctx.font = `800 38px ${PDF_FONT}`;
    ctx.fillStyle = '#0F172A';
    ctx.fillText('Sumário', mx + 54, y);
    y += 28;
    ctx.font = `500 18px ${PDF_FONT}`;
    ctx.fillStyle = '#64748B';
    ctx.fillText('Navegue rapidamente pelos fluxogramas visuais e etapas de abordagem.', mx, y + 12);
    y += 54;

    // Box de teses incluídas
    drawRoundRect(ctx, mx, y, innerW, 118, 16);
    ctx.fillStyle = '#EFF6FF';
    ctx.fill();
    ctx.strokeStyle = '#BFDBFE';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.font = `700 14px ${PDF_FONT}`;
    ctx.fillStyle = '#1D4ED8';
    ctx.fillText('TESES SELECIONADAS NESTE MATERIAL', mx + 24, y + 32);

    const thesesSummary = nichesInDoc.map(n => `${n.label} (${n.group})`).join('   •   ');
    const tsLines = wrapCanvasText(ctx, thesesSummary, innerW - 48, `600 16px ${PDF_FONT}`);
    ctx.font = `600 16px ${PDF_FONT}`;
    ctx.fillStyle = '#1E293B';
    tsLines.slice(0, 3).forEach((ln, idx) => {
      ctx.fillText(ln, mx + 24, y + 60 + idx * 24);
    });
    y += 152;

    // Lista de itens do Sumário
    const maxItems = Math.min(tocItems.length, 16);
    for (let i = 0; i < maxItems; i++) {
      const item = tocItems[i];
      const rowH = item.isSub ? 54 : 66;
      if (y + rowH > PDF_H - 110) break;

      drawRoundRect(ctx, mx, y, innerW, rowH - 8, 12);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Barra lateral colorida
      ctx.fillStyle = item.accent || '#2563EB';
      drawRoundRect(ctx, mx, y, 7, rowH - 8, 4);
      ctx.fill();

      // Número da seção
      const numStr = String(i + 1).padStart(2, '0');
      ctx.font = `800 16px ${PDF_FONT}`;
      ctx.fillStyle = item.accent || '#2563EB';
      ctx.fillText(numStr, mx + 24, y + (rowH - 8) / 2 + 6);

      // Título + subtítulo
      ctx.font = `700 18px ${PDF_FONT}`;
      ctx.fillStyle = '#0F172A';
      const titleX = mx + 64;
      const titleMaxW = innerW - 210;
      const tLine = wrapCanvasText(ctx, item.title, titleMaxW, `700 18px ${PDF_FONT}`)[0] || item.title;
      ctx.fillText(tLine, titleX, y + (item.subtitle ? 25 : (rowH - 8) / 2 + 6));

      if (item.subtitle) {
        ctx.font = `500 13.5px ${PDF_FONT}`;
        ctx.fillStyle = '#64748B';
        const sLine = wrapCanvasText(ctx, item.subtitle, titleMaxW, `500 13.5px ${PDF_FONT}`)[0] || item.subtitle;
        ctx.fillText(sLine, titleX, y + 46);
      }

      // Badge da página
      const pgLabel = `Pág. ${String(item.page).padStart(2, '0')}`;
      ctx.font = `700 15px ${PDF_FONT}`;
      const pgW = ctx.measureText(pgLabel).width + 24;
      drawRoundRect(ctx, mx + innerW - pgW - 18, y + (rowH - 8 - 30) / 2, pgW, 30, 15);
      ctx.fillStyle = '#F1F5F9';
      ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.fillText(pgLabel, mx + innerW - pgW - 6, y + (rowH - 8) / 2 + 5);

      y += rowH;
    }

    return canvas;
  }

  function renderNicheFlowchartPage(opts) {
    const { canvas, ctx } = createA4Canvas();
    const { niche, businessName, logoImg, pageNum, totalPages, icons } = opts;

    drawPageChrome(ctx, {
      headerTitle: `Fluxograma de Atendimento: ${niche.label}`,
      businessName,
      logoImg,
      pageNum,
      totalPages
    });

    const mx = 68;
    const innerW = PDF_W - mx * 2;
    let y = 148;

    // Cabeçalho do fluxograma
    if (icons.flowBlue) ctx.drawImage(icons.flowBlue, mx, y - 32, 36, 36);
    ctx.font = `800 30px ${PDF_FONT}`;
    ctx.fillStyle = '#0F172A';
    const titleLn = wrapCanvasText(ctx, `Fluxograma: ${niche.label}`, innerW - 180, `800 30px ${PDF_FONT}`)[0];
    ctx.fillText(titleLn, mx + 48, y);

    // Badge B2B/B2C
    const badgeTxt = niche.isB2B ? 'FLUXO B2B' : 'FLUXO B2C';
    ctx.font = `700 14px ${PDF_FONT}`;
    const bW = ctx.measureText(badgeTxt).width + 28;
    drawRoundRect(ctx, PDF_W - mx - bW, y - 28, bW, 32, 16);
    ctx.fillStyle = niche.isB2B ? '#DBEAFE' : '#D1FAE5';
    ctx.fill();
    ctx.fillStyle = niche.isB2B ? '#1D4ED8' : '#047857';
    ctx.fillText(badgeTxt, PDF_W - mx - bW + 14, y - 7);

    y += 30;
    ctx.font = `500 16px ${PDF_FONT}`;
    ctx.fillStyle = '#475569';
    ctx.fillText(`Área: ${niche.group}  |  Ordem exata de abordagem e momento de envio de cada mensagem`, mx, y);
    y += 38;

    // Helper de nó do fluxograma
    function drawStepCard(x, cy, w, h, cfg) {
      drawRoundRect(ctx, x, cy, w, h, 14);
      ctx.fillStyle = cfg.bg || '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = cfg.border || '#CBD5E1';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Barra lateral
      ctx.fillStyle = cfg.accent || '#2563EB';
      drawRoundRect(ctx, x, cy, 8, h, 4);
      ctx.fill();

      // Timing pill no topo
      ctx.font = `700 12px ${PDF_FONT}`;
      ctx.fillStyle = cfg.accent || '#2563EB';
      ctx.fillText(cfg.timing.toUpperCase(), x + 22, cy + 24);

      // Ícone no canto direito
      if (cfg.iconImg) {
        ctx.drawImage(cfg.iconImg, x + w - 38, cy + 12, 22, 22);
      }

      // Título da etapa
      ctx.font = `700 16.5px ${PDF_FONT}`;
      ctx.fillStyle = '#0F172A';
      const tl = wrapCanvasText(ctx, cfg.title, w - 58, `700 16.5px ${PDF_FONT}`)[0];
      ctx.fillText(tl, x + 22, cy + 50);

      // Descrição prática
      ctx.font = `500 13.5px ${PDF_FONT}`;
      ctx.fillStyle = '#475569';
      const dl = wrapCanvasText(ctx, cfg.desc, w - 36, `500 13.5px ${PDF_FONT}`);
      dl.slice(0, 2).forEach((ln, idx) => {
        ctx.fillText(ln, x + 22, cy + 72 + idx * 18);
      });
    }

    // 1. ENTRADA NO TOPO (CENTRALIZADA)
    const topW = 540;
    const topX = (PDF_W - topW) / 2;
    drawStepCard(topX, y, topW, 104, {
      timing: 'Passo 1  |  Imediato (até 5 minutos)',
      title: 'Primeiro Contato no WhatsApp',
      desc: `Enviar abordagem inicial sobre ${niche.context.nicho} com pergunta aberta.`,
      accent: '#2563EB',
      border: '#93C5FD',
      bg: '#EFF6FF',
      iconImg: icons.whatsappBlue
    });

    // Seta para caixa de decisão
    const decY = y + 132;
    drawArrowLine(ctx, PDF_W / 2, y + 104, PDF_W / 2, decY, '#64748B');

    // Decisão Central
    const decW = 340;
    const decH = 54;
    const decX = (PDF_W - decW) / 2;
    drawRoundRect(ctx, decX, decY, decW, decH, 27);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    ctx.font = `700 16px ${PDF_FONT}`;
    ctx.fillStyle = '#FFFFFF';
    const dLabel = 'O lead respondeu à abordagem?';
    ctx.fillText(dLabel, PDF_W / 2 - ctx.measureText(dLabel).width / 2, decY + 33);

    // 2. DUAS COLUNAS: SIM (ESQUERDA) E NÃO (DIREITA)
    const colGap = 44;
    const colW = (innerW - colGap) / 2;
    const leftX = mx;
    const rightX = mx + colW + colGap;
    const laneTop = decY + 106;

    // Linhas de ramificação SIM / NÃO
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(decX, decY + decH / 2);
    ctx.lineTo(leftX + colW / 2, decY + decH / 2);
    ctx.lineTo(leftX + colW / 2, laneTop - 4);
    ctx.stroke();
    drawArrowLine(ctx, leftX + colW / 2, laneTop - 16, leftX + colW / 2, laneTop, '#10B981');

    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(decX + decW, decY + decH / 2);
    ctx.lineTo(rightX + colW / 2, decY + decH / 2);
    ctx.lineTo(rightX + colW / 2, laneTop - 4);
    ctx.stroke();
    drawArrowLine(ctx, rightX + colW / 2, laneTop - 16, rightX + colW / 2, laneTop, '#F59E0B');

    // Badges SIM / NÃO
    drawRoundRect(ctx, leftX + colW / 2 - 115, decY + 12, 230, 30, 15);
    ctx.fillStyle = '#10B981';
    ctx.fill();
    ctx.font = `800 13px ${PDF_FONT}`;
    ctx.fillStyle = '#FFFFFF';
    const simT = 'SIM: CONVERSA ATIVA';
    ctx.fillText(simT, leftX + colW / 2 - ctx.measureText(simT).width / 2, decY + 32);

    drawRoundRect(ctx, rightX + colW / 2 - 115, decY + 12, 230, 30, 15);
    ctx.fillStyle = '#D97706';
    ctx.fill();
    ctx.font = `800 13px ${PDF_FONT}`;
    ctx.fillStyle = '#FFFFFF';
    const naoT = 'NÃO: CADÊNCIA FOLLOW-UP';
    ctx.fillText(naoT, rightX + colW / 2 - ctx.measureText(naoT).width / 2, decY + 32);

    // Passos da Coluna Esquerda (SIM)
    const leftSteps = [
      {
        timing: 'Passo 2  |  Na resposta',
        title: 'Conexão e Esclarecimento',
        desc: 'Acolher o relato e fazer a 2ª e 3ª pergunta específica da tese.',
        accent: '#2563EB', border: '#CBD5E1', iconImg: icons.whatsappBlue
      },
      {
        timing: 'Passo 3  |  Qualificação',
        title: 'Documentos e Convite para Voz',
        desc: `Solicitar ${niche.context.doc_pedir} e convidar para ${niche.isB2B ? 'reunião por vídeo' : 'ligação ou vídeo'}.`,
        accent: '#2563EB', border: '#CBD5E1', iconImg: icons.phoneBlue
      },
      {
        timing: 'Passo 4  |  Dia do Atendimento',
        title: 'Lembrete Anti No-Show + Call',
        desc: 'Confirmar horário pela manhã e conduzir abertura, perguntas e solução na voz.',
        accent: '#059669', border: '#A7F3D0', bg: '#ECFDF5', iconImg: icons.meetingGreen
      },
      {
        timing: 'Passo 5  |  Pós-Atendimento (D0 a D8)',
        title: 'Envio de Contrato e Fechamento',
        desc: 'Enviar proposta/contrato no Dia 0 e acompanhar nos Dias 1, 2, 4, 6 e 8.',
        accent: '#0284C7', border: '#BAE6FD', bg: '#F0F9FF', iconImg: icons.checkSky
      }
    ];

    let ly = laneTop;
    leftSteps.forEach((st, idx) => {
      drawStepCard(leftX, ly, colW, 108, st);
      if (idx < leftSteps.length - 1) {
        drawArrowLine(ctx, leftX + colW / 2, ly + 108, leftX + colW / 2, ly + 132, '#94A3B8');
      }
      ly += 132;
    });

    // Passos da Coluna Direita (NÃO -> Follow-up)
    const rightSteps = [
      {
        timing: 'Dia 1  |  24h sem resposta',
        title: 'Contato Imediato',
        desc: 'Mensagem leve abrindo espaço para responder por texto ou áudio curto.',
        accent: '#0D9488', border: '#99F6E4', iconImg: icons.whatsappTeal
      },
      {
        timing: 'Dia 2  |  48h sem resposta',
        title: 'Prova Social Real',
        desc: 'Compartilhar resultado parecido para despertar confiança e urgência.',
        accent: '#0D9488', border: '#99F6E4', iconImg: icons.docTeal
      },
      {
        timing: 'Dia 3 e Dia 5  |  Reativação',
        title: 'Alerta de Prazo e Pré Break',
        desc: 'Lembrar o risco do tempo e oferecer resposta rápida por números (1, 2 ou 3).',
        accent: '#D97706', border: '#FDE68A', iconImg: icons.clockAmber
      },
      {
        timing: 'Dia 7 e Mensal  |  Encerramento',
        title: 'Break Final e Follow Infinito',
        desc: 'Encerrar cadência ativa com elegância e manter contato mensal de valor.',
        accent: '#64748B', border: '#CBD5E1', iconImg: icons.whatsappSlate
      }
    ];

    let ry = laneTop;
    rightSteps.forEach((st, idx) => {
      drawStepCard(rightX, ry, colW, 108, st);
      if (idx < rightSteps.length - 1) {
        drawArrowLine(ctx, rightX + colW / 2, ry + 108, rightX + colW / 2, ry + 132, '#94A3B8');
      }
      ry += 132;
    });

    // 3. FAIXA DE REMARCAÇÃO (NO-SHOW)
    const remY = Math.max(ly, ry) + 12;
    drawRoundRect(ctx, mx, remY, innerW, 134, 16);
    ctx.fillStyle = '#F5F3FF';
    ctx.fill();
    ctx.strokeStyle = '#DDD6FE';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.font = `800 15px ${PDF_FONT}`;
    ctx.fillStyle = '#6D28D9';
    ctx.fillText('SE O LEAD FALTAR AO HORÁRIO (FLUXO DE REMARCAÇÃO)', mx + 24, remY + 32);

    const remStages = [
      { day: 'DIA 1', label: 'Ligação / Acolhimento' },
      { day: 'DIA 2', label: 'Recado em Vídeo' },
      { day: 'DIA 3', label: 'Áudio no WhatsApp' },
      { day: 'DIA 5', label: 'Pré Break' },
      { day: 'DIA 7', label: 'Break Final' }
    ];
    const rGap = 18;
    const rBoxW = (innerW - 48 - rGap * 4) / 5;
    remStages.forEach((rs, idx) => {
      const rx = mx + 24 + idx * (rBoxW + rGap);
      const rby = remY + 48;
      drawRoundRect(ctx, rx, rby, rBoxW, 66, 10);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = '#C4B5FD';
      ctx.lineWidth = 1.3;
      ctx.stroke();

      ctx.font = `800 12px ${PDF_FONT}`;
      ctx.fillStyle = '#7C3AED';
      ctx.fillText(rs.day, rx + 12, rby + 24);
      ctx.font = `600 13px ${PDF_FONT}`;
      ctx.fillStyle = '#1E293B';
      const rl = wrapCanvasText(ctx, rs.label, rBoxW - 22, `600 13px ${PDF_FONT}`);
      rl.slice(0, 2).forEach((ln, li) => ctx.fillText(ln, rx + 12, rby + 44 + li * 15));

      if (idx < remStages.length - 1) {
        drawArrowLine(ctx, rx + rBoxW, rby + 33, rx + rBoxW + rGap, rby + 33, '#8B5CF6', 2);
      }
    });

    // 4. RODAPÉ DIDÁTICO COM DOCUMENTOS E PRAZO DA TESE
    const footY = remY + 156;
    drawRoundRect(ctx, mx, footY, innerW, 134, 16);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.font = `800 14px ${PDF_FONT}`;
    ctx.fillStyle = '#0F172A';
    ctx.fillText(`PONTO DE ATENÇÃO DA TESE: ${niche.label.toUpperCase()}`, mx + 24, footY + 32);

    ctx.font = `600 14.5px ${PDF_FONT}`;
    ctx.fillStyle = '#334155';
    const docLines = wrapCanvasText(ctx, `Documentos-chave: ${niche.context.doc_pedir}.`, innerW - 48, `600 14.5px ${PDF_FONT}`);
    docLines.slice(0, 2).forEach((ln, idx) => ctx.fillText(ln, mx + 24, footY + 60 + idx * 21));

    const prLines = wrapCanvasText(ctx, `Urgência real: ${niche.context.prazo_urgencia}.`, innerW - 48, `500 14.5px ${PDF_FONT}`);
    ctx.font = `500 14.5px ${PDF_FONT}`;
    ctx.fillStyle = '#475569';
    prLines.slice(0, 2).forEach((ln, idx) => ctx.fillText(ln, mx + 24, footY + 100 + idx * 20));

    return canvas;
  }

  function paginateScriptCards(scriptsList, context, fillVariablesFn, activeNicheId) {
    // Agrupa por seção lógica mantendo ordem natural
    const probe = createA4Canvas().ctx;
    const mx = 74;
    const innerW = PDF_W - mx * 2;
    const bubbleInnerW = innerW - 76;
    const topStart = 140;
    const bottomLimit = PDF_H - 108;

    const sectionOrder = ['entrada', 'followup', 'remarcacao', 'fechamento', 'call', 'custom'];
    const grouped = {};
    scriptsList.forEach((sc, idx) => {
      const sec = stageToSectionInfo(sc);
      if (!grouped[sec.key]) grouped[sec.key] = { meta: sec, items: [] };
      const scNiche = FS.NichesDB ? FS.NichesDB.getNiche(sc.nicheId || activeNicheId) : null;
      const bodyClean = (FS.NichesDB ? FS.NichesDB.sanitizeNoEmDash(fillVariablesFn(sc.body, context, false, sc.nicheId)) : fillVariablesFn(sc.body, context, false)).trim();
      const bodyLines = wrapCanvasText(probe, bodyClean, bubbleInnerW, `500 17.5px ${PDF_FONT}`);
      const cardH = Math.max(154, 96 + bodyLines.length * 28 + 30);
      grouped[sec.key].items.push({
        index: idx + 1,
        sc,
        nicheLabel: scNiche ? scNiche.label : (context.nicho || ''),
        commType: scNiche ? scNiche.commType : '',
        bodyLines,
        cardH
      });
    });

    const pages = []; // [{ blocks: [{ type: 'section'|'card', ... }] }]
    const sectionFirstPageOffset = {};

    let currentPage = { blocks: [] };
    let y = topStart;

    sectionOrder.forEach(secKey => {
      const grp = grouped[secKey];
      if (!grp || !grp.items.length) return;

      const secHeaderH = 74;
      const firstCardH = grp.items[0].cardH;

      // Evita cabeçalho de seção órfão no fim da página
      if (currentPage.blocks.length > 0 && y + secHeaderH + firstCardH > bottomLimit) {
        pages.push(currentPage);
        currentPage = { blocks: [] };
        y = topStart;
      }

      sectionFirstPageOffset[secKey] = {
        pageOffset: pages.length,
        meta: grp.meta,
        count: grp.items.length
      };

      currentPage.blocks.push({ type: 'section', y, meta: grp.meta, count: grp.items.length });
      y += secHeaderH;

      grp.items.forEach(item => {
        if (y + item.cardH > bottomLimit && currentPage.blocks.length > 0) {
          pages.push(currentPage);
          currentPage = { blocks: [] };
          y = topStart;
        }
        currentPage.blocks.push({ type: 'card', y, item, meta: grp.meta });
        y += item.cardH + 20;
      });
    });

    if (currentPage.blocks.length > 0) pages.push(currentPage);
    return { scriptPages: pages, sectionFirstPageOffset };
  }

  function renderScriptPage(opts) {
    const { canvas, ctx } = createA4Canvas();
    const { pageObj, businessName, logoImg, pageNum, totalPages, icons } = opts;

    drawPageChrome(ctx, {
      headerTitle: 'Scripts Prontos para Uso',
      businessName,
      logoImg,
      pageNum,
      totalPages
    });

    const mx = 74;
    const innerW = PDF_W - mx * 2;

    pageObj.blocks.forEach(blk => {
      if (blk.type === 'section') {
        const { y, meta, count } = blk;
        drawRoundRect(ctx, mx, y, innerW, 56, 14);
        ctx.fillStyle = meta.soft;
        ctx.fill();
        ctx.strokeStyle = meta.accent + '44';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        const secIcon = icons[meta.icon + '_' + meta.accent] || icons.whatsappBlue;
        if (secIcon) ctx.drawImage(secIcon, mx + 18, y + 14, 28, 28);

        ctx.font = `800 21px ${PDF_FONT}`;
        ctx.fillStyle = '#0F172A';
        ctx.fillText(meta.title, mx + 58, y + 35);

        const cLabel = `${count} ${count === 1 ? 'script' : 'scripts'}`;
        ctx.font = `700 13px ${PDF_FONT}`;
        const cw = ctx.measureText(cLabel).width + 22;
        drawRoundRect(ctx, mx + innerW - cw - 16, y + 14, cw, 28, 14);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.fillStyle = meta.accent;
        ctx.fillText(cLabel, mx + innerW - cw - 5, y + 32);
      } else if (blk.type === 'card') {
        const { y, item, meta } = blk;
        const { sc, index, nicheLabel, bodyLines, cardH } = item;

        drawRoundRect(ctx, mx, y, innerW, cardH, 16);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Barra lateral colorida
        ctx.fillStyle = meta.accent;
        drawRoundRect(ctx, mx, y, 8, cardH, 4);
        ctx.fill();

        // Número + Título
        const numBadge = String(index).padStart(2, '0');
        drawRoundRect(ctx, mx + 24, y + 18, 38, 30, 8);
        ctx.fillStyle = meta.soft;
        ctx.fill();
        ctx.font = `800 14px ${PDF_FONT}`;
        ctx.fillStyle = meta.accent;
        ctx.fillText(numBadge, mx + 33, y + 38);

        ctx.font = `700 19px ${PDF_FONT}`;
        ctx.fillStyle = '#0F172A';
        const titleTxt = wrapCanvasText(ctx, sc.title || 'Script', innerW - 340, `700 19px ${PDF_FONT}`)[0];
        ctx.fillText(titleTxt, mx + 74, y + 39);

        // Canal com ícone SVG à direita
        const chKey = channelToIconKey(sc.channel);
        const chIcon = icons[chKey + '_#475569'] || icons.whatsappSlate;
        const chText = sc.channel || 'WhatsApp';
        ctx.font = `600 13.5px ${PDF_FONT}`;
        const chW = ctx.measureText(chText).width;
        if (chIcon) ctx.drawImage(chIcon, mx + innerW - chW - 48, y + 21, 20, 20);
        ctx.fillStyle = '#475569';
        ctx.fillText(chText, mx + innerW - chW - 22, y + 36);

        // Linha de metadados práticos: Etapa + Tese única do script
        ctx.font = `600 13px ${PDF_FONT}`;
        ctx.fillStyle = meta.accent;
        const stageText = sc.stageTag || 'Abordagem';
        ctx.fillText(stageText, mx + 74, y + 63);
        const stW = ctx.measureText(stageText).width;

        if (nicheLabel) {
          ctx.fillStyle = '#CBD5E1';
          ctx.fillText('|', mx + 74 + stW + 10, y + 63);
          ctx.fillStyle = '#64748B';
          const nlTxt = wrapCanvasText(ctx, nicheLabel, innerW - 140 - stW, `600 13px ${PDF_FONT}`)[0];
          ctx.fillText(nlTxt, mx + 74 + stW + 24, y + 63);
        }

        // Caixa da mensagem pronta (estilo conversa limpa)
        const boxY = y + 78;
        const boxH = cardH - 96;
        drawRoundRect(ctx, mx + 24, boxY, innerW - 48, boxH, 12);
        ctx.fillStyle = '#F8FAFC';
        ctx.fill();
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.font = `500 17.5px ${PDF_FONT}`;
        ctx.fillStyle = '#1E293B';
        bodyLines.forEach((ln, li) => {
          ctx.fillText(ln, mx + 44, boxY + 34 + li * 28);
        });
      }
    });

    return canvas;
  }

  async function exportScriptsPdf(scriptsList, context, fillVariablesFn, docTitle, options = {}) {
    if (!scriptsList || !scriptsList.length) return;

    FS.Store.toast('Gerando PDF moderno com Montserrat, capa, sumário e fluxograma...');
    await new Promise(r => setTimeout(r, 30));

    try {
      // Garante carregamento da fonte Montserrat antes de renderizar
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
        } catch (e) { /* segue com fallback se offline */ }
      }

      const activeNicheId = options.activeNicheId || (FS.Store && FS.Store.getState().activeNicheId) || 'marketing_juridico';
      const businessType = (context && context.businessType) || 'escritorio';
      const businessName = (context && context.sua_empresa) || (businessType === 'empresa' ? 'Sua Empresa' : 'Seu Escritório');
      const attendant = (context && context.seu_nome) || 'Equipe Comercial';

      // Identifica todos os nichos/teses únicos presentes nos scripts exportados
      const nicheIds = [];
      scriptsList.forEach(sc => {
        const nid = sc.nicheId || activeNicheId;
        if (nid && !nicheIds.includes(nid)) nicheIds.push(nid);
      });
      if (!nicheIds.length) nicheIds.push(activeNicheId);

      const nichesInDoc = nicheIds.map(id => FS.NichesDB ? FS.NichesDB.getNiche(id) : {
        id,
        label: context.nicho || 'Geral',
        group: 'Atendimento',
        isB2B: true,
        commType: 'B2B',
        context: context
      });

      // Carrega logo opcional e ícones SVG em paralelo
      const [
        logoImg,
        layersWhite, briefcaseBlue, userBlue, bookBlue, clockBlue, flowBlue,
        whatsappBlue, phoneBlue, meetingGreen, checkSky, whatsappTeal, docTeal, clockAmber, whatsappSlate,
        icWppDark, icPhoneDark, icAudioDark, icVideoDark, icMeetingDark, icDocDark,
        secWpp, secClock, secPhone, secCheck, secMeet, secDoc
      ] = await Promise.all([
        loadImageSafe(options.agencyLogo || ''),
        loadSvgIcon('layers', '#FFFFFF'),
        loadSvgIcon('briefcase', '#60A5FA'),
        loadSvgIcon('user', '#60A5FA'),
        loadSvgIcon('book', '#2563EB'),
        loadSvgIcon('clock', '#60A5FA'),
        loadSvgIcon('flow', '#2563EB'),
        loadSvgIcon('whatsapp', '#2563EB'),
        loadSvgIcon('phone', '#2563EB'),
        loadSvgIcon('meeting', '#059669'),
        loadSvgIcon('check', '#0284C7'),
        loadSvgIcon('whatsapp', '#0D9488'),
        loadSvgIcon('doc', '#0D9488'),
        loadSvgIcon('clock', '#D97706'),
        loadSvgIcon('whatsapp', '#64748B'),
        loadSvgIcon('whatsapp', '#475569'),
        loadSvgIcon('phone', '#475569'),
        loadSvgIcon('audio', '#475569'),
        loadSvgIcon('video', '#475569'),
        loadSvgIcon('meeting', '#475569'),
        loadSvgIcon('doc', '#475569'),
        loadSvgIcon('whatsapp', '#2563EB'),
        loadSvgIcon('clock', '#0D9488'),
        loadSvgIcon('phone', '#7C3AED'),
        loadSvgIcon('check', '#0284C7'),
        loadSvgIcon('meeting', '#059669'),
        loadSvgIcon('doc', '#D97706')
      ]);

      const icons = {
        layersWhite, briefcaseBlue, userBlue, bookBlue, clockBlue, flowBlue,
        whatsappBlue, phoneBlue, meetingGreen, checkSky, whatsappTeal, docTeal, clockAmber, whatsappSlate,
        'whatsapp_#475569': icWppDark,
        'phone_#475569': icPhoneDark,
        'audio_#475569': icAudioDark,
        'video_#475569': icVideoDark,
        'meeting_#475569': icMeetingDark,
        'doc_#475569': icDocDark,
        'whatsapp_#2563EB': secWpp,
        'clock_#0D9488': secClock,
        'phone_#7C3AED': secPhone,
        'check_#0284C7': secCheck,
        'meeting_#059669': secMeet,
        'doc_#D97706': secDoc
      };

      // Pré-pagina os scripts para calcular a numeração exata do Sumário
      const { scriptPages, sectionFirstPageOffset } = paginateScriptCards(scriptsList, context, fillVariablesFn, activeNicheId);

      // Cálculo exato das páginas:
      // Pág 1: Capa
      // Pág 2: Sumário
      // Pág 3..(2 + nichesInDoc.length): Fluxograma visual por nicho
      // Restante: Páginas de scripts
      const firstFlowPage = 3;
      const firstScriptPage = firstFlowPage + nichesInDoc.length;
      const totalPages = firstScriptPage + scriptPages.length - 1;

      const tocItems = [];
      nichesInDoc.forEach((n, idx) => {
        tocItems.push({
          title: `Fluxograma Visual: ${n.label}`,
          subtitle: `${n.group} (${n.commType}) | Ordem das abordagens e momentos de envio`,
          page: firstFlowPage + idx,
          accent: n.isB2B ? '#2563EB' : '#059669'
        });
      });

      Object.keys(sectionFirstPageOffset).forEach(secKey => {
        const info = sectionFirstPageOffset[secKey];
        tocItems.push({
          title: info.meta.title,
          subtitle: `${info.count} ${info.count === 1 ? 'script pronto' : 'scripts prontos'} para envio`,
          page: firstScriptPage + info.pageOffset,
          accent: info.meta.accent,
          isSub: true
        });
      });

      // Renderiza todas as páginas em ordem
      const pageCanvases = [];
      pageCanvases.push(renderCoverPage({
        docTitle: docTitle || 'Playbook de Scripts Comerciais',
        businessName,
        businessType,
        attendant,
        nichesInDoc,
        scriptsCount: scriptsList.length,
        logoImg,
        icons
      }));

      pageCanvases.push(renderTocPage({
        tocItems,
        nichesInDoc,
        businessName,
        logoImg,
        totalPages,
        icons
      }));

      nichesInDoc.forEach((n, idx) => {
        pageCanvases.push(renderNicheFlowchartPage({
          niche: n,
          businessName,
          logoImg,
          pageNum: firstFlowPage + idx,
          totalPages,
          icons
        }));
      });

      scriptPages.forEach((pageObj, idx) => {
        pageCanvases.push(renderScriptPage({
          pageObj,
          businessName,
          logoImg,
          pageNum: firstScriptPage + idx,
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
        FS.Store.toast(`PDF moderno baixado (${totalPages} páginas)!`, 'success');
      } else {
        const imgsHtml = pageCanvases.map(cv => `<img src="${cv.toDataURL('image/jpeg', 0.94)}" style="width:210mm;height:297mm;display:block;page-break-after:always;"/>`).join('');
        openPrintPdfFallback(docTitle || 'Playbook de Scripts', imgsHtml, '#ffffff', 'A4');
      }
    } catch (err) {
      console.error(err);
      FS.Store.toast('Erro ao gerar o PDF. Tente novamente.', 'warning');
    }
  }

  function exportScriptsTxt(scriptsList, context, fillVariablesFn, docTitle) {
    if (!scriptsList || !scriptsList.length) return;
    const bizLabel = (context && context.businessType === 'empresa') ? 'Empresa' : 'Escritório';
    const header = [
      docTitle.toUpperCase(),
      `${bizLabel}: ${context.sua_empresa || 'FluxoVendas Studio'} | Nicho: ${context.nicho || 'Geral'}`,
      '='.repeat(68),
      ''
    ].join('\n');

    const body = scriptsList.map((sc, i) => {
      const text = fillVariablesFn(sc.body, context, false, sc.nicheId);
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
      const htmlBody = escapeXml(fillVariablesFn(sc.body, context, false, sc.nicheId)).replace(/\n/g, '<br/>');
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
      <body style="font-family:Montserrat, Arial, sans-serif;padding:24px;color:#0f172a;">
        <div style="background:#0f172a;color:#ffffff;padding:18px 22px;border-radius:8px;margin-bottom:24px;">
          <h1 style="margin:0 0 4px 0;font-size:18pt;">${escapeXml(docTitle)}</h1>
          <p style="margin:0;font-size:10pt;color:#94a3b8;">${escapeXml(context.sua_empresa || 'FluxoVendas Studio')} &bull; ${escapeXml(context.nicho || 'Geral')}</p>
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
