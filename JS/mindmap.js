/* ==========================================================================
   FluxoVendas Studio — Editor Visual de Mapa Mental (Estilo XMind Dark)
   ========================================================================== */
window.FluxoStudio = window.FluxoStudio || {};

(function (FS) {
  let zoom = 0.72;
  let panX = 60;
  let panY = 50;
  let selectedNodeId = 'mm-root';

  let isPanning = false;
  let panStart = { x: 0, y: 0 };

  function init() {
    const stage = document.getElementById('mmStage');
    const boardSelect = document.getElementById('mmBoardSelect');

    boardSelect.addEventListener('change', () => {
      const s = FS.Store.getState();
      s.activeMindmapId = boardSelect.value;
      const mm = FS.Store.getActiveMindmap();
      selectedNodeId = mm.root.id;
      FS.Store.saveState();
      render();
      fitView();
    });

    document.getElementById('mmNewBoardBtn').addEventListener('click', () => {
      const name = prompt('Nome do novo mapa mental:', 'Novo Mapa Mental');
      if (!name || !name.trim()) return;
      const s = FS.Store.getState();
      const newMm = {
        id: FS.Store.uid('mm'),
        name: name.trim(),
        root: {
          id: FS.Store.uid('mmn'),
          text: name.trim(),
          color: '#60a5fa',
          collapsed: false,
          children: [
            { id: FS.Store.uid('mmn'), text: 'Tópico 1', color: '#f43f5e', children: [{ id: FS.Store.uid('mmn'), text: 'Subtópico 1.1', children: [] }] },
            { id: FS.Store.uid('mmn'), text: 'Tópico 2', color: '#3b82f6', children: [{ id: FS.Store.uid('mmn'), text: 'Subtópico 2.1', children: [] }] },
            { id: FS.Store.uid('mmn'), text: 'Tópico 3', color: '#14b8a6', children: [] }
          ]
        }
      };
      s.mindmaps.push(newMm);
      s.activeMindmapId = newMm.id;
      selectedNodeId = newMm.root.id;
      FS.Store.saveState();
      render();
      fitView();
      FS.Store.toast('Novo mapa mental criado!', 'success');
    });

    document.getElementById('mmRenameBoardBtn').addEventListener('click', () => {
      const mm = FS.Store.getActiveMindmap();
      const next = prompt('Novo nome do mapa mental:', mm.name);
      if (!next || !next.trim()) return;
      mm.name = next.trim();
      FS.Store.saveState();
      renderBoardSelector();
    });

    document.getElementById('mmAddChildBtn').addEventListener('click', addChildToSelected);
    document.getElementById('mmAddSiblingBtn').addEventListener('click', addSiblingToSelected);
    document.getElementById('mmToggleHighlightBtn').addEventListener('click', toggleHighlightSelected);
    document.getElementById('mmExpandAllBtn').addEventListener('click', () => setCollapsedAll(false));
    document.getElementById('mmCollapseLevelBtn').addEventListener('click', collapseSublevels);
    document.getElementById('mmExportSvgBtn').addEventListener('click', exportSvg);

    document.getElementById('mmZoomIn').addEventListener('click', () => setZoom(zoom + 0.1));
    document.getElementById('mmZoomOut').addEventListener('click', () => setZoom(zoom - 0.1));
    document.getElementById('mmFitView').addEventListener('click', fitView);
    document.getElementById('mmCloseInspector').addEventListener('click', () => {
      selectedNodeId = null;
      render();
    });

    // Pan & Zoom
    stage.addEventListener('mousedown', e => {
      if (e.target.closest('.mm-node')) return;
      isPanning = true;
      stage.classList.add('panning');
      panStart = { x: e.clientX - panX, y: e.clientY - panY };
    });

    window.addEventListener('mousemove', e => {
      if (!isPanning) return;
      panX = e.clientX - panStart.x;
      panY = e.clientY - panStart.y;
      applyTransform();
    });

    window.addEventListener('mouseup', () => {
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
      const delta = e.deltaY < 0 ? 0.08 : -0.08;
      const nextZoom = Math.min(1.8, Math.max(0.28, zoom + delta));
      const ratio = nextZoom / zoom;
      panX = mx - (mx - panX) * ratio;
      panY = my - (my - panY) * ratio;
      zoom = nextZoom;
      applyTransform();
    }, { passive: false });

    // Keyboard shortcuts
    window.addEventListener('keydown', e => {
      if (FS.Store.getState().activeTab !== 'mindmap') return;
      if (e.target.matches('input, textarea, select')) return;
      if (e.key === 'Tab') {
        e.preventDefault();
        addChildToSelected();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        addSiblingToSelected();
      } else if (e.key === 'Delete') {
        deleteSelected();
      }
    });

    render();
  }

  function setZoom(next) {
    zoom = Math.min(1.8, Math.max(0.28, next));
    applyTransform();
  }

  function applyTransform() {
    const vp = document.getElementById('mmViewport');
    vp.style.transform = `translate(${panX}px, ${panY}px) scale(${zoom})`;
    document.getElementById('mmZoomLabel').textContent = Math.round(zoom * 100) + '%';
  }

  function findNodeAndParent(root, id, parent = null) {
    if (root.id === id) return { node: root, parent };
    for (const child of root.children || []) {
      const res = findNodeAndParent(child, id, root);
      if (res) return res;
    }
    return null;
  }

  function addChildToSelected() {
    const mm = FS.Store.getActiveMindmap();
    const targetId = selectedNodeId || mm.root.id;
    const found = findNodeAndParent(mm.root, targetId);
    if (!found) return;

    const parent = found.node;
    parent.collapsed = false;
    parent.children = parent.children || [];
    const newNode = {
      id: FS.Store.uid('mmn'),
      text: 'Novo tópico',
      color: parent.id === mm.root.id
        ? FS.BRANCH_COLORS[parent.children.length % FS.BRANCH_COLORS.length]
        : undefined,
      children: []
    };
    parent.children.push(newNode);
    selectedNodeId = newNode.id;
    FS.Store.saveState();
    render();
    FS.Store.toast('Subtópico adicionado');
  }

  function addSiblingToSelected() {
    const mm = FS.Store.getActiveMindmap();
    if (!selectedNodeId || selectedNodeId === mm.root.id) {
      addChildToSelected();
      return;
    }
    const found = findNodeAndParent(mm.root, selectedNodeId);
    if (!found || !found.parent) return;

    const idx = found.parent.children.indexOf(found.node);
    const newNode = {
      id: FS.Store.uid('mmn'),
      text: 'Novo tópico',
      color: found.parent.id === mm.root.id
        ? FS.BRANCH_COLORS[found.parent.children.length % FS.BRANCH_COLORS.length]
        : undefined,
      children: []
    };
    found.parent.children.splice(idx + 1, 0, newNode);
    selectedNodeId = newNode.id;
    FS.Store.saveState();
    render();
  }

  function toggleHighlightSelected() {
    const mm = FS.Store.getActiveMindmap();
    const found = findNodeAndParent(mm.root, selectedNodeId);
    if (!found) return;
    found.node.highlight = !found.node.highlight;
    FS.Store.saveState();
    render();
  }

  function deleteSelected() {
    const mm = FS.Store.getActiveMindmap();
    if (!selectedNodeId || selectedNodeId === mm.root.id) {
      FS.Store.toast('O tópico raiz não pode ser removido', 'warning');
      return;
    }
    const found = findNodeAndParent(mm.root, selectedNodeId);
    if (!found || !found.parent) return;
    found.parent.children = found.parent.children.filter(c => c.id !== selectedNodeId);
    selectedNodeId = found.parent.id;
    FS.Store.saveState();
    render();
    FS.Store.toast('Tópico removido');
  }

  function setCollapsedAll(collapsed) {
    const mm = FS.Store.getActiveMindmap();
    function walk(n, depth) {
      if (depth >= 1) n.collapsed = collapsed;
      (n.children || []).forEach(c => walk(c, depth + 1));
    }
    walk(mm.root, 0);
    FS.Store.saveState();
    render();
    fitView();
  }

  function collapseSublevels() {
    const mm = FS.Store.getActiveMindmap();
    function walk(n, depth) {
      n.collapsed = depth >= 2;
      (n.children || []).forEach(c => walk(c, depth + 1));
    }
    walk(mm.root, 0);
    FS.Store.saveState();
    render();
    fitView();
  }

  // Estimate visual dimensions of a node for clean non-overlapping tree layout
  function estimateNodeSize(node, depth) {
    const text = node.text || '';
    const lines = text.split('\n');
    const maxCharsPerLine = depth === 0 ? 22 : (depth === 1 ? 26 : 48);
    let totalLines = 0;
    let maxLineChars = 0;

    lines.forEach(line => {
      const wrapped = Math.max(1, Math.ceil(line.length / maxCharsPerLine));
      totalLines += wrapped;
      maxLineChars = Math.max(maxLineChars, Math.min(line.length, maxCharsPerLine));
    });

    const charW = depth === 0 ? 9.4 : (depth === 1 ? 8.2 : 7.1);
    const padX = depth === 0 ? 48 : 34;
    const width = Math.min(395, Math.max(depth === 0 ? 190 : 96, Math.round(maxLineChars * charW + padX)));
    const lineH = depth === 0 ? 24 : 19;
    const subExtra = node.subtitle ? 24 : 0;
    const height = Math.max(depth === 0 ? 64 : 32, totalLines * lineH + 18 + subExtra);
    return { w: width, h: height };
  }

  // Recursive tidy horizontal tree layout
  function computeLayout(root) {
    const nodes = [];
    const edges = [];
    const gapX = 56;
    const gapY = 14;

    function measure(node, depth, branchColor) {
      const color = depth === 1 ? (node.color || '#3b82f6') : (branchColor || node.color || '#60a5fa');
      const size = estimateNodeSize(node, depth);
      const visibleChildren = node.collapsed ? [] : (node.children || []);
      const childLayouts = visibleChildren.map(c => measure(c, depth + 1, color));
      const childrenTotalH = childLayouts.length
        ? childLayouts.reduce((acc, c) => acc + c.subtreeH, 0) + gapY * (childLayouts.length - 1)
        : 0;
      const subtreeH = Math.max(size.h, childrenTotalH);

      return {
        node,
        depth,
        color,
        w: size.w,
        h: size.h,
        subtreeH,
        childLayouts
      };
    }

    function place(item, x, topY) {
      const cy = topY + item.subtreeH / 2;
      item.x = x;
      item.y = cy;
      nodes.push(item);

      if (item.childLayouts.length) {
        const totalChildrenH = item.childLayouts.reduce((a, c) => a + c.subtreeH, 0) + gapY * (item.childLayouts.length - 1);
        let cursorY = cy - totalChildrenH / 2;
        const childX = x + item.w + gapX + ((item.node.children && item.node.children.length) ? 18 : 0);

        item.childLayouts.forEach(cl => {
          place(cl, childX, cursorY);
          edges.push({
            from: item,
            to: cl,
            color: cl.color
          });
          cursorY += cl.subtreeH + gapY;
        });
      }
    }

    const measured = measure(root, 0, root.color);
    place(measured, 40, 40);
    return { nodes, edges };
  }

  let lastLayout = null;

  function render() {
    renderBoardSelector();
    const mm = FS.Store.getActiveMindmap();
    if (!mm) return;

    lastLayout = computeLayout(mm.root);
    renderLines(lastLayout);
    renderNodes(lastLayout);
    renderInspector();
    applyTransform();
  }

  function renderBoardSelector() {
    const s = FS.Store.getState();
    const sel = document.getElementById('mmBoardSelect');
    sel.innerHTML = '';
    s.mindmaps.forEach(mm => {
      const opt = document.createElement('option');
      opt.value = mm.id;
      opt.textContent = mm.name;
      if (mm.id === s.activeMindmapId) opt.selected = true;
      sel.appendChild(opt);
    });
  }

  function renderLines(layout) {
    const svg = document.getElementById('mmLinesSvg');
    let maxX = 1200, maxY = 900;
    layout.nodes.forEach(item => {
      maxX = Math.max(maxX, item.x + item.w + 200);
      maxY = Math.max(maxY, item.y + item.h + 200);
    });
    svg.setAttribute('width', maxX);
    svg.setAttribute('height', maxY);

    let paths = '';
    layout.edges.forEach(ed => {
      const sx = ed.from.x + ed.from.w + (ed.from.depth > 0 ? 10 : 0);
      const sy = ed.from.y;
      const tx = ed.to.x;
      const ty = ed.to.y;
      const dx = Math.max(24, (tx - sx) * 0.55);
      const d = `M ${sx} ${sy} C ${sx + dx} ${sy}, ${tx - dx} ${ty}, ${tx} ${ty}`;
      paths += `<path d="${d}" fill="none" stroke="${ed.color}" stroke-width="${ed.from.depth === 0 ? 2.4 : 1.9}" stroke-opacity="0.92"></path>`;
    });
    svg.innerHTML = paths;
  }

  function renderNodes(layout) {
    const layer = document.getElementById('mmNodesLayer');
    layer.innerHTML = '';

    layout.nodes.forEach(item => {
      const n = item.node;
      const el = document.createElement('div');
      el.className = `mm-node depth-${Math.min(item.depth, 3)}`;
      if (n.id === selectedNodeId) el.classList.add('selected');
      if (n.highlight) el.classList.add('highlighted');
      el.style.left = item.x + 'px';
      el.style.top = item.y + 'px';

      const hasChildren = n.children && n.children.length > 0;
      const countText = n.collapsed ? String(n.children.length) : '−';

      el.innerHTML = `
        <div class="mm-node-box" style="${item.depth === 1 ? `border-left: 3px solid ${item.color};` : ''}">
          <div class="mm-node-text">${escapeHtml(n.text)}</div>
          ${n.subtitle ? `<div class="mm-node-subtitle">${escapeHtml(n.subtitle)}</div>` : ''}
        </div>
        ${n.scriptId ? `<button class="mm-script-badge" title="Abrir script deste ramo">📝</button>` : ''}
        ${hasChildren && item.depth > 0 ? `<button class="mm-toggle-btn" title="${n.collapsed ? 'Expandir' : 'Recolher'}" style="border-color:${item.color}">${countText}</button>` : ''}
      `;

      const toggleBtn = el.querySelector('.mm-toggle-btn');
      if (toggleBtn) {
        toggleBtn.addEventListener('mousedown', e => e.stopPropagation());
        toggleBtn.addEventListener('click', e => {
          e.stopPropagation();
          n.collapsed = !n.collapsed;
          FS.Store.saveState();
          render();
        });
      }

      const scriptBadge = el.querySelector('.mm-script-badge');
      if (scriptBadge) {
        scriptBadge.addEventListener('mousedown', e => e.stopPropagation());
        scriptBadge.addEventListener('click', e => {
          e.stopPropagation();
          FS.App.openScriptById(n.scriptId);
        });
      }

      el.addEventListener('mousedown', e => e.stopPropagation());
      el.addEventListener('click', e => {
        e.stopPropagation();
        selectedNodeId = n.id;
        render();
      });

      el.addEventListener('dblclick', e => {
        e.stopPropagation();
        const next = prompt('Editar texto do tópico:', n.text);
        if (next !== null && next.trim()) {
          n.text = next.trim();
          FS.Store.saveState();
          render();
        }
      });

      layer.appendChild(el);
    });
  }

  function fitView() {
    const stage = document.getElementById('mmStage');
    if (!lastLayout || !lastLayout.nodes.length || !stage.clientWidth) return;

    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    lastLayout.nodes.forEach(item => {
      minX = Math.min(minX, item.x - 20);
      minY = Math.min(minY, item.y - item.h / 2 - 20);
      maxX = Math.max(maxX, item.x + item.w + 40);
      maxY = Math.max(maxY, item.y + item.h / 2 + 20);
    });

    const contentW = Math.max(400, maxX - minX);
    const contentH = Math.max(300, maxY - minY);
    const pad = 38;
    const scaleX = (stage.clientWidth - pad * 2) / contentW;
    const scaleY = (stage.clientHeight - pad * 2) / contentH;
    zoom = Math.min(1.0, Math.max(0.32, Math.min(scaleX, scaleY)));
    panX = (stage.clientWidth - contentW * zoom) / 2 - minX * zoom;
    panY = (stage.clientHeight - contentH * zoom) / 2 - minY * zoom;
    applyTransform();
  }

  function renderInspector() {
    const mm = FS.Store.getActiveMindmap();
    const body = document.getElementById('mmInspectorBody');
    const found = selectedNodeId ? findNodeAndParent(mm.root, selectedNodeId) : null;

    if (!found) {
      body.innerHTML = `<div class="empty-inspector"><p>Selecione um tópico do mapa mental para editar texto, destaque, cor ou script vinculado.</p></div>`;
      return;
    }

    const node = found.node;
    const isRoot = node.id === mm.root.id;
    const isMainBranch = found.parent && found.parent.id === mm.root.id;
    const scripts = FS.Store.getState().scripts;
    const linkedScript = scripts.find(sc => sc.id === node.scriptId);

    body.innerHTML = `
      <div class="field">
        <label>Texto do Tópico / Pergunta</label>
        <textarea id="mmNodeTextInput" rows="4">${escapeHtml(node.text)}</textarea>
      </div>

      <div class="field">
        <label>Nota / Etiqueta Monospace (opcional)</label>
        <input type="text" id="mmNodeSubInput" class="text-input sm" value="${escapeHtml(node.subtitle || '')}" placeholder="Ex: (onde está, onde quer chegar)" />
      </div>

      <label class="checkbox-row">
        <input type="checkbox" id="mmHighlightCheck" ${node.highlight ? 'checked' : ''} />
        <span>Destacar texto (marca-texto amarelo)</span>
      </label>

      ${isMainBranch ? `
        <div class="field">
          <label>Cor do Ramo</label>
          <div class="color-swatches" id="mmBranchSwatches">
            ${FS.BRANCH_COLORS.map(c => `<button class="swatch ${c === node.color ? 'active' : ''}" data-color="${c}" style="background:${c}"></button>`).join('')}
          </div>
        </div>
      ` : ''}

      <div class="field">
        <label>Script Vinculado</label>
        <select id="mmNodeScriptSelect" class="select-input sm">
          <option value="">— Nenhum script vinculado —</option>
          ${scripts.map(sc => `<option value="${sc.id}" ${sc.id === node.scriptId ? 'selected' : ''}>${escapeHtml(sc.title)}</option>`).join('')}
        </select>
      </div>

      ${linkedScript ? `
        <div class="linked-script-card">
          <h4>📝 ${escapeHtml(linkedScript.title)}</h4>
          <div class="linked-script-preview">${escapeHtml(linkedScript.body)}</div>
          <button class="btn btn-primary btn-xs full-width" id="mmOpenLinkedScriptBtn">Abrir e Moldar Script</button>
        </div>
      ` : ''}

      <div class="inspector-actions">
        <button class="btn btn-primary btn-sm" style="flex:1" id="mmInsAddChild">+ Subtópico</button>
        ${!isRoot ? `<button class="btn btn-danger btn-sm" style="flex:1" id="mmInsDelete">Excluir</button>` : ''}
      </div>
    `;

    body.querySelector('#mmNodeTextInput').addEventListener('input', e => {
      node.text = e.target.value;
      FS.Store.saveState();
      lastLayout = computeLayout(mm.root);
      renderLines(lastLayout);
      renderNodes(lastLayout);
    });
    body.querySelector('#mmNodeSubInput').addEventListener('input', e => {
      node.subtitle = e.target.value;
      FS.Store.saveState();
      lastLayout = computeLayout(mm.root);
      renderLines(lastLayout);
      renderNodes(lastLayout);
    });
    body.querySelector('#mmHighlightCheck').addEventListener('change', e => {
      node.highlight = e.target.checked;
      FS.Store.saveState();
      render();
    });
    body.querySelectorAll('#mmBranchSwatches .swatch').forEach(btn => {
      btn.addEventListener('click', () => {
        node.color = btn.dataset.color;
        FS.Store.saveState();
        render();
      });
    });
    body.querySelector('#mmNodeScriptSelect').addEventListener('change', e => {
      node.scriptId = e.target.value;
      FS.Store.saveState();
      render();
    });
    const openBtn = body.querySelector('#mmOpenLinkedScriptBtn');
    if (openBtn) {
      openBtn.addEventListener('click', () => FS.App.openScriptById(node.scriptId));
    }
    body.querySelector('#mmInsAddChild').addEventListener('click', addChildToSelected);
    const delBtn = body.querySelector('#mmInsDelete');
    if (delBtn) delBtn.addEventListener('click', deleteSelected);
  }

  // Adapt mindmap niche-specific questions when user molds scripts
  function adaptQuestionsToContext(ctx) {
    const mm = FS.Store.getState().mindmaps.find(m => m.id === 'mm-atendimento');
    if (!mm) return;
    const nicho = ctx.nicho || 'escritório';
    const nichoPlural = ctx.nicho_plural || (nicho + 's');

    function walk(node) {
      if (node.adaptable === 'sit_tempo') {
        node.text = `Me explica hoje há quanto tempo você atua e como funciona a estrutura do teu ${nicho}?`;
      } else if (node.adaptable === 'sit_area') {
        node.text = `Quais serviços ou frentes principais do teu ${nicho} hoje são sua especialidade?`;
      } else if (node.adaptable === 'consciencia') {
        node.text = `CONSCIÊNCIA (abre a mente)\nHoje a maior parte dos ${nichoPlural} que estão crescendo já têm um processo previsível de entrada de clientes pelo digital...\nvocê já chegou a olhar isso mais a fundo ou ainda não?`;
      } else if (node.adaptable === 'consequencia') {
        node.text = `CONSEQUÊNCIA (aqui entra dor)\nE isso hoje te limita mais no crescimento do teu ${nicho}...\nou já impacta teu faturamento também?`;
      }
      (node.children || []).forEach(walk);
    }
    walk(mm.root);
    FS.Store.saveState();
    render();
  }

  function exportSvg() {
    if (!lastLayout) return;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    lastLayout.nodes.forEach(item => {
      minX = Math.min(minX, item.x - 30);
      minY = Math.min(minY, item.y - item.h / 2 - 30);
      maxX = Math.max(maxX, item.x + item.w + 40);
      maxY = Math.max(maxY, item.y + item.h / 2 + 30);
    });
    const w = Math.ceil(maxX - minX);
    const h = Math.ceil(maxY - minY);
    const ox = -minX;
    const oy = -minY;

    let parts = [
      `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">`,
      `<rect width="100%" height="100%" fill="#0e141c"/>`,
      `<g transform="translate(${ox},${oy})">`
    ];

    lastLayout.edges.forEach(ed => {
      const sx = ed.from.x + ed.from.w;
      const sy = ed.from.y;
      const tx = ed.to.x;
      const ty = ed.to.y;
      const dx = Math.max(24, (tx - sx) * 0.55);
      parts.push(`<path d="M ${sx} ${sy} C ${sx + dx} ${sy}, ${tx - dx} ${ty}, ${tx} ${ty}" fill="none" stroke="${ed.color}" stroke-width="2"/>`);
    });

    lastLayout.nodes.forEach(item => {
      if (item.depth === 0) {
        parts.push(`<rect x="${item.x}" y="${item.y - item.h / 2}" width="${item.w}" height="${item.h}" rx="10" fill="#232d3b" stroke="#465870" stroke-width="2"/>`);
      }
      const firstLine = (item.node.text || '').split('\n')[0];
      parts.push(`<text x="${item.x + 12}" y="${item.y + 4}" fill="${item.node.highlight ? '#fef08a' : '#f1f5f9'}" font-size="${item.depth === 0 ? 16 : 12}" font-weight="${item.depth <= 1 ? '700' : '500'}" font-family="sans-serif">${escapeHtml(firstLine)}</text>`);
    });

    parts.push('</g></svg>');
    const blob = new Blob([parts.join('')], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mapa-mental-atendimento.svg';
    a.click();
    URL.revokeObjectURL(url);
    FS.Store.toast('Mapa mental exportado em SVG!', 'success');
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  FS.Mindmap = { init, render, fitView, adaptQuestionsToContext };
})(window.FluxoStudio);
