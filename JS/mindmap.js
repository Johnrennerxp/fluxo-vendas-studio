/* ==========================================================================
   FluxoVendas Studio — Editor de Mapa Mental (Curvas Precisas & Clean)
   ========================================================================== */
window.FluxoStudio = window.FluxoStudio || {};

(function (FS) {
  let zoom = 0.72;
  let panX = 60;
  let panY = 50;
  let selectedNodeId = null;

  let isPanning = false;
  let panStart = { x: 0, y: 0 };
  let lastLayout = null;

  function init() {
    const stage = document.getElementById('mmStage');
    const boardSelect = document.getElementById('mmBoardSelect');

    boardSelect.addEventListener('change', () => {
      const s = FS.Store.getState();
      s.activeMindmapId = boardSelect.value;
      selectedNodeId = null;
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
      FS.Store.toast('Novo mapa mental criado', 'success');
    });

    document.getElementById('mmRenameBoardBtn').addEventListener('click', () => {
      const mm = FS.Store.getActiveMindmap();
      const next = prompt('Renomear mapa mental:', mm.name);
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

    const mmExportMenuBtn = document.getElementById('mmExportMenuBtn');
    const mmExportMenu = document.getElementById('mmExportMenu');
    mmExportMenuBtn.addEventListener('click', e => {
      e.stopPropagation();
      mmExportMenu.hidden = !mmExportMenu.hidden;
    });
    document.addEventListener('click', () => { mmExportMenu.hidden = true; });

    document.getElementById('mmExportPngBtn').addEventListener('click', () => {
      mmExportMenu.hidden = true;
      exportBoard('png');
    });
    document.getElementById('mmExportPdfBtn').addEventListener('click', () => {
      mmExportMenu.hidden = true;
      exportBoard('pdf', false);
    });
    document.getElementById('mmExportPdfFullBtn').addEventListener('click', () => {
      mmExportMenu.hidden = true;
      exportBoard('pdf', true);
    });
    document.getElementById('mmExportSvgBtn').addEventListener('click', () => {
      mmExportMenu.hidden = true;
      exportBoard('svg');
    });

    document.getElementById('mmZoomIn').addEventListener('click', () => setZoom(zoom + 0.1));
    document.getElementById('mmZoomOut').addEventListener('click', () => setZoom(zoom - 0.1));
    document.getElementById('mmFitView').addEventListener('click', fitView);
    document.getElementById('mmCloseInspector').addEventListener('click', () => {
      selectedNodeId = null;
      updateSelectionStyles();
      renderInspector();
    });

    stage.addEventListener('mousedown', e => {
      if (e.target.closest('.mm-node') || e.target.closest('.floating-inspector') || e.target.closest('.floating-dock') || e.target.closest('.floating-pill')) return;
      isPanning = true;
      stage.classList.add('panning');
      panStart = { x: e.clientX - panX, y: e.clientY - panY };
      if (selectedNodeId) {
        selectedNodeId = null;
        updateSelectionStyles();
        renderInspector();
      }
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
      if (e.target.closest('.floating-inspector')) return;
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

    window.addEventListener('keydown', e => {
      if (FS.Store.getState().activeTab !== 'mindmap') return;
      if (e.target.matches('input, textarea, select')) return;
      if (e.key === 'Tab') { e.preventDefault(); addChildToSelected(); }
      else if (e.key === 'Enter') { e.preventDefault(); addSiblingToSelected(); }
      else if (e.key === 'Delete' && selectedNodeId) deleteSelected();
      else if (e.key === 'Escape' && selectedNodeId) {
        selectedNodeId = null;
        updateSelectionStyles();
        renderInspector();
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
    vp.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${zoom})`;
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
      color: parent.id === mm.root.id ? FS.BRANCH_COLORS[parent.children.length % FS.BRANCH_COLORS.length] : undefined,
      children: []
    };
    parent.children.push(newNode);
    selectedNodeId = newNode.id;
    FS.Store.saveState();
    render();
  }

  function addSiblingToSelected() {
    const mm = FS.Store.getActiveMindmap();
    if (!selectedNodeId || selectedNodeId === mm.root.id) { addChildToSelected(); return; }
    const found = findNodeAndParent(mm.root, selectedNodeId);
    if (!found || !found.parent) return;
    const idx = found.parent.children.indexOf(found.node);
    const newNode = {
      id: FS.Store.uid('mmn'),
      text: 'Novo tópico',
      color: found.parent.id === mm.root.id ? FS.BRANCH_COLORS[found.parent.children.length % FS.BRANCH_COLORS.length] : undefined,
      children: []
    };
    found.parent.children.splice(idx + 1, 0, newNode);
    selectedNodeId = newNode.id;
    FS.Store.saveState();
    render();
  }

  function toggleHighlightSelected() {
    if (!selectedNodeId) return;
    const mm = FS.Store.getActiveMindmap();
    const found = findNodeAndParent(mm.root, selectedNodeId);
    if (!found) return;
    found.node.highlight = !found.node.highlight;
    FS.Store.saveState();
    render();
  }

  function deleteSelected() {
    const mm = FS.Store.getActiveMindmap();
    if (!selectedNodeId || selectedNodeId === mm.root.id) return;
    const found = findNodeAndParent(mm.root, selectedNodeId);
    if (!found || !found.parent) return;
    found.parent.children = found.parent.children.filter(c => c.id !== selectedNodeId);
    selectedNodeId = found.parent.id;
    FS.Store.saveState();
    render();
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

  // Two-pass DOM measurement: render elements first, measure REAL width/height, then position & draw exact Bezier curves!
  function render() {
    renderBoardSelector();
    const mm = FS.Store.getActiveMindmap();
    if (!mm) return;

    const layer = document.getElementById('mmNodesLayer');
    layer.innerHTML = '';

    const flatItems = [];
    const frag = document.createDocumentFragment();

    function buildTree(node, depth, branchColor) {
      const color = depth === 1 ? (node.color || '#3b82f6') : (branchColor || node.color || '#60a5fa');
      const el = document.createElement('div');
      el.className = `mm-node depth-${Math.min(depth, 3)}`;
      el.dataset.mmId = node.id;
      if (node.id === selectedNodeId) el.classList.add('selected');
      if (node.highlight) el.classList.add('highlighted');

      const hasChildren = node.children && node.children.length > 0;
      const countText = node.collapsed ? String(node.children.length) : '−';

      el.innerHTML = `
        <div class="mm-box">
          <div class="mm-text">${escapeHtml(node.text)}</div>
          ${node.subtitle ? `<div class="mm-sub">${escapeHtml(node.subtitle)}</div>` : ''}
        </div>
        ${hasChildren && depth > 0 ? `<button class="mm-toggle" style="border-color:${color}" title="${node.collapsed ? 'Expandir' : 'Recolher'}">${countText}</button>` : ''}
      `;

      const toggleBtn = el.querySelector('.mm-toggle');
      if (toggleBtn) {
        toggleBtn.addEventListener('mousedown', e => e.stopPropagation());
        toggleBtn.addEventListener('click', e => {
          e.stopPropagation();
          node.collapsed = !node.collapsed;
          FS.Store.saveState();
          render();
        });
      }

      el.addEventListener('mousedown', e => e.stopPropagation());
      el.addEventListener('click', e => {
        e.stopPropagation();
        selectedNodeId = node.id;
        updateSelectionStyles();
        renderInspector();
      });
      el.addEventListener('dblclick', e => {
        e.stopPropagation();
        const next = prompt('Editar texto do tópico:', node.text);
        if (next !== null && next.trim()) {
          node.text = next.trim();
          FS.Store.saveState();
          render();
        }
      });

      frag.appendChild(el);
      const visibleChildren = node.collapsed ? [] : (node.children || []);
      const item = {
        node,
        depth,
        color,
        el,
        w: 140,
        h: 32,
        subtreeH: 32,
        childItems: []
      };
      flatItems.push(item);
      item.childItems = visibleChildren.map(c => buildTree(c, depth + 1, color));
      return item;
    }

    const rootItem = buildTree(mm.root, 0, mm.root.color);
    layer.appendChild(frag);

    // Measure REAL unscaled DOM dimensions (offsetWidth / offsetHeight are immune to parent CSS scale!)
    flatItems.forEach(item => {
      item.w = Math.max(60, item.el.offsetWidth);
      item.h = Math.max(28, item.el.offsetHeight);
    });

    const gapX = 54;
    const gapY = 14;

    function calcSubtreeH(item) {
      if (!item.childItems.length) {
        item.subtreeH = item.h;
        return item.subtreeH;
      }
      let sum = 0;
      item.childItems.forEach((c, i) => {
        sum += calcSubtreeH(c);
        if (i > 0) sum += gapY;
      });
      item.subtreeH = Math.max(item.h, sum);
      return item.subtreeH;
    }
    calcSubtreeH(rootItem);

    const edges = [];
    function position(item, x, topY) {
      const cy = topY + item.subtreeH / 2;
      item.x = x;
      item.y = cy;
      item.el.style.left = x + 'px';
      item.el.style.top = cy + 'px';

      if (item.childItems.length) {
        const totalChildrenH = item.childItems.reduce((a, c) => a + c.subtreeH, 0) + gapY * (item.childItems.length - 1);
        let cursorY = cy - totalChildrenH / 2;
        const childX = x + item.w + gapX;

        item.childItems.forEach(cl => {
          position(cl, childX, cursorY);
          edges.push({ from: item, to: cl, color: cl.color });
          cursorY += cl.subtreeH + gapY;
        });
      }
    }
    position(rootItem, 40, 40);

    lastLayout = { nodes: flatItems, edges };
    renderLines(lastLayout);
    renderInspector();
    applyTransform();
  }

  function updateSelectionStyles() {
    document.querySelectorAll('#mmNodesLayer .mm-node').forEach(el => {
      el.classList.toggle('selected', el.dataset.mmId === selectedNodeId);
    });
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
      maxX = Math.max(maxX, item.x + item.w + 150);
      maxY = Math.max(maxY, item.y + item.h + 150);
    });
    svg.setAttribute('width', maxX);
    svg.setAttribute('height', maxY);

    let paths = '';
    layout.edges.forEach(ed => {
      const sx = ed.from.x + ed.from.w + 2;
      const sy = ed.from.y;
      const tx = ed.to.x;
      const ty = ed.to.y;
      const dx = Math.max(24, (tx - sx) * 0.55);
      const d = `M ${sx} ${sy} C ${sx + dx} ${sy}, ${tx - dx} ${ty}, ${tx} ${ty}`;
      paths += `<path d="${d}" fill="none" stroke="${ed.color}" stroke-width="${ed.from.depth === 0 ? 2.2 : 1.7}" stroke-opacity="0.88"></path>`;
    });
    svg.innerHTML = paths;
  }

  function fitView() {
    const stage = document.getElementById('mmStage');
    if (!lastLayout || !lastLayout.nodes.length || !stage.clientWidth) return;

    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    lastLayout.nodes.forEach(item => {
      minX = Math.min(minX, item.x - 20);
      minY = Math.min(minY, item.y - item.h / 2 - 20);
      maxX = Math.max(maxX, item.x + item.w + 30);
      maxY = Math.max(maxY, item.y + item.h / 2 + 20);
    });

    const contentW = Math.max(400, maxX - minX);
    const contentH = Math.max(300, maxY - minY);
    const padX = 48;
    const padY = 64;
    const scaleX = (stage.clientWidth - padX * 2) / contentW;
    const scaleY = (stage.clientHeight - padY * 2) / contentH;
    zoom = Math.min(0.95, Math.max(0.32, Math.min(scaleX, scaleY)));
    panX = (stage.clientWidth - contentW * zoom) / 2 - minX * zoom;
    panY = (stage.clientHeight - contentH * zoom) / 2 - minY * zoom - 8;
    applyTransform();
  }

  function renderInspector() {
    const panel = document.getElementById('mmInspector');
    const mm = FS.Store.getActiveMindmap();
    const found = selectedNodeId ? findNodeAndParent(mm.root, selectedNodeId) : null;

    if (!found) {
      panel.hidden = true;
      return;
    }

    panel.hidden = false;
    const body = document.getElementById('mmInspectorBody');
    const node = found.node;
    const isRoot = node.id === mm.root.id;
    const isMainBranch = found.parent && found.parent.id === mm.root.id;
    const scripts = FS.Store.getState().scripts;
    const linked = scripts.find(sc => sc.id === node.scriptId);

    body.innerHTML = `
      ${linked ? `
        <div class="linked-card">
          <div class="linked-card-title">📝 ${escapeHtml(linked.title)}</div>
          <div class="linked-card-preview">${escapeHtml(linked.body)}</div>
          <button class="btn-accent full" id="mmOpenLinkedScriptBtn">Abrir e Moldar Script</button>
        </div>
      ` : ''}

      <div class="field">
        <label>Texto / Pergunta</label>
        <textarea id="mmNodeTextInput" class="input-clean" rows="3">${escapeHtml(node.text)}</textarea>
      </div>

      <div class="field">
        <label>Etiqueta (opcional)</label>
        <input type="text" id="mmNodeSubInput" class="input-clean" value="${escapeHtml(node.subtitle || '')}" />
      </div>

      <label class="check-row">
        <input type="checkbox" id="mmHighlightCheck" ${node.highlight ? 'checked' : ''} />
        <span>Destacar texto (marca-texto)</span>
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
        <select id="mmNodeScriptSelect" class="input-clean">
          <option value="">Nenhum</option>
          ${scripts.map(sc => `<option value="${sc.id}" ${sc.id === node.scriptId ? 'selected' : ''}>${escapeHtml(sc.title)}</option>`).join('')}
        </select>
      </div>

      <div class="ins-row">
        <button class="btn-accent" style="flex:1" id="mmInsAddChild">+ Subtópico</button>
        ${!isRoot ? `<button class="btn-danger-sm" style="flex:1" id="mmInsDelete">Excluir</button>` : ''}
      </div>
    `;

    const openBtn = body.querySelector('#mmOpenLinkedScriptBtn');
    if (openBtn) openBtn.addEventListener('click', () => FS.App.openScriptById(node.scriptId));

    body.querySelector('#mmNodeTextInput').addEventListener('input', e => {
      node.text = e.target.value;
      FS.Store.saveState();
      render();
    });
    body.querySelector('#mmNodeSubInput').addEventListener('input', e => {
      node.subtitle = e.target.value;
      FS.Store.saveState();
      render();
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
      renderInspector();
    });
    body.querySelector('#mmInsAddChild').addEventListener('click', addChildToSelected);
    const delBtn = body.querySelector('#mmInsDelete');
    if (delBtn) delBtn.addEventListener('click', deleteSelected);
  }

  function adaptQuestionsToContext(ctx) {
    const mm = FS.Store.getState().mindmaps.find(m => m.id === 'mm-atendimento');
    if (!mm) return;
    const nicho = ctx.nicho || 'escritório';
    const nichoPlural = ctx.nicho_plural || (nicho + 's');
    const isB2B = ctx.isB2B !== false;

    function walk(node) {
      if (node.adaptable === 'sit_tempo') {
        node.text = ctx.pergunta_situacao_1
          || (isB2B
            ? `Me explica hoje há quanto tempo você atua e como funciona a estrutura do teu ${nicho}?`
            : `Me conta rapidinho como começou a sua situação em relação a ${nicho}?`);
      } else if (node.adaptable === 'sit_area') {
        node.text = ctx.pergunta_situacao_2
          || (isB2B
            ? `Quais serviços ou frentes principais do teu ${nicho} hoje são prioridade?`
            : `Quais documentos ou informações sobre ${nicho} você já conseguiu separar até aqui?`);
      } else if (node.adaptable === 'consciencia') {
        node.text = isB2B
          ? `CONSCIÊNCIA (B2B — abre a mente)\nHoje a maior parte dos ${nichoPlural} que protegem caixa e crescem já tratam ${nicho} de forma estruturada...\nvocê já chegou a avaliar isso tecnicamente ou ainda não?`
          : `CONSCIÊNCIA (B2C — acolhimento e clareza)\nMuita gente que passa por ${ctx.dor_principal || nicho} acaba esperando demais e perdendo direitos ou prazos importantes...\nvocê já chegou a buscar orientação especializada antes?`;
      } else if (node.adaptable === 'consequencia') {
        node.text = isB2B
          ? `CONSEQUÊNCIA (B2B — caixa e risco)\nE isso hoje pesa mais na margem financeira do negócio...\nou já expõe também a tranquilidade dos sócios?`
          : `CONSEQUÊNCIA (B2C — impacto na vida/família)\nE deixar essa situação de ${nicho} sem resolver hoje pesa mais no seu bolso...\nou na sua paz e da sua família no dia a dia?`;
      }
      (node.children || []).forEach(walk);
    }
    walk(mm.root);
    FS.Store.saveState();
    render();
  }

  function exportBoard(format, expandAll = false) {
    const mm = FS.Store.getActiveMindmap();
    const target = expandAll ? JSON.parse(JSON.stringify(mm)) : mm;
    if (expandAll && target && target.root) {
      (function expand(n) { n.collapsed = false; (n.children || []).forEach(expand); })(target.root);
    }
    const svgObj = FS.Exporter.buildMindmapSvg(target);
    if (!svgObj) return;
    const baseName = (mm.name || 'mapa-mental') + (expandAll ? '-completo' : '');
    if (format === 'png') FS.Exporter.downloadBoardPng(svgObj, baseName);
    else if (format === 'pdf') FS.Exporter.downloadBoardPdf(svgObj, baseName);
    else FS.Exporter.downloadBoardSvg(svgObj, baseName);
  }

  function escapeHtml(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  FS.Mindmap = { init, render, fitView, adaptQuestionsToContext };
})(window.FluxoStudio);
