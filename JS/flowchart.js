/* ==========================================================================
   FluxoVendas Studio — Editor de Fluxograma (60fps, Zero Clutter)
   ========================================================================== */
window.FluxoStudio = window.FluxoStudio || {};

(function (FS) {
  let zoom = 0.56;
  let panX = 24;
  let panY = 20;

  let selectedNodeId = null;
  let selectedEdgeId = null;
  let connectMode = false;
  let connectSourceId = null;

  let isPanning = false;
  let panStart = { x: 0, y: 0 };
  let draggingNode = null;
  let draggingEl = null;
  let dragOffset = { x: 0, y: 0 };
  let rafId = null;

  function init() {
    const stage = document.getElementById('fcStage');
    const boardSelect = document.getElementById('fcBoardSelect');

    boardSelect.addEventListener('change', () => {
      const s = FS.Store.getState();
      s.activeFlowchartId = boardSelect.value;
      selectedNodeId = null;
      selectedEdgeId = null;
      FS.Store.saveState();
      render();
      fitView();
    });

    document.getElementById('fcNewBoardBtn').addEventListener('click', () => {
      const name = prompt('Nome do novo fluxograma:', 'Novo Fluxograma');
      if (!name || !name.trim()) return;
      const s = FS.Store.getState();
      const newFc = {
        id: FS.Store.uid('fc'),
        name: name.trim(),
        nodes: [
          { id: FS.Store.uid('n'), shape: 'rect', x: 180, y: 260, w: 155, h: 60, title: 'Entrada / Lead', bg: '#a50c32', border: '#e11d48' },
          { id: FS.Store.uid('n'), shape: 'pill', x: 430, y: 260, w: 165, h: 60, title: 'Qualificação', bg: '#260a3c', border: '#7e3af2' },
          { id: FS.Store.uid('n'), shape: 'pill', x: 690, y: 260, w: 165, h: 60, title: 'Fechamento', bg: '#072a4a', border: '#0ea5e9' }
        ],
        edges: [],
        annotations: []
      };
      newFc.edges.push(
        { id: FS.Store.uid('e'), from: newFc.nodes[0].id, to: newFc.nodes[1].id, label: '', dashed: true },
        { id: FS.Store.uid('e'), from: newFc.nodes[1].id, to: newFc.nodes[2].id, label: 'Qualificado', dashed: true }
      );
      s.flowcharts.push(newFc);
      s.activeFlowchartId = newFc.id;
      selectedNodeId = null;
      selectedEdgeId = null;
      FS.Store.saveState();
      render();
      fitView();
      FS.Store.toast('Novo fluxograma criado', 'success');
    });

    document.getElementById('fcRenameBoardBtn').addEventListener('click', () => {
      const fc = FS.Store.getActiveFlowchart();
      const next = prompt('Renomear fluxograma:', fc.name);
      if (!next || !next.trim()) return;
      fc.name = next.trim();
      FS.Store.saveState();
      renderBoardSelector();
    });

    document.querySelectorAll('[data-fc-add]').forEach(btn => {
      btn.addEventListener('click', () => addNode(btn.dataset.fcAdd));
    });

    document.getElementById('fcConnectModeBtn').addEventListener('click', () => {
      toggleConnectMode(!connectMode);
    });

    document.getElementById('fcZoomIn').addEventListener('click', () => setZoom(zoom + 0.1));
    document.getElementById('fcZoomOut').addEventListener('click', () => setZoom(zoom - 0.1));
    document.getElementById('fcFitView').addEventListener('click', fitView);
    document.getElementById('fcExportSvgBtn').addEventListener('click', exportSvg);

    document.getElementById('fcCloseInspector').addEventListener('click', () => {
      selectedNodeId = null;
      selectedEdgeId = null;
      updateSelectionStyles();
      renderInspector();
    });

    stage.addEventListener('mousedown', e => {
      if (e.target.closest('.fc-node') || e.target.closest('.edge-hit') || e.target.closest('.edge-label-group') || e.target.closest('.floating-inspector') || e.target.closest('.floating-dock') || e.target.closest('.floating-pill')) return;
      if (connectMode) {
        toggleConnectMode(false);
        return;
      }
      isPanning = true;
      stage.classList.add('panning');
      panStart = { x: e.clientX - panX, y: e.clientY - panY };
      if (selectedNodeId || selectedEdgeId) {
        selectedNodeId = null;
        selectedEdgeId = null;
        updateSelectionStyles();
        renderInspector();
      }
    });

    window.addEventListener('mousemove', e => {
      if (draggingNode && draggingEl) {
        const rect = stage.getBoundingClientRect();
        const worldX = (e.clientX - rect.left - panX) / zoom;
        const worldY = (e.clientY - rect.top - panY) / zoom;
        draggingNode.x = Math.round((worldX - dragOffset.x) / 4) * 4;
        draggingNode.y = Math.round((worldY - dragOffset.y) / 4) * 4;
        draggingEl.style.left = draggingNode.x + 'px';
        draggingEl.style.top = draggingNode.y + 'px';
        if (!rafId) {
          rafId = requestAnimationFrame(() => {
            rafId = null;
            renderEdges(FS.Store.getActiveFlowchart());
          });
        }
      } else if (isPanning) {
        panX = e.clientX - panStart.x;
        panY = e.clientY - panStart.y;
        applyTransform();
      }
    });

    window.addEventListener('mouseup', () => {
      if (draggingNode) {
        draggingNode = null;
        draggingEl = null;
        FS.Store.saveState();
      }
      if (isPanning) {
        isPanning = false;
        stage.classList.remove('panning');
      }
    });

    stage.addEventListener('wheel', e => {
      if (e.target.closest('.floating-inspector')) return;
      e.preventDefault();
      const rect = stage.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const delta = e.deltaY < 0 ? 0.07 : -0.07;
      const nextZoom = Math.min(1.8, Math.max(0.28, zoom + delta));
      const ratio = nextZoom / zoom;
      panX = mx - (mx - panX) * ratio;
      panY = my - (my - panY) * ratio;
      zoom = nextZoom;
      applyTransform();
    }, { passive: false });

    window.addEventListener('keydown', e => {
      if (FS.Store.getState().activeTab !== 'flowchart') return;
      if (e.target.matches('input, textarea, select')) return;
      if (e.key === 'Escape') {
        if (connectMode) toggleConnectMode(false);
        else if (selectedNodeId || selectedEdgeId) {
          selectedNodeId = null;
          selectedEdgeId = null;
          updateSelectionStyles();
          renderInspector();
        }
      } else if ((e.key === 'Delete' || e.key === 'Backspace') && (selectedNodeId || selectedEdgeId)) {
        deleteSelected();
      }
    });

    render();
    setTimeout(fitView, 40);
  }

  function toggleConnectMode(active) {
    connectMode = active;
    connectSourceId = null;
    document.getElementById('fcConnectModeBtn').classList.toggle('active', active);
    document.getElementById('fcStage').classList.toggle('connect-mode', active);
    document.getElementById('fcConnectBanner').hidden = !active;
    updateSelectionStyles();
  }

  function setZoom(next) {
    zoom = Math.min(1.8, Math.max(0.28, next));
    applyTransform();
  }

  function applyTransform() {
    const vp = document.getElementById('fcViewport');
    vp.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${zoom})`;
    document.getElementById('fcZoomLabel').textContent = Math.round(zoom * 100) + '%';
  }

  function fitView() {
    const fc = FS.Store.getActiveFlowchart();
    const stage = document.getElementById('fcStage');
    if (!fc || !fc.nodes.length || !stage.clientWidth) return;

    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    fc.nodes.forEach(n => {
      minX = Math.min(minX, n.x - 40);
      minY = Math.min(minY, n.y - 45);
      maxX = Math.max(maxX, n.x + n.w + 40);
      maxY = Math.max(maxY, n.y + n.h + 95);
    });

    const contentW = Math.max(400, maxX - minX);
    const contentH = Math.max(300, maxY - minY);
    const padX = 48;
    const padY = 66;
    const scaleX = (stage.clientWidth - padX * 2) / contentW;
    const scaleY = (stage.clientHeight - padY * 2) / contentH;
    zoom = Math.min(1.0, Math.max(0.32, Math.min(scaleX, scaleY)));
    panX = (stage.clientWidth - contentW * zoom) / 2 - minX * zoom;
    panY = (stage.clientHeight - contentH * zoom) / 2 - minY * zoom - 8;
    applyTransform();
  }

  function addNode(shape) {
    const fc = FS.Store.getActiveFlowchart();
    const stage = document.getElementById('fcStage');
    const centerX = Math.round(((stage.clientWidth / 2 - panX) / zoom) - 70);
    const centerY = Math.round(((stage.clientHeight / 2 - panY) / zoom) - 30);

    const defaults = {
      rect: { w: 155, h: 60, title: 'Nova Etapa', bg: '#4f2200', border: '#ea580c' },
      pill: { w: 160, h: 60, title: 'Novo Marco', bg: '#072a4a', border: '#0ea5e9' },
      diamond: { w: 64, h: 64, title: 'Sim?', bg: '#c85a00', border: '#f97316' },
      parallelogram: { w: 132, h: 52, title: 'Passo Cadência', topBadge: 'DIA 1', bottomSub: 'WhatsApp', bg: '#0a7a6e', border: '#2dd4bf' },
      note: { w: 240, h: 120, title: 'Anotação estratégica:\nDescreva regras aqui.', bg: '#161f2b', border: '#8a6f44' }
    };

    const cfg = defaults[shape] || defaults.rect;
    const node = {
      id: FS.Store.uid('n'),
      shape,
      x: centerX + Math.round(Math.random() * 32 - 16),
      y: centerY + Math.round(Math.random() * 32 - 16),
      w: cfg.w,
      h: cfg.h,
      title: cfg.title,
      topBadge: cfg.topBadge || '',
      bottomSub: cfg.bottomSub || '',
      bg: cfg.bg,
      border: cfg.border,
      scriptId: ''
    };
    fc.nodes.push(node);
    selectedNodeId = node.id;
    selectedEdgeId = null;
    FS.Store.saveState();
    render();
  }

  function deleteSelected() {
    const fc = FS.Store.getActiveFlowchart();
    if (selectedNodeId) {
      fc.nodes = fc.nodes.filter(n => n.id !== selectedNodeId);
      fc.edges = fc.edges.filter(ed => ed.from !== selectedNodeId && ed.to !== selectedNodeId);
      selectedNodeId = null;
      FS.Store.saveState();
      render();
    } else if (selectedEdgeId) {
      fc.edges = fc.edges.filter(ed => ed.id !== selectedEdgeId);
      selectedEdgeId = null;
      FS.Store.saveState();
      render();
    }
  }

  function render() {
    renderBoardSelector();
    const fc = FS.Store.getActiveFlowchart();
    if (!fc) return;
    renderEdges(fc);
    renderAnnotations(fc);
    renderNodes(fc);
    renderInspector();
    applyTransform();
  }

  function updateSelectionStyles() {
    document.querySelectorAll('#fcNodesLayer .fc-node').forEach(el => {
      const id = el.dataset.nodeId;
      el.classList.toggle('selected', id === selectedNodeId);
      el.classList.toggle('connect-source', connectMode && id === connectSourceId);
    });
    renderEdges(FS.Store.getActiveFlowchart());
  }

  function renderBoardSelector() {
    const s = FS.Store.getState();
    const sel = document.getElementById('fcBoardSelect');
    sel.innerHTML = '';
    s.flowcharts.forEach(fc => {
      const opt = document.createElement('option');
      opt.value = fc.id;
      opt.textContent = fc.name;
      if (fc.id === s.activeFlowchartId) opt.selected = true;
      sel.appendChild(opt);
    });
  }

  function getEdgePath(fc, edge) {
    const a = fc.nodes.find(n => n.id === edge.from);
    const b = fc.nodes.find(n => n.id === edge.to);
    if (!a || !b) return null;

    const ca = { x: a.x + a.w / 2, y: a.y + a.h / 2 };
    const cb = { x: b.x + b.w / 2, y: b.y + b.h / 2 };

    if (edge.routing === 'outer-loop') {
      const startX = a.x + a.w / 2;
      const startY = a.y + a.h + 26;
      const bottomY = 1235;
      const turnX = b.x + b.w / 2;
      const endY = b.y + b.h + 6;
      return {
        d: `M ${startX} ${startY} L ${startX} ${bottomY} L ${turnX} ${bottomY} L ${turnX} ${endY}`,
        lx: startX,
        ly: bottomY
      };
    }

    if (edge.routing === 'elbow-right') {
      const sx = a.x + a.w;
      const sy = ca.y;
      const tx = b.x;
      const ty = cb.y;
      const midX = tx - 70;
      return {
        d: `M ${sx} ${sy} L ${midX} ${sy} L ${midX} ${ty} L ${tx} ${ty}`,
        lx: (sx + midX) / 2,
        ly: sy
      };
    }

    const dx = cb.x - ca.x;
    const dy = cb.y - ca.y;
    let sx, sy, tx, ty;

    if (Math.abs(dx) > Math.abs(dy) * 1.15) {
      if (dx > 0) { sx = a.x + a.w; sy = ca.y; tx = b.x; ty = cb.y; }
      else { sx = a.x; sy = ca.y; tx = b.x + b.w; ty = cb.y; }
      if (Math.abs(dy) < 18) return { d: `M ${sx} ${sy} L ${tx} ${ty}`, lx: (sx + tx) / 2, ly: (sy + ty) / 2 };
      const midX = (sx + tx) / 2;
      return { d: `M ${sx} ${sy} L ${midX} ${sy} L ${midX} ${ty} L ${tx} ${ty}`, lx: midX, ly: (sy + ty) / 2 };
    } else {
      if (dy > 0) { sx = ca.x; sy = a.y + a.h; tx = cb.x; ty = b.y; }
      else { sx = ca.x; sy = a.y; tx = cb.x; ty = b.y + b.h; }
      if (Math.abs(dx) < 18) return { d: `M ${sx} ${sy} L ${tx} ${ty}`, lx: (sx + tx) / 2, ly: (sy + ty) / 2 };
      const midY = (sy + ty) / 2;
      return { d: `M ${sx} ${sy} L ${sx} ${midY} L ${tx} ${midY} L ${tx} ${ty}`, lx: (sx + tx) / 2, ly: midY };
    }
  }

  function renderEdges(fc) {
    if (!fc) return;
    const svg = document.getElementById('fcEdgesSvg');
    svg.setAttribute('width', 2800);
    svg.setAttribute('height', 1500);

    let html = `
      <defs>
        <marker id="fcArrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
          <polygon points="0 0, 8 3, 0 6" fill="#64748b"></polygon>
        </marker>
        <marker id="fcArrowSel" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
          <polygon points="0 0, 8 3, 0 6" fill="#60a5fa"></polygon>
        </marker>
      </defs>
    `;

    fc.edges.forEach(edge => {
      const geom = getEdgePath(fc, edge);
      if (!geom) return;
      const isSel = edge.id === selectedEdgeId;
      const stroke = isSel ? '#60a5fa' : '#64748b';
      const dash = edge.dashed !== false ? '6 5' : 'none';
      const marker = isSel ? 'url(#fcArrowSel)' : 'url(#fcArrow)';

      html += `
        <g data-edge-id="${edge.id}">
          <path class="edge-hit" d="${geom.d}" fill="none" stroke="transparent" stroke-width="14"></path>
          <path d="${geom.d}" fill="none" stroke="${stroke}" stroke-width="${isSel ? 2.4 : 1.6}" stroke-dasharray="${dash}" marker-end="${marker}"></path>
      `;

      if (edge.label) {
        const textLen = Math.max(36, edge.label.length * 6.8 + 14);
        html += `
          <g class="edge-label-group" data-edge-id="${edge.id}">
            <rect x="${geom.lx - textLen / 2}" y="${geom.ly - 11}" width="${textLen}" height="20" rx="5" fill="#1b242f" stroke="${isSel ? '#60a5fa' : 'rgba(148,163,184,0.22)'}" stroke-width="1"></rect>
            <text x="${geom.lx}" y="${geom.ly + 3}" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="600" font-family="Inter, sans-serif">${escapeHtml(edge.label)}</text>
          </g>
        `;
      }
      html += '</g>';
    });

    svg.innerHTML = html;

    svg.querySelectorAll('[data-edge-id]').forEach(g => {
      g.addEventListener('click', e => {
        e.stopPropagation();
        selectedEdgeId = g.dataset.edgeId;
        selectedNodeId = null;
        updateSelectionStyles();
        renderInspector();
      });
    });
  }

  function renderAnnotations(fc) {
    const layer = document.getElementById('fcAnnotationsLayer');
    layer.innerHTML = '';
    (fc.annotations || []).forEach(ann => {
      const div = document.createElement('div');
      div.className = 'fc-annotation';
      div.style.left = ann.x + 'px';
      div.style.top = ann.y + 'px';
      div.style.width = ann.w + 'px';
      if (ann.style === 'split') {
        div.innerHTML = `<div class="fc-annotation-line"><span style="color:#60a5fa">${escapeHtml(ann.leftText)}</span><span style="font-style:italic;color:#64748b">${escapeHtml(ann.rightText)}</span></div>`;
      } else {
        div.innerHTML = `<div class="fc-annotation-center">${escapeHtml(ann.leftText)}</div>`;
      }
      layer.appendChild(div);
    });
  }

  function renderNodes(fc) {
    const layer = document.getElementById('fcNodesLayer');
    layer.innerHTML = '';
    const frag = document.createDocumentFragment();

    fc.nodes.forEach(node => {
      const el = document.createElement('div');
      el.className = `fc-node shape-${node.shape}`;
      el.dataset.nodeId = node.id;
      if (node.id === selectedNodeId) el.classList.add('selected');
      if (connectMode && node.id === connectSourceId) el.classList.add('connect-source');
      el.style.left = node.x + 'px';
      el.style.top = node.y + 'px';
      el.style.width = node.w + 'px';
      el.style.height = node.h + 'px';

      let extra = '';
      if (node.topIcon) extra += `<div class="fc-node-top-icon">${node.topIcon}</div>`;
      if (node.topBadge) extra += `<div class="fc-node-top-badge">${escapeHtml(node.topBadge)}</div>`;
      if (node.bottomIcon) extra += `<div class="fc-node-bottom-icon">${node.bottomIcon}</div>`;
      if (node.bottomSub) extra += `<div class="fc-node-bottom-sub">${escapeHtml(node.bottomSub)}</div>`;
      if (node.dangerTag) extra += `<div class="fc-node-danger-tag">${escapeHtml(node.dangerTag)}</div>`;

      el.innerHTML = `
        ${extra}
        <div class="fc-node-shape" style="background:${node.bg};border-color:${node.border}">
          <div class="fc-node-content">
            <div class="fc-node-title">${escapeHtml(node.title)}</div>
          </div>
        </div>
      `;

      el.addEventListener('mousedown', e => {
        e.stopPropagation();
        if (connectMode) {
          handleConnectClick(node.id);
          return;
        }
        selectedNodeId = node.id;
        selectedEdgeId = null;
        updateSelectionStyles();
        renderInspector();

        const stage = document.getElementById('fcStage');
        const rect = stage.getBoundingClientRect();
        const worldX = (e.clientX - rect.left - panX) / zoom;
        const worldY = (e.clientY - rect.top - panY) / zoom;
        draggingNode = node;
        draggingEl = el;
        dragOffset = { x: worldX - node.x, y: worldY - node.y };
      });

      el.addEventListener('dblclick', e => {
        e.stopPropagation();
        const nextTitle = prompt('Editar texto do bloco:', node.title);
        if (nextTitle !== null && nextTitle.trim()) {
          node.title = nextTitle.trim();
          FS.Store.saveState();
          render();
        }
      });

      frag.appendChild(el);
    });

    layer.appendChild(frag);
  }

  function handleConnectClick(nodeId) {
    const fc = FS.Store.getActiveFlowchart();
    if (!connectSourceId) {
      connectSourceId = nodeId;
      updateSelectionStyles();
      return;
    }
    if (connectSourceId === nodeId) {
      connectSourceId = null;
      updateSelectionStyles();
      return;
    }
    const label = prompt('Texto na seta (opcional):', '') || '';
    fc.edges.push({
      id: FS.Store.uid('e'),
      from: connectSourceId,
      to: nodeId,
      label: label.trim(),
      dashed: true
    });
    toggleConnectMode(false);
    FS.Store.saveState();
    render();
  }

  function renderInspector() {
    const panel = document.getElementById('fcInspector');
    const fc = FS.Store.getActiveFlowchart();
    const body = document.getElementById('fcInspectorBody');
    const titleEl = document.getElementById('fcInspectorTitle');

    if (!selectedNodeId && !selectedEdgeId) {
      panel.hidden = true;
      return;
    }

    panel.hidden = false;

    if (selectedNodeId) {
      const node = fc.nodes.find(n => n.id === selectedNodeId);
      if (!node) { panel.hidden = true; return; }
      titleEl.textContent = 'Editar Bloco';
      const scripts = FS.Store.getState().scripts;
      const linked = scripts.find(sc => sc.id === node.scriptId);

      body.innerHTML = `
        ${linked ? `
          <div class="linked-card">
            <div class="linked-card-title">📝 ${escapeHtml(linked.title)}</div>
            <div class="linked-card-preview">${escapeHtml(linked.body)}</div>
            <button class="btn-accent full" id="fcOpenLinkedScriptBtn">Abrir e Moldar Script</button>
          </div>
        ` : ''}

        <div class="field">
          <label>Texto</label>
          <textarea id="fcNodeTitleInput" class="input-clean" rows="${node.shape === 'note' ? 4 : 2}">${escapeHtml(node.title)}</textarea>
        </div>

        <div class="ins-grid">
          <div class="field">
            <label>Formato</label>
            <select id="fcNodeShapeSelect" class="input-clean">
              <option value="rect" ${node.shape === 'rect' ? 'selected' : ''}>Etapa</option>
              <option value="pill" ${node.shape === 'pill' ? 'selected' : ''}>Marco</option>
              <option value="parallelogram" ${node.shape === 'parallelogram' ? 'selected' : ''}>Cadência</option>
              <option value="diamond" ${node.shape === 'diamond' ? 'selected' : ''}>Decisão</option>
              <option value="note" ${node.shape === 'note' ? 'selected' : ''}>Nota</option>
            </select>
          </div>
          <div class="field">
            <label>Dia / Badge</label>
            <input type="text" id="fcNodeBadgeInput" class="input-clean" value="${escapeHtml(node.topBadge || '')}" />
          </div>
        </div>

        <div class="field">
          <label>Canal / Subtexto</label>
          <input type="text" id="fcNodeSubInput" class="input-clean" value="${escapeHtml(node.bottomSub || '')}" />
        </div>

        <div class="field">
          <label>Cor</label>
          <div class="color-swatches" id="fcColorSwatches">
            ${FS.NODE_COLORS.map((c, idx) => `<button class="swatch ${c.bg === node.bg ? 'active' : ''}" data-cidx="${idx}" style="background:${c.bg};border-color:${c.border}" title="${c.name}"></button>`).join('')}
          </div>
        </div>

        <div class="field">
          <label>Script Vinculado</label>
          <select id="fcNodeScriptSelect" class="input-clean">
            <option value="">Nenhum</option>
            ${scripts.map(sc => `<option value="${sc.id}" ${sc.id === node.scriptId ? 'selected' : ''}>${escapeHtml(sc.title)}</option>`).join('')}
          </select>
        </div>

        <div class="ins-row">
          <button class="btn-subtle" style="flex:1" id="fcDupNodeBtn">Duplicar</button>
          <button class="btn-danger-sm" style="flex:1" id="fcDelNodeBtn">Excluir</button>
        </div>
      `;

      const openBtn = body.querySelector('#fcOpenLinkedScriptBtn');
      if (openBtn) openBtn.addEventListener('click', () => FS.App.openScriptById(node.scriptId));

      body.querySelector('#fcNodeTitleInput').addEventListener('input', e => {
        node.title = e.target.value;
        FS.Store.saveState();
        const domTitle = document.querySelector(`.fc-node[data-node-id="${node.id}"] .fc-node-title`);
        if (domTitle) domTitle.textContent = node.title;
      });
      body.querySelector('#fcNodeShapeSelect').addEventListener('change', e => {
        node.shape = e.target.value;
        if (node.shape === 'diamond') { node.w = 64; node.h = 64; }
        else if (node.w < 110) { node.w = 145; node.h = 56; }
        FS.Store.saveState();
        render();
      });
      body.querySelector('#fcNodeBadgeInput').addEventListener('input', e => {
        node.topBadge = e.target.value;
        FS.Store.saveState();
        renderNodes(fc);
      });
      body.querySelector('#fcNodeSubInput').addEventListener('input', e => {
        node.bottomSub = e.target.value;
        FS.Store.saveState();
        renderNodes(fc);
      });
      body.querySelectorAll('#fcColorSwatches .swatch').forEach(btn => {
        btn.addEventListener('click', () => {
          const c = FS.NODE_COLORS[Number(btn.dataset.cidx)];
          node.bg = c.bg;
          node.border = c.border;
          FS.Store.saveState();
          render();
        });
      });
      body.querySelector('#fcNodeScriptSelect').addEventListener('change', e => {
        node.scriptId = e.target.value;
        FS.Store.saveState();
        renderInspector();
      });
      body.querySelector('#fcDupNodeBtn').addEventListener('click', () => {
        const copy = JSON.parse(JSON.stringify(node));
        copy.id = FS.Store.uid('n');
        copy.x += 36;
        copy.y += 36;
        fc.nodes.push(copy);
        selectedNodeId = copy.id;
        FS.Store.saveState();
        render();
      });
      body.querySelector('#fcDelNodeBtn').addEventListener('click', deleteSelected);
      return;
    }

    const edge = fc.edges.find(e => e.id === selectedEdgeId);
    if (!edge) { panel.hidden = true; return; }
    titleEl.textContent = 'Editar Seta';
    body.innerHTML = `
      <div class="field">
        <label>Texto na Seta</label>
        <input type="text" id="fcEdgeLabelInput" class="input-clean" value="${escapeHtml(edge.label || '')}" placeholder="Ex: Sim, Não, Qualificado" />
      </div>
      <div class="field">
        <label>Linha</label>
        <select id="fcEdgeStyleSelect" class="input-clean">
          <option value="dashed" ${edge.dashed !== false ? 'selected' : ''}>Tracejada</option>
          <option value="solid" ${edge.dashed === false ? 'selected' : ''}>Sólida</option>
        </select>
      </div>
      <button class="btn-danger-sm full" id="fcDelEdgeBtn">Remover Seta</button>
    `;
    body.querySelector('#fcEdgeLabelInput').addEventListener('input', e => {
      edge.label = e.target.value;
      FS.Store.saveState();
      renderEdges(fc);
    });
    body.querySelector('#fcEdgeStyleSelect').addEventListener('change', e => {
      edge.dashed = e.target.value === 'dashed';
      FS.Store.saveState();
      renderEdges(fc);
    });
    body.querySelector('#fcDelEdgeBtn').addEventListener('click', deleteSelected);
  }

  function exportSvg() {
    const fc = FS.Store.getActiveFlowchart();
    if (!fc || !fc.nodes.length) return;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    fc.nodes.forEach(n => {
      minX = Math.min(minX, n.x - 60);
      minY = Math.min(minY, n.y - 60);
      maxX = Math.max(maxX, n.x + n.w + 60);
      maxY = Math.max(maxY, n.y + n.h + 110);
    });
    const w = Math.ceil(maxX - minX);
    const h = Math.ceil(maxY - minY);
    let parts = [
      `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">`,
      `<rect width="100%" height="100%" fill="#1b242f"/>`,
      `<defs><marker id="arr" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#94a3b8"/></marker></defs>`,
      `<g transform="translate(${-minX},${-minY})">`
    ];
    fc.edges.forEach(edge => {
      const g = getEdgePath(fc, edge);
      if (!g) return;
      parts.push(`<path d="${g.d}" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="${edge.dashed !== false ? '6 5' : 'none'}" marker-end="url(#arr)"/>`);
      if (edge.label) parts.push(`<text x="${g.lx}" y="${g.ly - 4}" text-anchor="middle" fill="#e2e8f0" font-size="11" font-family="sans-serif">${escapeHtml(edge.label)}</text>`);
    });
    fc.nodes.forEach(n => {
      const rx = n.shape === 'pill' ? n.h / 2 : 6;
      parts.push(`<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${rx}" fill="${n.bg}" stroke="${n.border}" stroke-width="1.8"/>`);
      parts.push(`<text x="${n.x + n.w / 2}" y="${n.y + n.h / 2 + 4}" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700" font-family="sans-serif">${escapeHtml(n.title.split('\n')[0])}</text>`);
    });
    parts.push('</g></svg>');
    const blob = new Blob([parts.join('')], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = (fc.name || 'fluxograma').toLowerCase().replace(/\s+/g, '-') + '.svg';
    a.click();
    URL.revokeObjectURL(url);
    FS.Store.toast('SVG baixado', 'success');
  }

  function escapeHtml(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  FS.Flowchart = { init, render, fitView };
})(window.FluxoStudio);
