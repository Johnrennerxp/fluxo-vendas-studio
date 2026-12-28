/* ==========================================================================
   FluxoVendas Studio — Espaço de Scripts + Moldador Inteligente (Voz & Texto)
   ========================================================================== */
window.FluxoStudio = window.FluxoStudio || {};

(function (FS) {
  let filterCat = 'all';
  let searchQuery = '';
  let nicheAreaFilter = 'all';
  let nicheSearchQuery = '';
  let viewMode = 'edit'; // 'edit' | 'preview' | 'strategy'
  let recognition = null;
  let isRecording = false;

  const VARIABLES = [
    { key: '#nome', label: '#nome', desc: 'Nome completo do contato' },
    { key: '#primeiroNome', label: '#primeiroNome', desc: 'Primeiro nome do contato' },
    { key: '#numero', label: '#numero', desc: 'Número do contato' },
    { key: '#periodo-dia', label: '#periodo-dia', desc: 'Período do dia (manhã, tarde, noite)' },
    { key: '#saudação', label: '#saudação', desc: 'Saudação automática (Bom dia / Boa tarde / Boa noite)' },
    { key: '#mencionar-todos', label: '#mencionar-todos', desc: 'Mencionar todos (em grupos)' }
  ];

  function init() {
    renderVarChips();
    populateAreaFilter();
    populateNicheSelector();
    populateScriptNicheSelector();
    bindIdentityBarEvents();
    bindSidebarEvents();
    bindEditorEvents();
    bindMolderEvents();
    syncContextInputsFromState();
    render();
  }

  function getAllowedNichesList() {
    if (!FS.NichesDB) return [];
    const all = FS.NichesDB.listNiches();
    const allowed = (FS.Auth && FS.Auth.getAllowedNicheIds) ? FS.Auth.getAllowedNicheIds() : null;
    if (!Array.isArray(allowed) || !allowed.length) return all;
    const allowedSet = new Set(allowed.map(id => FS.NichesDB.getNiche(id).id));
    return all.filter(n => allowedSet.has(n.id));
  }

  function searchAllowedNiches(areaId, query) {
    if (!FS.NichesDB) return [];
    const matches = FS.NichesDB.searchNiches(areaId, query);
    const allowed = (FS.Auth && FS.Auth.getAllowedNicheIds) ? FS.Auth.getAllowedNicheIds() : null;
    if (!Array.isArray(allowed) || !allowed.length) return matches;
    const allowedSet = new Set(allowed.map(id => FS.NichesDB.getNiche(id).id));
    return matches.filter(n => allowedSet.has(n.id));
  }

  function isNicheAllowedForCurrentUser(nicheId) {
    const allowed = (FS.Auth && FS.Auth.getAllowedNicheIds) ? FS.Auth.getAllowedNicheIds() : null;
    if (!Array.isArray(allowed) || !allowed.length) return true;
    const resolvedId = FS.NichesDB ? FS.NichesDB.getNiche(nicheId).id : nicheId;
    return allowed.some(id => (FS.NichesDB ? FS.NichesDB.getNiche(id).id : id) === resolvedId);
  }

  function populateAreaFilter() {
    const sel = document.getElementById('scAreaFilterSelect');
    if (!sel || !FS.NichesDB || !FS.NichesDB.AREAS) return;
    const available = getAllowedNichesList();
    const availableAreas = new Set(available.map(n => n.areaId));

    sel.innerHTML = '';
    FS.NichesDB.AREAS.forEach(a => {
      if (a.id !== 'all' && !availableAreas.has(a.id)) return;
      const opt = document.createElement('option');
      opt.value = a.id;
      opt.textContent = a.label;
      sel.appendChild(opt);
    });
    if (![...sel.options].some(o => o.value === nicheAreaFilter)) {
      nicheAreaFilter = 'all';
    }
    sel.value = nicheAreaFilter;
  }

  function populateNicheSelector(preserveSelectedId) {
    const sel = document.getElementById('scNicheSelect');
    const countEl = document.getElementById('nicheCountPill');
    if (!sel || !FS.NichesDB) return;

    const s = FS.Store.getState();
    const targetId = preserveSelectedId || s.activeNicheId || 'marketing_juridico';
    const matches = searchAllowedNiches(nicheAreaFilter, nicheSearchQuery);

    if (countEl) countEl.textContent = String(matches.length);
    sel.innerHTML = '';

    if (!matches.length) {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = 'Nenhuma tese encontrada para essa busca';
      sel.appendChild(opt);
      return;
    }

    const groups = {};
    matches.forEach(n => {
      if (!groups[n.group]) groups[n.group] = [];
      groups[n.group].push(n);
    });

    const orderedGroups = (FS.NichesDB.GROUP_ORDER && FS.NichesDB.GROUP_ORDER.length)
      ? FS.NichesDB.GROUP_ORDER
      : Object.keys(groups);

    orderedGroups.forEach(groupName => {
      const items = groups[groupName];
      if (!items || !items.length) return;
      const og = document.createElement('optgroup');
      og.label = groupName;
      items.forEach(n => {
        const opt = document.createElement('option');
        opt.value = n.id;
        opt.textContent = `${n.label} (${n.commType})`;
        og.appendChild(opt);
      });
      sel.appendChild(og);
    });

    const hasTarget = matches.some(n => n.id === targetId);
    sel.value = hasTarget ? targetId : matches[0].id;
  }

  function populateScriptNicheSelector() {
    const sel = document.getElementById('scScriptNicheSelect');
    if (!sel || !FS.NichesDB) return;
    sel.innerHTML = '';

    const groups = {};
    getAllowedNichesList().forEach(n => {
      if (!groups[n.group]) groups[n.group] = [];
      groups[n.group].push(n);
    });

    (FS.NichesDB.GROUP_ORDER || Object.keys(groups)).forEach(groupName => {
      const items = groups[groupName];
      if (!items || !items.length) return;
      const og = document.createElement('optgroup');
      og.label = groupName;
      items.forEach(n => {
        const opt = document.createElement('option');
        opt.value = n.id;
        opt.textContent = `Tese: ${n.label}`;
        og.appendChild(opt);
      });
      sel.appendChild(og);
    });
  }

  function refreshForUser() {
    nicheAreaFilter = 'all';
    nicheSearchQuery = '';
    const ns = document.getElementById('scNicheSearchInput');
    if (ns) ns.value = '';
    populateAreaFilter();
    populateNicheSelector();
    populateScriptNicheSelector();
    syncContextInputsFromState();
    render();
  }

  function buildFullNicheCtx(baseCtx, niche) {
    const s = FS.Store.getState();
    const bizType = (baseCtx && baseCtx.businessType) || (s.context && s.context.businessType) || (niche && niche.defaultBusinessType) || 'escritorio';
    const attRole = (baseCtx && baseCtx.attendantRole) || (s.context && s.context.attendantRole) || 'consultor_juridico';
    const incLead = (baseCtx && typeof baseCtx.includeLeadName === 'boolean')
      ? baseCtx.includeLeadName
      : (s.context && typeof s.context.includeLeadName === 'boolean' ? s.context.includeLeadName : true);
    const useGreet = (baseCtx && typeof baseCtx.useGreetingTag === 'boolean')
      ? baseCtx.useGreetingTag
      : (s.context && typeof s.context.useGreetingTag === 'boolean' ? s.context.useGreetingTag : true);
    const defGreet = (baseCtx && baseCtx.defaultGreeting)
      || (s.context && s.context.defaultGreeting)
      || (new Date().getHours() < 12 ? 'Bom dia' : (new Date().getHours() < 18 ? 'Boa tarde' : 'Boa noite'));

    if (!niche || !niche.context) {
      return Object.assign({}, baseCtx, {
        businessType: bizType,
        attendantRole: attRole,
        includeLeadName: incLead,
        useGreetingTag: useGreet,
        defaultGreeting: defGreet
      });
    }
    return Object.assign({}, niche.context, baseCtx, {
      nicho: niche.context.nicho,
      nicho_plural: niche.context.nicho_plural,
      situacao_real: niche.context.situacao_real,
      gancho_abertura: niche.context.gancho_abertura,
      oferta: niche.context.oferta,
      dor_principal: niche.context.dor_principal,
      objetivo: niche.context.objetivo,
      insight_direito: niche.context.insight_direito,
      autoridade: niche.context.autoridade,
      doc_pedir: niche.context.doc_pedir,
      prazo_urgencia: niche.context.prazo_urgencia,
      condicao_clara: niche.context.condicao_clara,
      isB2B: Boolean(niche.isB2B),
      commType: niche.commType || (niche.isB2B ? 'B2B' : 'B2C'),
      businessType: bizType,
      attendantRole: attRole,
      includeLeadName: incLead,
      useGreetingTag: useGreet,
      defaultGreeting: defGreet
    });
  }

  function getSelectedNicheIds(s) {
    const st = s || FS.Store.getState();
    if (Array.isArray(st.selectedNicheIds) && st.selectedNicheIds.length) {
      return st.selectedNicheIds.map(id => FS.NichesDB ? FS.NichesDB.getNiche(id).id : id);
    }
    const single = FS.NichesDB ? FS.NichesDB.getNiche(st.activeNicheId || 'marketing_juridico').id : (st.activeNicheId || 'marketing_juridico');
    st.selectedNicheIds = [single];
    return st.selectedNicheIds;
  }

  function renderActiveNichesChips() {
    const container = document.getElementById('activeNichesChips');
    const lbl = document.getElementById('activeNichesLabel');
    if (!container || !FS.NichesDB) return;
    const s = FS.Store.getState();
    const ids = getSelectedNicheIds(s);
    const activeSc = FS.Store.getActiveScript();
    const activeScNicheId = activeSc ? (activeSc.nicheId || s.activeNicheId) : s.activeNicheId;

    if (lbl) lbl.textContent = `Teses ativas (${ids.length}):`;
    container.innerHTML = '';

    ids.forEach((id, idx) => {
      const n = FS.NichesDB.getNiche(id);
      const chip = document.createElement('span');
      chip.className = 'active-niche-chip' + (activeScNicheId === n.id ? ' current' : '');
      chip.title = `Ver scripts de ${n.shortLabel || n.label}`;
      chip.innerHTML = `<span class="active-niche-chip-idx">${idx + 1}.</span><span>${escapeHtml(n.shortLabel || n.label)}</span>`;
      chip.addEventListener('click', () => {
        const firstSc = s.scripts.find(sc => (sc.nicheId || s.activeNicheId) === n.id);
        if (firstSc) {
          s.activeScriptId = firstSc.id;
          FS.Store.saveState(false);
          render();
          renderActiveNichesChips();
        }
      });
      if (ids.length > 1) {
        const rm = document.createElement('button');
        rm.type = 'button';
        rm.title = `Remover ${n.shortLabel || n.label}`;
        rm.textContent = '✕';
        rm.addEventListener('click', e => {
          e.stopPropagation();
          removeActiveNiche(id);
        });
        chip.appendChild(rm);
      }
      container.appendChild(chip);
    });
  }

  function rebuildScriptsFromSelectedNiches(toastMsg) {
    if (!FS.NichesDB) return;
    const s = FS.Store.getState();
    const ids = getSelectedNicheIds(s);
    const primary = FS.NichesDB.getNiche(ids[0]);
    s.activeNicheId = primary.id;

    const currentBiz = (s.context && s.context.businessType) || primary.defaultBusinessType || 'escritorio';
    const currentRole = (s.context && s.context.attendantRole) || 'consultor_juridico';
    const currentIncLead = !(s.context && s.context.includeLeadName === false);
    const currentUseGreet = !(s.context && s.context.useGreetingTag === false);
    const currentDefGreet = (s.context && s.context.defaultGreeting) || (new Date().getHours() < 12 ? 'Bom dia' : (new Date().getHours() < 18 ? 'Boa tarde' : 'Boa noite'));

    const preserved = {
      seu_nome: document.getElementById('scAtendenteInput').value.trim() || s.context.seu_nome || 'Rafael',
      sua_empresa: document.getElementById('scEmpresaInput').value.trim() || s.context.sua_empresa || 'Seu Escritório',
      nome_lead: primary.leadExample || (primary.isB2B ? 'Carlos Eduardo' : 'Maria Aparecida'),
      businessType: currentBiz,
      attendantRole: currentRole,
      includeLeadName: currentIncLead,
      useGreetingTag: currentUseGreet,
      defaultGreeting: currentDefGreet
    };

    s.context = Object.assign({}, primary.context, preserved, {
      isB2B: Boolean(primary.isB2B),
      commType: primary.commType
    });

    const userCustomScripts = s.scripts.filter(sc => sc.category === 'custom');
    const built = FS.NichesDB.buildScriptsForNiches(ids, preserved);
    s.scripts = [...built, ...userCustomScripts];

    const sameStage = s.scripts.find(sc => sc.id === s.activeScriptId);
    if (!sameStage) s.activeScriptId = s.scripts[0].id;

    syncContextInputsFromState();

    if ((!FS.Auth || !FS.Auth.isClient()) && document.getElementById('chkAlsoAdaptMindmap').checked) {
      FS.Mindmap.adaptQuestionsToContext(s.context);
    }

    FS.Store.saveState();
    render();
    if (toastMsg) FS.Store.toast(toastMsg, 'success');
  }

  function addActiveNiche(nicheId) {
    if (!FS.NichesDB || !nicheId) return;
    if (!isNicheAllowedForCurrentUser(nicheId)) {
      FS.Store.toast('Esta tese não está liberada na sua conta.', 'warning');
      return;
    }
    const s = FS.Store.getState();
    const resolved = FS.NichesDB.getNiche(nicheId);
    const ids = getSelectedNicheIds(s);
    if (ids.includes(resolved.id)) {
      FS.Store.toast(`${resolved.shortLabel} já está na lista de teses ativas.`, 'warning');
      return;
    }
    s.selectedNicheIds = [...ids, resolved.id];
    rebuildScriptsFromSelectedNiches(`Tese adicionada (${s.selectedNicheIds.length} ativas): ${resolved.shortLabel}`);
    const firstNew = s.scripts.find(sc => sc.nicheId === resolved.id);
    if (firstNew) {
      s.activeScriptId = firstNew.id;
      FS.Store.saveState(false);
      render();
      renderActiveNichesChips();
    }
  }

  function removeActiveNiche(nicheId) {
    const s = FS.Store.getState();
    const ids = getSelectedNicheIds(s);
    if (ids.length <= 1) return;
    s.selectedNicheIds = ids.filter(id => id !== nicheId);
    rebuildScriptsFromSelectedNiches('Tese removida da lista ativa.');
  }

  function reRenderAllScriptsForState() {
    const s = FS.Store.getState();
    s.scripts.forEach(sc => {
      const scNiche = FS.NichesDB ? FS.NichesDB.getNiche(sc.nicheId || s.activeNicheId) : null;
      const renderCtx = buildFullNicheCtx(s.context, scNiche);
      const tpl = sc.baseBody || sc.body;
      sc.body = FS.NichesDB
        ? FS.NichesDB.renderNicheTemplate(tpl, renderCtx)
        : FS.renderBusinessContext(tpl, renderCtx);
    });
  }

  function syncLogoUI() {
    const s = FS.Store.getState();
    const previewWrap = document.getElementById('agencyLogoPreviewWrap');
    const previewImg = document.getElementById('agencyLogoPreview');
    const uploadLabel = document.getElementById('agencyLogoUploadLabel');
    if (!previewWrap || !previewImg || !uploadLabel) return;

    if (s.agencyLogo) {
      previewImg.src = s.agencyLogo;
      previewWrap.hidden = false;
      uploadLabel.querySelector('span').textContent = 'Trocar';
    } else {
      previewImg.removeAttribute('src');
      previewWrap.hidden = true;
      uploadLabel.querySelector('span').textContent = '+ Logo';
    }
  }

  function syncBusinessAndLeadControls() {
    const s = FS.Store.getState();
    const bizType = (s.context && s.context.businessType) || 'escritorio';
    const attRole = (s.context && s.context.attendantRole) || 'consultor_juridico';
    const incLead = !(s.context && s.context.includeLeadName === false);
    const useGreet = !(s.context && s.context.useGreetingTag === false);
    const defGreet = (s.context && s.context.defaultGreeting) || (new Date().getHours() < 12 ? 'Bom dia' : (new Date().getHours() < 18 ? 'Boa tarde' : 'Boa noite'));

    const roleSel = document.getElementById('scAttendantRoleSelect');
    if (roleSel) roleSel.value = attRole;

    const btnEsc = document.getElementById('btnBizEscritorio');
    const btnEmp = document.getElementById('btnBizEmpresa');
    const empLbl = document.getElementById('scEmpresaFieldLabel');
    if (btnEsc) btnEsc.classList.toggle('active', bizType === 'escritorio');
    if (btnEmp) btnEmp.classList.toggle('active', bizType === 'empresa');
    if (empLbl) empLbl.textContent = bizType === 'empresa' ? 'Nome da Empresa' : 'Nome do Escritório';

    const chkLead = document.getElementById('chkIncludeLeadName');
    const lblLead = document.getElementById('leadSwitchLabel');
    if (chkLead) chkLead.checked = incLead;
    if (lblLead) lblLead.textContent = incLead ? 'Ativo' : 'Oculto';

    const chkGreet = document.getElementById('chkUseGreetingTag');
    const lblGreet = document.getElementById('greetingSwitchLabel');
    const selGreet = document.getElementById('scDefaultGreetingSelect');
    if (chkGreet) chkGreet.checked = useGreet;
    if (lblGreet) lblGreet.textContent = useGreet ? 'Tag' : 'Fixa';
    if (selGreet) {
      selGreet.hidden = useGreet;
      selGreet.value = defGreet;
    }

    syncLogoUI();
    renderActiveNichesChips();
  }

  function handleLogoUpload(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const img = new Image();
      img.onload = () => {
        const maxW = 720;
        const maxH = 300;
        const ratio = Math.min(1, maxW / img.width, maxH / img.height);
        const w = Math.max(1, Math.round(img.width * ratio));
        const h = Math.max(1, Math.round(img.height * ratio));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL('image/png');
        const s = FS.Store.getState();
        s.agencyLogo = dataUrl;
        FS.Store.saveState();
        syncLogoUI();
        FS.Store.toast('Logo salva e ajustada proporcionalmente para o PDF!', 'success');
      };
      img.onerror = () => {
        FS.Store.toast('Não foi possível ler essa imagem. Tente PNG ou JPG.', 'warning');
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function bindIdentityBarEvents() {
    const atInput = document.getElementById('scAtendenteInput');
    const roleSel = document.getElementById('scAttendantRoleSelect');
    const empInput = document.getElementById('scEmpresaInput');
    const nicheSel = document.getElementById('scNicheSelect');
    const btnAddNiche = document.getElementById('btnAddActiveNiche');
    const btnReplaceNiche = document.getElementById('btnReplaceActiveNiche');
    const areaSel = document.getElementById('scAreaFilterSelect');
    const nicheSearch = document.getElementById('scNicheSearchInput');
    const btnEsc = document.getElementById('btnBizEscritorio');
    const btnEmp = document.getElementById('btnBizEmpresa');
    const chkLead = document.getElementById('chkIncludeLeadName');
    const chkGreet = document.getElementById('chkUseGreetingTag');
    const selGreet = document.getElementById('scDefaultGreetingSelect');
    const logoInput = document.getElementById('inputAgencyLogo');
    const btnRemoveLogo = document.getElementById('btnRemoveAgencyLogo');

    function onIdentityTyping() {
      const s = FS.Store.getState();
      s.context.seu_nome = atInput.value.trim() || 'Atendente';
      s.context.sua_empresa = empInput.value.trim() || (s.context.businessType === 'empresa' ? 'Sua Empresa' : 'Seu Escritório');
      const ctxNome = document.getElementById('ctxSeuNome');
      const ctxEmp = document.getElementById('ctxSuaEmpresa');
      if (ctxNome) ctxNome.value = atInput.value;
      if (ctxEmp) ctxEmp.value = empInput.value;

      reRenderAllScriptsForState();
      FS.Store.saveState();
      renderEditor();
    }

    atInput.addEventListener('input', onIdentityTyping);
    empInput.addEventListener('input', onIdentityTyping);

    if (roleSel) {
      roleSel.addEventListener('change', () => {
        const s = FS.Store.getState();
        s.context.attendantRole = roleSel.value || 'consultor_juridico';
        reRenderAllScriptsForState();
        FS.Store.saveState();
        renderEditor();
        const roleTxt = FS.NichesDB && FS.NichesDB.resolveAttendantRoleText
          ? FS.NichesDB.resolveAttendantRoleText(s.context.attendantRole)
          : s.context.attendantRole;
        FS.Store.toast(`Apresentação alterada para: ${roleTxt}`, 'success');
      });
    }

    [btnEsc, btnEmp].forEach(btn => {
      if (!btn) return;
      btn.addEventListener('click', () => {
        const s = FS.Store.getState();
        s.context.businessType = btn.dataset.biz;
        syncBusinessAndLeadControls();
        reRenderAllScriptsForState();
        FS.Store.saveState();
        renderEditor();
        FS.Store.toast(`Scripts ajustados para: ${btn.dataset.biz === 'empresa' ? 'Empresa' : 'Escritório'}`, 'success');
      });
    });

    if (chkLead) {
      chkLead.addEventListener('change', () => {
        const s = FS.Store.getState();
        s.context.includeLeadName = chkLead.checked;
        syncBusinessAndLeadControls();
        reRenderAllScriptsForState();
        FS.Store.saveState();
        renderEditor();
        FS.Store.toast(chkLead.checked ? 'Nome do lead ativado nos scripts' : 'Nome do lead ocultado com fluidez natural', 'success');
      });
    }

    if (chkGreet) {
      chkGreet.addEventListener('change', () => {
        const s = FS.Store.getState();
        s.context.useGreetingTag = chkGreet.checked;
        if (!s.context.defaultGreeting) {
          const h = new Date().getHours();
          s.context.defaultGreeting = h < 12 ? 'Bom dia' : (h < 18 ? 'Boa tarde' : 'Boa noite');
        }
        syncBusinessAndLeadControls();
        reRenderAllScriptsForState();
        FS.Store.saveState();
        renderEditor();
        FS.Store.toast(chkGreet.checked ? 'Tag #saudação ativada' : `Saudação padrão aplicada: ${s.context.defaultGreeting}`, 'success');
      });
    }

    if (selGreet) {
      selGreet.addEventListener('change', () => {
        const s = FS.Store.getState();
        s.context.defaultGreeting = selGreet.value;
        reRenderAllScriptsForState();
        FS.Store.saveState();
        renderEditor();
      });
    }

    if (logoInput) {
      logoInput.addEventListener('change', e => {
        const file = e.target.files && e.target.files[0];
        handleLogoUpload(file);
        e.target.value = '';
      });
    }

    if (btnRemoveLogo) {
      btnRemoveLogo.addEventListener('click', () => {
        const s = FS.Store.getState();
        s.agencyLogo = '';
        FS.Store.saveState();
        syncLogoUI();
        FS.Store.toast('Logo removida. O PDF se adaptará automaticamente.');
      });
    }

    if (areaSel) {
      areaSel.addEventListener('change', () => {
        nicheAreaFilter = areaSel.value;
        populateNicheSelector(nicheSel.value);
      });
    }

    if (nicheSearch) {
      nicheSearch.addEventListener('input', () => {
        nicheSearchQuery = nicheSearch.value;
        populateNicheSelector(nicheSel.value);
      });
      nicheSearch.addEventListener('keydown', e => {
        if (e.key === 'Enter' && nicheSel.value) {
          e.preventDefault();
          addActiveNiche(nicheSel.value);
        }
      });
    }

    if (btnAddNiche) {
      btnAddNiche.addEventListener('click', () => {
        if (nicheSel.value) addActiveNiche(nicheSel.value);
      });
    }

    if (btnReplaceNiche) {
      btnReplaceNiche.addEventListener('click', () => {
        if (nicheSel.value) switchNicheDatabase(nicheSel.value);
      });
    }
  }

  function switchNicheDatabase(nicheId) {
    if (!FS.NichesDB) return;
    if (!isNicheAllowedForCurrentUser(nicheId)) {
      FS.Store.toast('Esta tese não está liberada na sua conta.', 'warning');
      return;
    }
    const s = FS.Store.getState();
    const niche = FS.NichesDB.getNiche(nicheId);
    s.activeNicheId = niche.id;
    s.selectedNicheIds = [niche.id];
    rebuildScriptsFromSelectedNiches(`Tese carregada: ${niche.shortLabel || niche.label}`);
  }

  function switchSingleScriptNiche(nicheId) {
    if (!FS.NichesDB) return;
    if (!isNicheAllowedForCurrentUser(nicheId)) {
      FS.Store.toast('Esta tese não está liberada na sua conta.', 'warning');
      return;
    }
    const s = FS.Store.getState();
    const sc = FS.Store.getActiveScript();
    if (!sc) return;

    const niche = FS.NichesDB.getNiche(nicheId);
    const rebuilt = FS.NichesDB.buildSingleScriptForNiche(sc.stageKey || sc.id, niche.id, {
      seu_nome: s.context.seu_nome,
      sua_empresa: s.context.sua_empresa,
      businessType: s.context.businessType || niche.defaultBusinessType || 'escritorio',
      attendantRole: s.context.attendantRole || 'consultor_juridico',
      includeLeadName: s.context.includeLeadName !== false,
      useGreetingTag: s.context.useGreetingTag !== false,
      defaultGreeting: s.context.defaultGreeting
    });

    sc.nicheId = niche.id;
    sc.areaId = niche.areaId;
    sc.commType = niche.commType;
    sc.baseBody = rebuilt.baseBody;
    sc.body = rebuilt.body;

    FS.Store.saveState();
    render();
    FS.Store.toast(`Tese deste script alterada para: ${niche.shortLabel || niche.label}`, 'success');
  }

  function renderVarChips() {
    const container = document.getElementById('scVarsChips');
    container.innerHTML = '';
    VARIABLES.forEach(v => {
      const btn = document.createElement('button');
      btn.className = 'var-chip';
      btn.textContent = v.label;
      btn.title = (v.desc || ('Inserir ' + v.key)) + ' — clique para inserir';
      btn.addEventListener('click', () => insertAtCursor(v.key));
      container.appendChild(btn);
    });
  }

  function insertAtCursor(text) {
    const ta = document.getElementById('scBodyTextarea');
    if (viewMode !== 'edit') setViewMode('edit');
    const start = ta.selectionStart || 0;
    const end = ta.selectionEnd || 0;
    const before = ta.value.slice(0, start);
    const after = ta.value.slice(end);
    ta.value = before + text + after;
    ta.focus();
    ta.selectionStart = ta.selectionEnd = start + text.length;
    onBodyChange();
  }

  function bindSidebarEvents() {
    document.getElementById('scSearchInput').addEventListener('input', e => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderList();
    });

    document.querySelectorAll('#scCategoryFilters .seg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#scCategoryFilters .seg-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filterCat = btn.dataset.cat;
        renderList();
      });
    });

    document.getElementById('scNewScriptBtn').addEventListener('click', () => {
      const s = FS.Store.getState();
      const niche = FS.NichesDB ? FS.NichesDB.getNiche(s.activeNicheId) : null;
      const base = `#saudação, #primeiroNome! Tudo bem? Seja bem-vindo {ao_negocio} {sua_empresa}, me chamo {seu_nome}.\n\nSou {cargo_atendente} aqui e serei o responsável em te ajudar a {objetivo}.\n\n{abertura_nome}Me conta por cima como está a sua situação hoje para eu te orientar com calma.`;
      const renderCtx = buildFullNicheCtx(s.context, niche);
      createScript({
        title: 'Novo Script Personalizado',
        category: 'custom',
        channel: 'WhatsApp',
        stageTag: 'Personalizado',
        nicheId: niche ? niche.id : s.activeNicheId,
        areaId: niche ? niche.areaId : 'empresarial_b2b',
        baseBody: base,
        body: FS.NichesDB ? FS.NichesDB.renderNicheTemplate(base, renderCtx) : FS.renderBusinessContext(base, renderCtx)
      });
    });
  }

  function bindEditorEvents() {
    document.getElementById('scTitleInput').addEventListener('input', e => {
      const sc = FS.Store.getActiveScript();
      if (!sc) return;
      sc.title = e.target.value;
      FS.Store.saveState();
      renderList();
    });

    const scriptNicheSel = document.getElementById('scScriptNicheSelect');
    if (scriptNicheSel) {
      scriptNicheSel.addEventListener('change', e => {
        if (e.target.value) switchSingleScriptNiche(e.target.value);
      });
    }

    document.getElementById('scCategorySelect').addEventListener('change', e => {
      const sc = FS.Store.getActiveScript();
      if (!sc) return;
      sc.category = e.target.value;
      FS.Store.saveState();
      renderList();
    });

    document.getElementById('scChannelSelect').addEventListener('change', e => {
      const sc = FS.Store.getActiveScript();
      if (!sc) return;
      sc.channel = e.target.value;
      FS.Store.saveState();
      renderList();
    });

    document.getElementById('scStageTagInput').addEventListener('input', e => {
      const sc = FS.Store.getActiveScript();
      if (!sc) return;
      sc.stageTag = e.target.value;
      FS.Store.saveState();
      renderList();
    });

    document.getElementById('scBodyTextarea').addEventListener('input', onBodyChange);

    document.getElementById('scModeEditBtn').addEventListener('click', () => setViewMode('edit'));
    document.getElementById('scModePreviewBtn').addEventListener('click', () => setViewMode('preview'));
    const btnModeStrategy = document.getElementById('scModeStrategyBtn');
    if (btnModeStrategy) btnModeStrategy.addEventListener('click', () => setViewMode('strategy'));

    document.getElementById('scCopyBtn').addEventListener('click', () => {
      const sc = FS.Store.getActiveScript();
      if (!sc) return;
      const finalText = fillVariables(sc.body, FS.Store.getState().context);
      navigator.clipboard.writeText(finalText).then(() => {
        FS.Store.toast('Script pronto copiado para a área de transferência!', 'success');
      }).catch(() => {
        const ta = document.createElement('textarea');
        ta.value = finalText;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        FS.Store.toast('Script copiado!', 'success');
      });
    });

    document.getElementById('scDuplicateBtn').addEventListener('click', () => {
      const sc = FS.Store.getActiveScript();
      if (!sc) return;
      createScript({
        title: sc.title + ' (Cópia)',
        category: sc.category,
        channel: sc.channel,
        stageTag: sc.stageTag,
        body: sc.body,
        baseBody: sc.baseBody
      });
    });

    document.getElementById('scDeleteBtn').addEventListener('click', () => {
      const s = FS.Store.getState();
      if (s.scripts.length <= 1) {
        FS.Store.toast('Mantenha pelo menos 1 script na biblioteca.', 'warning');
        return;
      }
      if (!confirm('Deseja excluir este script?')) return;
      s.scripts = s.scripts.filter(item => item.id !== s.activeScriptId);
      s.activeScriptId = s.scripts[0].id;
      FS.Store.saveState();
      render();
      FS.Store.toast('Script excluído');
    });

    // Script download dropdown menu
    const scDownloadMenuBtn = document.getElementById('scDownloadMenuBtn');
    const scDownloadMenu = document.getElementById('scDownloadMenu');
    scDownloadMenuBtn.addEventListener('click', e => {
      e.stopPropagation();
      scMoreMenu.hidden = true;
      scDownloadMenu.hidden = !scDownloadMenu.hidden;
    });

    // Script actions dropdown menu
    const scMoreBtn = document.getElementById('scMoreBtn');
    const scMoreMenu = document.getElementById('scMoreMenu');
    scMoreBtn.addEventListener('click', e => {
      e.stopPropagation();
      scDownloadMenu.hidden = true;
      scMoreMenu.hidden = !scMoreMenu.hidden;
    });
    document.addEventListener('click', () => {
      scMoreMenu.hidden = true;
      scDownloadMenu.hidden = true;
    });

    document.getElementById('scExportPdfBtn').addEventListener('click', () => {
      scDownloadMenu.hidden = true;
      const sc = FS.Store.getActiveScript();
      const s = FS.Store.getState();
      if (!sc) return;
      FS.Exporter.exportScriptsPdf([sc], s.context, fillVariables, sc.title || 'Script', {
        agencyLogo: s.agencyLogo || '',
        activeNicheId: sc.nicheId || s.activeNicheId
      });
    });

    document.getElementById('scExportPngBtn').addEventListener('click', () => {
      scDownloadMenu.hidden = true;
      const sc = FS.Store.getActiveScript();
      if (!sc) return;
      FS.Exporter.exportScriptPng(sc, FS.Store.getState().context, fillVariables);
    });

    document.getElementById('scExportDocBtn').addEventListener('click', () => {
      scDownloadMenu.hidden = true;
      const sc = FS.Store.getActiveScript();
      if (!sc) return;
      FS.Exporter.exportScriptsDoc([sc], FS.Store.getState().context, fillVariables, sc.title || 'Script');
    });

    document.getElementById('scExportTxtBtn').addEventListener('click', () => {
      scDownloadMenu.hidden = true;
      const sc = FS.Store.getActiveScript();
      if (!sc) return;
      FS.Exporter.exportScriptsTxt([sc], FS.Store.getState().context, fillVariables, sc.title || 'Script');
    });

    document.getElementById('scExportAllPdfBtn').addEventListener('click', () => {
      scDownloadMenu.hidden = true;
      const s = FS.Store.getState();
      FS.Exporter.exportScriptsPdf(s.scripts, s.context, fillVariables, 'Playbook de Scripts Comerciais', {
        agencyLogo: s.agencyLogo || '',
        activeNicheId: s.activeNicheId,
        selectedNicheIds: getSelectedNicheIds(s)
      });
    });

    document.getElementById('scQuickDownloadAllPdfBtn').addEventListener('click', () => {
      const s = FS.Store.getState();
      FS.Exporter.exportScriptsPdf(s.scripts, s.context, fillVariables, 'Playbook de Scripts Comerciais', {
        agencyLogo: s.agencyLogo || '',
        activeNicheId: s.activeNicheId,
        selectedNicheIds: getSelectedNicheIds(s)
      });
    });

    document.getElementById('scExportAllDocBtn').addEventListener('click', () => {
      scDownloadMenu.hidden = true;
      const s = FS.Store.getState();
      FS.Exporter.exportScriptsDoc(s.scripts, s.context, fillVariables, 'Playbook Completo de Scripts', {
        selectedNicheIds: getSelectedNicheIds(s)
      });
    });

    document.getElementById('scExportAllTxtBtn').addEventListener('click', () => {
      scDownloadMenu.hidden = true;
      const s = FS.Store.getState();
      FS.Exporter.exportScriptsTxt(s.scripts, s.context, fillVariables, 'Playbook Completo de Scripts', {
        selectedNicheIds: getSelectedNicheIds(s)
      });
    });

    // Quick transformations
    document.querySelectorAll('[data-sc-transform]').forEach(btn => {
      btn.addEventListener('click', () => {
        scMoreMenu.hidden = true;
        applyQuickTransform(btn.dataset.scTransform);
      });
    });
  }

  function onBodyChange() {
    const sc = FS.Store.getActiveScript();
    if (!sc) return;
    sc.body = document.getElementById('scBodyTextarea').value;
    FS.Store.saveState();
    updateStats();
    if (viewMode === 'preview') renderPreview();
  }

  function setViewMode(mode) {
    viewMode = mode;
    document.getElementById('scModeEditBtn').classList.toggle('active', mode === 'edit');
    document.getElementById('scModePreviewBtn').classList.toggle('active', mode === 'preview');
    const stratBtn = document.getElementById('scModeStrategyBtn');
    if (stratBtn) stratBtn.classList.toggle('active', mode === 'strategy');
    document.getElementById('scBodyTextarea').hidden = mode !== 'edit';
    document.getElementById('scPreviewBox').hidden = mode !== 'preview';
    const stratBox = document.getElementById('scStrategyBox');
    if (stratBox) stratBox.hidden = mode !== 'strategy';
    if (mode === 'preview') renderPreview();
    if (mode === 'strategy') renderStrategyPanel();
  }

  function createScript(data) {
    const s = FS.Store.getState();
    const sc = {
      id: FS.Store.uid('sc'),
      title: data.title || 'Novo Script',
      category: data.category || 'custom',
      channel: data.channel || 'WhatsApp',
      stageTag: data.stageTag || 'Personalizado',
      nicheId: data.nicheId || s.activeNicheId || 'marketing_juridico',
      areaId: data.areaId || '',
      baseBody: data.baseBody || data.body || '',
      body: data.body || ''
    };
    s.scripts.unshift(sc);
    s.activeScriptId = sc.id;
    FS.Store.saveState();
    render();
    FS.Store.toast('Novo script criado e pronto para editar!', 'success');
    return sc;
  }

  function bindMolderEvents() {
    const speechInput = document.getElementById('molderSpeechInput');
    speechInput.addEventListener('input', () => {
      FS.Store.getState().speechText = speechInput.value;
      FS.Store.saveState(false);
    });

    // Molder drawer toggle
    const drawer = document.getElementById('molderDrawer');
    document.getElementById('btnToggleMolderDrawer').addEventListener('click', () => {
      drawer.hidden = !drawer.hidden;
    });
    document.getElementById('btnCloseMolderDrawer').addEventListener('click', () => {
      drawer.hidden = true;
    });

    // Enter inside inline speech input triggers mold
    speechInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('btnAnalyzeAndMoldAll').click();
      }
    });

    // Voice recognition (Web Speech API)
    document.getElementById('btnVoiceRecord').addEventListener('click', toggleVoiceRecording);

    // Mold ALL scripts from natural speech
    document.getElementById('btnAnalyzeAndMoldAll').addEventListener('click', () => {
      const text = speechInput.value.trim();
      if (!text) {
        FS.Store.toast('Fale ou escreva primeiro o que você vende e seu objetivo!', 'warning');
        speechInput.focus();
        return;
      }
      const extracted = extractContextFromSpeech(text, FS.Store.getState().context);
      const s = FS.Store.getState();
      s.context = extracted;
      s.speechText = text;
      syncContextInputsFromState();
      moldAllScriptsWithContext(extracted);

      if ((!FS.Auth || !FS.Auth.isClient()) && document.getElementById('chkAlsoAdaptMindmap').checked) {
        FS.Mindmap.adaptQuestionsToContext(extracted);
      }

      FS.Store.saveState();
      render();
      setViewMode('edit');
      FS.Store.toast('Todos os scripts foram moldados com base no que você falou! ✨', 'success');
    });

    // Generate brand new custom script directly from speech
    document.getElementById('btnGenerateCustomFromSpeech').addEventListener('click', () => {
      const text = speechInput.value.trim();
      if (!text) {
        FS.Store.toast('Escreva ou fale o que você quer abordar primeiro!', 'warning');
        speechInput.focus();
        return;
      }
      const extracted = extractContextFromSpeech(text, FS.Store.getState().context);
      const s = FS.Store.getState();
      s.context = extracted;
      s.speechText = text;
      syncContextInputsFromState();

      const customBody = generateCustomScriptBody(text, extracted);
      const shortNicho = extracted.nicho ? extracted.nicho.slice(0, 28) : 'Sob Medida';
      createScript({
        title: `Script Moldado — ${capitalize(shortNicho)}`,
        category: 'custom',
        channel: detectChannelFromSpeech(text),
        stageTag: 'Moldado pela Fala',
        body: customBody,
        baseBody: customBody
      });
      setViewMode('edit');
    });

    // Quick Presets
    document.querySelectorAll('[data-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const preset = FS.PRESETS[btn.dataset.preset];
        if (!preset) return;
        const s = FS.Store.getState();
        s.speechText = preset.speech;
        s.context = JSON.parse(JSON.stringify(preset.context));
        speechInput.value = preset.speech;
        syncContextInputsFromState();
        moldAllScriptsWithContext(s.context);
        if ((!FS.Auth || !FS.Auth.isClient()) && document.getElementById('chkAlsoAdaptMindmap').checked) {
          FS.Mindmap.adaptQuestionsToContext(s.context);
        }
        FS.Store.saveState();
        render();
        FS.Store.toast(`Scripts moldados para: ${preset.label}`, 'success');
      });
    });

    // Apply manual context fields
    document.getElementById('btnApplyContextFields').addEventListener('click', () => {
      const ctx = readContextInputs();
      const s = FS.Store.getState();
      s.context = ctx;
      moldAllScriptsWithContext(ctx);
      if ((!FS.Auth || !FS.Auth.isClient()) && document.getElementById('chkAlsoAdaptMindmap').checked) {
        FS.Mindmap.adaptQuestionsToContext(ctx);
      }
      FS.Store.saveState();
      render();
      FS.Store.toast('Ajustes aplicados a todos os scripts!', 'success');
    });

    // Optional Gemini API Key
    const apiInput = document.getElementById('geminiApiKeyInput');
    apiInput.value = FS.Store.getState().geminiApiKey || '';
    apiInput.addEventListener('change', () => {
      FS.Store.getState().geminiApiKey = apiInput.value.trim();
      FS.Store.saveState();
    });

    document.getElementById('btnAiRewriteCurrent').addEventListener('click', rewriteCurrentWithGemini);
  }

  function toggleVoiceRecording() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      FS.Store.toast('Seu navegador não suporta ditado por voz. Digite no campo abaixo!', 'warning');
      return;
    }

    const btn = document.getElementById('btnVoiceRecord');
    const label = document.getElementById('voiceBtnLabel');
    const speechInput = document.getElementById('molderSpeechInput');

    if (isRecording && recognition) {
      recognition.stop();
      return;
    }

    recognition = new SpeechRec();
    recognition.lang = 'pt-BR';
    recognition.continuous = true;
    recognition.interimResults = true;

    const baseText = speechInput.value.trim();
    let finalTranscript = baseText ? baseText + ' ' : '';

    recognition.onstart = () => {
      isRecording = true;
      btn.classList.add('recording');
      label.textContent = 'Parar';
      FS.Store.toast('Microfone ativo! Fale sobre seu negócio e oferta.');
    };

    recognition.onresult = event => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript + ' ';
        } else {
          interim += transcript;
        }
      }
      speechInput.value = (finalTranscript + interim).trim();
      FS.Store.getState().speechText = speechInput.value;
    };

    recognition.onerror = () => {
      FS.Store.toast('Não foi possível acessar o microfone. Verifique a permissão.', 'warning');
    };

    recognition.onend = () => {
      isRecording = false;
      btn.classList.remove('recording');
      label.textContent = 'Falar';
      FS.Store.saveState();
    };

    recognition.start();
  }

  // =========================================================================
  // MOTOR DE EXTRAÇÃO & MOLDAGEM INTELIGENTE (100% OFFLINE EM PT-BR)
  // =========================================================================
  function extractContextFromSpeech(rawText, currentCtx) {
    const text = rawText.trim();
    const lower = text.toLowerCase();
    const ctx = Object.assign({}, currentCtx);

    // 1. Seu nome
    const nameMatch = text.match(/(?:meu nome é|me chamo|aqui é o|aqui é a|sou o|sou a)\s+([A-ZÁÉÍÓÚÂÊÔÃÕÇ][a-záéíóúâêôãõç]+(?:\s+[A-ZÁÉÍÓÚÂÊÔÃÕÇ][a-záéíóúâêôãõç]+)?)/i);
    if (nameMatch) {
      ctx.seu_nome = cleanPhrase(nameMatch[1].split(/\s+(?:da|do|de|e|na)\s+/i)[0]);
    }

    // 2. Sua empresa
    const companyMatch = text.match(/(?:empresa|agência|consultoria|escritório|assessoria|marca)\s+(?:se chama\s+)?([A-ZÁÉÍÓÚÂÊÔÃÕÇ][\wÁÉÍÓÚÂÊÔÃÕÇáéíóúâêôãõç\s&-]{1,28})/i)
      || text.match(/(?:da|do)\s+([A-ZÁÉÍÓÚÂÊÔÃÕÇ][A-Za-zÁÉÍÓÚÂÊÔÃÕÇáéíóúâêôãõç0-9&\s-]{2,26})(?:[.,!?\n]|$)/);
    if (companyMatch) {
      const candidate = cleanPhrase(companyMatch[1].split(/[.,;!?]|(?:\s+(?:e|que|para|com|quero)\s+)/i)[0]);
      if (candidate.length >= 2 && candidate.length <= 32) {
        ctx.sua_empresa = candidate;
      }
    }

    // 3. Tom de voz
    if (/direto|objetivo|curto|sem enrolação|agressivo|rápido/.test(lower)) ctx.tom = 'direto';
    else if (/amig[áa]vel|pr[óo]ximo|leve|descontra[íi]do|humano/.test(lower)) ctx.tom = 'amigavel';
    else if (/formal|executivo|corporativo|s[ée]rio/.test(lower)) ctx.tom = 'executivo';
    else if (/consultivo|autoridade|estrat[ée]gico|profundo/.test(lower)) ctx.tom = 'consultivo';

    // 4. Nicho / Público-alvo
    const knownNiches = [
      { re: /advogad|advocac|escrit[óo]rio jurid|escrit[óo]rio de adv/, singular: 'escritório de advocacia', plural: 'escritórios de advocacia' },
      { re: /odont|dentist|implante/, singular: 'clínica odontológica', plural: 'clínicas odontológicas' },
      { re: /cl[íi]nica|m[ée]dic|sa[úu]de|est[ée]tica|harmoniza/, singular: 'clínica', plural: 'clínicas' },
      { re: /imobili[áa]ri|corretor|im[óo]ve|incorporador/, singular: 'imobiliária', plural: 'imobiliárias' },
      { re: /energia solar|fotovoltaic/, singular: 'empresa de energia solar', plural: 'empresas de energia solar' },
      { re: /restaurante|delivery|hamburgueria|pizzaria|gastronom/, singular: 'restaurante', plural: 'restaurantes' },
      { re: /academia|personal|fitness|pilates|crossfit/, singular: 'academia / studio', plural: 'academias e studios' },
      { re: /e-?commerce|loja virtual|loja de|varejo/, singular: 'loja / e-commerce', plural: 'lojas e e-commerces' },
      { re: /contabil|contador/, singular: 'escritório contábil', plural: 'escritórios contábeis' },
      { re: /arquitet|engenhari|construtor/, singular: 'escritório de arquitetura / construtora', plural: 'escritórios e construtoras' },
      { re: /infoprodut|mentor|curso|lan[çc]amento/, singular: 'operação digital / mentoria', plural: 'operações digitais' },
      { re: /b2b|ind[úu]stria|software|saas|ag[êe]ncia/, singular: 'empresa B2B', plural: 'empresas B2B' }
    ];

    let matchedNiche = false;
    for (const item of knownNiches) {
      if (item.re.test(lower)) {
        ctx.nicho = item.singular;
        ctx.nicho_plural = item.plural;
        matchedNiche = true;
        break;
      }
    }
    if (!matchedNiche) {
      const paraMatch = text.match(/(?:para|atendo|p[úu]blico(?:\s+s[ãa]o|\s+[ée])?|foco em|abordar)\s+(?:donos de\s+|s[óo]cios de\s+)?([^.,;!?]{4,48})/i);
      if (paraMatch) {
        const n = cleanPhrase(paraMatch[1].split(/\s+(?:que|com|e querem|para)\s+/i)[0]);
        if (n.length >= 3) {
          ctx.nicho = n;
          ctx.nicho_plural = n.endsWith('s') ? n : n + 's';
        }
      }
    }

    // 5. Oferta / Produto / Serviço
    const ofertaMatch = text.match(/(?:eu\s+)?(?:vendo|ofere[çc]o|trabalho com|meu servi[çc]o [ée]|meu produto [ée]|ajudo [^.,]+ a (?:terem|ter|estruturar|conseguir)?)\s+([^.,;!?]{5,95})/i);
    if (ofertaMatch) {
      const of = cleanPhrase(ofertaMatch[1].split(/\s+(?:para\s+(?:donos|cl[íi]nicas|escrit[óo]rios|empresas|imobili[áa]rias|lojas))/i)[0]);
      if (of.length >= 4) ctx.oferta = of;
    }

    // 6. Principal Dor
    const dorMatch = text.match(/(?:sofrem com|dor [ée]|problema(?: deles)? [ée]|hoje\s+(?:eles\s+)?dependem|perdem tempo com|dificuldade [ée]|gargalo [ée]|pagam)\s+([^.,;!?]{5,95})/i);
    if (dorMatch) {
      ctx.dor_principal = cleanPhrase(dorMatch[1].split(/\s+(?:e querem|mas querem|para)\s+/i)[0]);
    }

    // 7. Objetivo desejado
    const objMatch = text.match(/(?:querem|objetivo [ée]|buscam|desejam|pra conseguir|para conseguir|meta [ée])\s+([^.,;!?]{5,95})/i);
    if (objMatch) {
      ctx.objetivo = cleanPhrase(objMatch[1]);
    }

    // 8. Prova Social / Resultado
    const caseMatch = text.match(/(?:case|resultado|j[áa] ajudamos|conseguimos|aumentamos|reduzimos)\s+([^.,;!?]{6,110})/i);
    if (caseMatch) {
      ctx.prova_social = cleanPhrase(caseMatch[0]);
    }

    return ctx;
  }

  function detectChannelFromSpeech(text) {
    const l = text.toLowerCase();
    if (/liga[çc][ãa]o|telefone|cold call/.test(l)) return 'Ligação';
    if (/[áa]udio|voz/.test(l)) return 'Áudio Wpp';
    if (/v[íi]deo|loom/.test(l)) return 'Vídeo';
    if (/reuni[ãa]o|call|zoom|meet|apresenta[çc][ãa]o/.test(l)) return 'Reunião';
    return 'WhatsApp';
  }

  function applyToneToTemplate(body) {
    return FS.NichesDB ? FS.NichesDB.sanitizeNoEmDash(body) : String(body || '').trim();
  }

  function moldAllScriptsWithContext(ctx) {
    const s = FS.Store.getState();
    s.scripts.forEach(sc => {
      const scNiche = FS.NichesDB ? FS.NichesDB.getNiche(sc.nicheId || s.activeNicheId) : null;
      const fullCtx = buildFullNicheCtx(ctx, scNiche);
      const template = sc.baseBody || sc.body;
      sc.body = FS.NichesDB
        ? FS.NichesDB.renderNicheTemplate(template, fullCtx)
        : FS.renderBusinessContext(template, fullCtx);
    });
  }

  function generateCustomScriptBody(speechText, ctx) {
    const channel = detectChannelFromSpeech(speechText);
    const s = FS.Store.getState();
    const niche = FS.NichesDB ? FS.NichesDB.getNiche(s.activeNicheId) : null;
    const isB2B = niche ? Boolean(niche.isB2B) : (ctx.isB2B !== false);
    const isMeeting = channel === 'Reunião';

    const raw = isB2B
      ? (isMeeting
        ? `#saudação, #primeiroNome! Tudo bem? Seja bem-vindo {ao_negocio} {sua_empresa}, me chamo {seu_nome}.\n\nSou {cargo_atendente} aqui e serei o responsável em te ajudar a {objetivo}.\n\n{abertura_nome}Quero entender como isso impacta sua rotina hoje, sem precisar separar nenhum papel agora.`
        : `#saudação, #primeiroNome! Tudo bem? Seja bem-vindo {ao_negocio} {sua_empresa}, me chamo {seu_nome}.\n\nSou {cargo_atendente} aqui e serei o responsável em te ajudar a {objetivo}.\n\n{abertura_nome}Consegue 15 minutos nessa #periodo-dia ou amanhã para avaliarmos o que cabe no seu caso?`)
      : (isMeeting
        ? `#saudação, #primeiroNome! Tudo bem? Seja bem-vindo {ao_negocio} {sua_empresa}, me chamo {seu_nome}.\n\nSou {cargo_atendente} aqui e serei o responsável em te ajudar a {objetivo}.\n\n{abertura_nome}Me conta com calma o que aconteceu para eu te mostrar seus caminhos com clareza.`
        : `#saudação, #primeiroNome! Tudo bem? Seja bem-vindo {ao_negocio} {sua_empresa}, me chamo {seu_nome}.\n\nSou {cargo_atendente} aqui e serei o responsável em te ajudar a {objetivo}.\n\n{abertura_nome}Se preferir, pode responder em uma frase ou áudio curtinho por aqui mesmo.`);

    const fullCtx = buildFullNicheCtx(ctx, niche);
    return FS.NichesDB ? FS.NichesDB.renderNicheTemplate(raw, fullCtx) : FS.renderBusinessContext(raw, fullCtx);
  }

  function applyQuickTransform(action) {
    const sc = FS.Store.getActiveScript();
    if (!sc) return;
    const s = FS.Store.getState();
    const ctx = s.context;
    const niche = FS.NichesDB ? FS.NichesDB.getNiche(sc.nicheId || s.activeNicheId) : null;
    const renderTpl = (tpl, c) => {
      const fullCtx = buildFullNicheCtx(c, niche);
      return FS.NichesDB ? FS.NichesDB.renderNicheTemplate(tpl, fullCtx) : FS.renderBusinessContext(tpl, fullCtx);
    };

    if (action === 'mold-current') {
      const speech = document.getElementById('molderSpeechInput').value.trim();
      if (speech) {
        const extracted = extractContextFromSpeech(speech, ctx);
        s.context = extracted;
        syncContextInputsFromState();
        sc.body = renderTpl(sc.baseBody || sc.body, extracted);
      } else {
        sc.body = renderTpl(sc.baseBody || sc.body, ctx);
      }
      FS.Store.saveState();
      renderEditor();
      FS.Store.toast('Script atual moldado!', 'success');
      return;
    }

    if (action === 'shorten') {
      const lines = sc.body.split('\n').map(l => l.trim()).filter(Boolean);
      const compact = lines.slice(0, Math.min(2, lines.length)).join('\n\n');
      sc.body = FS.NichesDB ? FS.NichesDB.sanitizeNoEmDash(compact) : compact;
      FS.Store.saveState();
      renderEditor();
      FS.Store.toast('Script encurtado para leitura rápida!');
      return;
    }

    if (action === 'consultive') {
      const isB2B = niche ? Boolean(niche.isB2B) : true;
      const addendum = isB2B
        ? `\n\nHoje o que mais trava esse ponto na sua rotina?`
        : `\n\nHoje o que mais te preocupa nessa situação?`;
      const base = sc.body.split('\n').map(l => l.trim()).filter(Boolean).slice(0, 2).join('\n\n');
      sc.body = (base + renderTpl(addendum, ctx)).trim();
      FS.Store.saveState();
      renderEditor();
      FS.Store.toast('Pergunta direta adicionada!');
      return;
    }

    if (action === 'audio') {
      const clean = sc.body
        .replace(/\[[^\]]*\]\n*/g, '')
        .replace(/[—–]/g, ', ')
        .replace(/\n+/g, ' ')
        .replace(/  +/g, ' ')
        .trim();
      sc.body = clean;
      sc.channel = 'Áudio Wpp';
      FS.Store.saveState();
      render();
      FS.Store.toast('Adaptado para fala natural em áudio!');
      return;
    }

    if (action === 'restore') {
      sc.body = renderTpl(sc.baseBody || sc.body, ctx);
      FS.Store.saveState();
      renderEditor();
      FS.Store.toast('Texto original deste script restaurado');
    }
  }

  async function rewriteCurrentWithGemini() {
    const sc = FS.Store.getActiveScript();
    const s = FS.Store.getState();
    const apiKey = document.getElementById('geminiApiKeyInput').value.trim();
    if (!apiKey) {
      FS.Store.toast('Cole sua chave da API Gemini primeiro (ou use o Moldador offline acima).', 'warning');
      return;
    }
    const speech = document.getElementById('molderSpeechInput').value.trim();
    const btn = document.getElementById('btnAiRewriteCurrent');
    btn.disabled = true;
    btn.textContent = 'Reescrevendo com Gemini...';

    try {
      const prompt = `Reescreva o script abaixo em português do Brasil natural, como um consultor jurídico humano escrevendo no WhatsApp real.
Regras obrigatórias:
1. Divida em parágrafos curtos com quebra de linha entre eles (máximo de 2 a 3 linhas nos follow-ups).
2. Nunca use travessões (— ou –) e nunca use asteriscos (*).
3. Não use emojis em teses sérias (saúde, dívidas graves, golpes, demissões sensíveis, família, previdenciário, B2B).
4. Não inclua rótulos, instruções internas, títulos ou indicações de tom.
5. Não peça documentos nas etapas iniciais e nunca prometa ganho de causa, valores ou aprovação garantida.
6. Em follow-ups, comece direto pelo alívio ou quebra de objeção na 1ª linha e coloque a saudação apenas no 2º parágrafo.
7. Fale a linguagem do cliente, sem citar nome técnico de tese jurídica, tratando exclusivamente de uma única tese.
8. Use apenas estas tags se necessário: #nome, #primeiroNome, #numero, #periodo-dia, #saudação, #mencionar-todos.

Contexto:
"""${speech || JSON.stringify(s.context)}"""

Script atual:
"""${sc.body}"""

Retorne apenas o texto final pronto para enviar.`;

      const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      });

      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      const data = await resp.json();
      const generated = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!generated) throw new Error('Resposta vazia');

      sc.body = FS.NichesDB ? FS.NichesDB.sanitizeNoEmDash(generated.trim()) : generated.trim();
      FS.Store.saveState();
      renderEditor();
      FS.Store.toast('Script reescrito com sucesso!', 'success');
    } catch (err) {
      console.error(err);
      FS.Store.toast('Erro ao chamar API Gemini. Verifique a chave ou use o moldador offline.', 'warning');
    } finally {
      btn.disabled = false;
      btn.textContent = 'Reescrever script atual com Gemini IA';
    }
  }

  // =========================================================================
  // RENDERIZAÇÃO & HELPERS
  // =========================================================================
  function fillVariables(template, ctx, highlightHtml = false, scriptNicheId = null) {
    const s = FS.Store.getState();
    const activeSc = FS.Store.getActiveScript();
    const targetNicheId = scriptNicheId || (activeSc && activeSc.nicheId) || s.activeNicheId;
    const niche = FS.NichesDB ? FS.NichesDB.getNiche(targetNicheId) : null;
    const fullCtx = buildFullNicheCtx(ctx, niche);
    const resolved = FS.NichesDB
      ? FS.NichesDB.renderNicheTemplate(template || '', fullCtx)
      : FS.renderBusinessContext(template || '', fullCtx);

    // No modo texto/cópia/exportação (PDF, Word, TXT, PNG), mantém as 6 tags oficiais #... intactas!
    if (!highlightHtml) {
      return resolved;
    }

    // No modo "Pronto p/ Enviar" (Prévia visual), simula ao vivo as 6 tags #...
    const hour = new Date().getHours();
    const saudacao = hour < 12 ? 'Bom dia' : (hour < 18 ? 'Boa tarde' : 'Boa noite');
    const periodo = hour < 12 ? 'manhã' : (hour < 18 ? 'tarde' : 'noite');
    const fullName = (ctx && ctx.nome_lead) ? ctx.nome_lead : (niche && niche.leadExample ? niche.leadExample : 'Maria Aparecida');
    const parts = fullName.split(/\s+/);
    const firstName = /^(Dr\.|Dra\.|Sr\.|Sra\.|Dona|Prof\.)$/i.test(parts[0])
      ? parts.slice(0, 2).join(' ')
      : parts[0];

    let out = escapeHtml(resolved);
    const previewTags = {
      '#primeiroNome': firstName,
      '#nome': fullName,
      '#numero': '(11) 99999-0000',
      '#periodo-dia': periodo,
      '#saudação': saudacao,
      '#mencionar-todos': '@todos'
    };
    Object.keys(previewTags).forEach(tag => {
      const chip = `<span class="filled-var" title="${tag}">${escapeHtml(previewTags[tag])}</span>`;
      out = out.split(tag).join(chip);
    });
    return out;
  }

  function syncContextInputsFromState() {
    const s = FS.Store.getState();
    const c = s.context || {};
    const atEl = document.getElementById('scAtendenteInput');
    const empEl = document.getElementById('scEmpresaInput');
    const nicheEl = document.getElementById('scNicheSelect');
    if (atEl) atEl.value = c.seu_nome || '';
    if (empEl) empEl.value = c.sua_empresa || '';
    if (nicheEl && s.activeNicheId) {
      const resolvedNiche = FS.NichesDB ? FS.NichesDB.getNiche(s.activeNicheId) : null;
      const resolvedId = resolvedNiche ? resolvedNiche.id : s.activeNicheId;
      if ([...nicheEl.options].some(o => o.value === resolvedId)) {
        nicheEl.value = resolvedId;
      }
    }
    syncBusinessAndLeadControls();

    const speechEl = document.getElementById('molderSpeechInput');
    if (speechEl) speechEl.value = s.speechText || '';
    const mapIds = {
      ctxSeuNome: c.seu_nome || '',
      ctxSuaEmpresa: c.sua_empresa || '',
      ctxNomeLead: c.nome_lead || '',
      ctxTom: c.tom || 'consultivo',
      ctxNicho: c.nicho || '',
      ctxOferta: c.oferta || '',
      ctxDor: c.dor_principal || '',
      ctxObjetivo: c.objetivo || '',
      ctxProvaSocial: c.prova_social || ''
    };
    Object.keys(mapIds).forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = mapIds[id];
    });
  }

  function readContextInputs() {
    const s = FS.Store.getState();
    const nichoEl = document.getElementById('ctxNicho');
    const nicho = (nichoEl && nichoEl.value.trim()) || 'negócio';
    const val = id => {
      const el = document.getElementById(id);
      return el ? el.value.trim() : '';
    };
    return {
      seu_nome: val('ctxSeuNome'),
      sua_empresa: val('ctxSuaEmpresa'),
      nome_lead: val('ctxNomeLead'),
      businessType: (s.context && s.context.businessType) || 'escritorio',
      attendantRole: (s.context && s.context.attendantRole) || 'consultor_juridico',
      includeLeadName: !(s.context && s.context.includeLeadName === false),
      useGreetingTag: !(s.context && s.context.useGreetingTag === false),
      defaultGreeting: (s.context && s.context.defaultGreeting) || 'Bom dia',
      nicho,
      nicho_plural: nicho.endsWith('s') ? nicho : nicho + 's',
      oferta: val('ctxOferta'),
      dor_principal: val('ctxDor'),
      objetivo: val('ctxObjetivo'),
      prova_social: val('ctxProvaSocial')
    };
  }

  function render() {
    renderList();
    renderEditor();
    const badge = document.getElementById('scriptsCountBadge');
    if (badge) badge.textContent = String(FS.Store.getState().scripts.length);
  }

  function renderList() {
    const s = FS.Store.getState();
    const listEl = document.getElementById('scList');
    listEl.innerHTML = '';

    const orderedNicheIds = getSelectedNicheIds(s);
    const orderedScripts = [];
    const seen = new Set();

    // Organiza sequencialmente: todos os scripts da Tese 1, depois Tese 2, etc.
    orderedNicheIds.forEach(nid => {
      s.scripts.forEach(sc => {
        if ((sc.nicheId || s.activeNicheId) === nid && !seen.has(sc.id)) {
          seen.add(sc.id);
          orderedScripts.push(sc);
        }
      });
    });
    s.scripts.forEach(sc => {
      if (!seen.has(sc.id)) {
        seen.add(sc.id);
        orderedScripts.push(sc);
      }
    });

    const filtered = orderedScripts.filter(sc => {
      if (filterCat !== 'all' && sc.category !== filterCat) return false;
      if (searchQuery) {
        const nicheLabel = (FS.NichesDB && sc.nicheId) ? FS.NichesDB.getNiche(sc.nicheId).label : '';
        const hay = `${sc.title} ${sc.stageTag} ${sc.channel} ${nicheLabel} ${sc.body}`.toLowerCase();
        if (!hay.includes(searchQuery)) return false;
      }
      return true;
    });

    if (!filtered.length) {
      listEl.innerHTML = `<div style="padding:16px;text-align:center;color:var(--text-muted);font-size:12px;">Nenhum script encontrado.</div>`;
      return;
    }

    const uniqueNichesInFiltered = new Set(filtered.map(sc => sc.nicheId || s.activeNicheId));
    const showGroupHeaders = uniqueNichesInFiltered.size > 1;
    let lastGroupNicheId = null;
    let groupCounter = 0;

    filtered.forEach(sc => {
      const nid = sc.nicheId || s.activeNicheId;
      const scNiche = (FS.NichesDB && nid) ? FS.NichesDB.getNiche(nid) : null;

      if (showGroupHeaders && nid !== lastGroupNicheId) {
        lastGroupNicheId = nid;
        groupCounter++;
        const hdr = document.createElement('div');
        hdr.className = 'script-group-header';
        hdr.textContent = `${groupCounter}. ${scNiche ? (scNiche.shortLabel || scNiche.label) : nid}`;
        listEl.appendChild(hdr);
      }

      const div = document.createElement('div');
      div.className = 'script-item' + (sc.id === s.activeScriptId ? ' active' : '');
      div.innerHTML = `
        <div class="script-item-title">${escapeHtml(sc.title)}</div>
        <div class="script-item-meta">
          <span>${escapeHtml(sc.channel)}</span>
          ${sc.stageTag ? `<span>•</span><span class="tag">${escapeHtml(sc.stageTag)}</span>` : ''}
        </div>
      `;
      div.addEventListener('click', () => {
        s.activeScriptId = sc.id;
        FS.Store.saveState(false);
        render();
        renderActiveNichesChips();
      });
      listEl.appendChild(div);
    });
  }

  function renderEditor() {
    const s = FS.Store.getState();
    const sc = FS.Store.getActiveScript();
    if (!sc) return;
    document.getElementById('scTitleInput').value = sc.title || '';
    document.getElementById('scCategorySelect').value = sc.category || 'custom';
    document.getElementById('scChannelSelect').value = sc.channel || 'WhatsApp';
    document.getElementById('scStageTagInput').value = sc.stageTag || '';
    document.getElementById('scBodyTextarea').value = sc.body || '';

    const scNicheSel = document.getElementById('scScriptNicheSelect');
    if (scNicheSel && FS.NichesDB) {
      const resolved = FS.NichesDB.getNiche(sc.nicheId || s.activeNicheId);
      scNicheSel.value = resolved.id;
    }

    updateStats();
    renderPreview();
    if (viewMode === 'strategy') renderStrategyPanel();
  }

  function renderStrategyPanel() {
    const box = document.getElementById('scStrategyBox');
    if (!box || !FS.NichesDB) return;
    const s = FS.Store.getState();
    const sc = FS.Store.getActiveScript();
    const niche = FS.NichesDB.getNiche((sc && sc.nicheId) || s.activeNicheId);
    const objecoes = Array.isArray(niche.objecoes) ? niche.objecoes : [];
    const gatilhos = Array.isArray(niche.gatilhos) ? niche.gatilhos : [];
    const estrategias = Array.isArray(niche.estrategias) ? niche.estrategias : [];

    const objHtml = objecoes.map((o, i) => `
      <div class="obj-card">
        <div class="obj-card-top">
          <div class="obj-quote">${i + 1}. "${escapeHtml(o.objecao)}"</div>
          <button type="button" class="obj-copy-btn" data-copy-idx="${i}">Copiar quebra</button>
        </div>
        <div class="obj-reply">${escapeHtml(o.quebra)}</div>
      </div>
    `).join('');

    const gatHtml = gatilhos.map(g => `
      <div class="gatilho-item">
        <div class="gatilho-name">${escapeHtml(g.nome)}</div>
        <div class="gatilho-desc">${escapeHtml(g.desc)}</div>
      </div>
    `).join('');

    const stratHtml = estrategias.map((st, i) => `
      <div class="strat-item">
        <span class="strat-num">${i + 1}</span>
        <span>${escapeHtml(st)}</span>
      </div>
    `).join('');

    box.innerHTML = `
      <div class="strategy-head">
        <div>
          <div class="strategy-head-title">${escapeHtml(niche.shortLabel || niche.label)}</div>
          <div class="strategy-head-sub">${escapeHtml(niche.group || '')} • Guia prático incluído ao final desta tese no PDF</div>
        </div>
        <span class="strategy-badge">ATENDIMENTO ${escapeHtml(niche.commType || (niche.isB2B ? 'B2B' : 'B2C'))}</span>
      </div>
      <div>
        <div class="strategy-sec-title">Objeções Comuns e Quebra de Objeções</div>
        <div class="obj-list">${objHtml}</div>
      </div>
      <div class="strategy-two-col">
        <div class="strategy-panel">
          <div class="strategy-sec-title">Gatilhos Mentais</div>
          ${gatHtml}
        </div>
        <div class="strategy-panel">
          <div class="strategy-sec-title">Estratégias Práticas</div>
          ${stratHtml}
        </div>
      </div>
    `;

    box.querySelectorAll('.obj-copy-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.copyIdx);
        const reply = objecoes[idx] && objecoes[idx].quebra;
        if (!reply) return;
        navigator.clipboard.writeText(reply).then(() => {
          FS.Store.toast('Quebra de objeção copiada!', 'success');
        }).catch(() => {
          FS.Store.toast('Texto pronto para copiar.', 'info');
        });
      });
    });
  }

  function renderPreview() {
    const sc = FS.Store.getActiveScript();
    if (!sc) return;
    const html = fillVariables(sc.body, FS.Store.getState().context, true, sc.nicheId);
    document.getElementById('scPreviewBox').innerHTML = html;
  }

  function updateStats() {
    const sc = FS.Store.getActiveScript();
    if (!sc) return;
    const filled = fillVariables(sc.body, FS.Store.getState().context, false, sc.nicheId);
    const words = filled.trim() ? filled.trim().split(/\s+/).length : 0;
    const secs = Math.max(1, Math.round(words / 2.4));
    document.getElementById('scStats').textContent = `${words} palavras • ~${secs}s de fala`;
  }

  function selectScript(scriptId) {
    const s = FS.Store.getState();
    const exists = s.scripts.find(sc => sc.id === scriptId || sc.stageKey === scriptId);
    if (!exists) return;
    s.activeScriptId = exists.id;
    filterCat = 'all';
    document.querySelectorAll('#scCategoryFilters .seg-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.cat === 'all');
    });
    render();
  }

  function cleanPhrase(str) {
    return String(str || '').replace(/^[\s:,-]+|[\s.,;!?-]+$/g, '').trim();
  }

  function capitalize(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  FS.Scripts = { init, render, selectScript, syncContextInputsFromState, refreshForUser };
})(window.FluxoStudio);
