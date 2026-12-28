/* ==========================================================================
   FluxoVendas Studio — Gerenciamento de Estado & Persistência Local
   ========================================================================== */
window.FluxoStudio = window.FluxoStudio || {};

(function (FS) {
  const DEFAULT_STORAGE_KEY = 'fluxovendas_studio_state_v1';

  let state = null;
  const listeners = [];

  function getStorageKey() {
    if (FS.Auth && typeof FS.Auth.getStorageKeyForCurrentUser === 'function') {
      return FS.Auth.getStorageKeyForCurrentUser();
    }
    return DEFAULT_STORAGE_KEY;
  }

  function buildFreshStateForCurrentUser() {
    const freshState = FS.createDefaultData();
    const isClient = Boolean(FS.Auth && FS.Auth.isClient && FS.Auth.isClient());
    const clientRec = isClient && FS.Auth.getActiveClientRecord ? FS.Auth.getActiveClientRecord() : null;
    const h = new Date().getHours();
    const defGreet = h < 12 ? 'Bom dia' : (h < 18 ? 'Boa tarde' : 'Boa noite');

    if (FS.NichesDB) {
      let initialIds = ['marketing_juridico'];
      if (isClient && clientRec) {
        const defaults = FS.Auth.getDefaultNichesForCurrentUser ? FS.Auth.getDefaultNichesForCurrentUser() : null;
        initialIds = (defaults && defaults.length) ? defaults : ['trab_vinculo_geral'];
      }
      const primary = FS.NichesDB.getNiche(initialIds[0]);
      freshState.activeNicheId = primary.id;
      freshState.selectedNicheIds = initialIds.map(id => FS.NichesDB.getNiche(id).id);
      freshState.activeTab = isClient ? 'scripts' : (freshState.activeTab || 'flowchart');
      freshState.context = Object.assign({}, primary.context, freshState.context, {
        seu_nome: (clientRec && clientRec.name) ? clientRec.name : (freshState.context.seu_nome || 'Rafael'),
        sua_empresa: (clientRec && clientRec.businessName) ? clientRec.businessName : (freshState.context.sua_empresa || 'Acelera Jurídico'),
        businessType: (clientRec && clientRec.businessType) ? clientRec.businessType : (primary.defaultBusinessType || 'escritorio'),
        attendantRole: (clientRec && clientRec.attendantRole) ? clientRec.attendantRole : 'consultor_juridico',
        includeLeadName: true,
        useGreetingTag: true,
        defaultGreeting: defGreet,
        isB2B: Boolean(primary.isB2B),
        commType: primary.commType
      });
      freshState.agencyLogo = '';
      freshState.scripts = FS.NichesDB.buildScriptsForNiches(freshState.selectedNicheIds, {
        seu_nome: freshState.context.seu_nome,
        sua_empresa: freshState.context.sua_empresa,
        businessType: freshState.context.businessType,
        attendantRole: freshState.context.attendantRole,
        includeLeadName: true,
        useGreetingTag: true,
        defaultGreeting: defGreet
      });
      freshState.activeScriptId = freshState.scripts[0].id;
      freshState.version = 10;
    }
    return freshState;
  }

  function enforceClientPermissionsOnState(st) {
    if (!FS.Auth || !FS.Auth.isClient || !FS.Auth.isClient()) return false;
    let changed = false;
    if (st.activeTab !== 'scripts') {
      st.activeTab = 'scripts';
      changed = true;
    }
    const allowed = FS.Auth.getAllowedNicheIds ? FS.Auth.getAllowedNicheIds() : null;
    if (Array.isArray(allowed) && allowed.length && FS.NichesDB) {
      const allowedSet = new Set(allowed.map(id => FS.NichesDB.getNiche(id).id));
      const currentIds = Array.isArray(st.selectedNicheIds) && st.selectedNicheIds.length
        ? st.selectedNicheIds.map(id => FS.NichesDB.getNiche(id).id)
        : [FS.NichesDB.getNiche(st.activeNicheId || allowed[0]).id];
      const validIds = currentIds.filter(id => allowedSet.has(id));
      const finalIds = validIds.length ? validIds : [...allowedSet];
      const sameList = finalIds.length === currentIds.length && finalIds.every((id, i) => id === currentIds[i]);
      if (!sameList) {
        st.selectedNicheIds = finalIds;
        st.activeNicheId = finalIds[0];
        const customScripts = (st.scripts || []).filter(sc => sc.category === 'custom');
        const rebuilt = FS.NichesDB.buildScriptsForNiches(finalIds, {
          seu_nome: st.context.seu_nome,
          sua_empresa: st.context.sua_empresa,
          businessType: st.context.businessType,
          attendantRole: st.context.attendantRole || 'consultor_juridico',
          includeLeadName: st.context.includeLeadName !== false,
          useGreetingTag: st.context.useGreetingTag !== false,
          defaultGreeting: st.context.defaultGreeting
        });
        st.scripts = [...rebuilt, ...customScripts];
        st.activeScriptId = st.scripts[0].id;
        changed = true;
      }
    }
    return changed;
  }

  function loadState() {
    const storageKey = getStorageKey();
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.flowcharts && parsed.mindmaps && parsed.scripts) {
          state = parsed;
          // Migração automática para o padrão oficial de tags (#nome, #primeiroNome, #numero, #periodo-dia, #saudação, #mencionar-todos)
          if (!state.version || state.version < 2) {
            state.scripts.forEach(sc => {
              if (sc.baseBody) sc.baseBody = sc.baseBody.split('{nome_lead}').join('#primeiroNome');
              if (sc.body) {
                sc.body = sc.body
                  .split('{nome_lead}').join('#primeiroNome')
                  .replace(/^Olá #primeiroNome/gm, '#saudação #primeiroNome')
                  .replace(/^Bom dia, #primeiroNome/gm, '#saudação, #primeiroNome');
                if (FS.renderBusinessContext) {
                  sc.body = FS.renderBusinessContext(sc.body, state.context);
                }
              }
            });
            state.version = 2;
            saveState(false);
          }
          if (!state.activeNicheId) {
            state.activeNicheId = 'marketing_juridico';
          }
          if (!state.version || state.version < 10) {
            if (FS.NichesDB) {
              const resolved = FS.NichesDB.getNiche(state.activeNicheId);
              state.activeNicheId = resolved.id;
              if (!Array.isArray(state.selectedNicheIds) || !state.selectedNicheIds.length) {
                state.selectedNicheIds = [resolved.id];
              } else {
                state.selectedNicheIds = state.selectedNicheIds.map(id => FS.NichesDB.getNiche(id).id);
              }
              state.context = state.context || {};
              state.context.isB2B = Boolean(resolved.isB2B);
              state.context.commType = resolved.commType;
              if (!state.context.businessType) {
                state.context.businessType = resolved.defaultBusinessType || 'escritorio';
              }
              if (!state.context.attendantRole) {
                state.context.attendantRole = 'consultor_juridico';
              }
              if (typeof state.context.includeLeadName !== 'boolean') {
                state.context.includeLeadName = true;
              }
              if (typeof state.context.useGreetingTag !== 'boolean') {
                state.context.useGreetingTag = true;
              }
              if (!state.context.defaultGreeting) {
                const h = new Date().getHours();
                state.context.defaultGreeting = h < 12 ? 'Bom dia' : (h < 18 ? 'Boa tarde' : 'Boa noite');
              }
              if (typeof state.agencyLogo !== 'string') {
                state.agencyLogo = '';
              }
              const userCustom = (state.scripts || []).filter(sc => sc.category === 'custom');
              const fresh = FS.NichesDB.buildScriptsForNiches(state.selectedNicheIds, {
                seu_nome: state.context.seu_nome || 'Rafael',
                sua_empresa: state.context.sua_empresa || 'Acelera Jurídico',
                businessType: state.context.businessType,
                attendantRole: state.context.attendantRole,
                includeLeadName: state.context.includeLeadName,
                useGreetingTag: state.context.useGreetingTag,
                defaultGreeting: state.context.defaultGreeting
              });
              state.scripts = [...fresh, ...userCustom];
              if (!state.scripts.find(sc => sc.id === state.activeScriptId)) {
                state.activeScriptId = state.scripts[0].id;
              }
            }
            state.version = 10;
            saveState(false);
          }
          if (enforceClientPermissionsOnState(state)) {
            saveState(false);
          }
          return state;
        }
      }
    } catch (err) {
      console.warn('Falha ao carregar estado salvo, usando padrão:', err);
    }
    state = buildFreshStateForCurrentUser();
    saveState(false);
    return state;
  }

  function reloadForCurrentUser() {
    state = null;
    return loadState();
  }

  let saveTimer = null;
  function saveState(showIndicator = true) {
    try {
      localStorage.setItem(getStorageKey(), JSON.stringify(state));
      if (showIndicator) {
        const ind = document.getElementById('saveIndicator');
        if (ind) {
          ind.textContent = 'Salvando...';
          clearTimeout(saveTimer);
          saveTimer = setTimeout(() => {
            ind.textContent = 'Salvo';
          }, 420);
        }
      }
    } catch (err) {
      console.error('Erro ao salvar no localStorage:', err);
    }
  }

  function getState() {
    if (!state) loadState();
    return state;
  }

  function setState(newState) {
    state = newState;
    enforceClientPermissionsOnState(state);
    saveState(true);
    notify();
  }

  function resetState() {
    state = buildFreshStateForCurrentUser();
    saveState(true);
    notify();
  }

  function subscribe(fn) {
    listeners.push(fn);
  }

  function notify(source) {
    listeners.forEach(fn => {
      try { fn(state, source); } catch (e) { console.error(e); }
    });
  }

  function uid(prefix) {
    return (prefix || 'id') + '-' + Math.random().toString(36).slice(2, 9);
  }

  function getActiveFlowchart() {
    const s = getState();
    return s.flowcharts.find(f => f.id === s.activeFlowchartId) || s.flowcharts[0];
  }

  function getActiveMindmap() {
    const s = getState();
    return s.mindmaps.find(m => m.id === s.activeMindmapId) || s.mindmaps[0];
  }

  function getActiveScript() {
    const s = getState();
    return s.scripts.find(sc => sc.id === s.activeScriptId) || s.scripts[0];
  }

  function toast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast ' + type;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 3000);
  }

  FS.Store = {
    loadState,
    reloadForCurrentUser,
    getState,
    setState,
    saveState,
    resetState,
    subscribe,
    notify,
    uid,
    getActiveFlowchart,
    getActiveMindmap,
    getActiveScript,
    toast
  };
})(window.FluxoStudio);
