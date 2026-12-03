/* ==========================================================================
   FluxoVendas Studio — Editor Visual de Fluxograma
   ========================================================================== */
window.FluxoStudio = window.FluxoStudio || {};

(function (FS) {
  let zoom = 0.58;
  let panX = 24;
  let panY = 20;

  let selectedNodeId = null;
  let selectedEdgeId = null;
  let connectMode = false;
  let connectSourceId = null;

  let isPanning = false;
  let panStart = { x: 0, y: 0 };
  let draggingNode = null;
  let dragOffset = { x: 0, y: 0 };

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
      const name = prompt('Nome do novo fluxograma:', 'Novo Fluxograma Comercial');
      if (!name || !name.trim()) return;
      const s = FS.Store.getState();
      const newFc = {
        id: FS.Store.uid('fc'),
        name: name.trim(),
        nodes: [
          { id: FS.Store.uid('n'), shape: 'rect', x: 180, y: 260, w: 155, h: 62, title: 'Entrada / Lead', bg: '#a50c32', border: '#e11d48' },
          { id: FS.Store.uid('n'), shape: 'pill', x: 430, y: 260, w: 165, h: 62, title: 'Qualificação', bg: '#260a3c', border: '#7e3af2' },
          { id: FS.Store.uid('n'), shape: 'pill', x: 690, y: 260, w: 165, h: 62, title: 'Fechamento', bg: '#072a4a', border: '#0ea5e9' }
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
      FS.Store.toast('Novo fluxograma criado!', 'success');
    });

    document.getElementById('fcRenameBoardBtn').addEventListener('click', () => {
      const fc = FS.Store.getActiveFlowchart();
      const next = prompt('Novo nome do fluxograma:', fc.name);
      if (!next || !next.trim()) return;
      fc.name = next.trim();
      FS.Store.saveState();
      renderBoardSelector();
    });

    // Add node buttons
    document.querySelectorAll('[data-fc-add]').forEach(btn => {
      btn.addEventListener('click', () => addNode(btn.dataset.fcAdd));
    });

    // Connect mode toggle
    document.getElementById('fcConnectModeBtn').addEventListener('click', () => {
      toggleConnectMode(!connectMode);
    });

    // Zoom controls
    document.getElementById('fcZoomIn').addEventListener('click', () => setZoom(zoom + 0.1));
    document.getElementById('fcZoomOut').addEventListener('click', () => setZoom(zoom - 0.1));
    document.getElementById('fcFitView').addEventListener('click', fitView);
    document.getElementById('fcExportSvgBtn').addEventListener('click', exportSvg);

    document.getElementById('fcCloseInspector').addEventListener('click', () => {
      selectedNodeId = null;
      selectedEdgeId = null;
      render();
    });

    // Pan & wheel zoom on stage
    stage.addEventListener('mousedown', e => {
      if (e.target.closest('.fc-node') || e.target.closest('.edge-hit') || e.target.closest('.edge-label-group')) return;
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
        render();
      }
    });

    window.addEventListener('mousemove', e => {
      if (draggingNode) {
        const fc = FS.Store.getActiveFlowchart();
        const node = fc.nodes.find(n => n.id === draggingNode);
        if (!node) return;
        const rect = stage.getBoundingClientRect();
        const worldX = (e.clientX - rect.left - panX) / zoom;
        const worldY = (e.clientY - rect.top - panY) / zoom;
        node.x = Math.round((worldX - dragOffset.x) / 4) * 4;
        node.y = Math.round((worldY - dragOffset.y) / 4) * 4;
        renderCanvasOnly();
      } else if (isPanning) {
        panX = e.clientX - panStart.x;
        panY = e.clientY - panStart.y;
        applyTransform();
      }
    });

    window.addEventListener('mouseup', () => {
      if (draggingNode) {
        draggingNode = null;
        FS.Store.saveState();
      }
      if (isPanning) {
        isPanning = false;
        stage.classList.remove('panning');
      }
    });

    stage.addEventListener('wheel', e => {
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

    // Keyboard shortcuts
    window.addEventListener('keydown', e => {
      if (FS.Store.getState().activeTab !== 'flowchart') return;
      if (e.target.matches('input, textarea, select')) return;
      if (e.key === 'Escape' && connectMode) {
        toggleConnectMode(false);
      } else if ((e.key === 'Delete' || e.key === 'Backspace') && (selectedNodeId || selectedEdgeId)) {
        deleteSelected();
      }
    });

    render();
    setTimeout(fitView, 60);
  }

  function toggleConnectMode(active) {
    connectMode = active;
    connectSourceId = null;
    document.getElementById('fcConnectModeBtn').classList.toggle('active', active);
    document.getElementById('fcStage').classList.toggle('connect-mode', active);
    document.getElementById('fcConnectBanner').hidden = !active;
    renderCanvasOnly();
  }

  function setZoom(next) {
    zoom = Math.min(1.8, Math.max(0.28, next));
    applyTransform();
  }

  function applyTransform() {
    const vp = document.getElementById('fcViewport');
    vp.style.transform = `translate(${panX}px, ${panY}px) scale(${zoom})`;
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
      maxY = Math.max(maxY, n.y + n.h + 75);
    });

    const contentW = Math.max(400, maxX - minX);
    const contentH = Math.max(300, maxY - minY);
    const pad = 42;
    const scaleX = (stage.clientWidth - pad * 2) / contentW;
    const scaleY = (stage.clientHeight - pad * 2) / contentH;
    zoom = Math.min(1.05, Math.max(0.32, Math.min(scaleX, scaleY)));
    panX = (stage.clientWidth - contentW * zoom) / 2 - minX * zoom;
    panY = (stage.clientHeight - contentH * zoom) / 2 - minY * zoom;
    applyTransform();
  }

  function addNode(shape) {
    const fc = FS.Store.getActiveFlowchart();
    const stage = document.getElementById('fcStage');
    const centerX = Math.round(((stage.clientWidth / 2 - panX) / zoom) - 70);
    const centerY = Math.round(((stage.clientHeight / 2 - panY) / zoom) - 30);

    const defaults = {
      rect: { w: 155, h: 62, title: 'Nova Etapa', bg: '#4f2200', border: '#ea580c' },
      pill: { w: 160, h: 62, title: 'Novo Marco', bg: '#072a4a', border: '#0ea5e9' },
      diamond: { w: 68, h: 68, title: 'Sim?', bg: '#c85a00', border: '#f97316' },
      parallelogram: { w: 132, h: 54, title: 'Passo Cadência', topBadge: 'DIA 1', bottomSub: 'WhatsApp', bg: '#0a7a6e', border: '#2dd4bf' },
      note: { w: 240, h: 130, title: 'Anotação estratégica:\nDescreva regras ou observações aqui.', bg: '#1c2430', border: '#8a6f44' }
    };

    const cfg = defaults[shape] || defaults.rect;
    const node = {
      id: FS.Store.uid('n'),
      shape,
      x: centerX + Math.round(Math.random() * 40 - 20),
      y: centerY + Math.round(Math.random() * 40 - 20),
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
    FS.Store.toast('Bloco adicionado ao fluxograma', 'success');
  }

  function deleteSelected() {
    const fc = FS.Store.getActiveFlowchart();
    if (selectedNodeId) {
      fc.nodes = fc.nodes.filter(n => n.id !== selectedNodeId);
      fc.edges = fc.edges.filter(ed => ed.from !== selectedNodeId && ed.to !== selectedNodeId);
      selectedNodeId = null;
      FS.Store.saveState();
      render();
      FS.Store.toast('Bloco removido');
    } else if (selectedEdgeId) {
      fc.edges = fc.edges.filter(ed => ed.id !== selectedEdgeId);
      selectedEdgeId = null;
      FS.Store.saveState();
      render();
      FS.Store.toast('Conexão removida');
    }
  }

  function render() {
    renderBoardSelector();
    renderCanvasOnly();
    renderInspector();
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

  function renderCanvasOnly() {
    const fc = FS.Store.getActiveFlowchart();
    if (!fc) return;
    renderEdges(fc);
    renderAnnotations(fc);
    renderNodes(fc);
    applyTransform();
  }

  function getNodeCenter(n) {
    return { x: n.x + n.w / 2, y: n.y + n.h / 2 };
  }

  function getEdgePath(fc, edge) {
    const a = fc.nodes.find(n => n.id === edge.from);
    const b = fc.nodes.find(n => n.id === edge.to);
    if (!a || !b) return null;

    const ca = getNodeCenter(a);
    const cb = getNodeCenter(b);

    // Special outer loop from Break Final (Dia 8) all the way around bottom to Follow Infinito
    if (edge.routing === 'outer-loop') {
      const startX = a.x + a.w / 2;
      const startY = a.y + a.h + 26;
      const leftX = Math.min(40, a.x - 45);
      const bottomY = 1235;
      const turnX = b.x + b.w / 2;
      const endY = b.y + b.h + 6;
      const d = `M ${startX} ${startY} L ${startX} ${bottomY} L ${turnX} ${bottomY} L ${turnX} ${endY}`;
      return { d, lx: leftX, ly: bottomY };
    }

    if (edge.routing === 'elbow-right') {
      const sx = a.x + a.w;
      const sy = ca.y;
      const tx = b.x;
      const ty = cb.y;
      const midX = tx - 70;
      const d = `M ${sx} ${sy} L ${midX} ${sy} L ${midX} ${ty} L ${tx} ${ty}`;
      return { d, lx: (sx + midX) / 2, ly: sy };
    }

    const dx = cb.x - ca.x;
    const dy = cb.y - ca.y;
    let sx, sy, tx, ty;

    if (Math.abs(dx) > Math.abs(dy) * 1.15) {
      // Horizontal dominant
      if (dx > 0) {
        sx = a.x + a.w;
        sy = ca.y;
        tx = b.x;
        ty = cb.y;
      } else {
        sx = a.x;
        sy = ca.y;
        tx = b.x + b.w;
        ty = cb.y;
      }
      if (Math.abs(dy) < 18) {
        return { d: `M ${sx} ${sy} L ${tx} ${ty}`, lx: (sx + tx) / 2, ly: (sy + ty) / 2 };
      }
      const midX = (sx + tx) / 2;
      return { d: `M ${sx} ${sy} L ${midX} ${sy} L ${midX} ${ty} L ${tx} ${ty}`, lx: midX, ly: (sy + ty) / 2 };
    } else {
      // Vertical dominant
      if (dy > 0) {
        sx = ca.x;
        sy = a.y + a.h;
        tx = cb.x;
        ty = b.y;
      } else {
        sx = ca.x;
        sy = a.y;
        tx = cb.x;
        ty = b.y + b.h;
      }
      if (Math.abs(dx) < 18) {
        return { d: `M ${sx} ${sy} L ${tx} ${ty}`, lx: (sx + tx) / 2, ly: (sy + ty) / 2 };
      }
      const midY = (sy + ty) / 2;
      return { d: `M ${sx} ${sy} L ${sx} ${midY} L ${tx} ${midY} L ${tx} ${ty}`, lx: (sx + tx) / 2, ly: midY };
    }
  }

  function renderEdges(fc) {
    const svg = document.getElementById('fcEdgesSvg');
    let html = `
      <defs>
        <marker id="fcArrow" markerWidth="9" markerHeight="7" refX="8" refY="3.5" orient="auto">
          <polygon points="0 0, 9 3.5, 0 7" fill="#94a3b8"></polygon>
        </marker>
        <marker id="fcArrowSel" markerWidth="9" markerHeight="7" refX="8" refY="3.5" orient="auto">
          <polygon points="0 0, 9 3.5, 0 7" fill="#60a5fa"></polygon>
        </marker>
      </defs>
    `;

    fc.edges.forEach(edge => {
      const geom = getEdgePath(fc, edge);
      if (!geom) return;
      const isSel = edge.id === selectedEdgeId;
      const stroke = isSel ? '#60a5fa' : '#94a3b8';
      const dash = edge.dashed !== false ? '7 6' : 'none';
      const marker = isSel ? 'url(#fcArrowSel)' : 'url(#fcArrow)';

      html += `
        <g data-edge-id="${edge.id}">
          <path class="edge-hit" d="${geom.d}" fill="none" stroke="transparent" stroke-width="14"></path>
          <path d="${geom.d}" fill="none" stroke="${stroke}" stroke-width="${isSel ? 2.6 : 1.8}" stroke-dasharray="${dash}" marker-end="${marker}"></path>
      `;

      if (edge.label) {
        const textLen = Math.max(38, edge.label.length * 7.2 + 16);
        html += `
          <g class="edge-label-group" data-edge-id="${edge.id}">
            <rect x="${geom.lx - textLen / 2}" y="${geom.ly - 12}" width="${textLen}" height="22" rx="5" fill="#202a35" stroke="${isSel ? '#60a5fa' : 'rgba(148,163,184,0.35)'}" stroke-width="1"></rect>
            <text x="${geom.lx}" y="${geom.ly + 3}" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="700" font-family="Inter, sans-serif">${escapeHtml(edge.label)}</text>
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
        render();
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
        div.innerHTML = `<div class="fc-annotation-line"><span style="color:#60a5fa">${escapeHtml(ann.leftText)}</span><span style="font-style:italic;color:#94a3b8">${escapeHtml(ann.rightText)}</span></div>`;
      } else {
        div.innerHTML = `<div class="fc-annotation-center">${escapeHtml(ann.leftText)}</div>`;
      }
      layer.appendChild(div);
    });
  }

  function renderNodes(fc) {
    const layer = document.getElementById('fcNodesLayer');
    layer.innerHTML = '';

    fc.nodes.forEach(node => {
      const el = document.createElement('div');
      el.className = `fc-node shape-${node.shape}`;
      if (node.id === selectedNodeId) el.classList.add('selected');
      if (connectMode && node.id === connectSourceId) el.classList.add('connect-source');
      el.style.left = node.x + 'px';
      el.style.top = node.y + 'px';
      el.style.width = node.w + 'px';
      el.style.height = node.h + 'px';

      let extraHtml = '';
      if (node.topIcon) {
        extraHtml += `<div class="fc-node-top-icon">${node.topIcon}</div>`;
      }
      if (node.topBadge) {
        extraHtml += `<div class="fc-node-top-badge">${escapeHtml(node.topBadge)}</div>`;
      }
      if (node.bottomIcon) {
        extraHtml += `<div class="fc-node-bottom-icon">${node.bottomIcon}</div>`;
      }
      if (node.bottomSub) {
        extraHtml += `<div class="fc-node-bottom-sub">${escapeHtml(node.bottomSub)}</div>`;
      }
      if (node.dangerTag) {
        extraHtml += `<div class="fc-node-danger-tag">${escapeHtml(node.dangerTag)}</div>`;
      }
      if (node.scriptId) {
        extraHtml += `<button class="fc-script-pill" title="Abrir script desta etapa">📝</button>`;
      }

      el.innerHTML = `
        ${extraHtml}
        <div class="fc-node-shape" style="background:${node.bg};border-color:${node.border}">
          <div class="fc-node-content">
            <div class="fc-node-title">${escapeHtml(node.title)}</div>
          </div>
        </div>
      `;

      // Click on linked script pill
      const pill = el.querySelector('.fc-script-pill');
      if (pill) {
        pill.addEventListener('mousedown', e => e.stopPropagation());
        pill.addEventListener('click', e => {
          e.stopPropagation();
          FS.App.openScriptById(node.scriptId);
        });
      }

      el.addEventListener('mousedown', e => {
        e.stopPropagation();
        if (connectMode) {
          handleConnectClick(node.id);
          return;
        }
        selectedNodeId = node.id;
        selectedEdgeId = null;

        const stage = document.getElementById('fcStage');
        const rect = stage.getBoundingClientRect();
        const worldX = (e.clientX - rect.left - panX) / zoom;
        const worldY = (e.clientY - rect.top - panY) / zoom;
        draggingNode = node.id;
        dragOffset = { x: worldX - node.x, y: worldY - node.y };
        render();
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

      layer.appendChild(el);
    });
  }

  function handleConnectClick(nodeId) {
    const fc = FS.Store.getActiveFlowchart();
    if (!connectSourceId) {
      connectSourceId = nodeId;
      renderCanvasOnly();
      return;
    }
    if (connectSourceId === nodeId) {
      connectSourceId = null;
      renderCanvasOnly();
      return;
    }
    const label = prompt('Texto da seta (opcional — ex: Sim, Não, Lead qualificado):', '') || '';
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
    FS.Store.toast('Conexão criada!', 'success');
  }

  function renderInspector() {
    const fc = FS.Store.getActiveFlowchart();
    const body = document.getElementById('fcInspectorBody');
    const titleEl = document.getElementById('fcInspectorTitle');

    if (selectedNodeId) {
      const node = fc.nodes.find(n => n.id === selectedNodeId);
      if (!node) return;
      titleEl.textContent = 'Editar Bloco';
      const scripts = FS.Store.getState().scripts;
      const linkedScript = scripts.find(sc => sc.id === node.scriptId);

      body.innerHTML = `
        <div class="field">
          <label>Texto do Bloco</label>
          <textarea id="fcNodeTitleInput" rows="${node.shape === 'note' ? 5 : 2}">${escapeHtml(node.title)}</textarea>
        </div>

        <div class="field">
          <label>Formato</label>
          <select id="fcNodeShapeSelect" class="select-input sm">
            <option value="rect" ${node.shape === 'rect' ? 'selected' : ''}>Retângulo (Etapa)</option>
            <option value="pill" ${node.shape === 'pill' ? 'selected' : ''}>Pílula (Marco / Fluxo)</option>
            <option value="parallelogram" ${node.shape === 'parallelogram' ? 'selected' : ''}>Paralelogramo (Cadência)</option>
            <option value="diamond" ${node.shape === 'diamond' ? 'selected' : ''}>Losango (Decisão)</option>
            <option value="note" ${node.shape === 'note' ? 'selected' : ''}>Bloco de Notas</option>
          </select>
        </div>

        <div class="context-grid">
          <div class="field">
            <label>Badge Topo (ex: DIA 1)</label>
            <input type="text" id="fcNodeBadgeInput" class="text-input sm" value="${escapeHtml(node.topBadge || '')}" />
          </div>
          <div class="field">
            <label>Canal / Subtexto</label>
            <input type="text" id="fcNodeSubInput" class="text-input sm" value="${escapeHtml(node.bottomSub || '')}" />
          </div>
        </div>

        <div class="field">
          <label>Cor do Bloco</label>
          <div class="color-swatches" id="fcColorSwatches">
            ${FS.NODE_COLORS.map((c, idx) => `<button class="swatch ${c.bg === node.bg ? 'active' : ''}" data-cidx="${idx}" style="background:${c.bg};border-color:${c.border}" title="${c.name}"></button>`).join('')}
          </div>
        </div>

        <div class="field">
          <label>Script Vinculado a esta Etapa</label>
          <select id="fcNodeScriptSelect" class="select-input sm">
            <option value="">— Nenhum script vinculado —</option>
            ${scripts.map(sc => `<option value="${sc.id}" ${sc.id === node.scriptId ? 'selected' : ''}>${escapeHtml(sc.title)}</option>`).join('')}
          </select>
        </div>

        ${linkedScript ? `
          <div class="linked-script-card">
            <h4>📝 ${escapeHtml(linkedScript.title)}</h4>
            <div class="linked-script-preview">${escapeHtml(linkedScript.body)}</div>
            <button class="btn btn-primary btn-xs full-width" id="fcOpenLinkedScriptBtn">Abrir e Moldar Script</button>
          </div>
        ` : ''}

        <div class="inspector-actions">
          <button class="btn btn-secondary btn-sm" style="flex:1" id="fcDupNodeBtn">Duplicar</button>
          <button class="btn btn-danger btn-sm" style="flex:1" id="fcDelNodeBtn">Excluir</button>
        </div>
      `;

      body.querySelector('#fcNodeTitleInput').addEventListener('input', e => {
        node.title = e.target.value;
        FS.Store.saveState();
        renderCanvasOnly();
      });
      body.querySelector('#fcNodeShapeSelect').addEventListener('change', e => {
        node.shape = e.target.value;
        if (node.shape === 'diamond') { node.w = 68; node.h = 68; }
        else if (node.w < 110) { node.w = 145; node.h = 58; }
        FS.Store.saveState();
        render();
      });
      body.querySelector('#fcNodeBadgeInput').addEventListener('input', e => {
        node.topBadge = e.target.value;
        FS.Store.saveState();
        renderCanvasOnly();
      });
      body.querySelector('#fcNodeSubInput').addEventListener('input', e => {
        node.bottomSub = e.target.value;
        FS.Store.saveState();
        renderCanvasOnly();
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
        render();
      });
      const openBtn = body.querySelector('#fcOpenLinkedScriptBtn');
      if (openBtn) {
        openBtn.addEventListener('click', () => FS.App.openScriptById(node.scriptId));
      }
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

    if (selectedEdgeId) {
      const edge = fc.edges.find(e => e.id === selectedEdgeId);
      if (!edge) return;
      titleEl.textContent = 'Editar Conexão';
      body.innerHTML = `
        <div class="field">
          <label>Texto na Seta</label>
          <input type="text" id="fcEdgeLabelInput" class="text-input sm" value="${escapeHtml(edge.label || '')}" placeholder="Ex: Sim, Não, Lead qualificado" />
        </div>
        <div class="field">
          <label>Estilo da Linha</label>
          <select id="fcEdgeStyleSelect" class="select-input sm">
            <option value="dashed" ${edge.dashed !== false ? 'selected' : ''}>Tracejada</option>
            <option value="solid" ${edge.dashed === false ? 'selected' : ''}>Sólida</option>
          </select>
        </div>
        <div class="inspector-actions">
          <button class="btn btn-danger btn-sm full-width" id="fcDelEdgeBtn">Remover Conexão</button>
        </div>
      `;
      body.querySelector('#fcEdgeLabelInput').addEventListener('input', e => {
        edge.label = e.target.value;
        FS.Store.saveState();
        renderCanvasOnly();
      });
      body.querySelector('#fcEdgeStyleSelect').addEventListener('change', e => {
        edge.dashed = e.target.value === 'dashed';
        FS.Store.saveState();
        renderCanvasOnly();
      });
      body.querySelector('#fcDelEdgeBtn').addEventListener('click', deleteSelected);
      return;
    }

    titleEl.textContent = 'Propriedades';
    body.innerHTML = `
      <div class="empty-inspector">
        <p>Selecione qualquer bloco ou seta do fluxograma para editar texto, cor, dia da cadência ou abrir o script vinculado.</p>
        <div class="quick-legend">
          <h4>Atalhos & Dicas</h4>
          <ul>
            <li>Clique no ícone <strong>📝</strong> de qualquer etapa para ir direto ao script dela.</li>
            <li>Arraste os blocos para reorganizar seu funil comercial.</li>
            <li>Use <strong>Conectar Nós</strong> para criar novas setas entre blocos.</li>
            <li>Pressione <strong>Delete</strong> com um bloco/seta selecionado para remover.</li>
          </ul>
        </div>
      </div>
    `;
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
    const ox = -minX;
    const oy = -minY;

    let parts = [
      `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">`,
      `<rect width="100%" height="100%" fill="#202a35"/>`,
      `<defs><marker id="arr" markerWidth="9" markerHeight="7" refX="8" refY="3.5" orient="auto"><polygon points="0 0, 9 3.5, 0 7" fill="#94a3b8"/></marker></defs>`,
      `<g transform="translate(${ox},${oy})">`
    ];

    fc.edges.forEach(edge => {
      const g = getEdgePath(fc, edge);
      if (!g) return;
      parts.push(`<path d="${g.d}" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="${edge.dashed !== false ? '7 6' : 'none'}" marker-end="url(#arr)"/>`);
      if (edge.label) {
        parts.push(`<text x="${g.lx}" y="${g.ly - 4}" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="700" font-family="sans-serif">${escapeHtml(edge.label)}</text>`);
      }
    });

    fc.nodes.forEach(n => {
      const rx = n.shape === 'pill' ? n.h / 2 : 6;
      parts.push(`<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${rx}" fill="${n.bg}" stroke="${n.border}" stroke-width="2"/>`);
      if (n.topBadge) {
        parts.push(`<text x="${n.x + n.w}" y="${n.y - 8}" text-anchor="end" fill="#93c5fd" font-size="10" font-weight="700" font-family="sans-serif">${escapeHtml(n.topBadge)}</text>`);
      }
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
    FS.Store.toast('Fluxograma exportado em SVG!', 'success');
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  FS.Flowchart = { init, render, fitView };
})(window.FluxoStudio);
