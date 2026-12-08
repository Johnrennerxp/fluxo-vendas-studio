/* ==========================================================================
   FluxoVendas Studio — Gerenciamento de Estado & Persistência Local
   ========================================================================== */
window.FluxoStudio = window.FluxoStudio || {};

(function (FS) {
  const STORAGE_KEY = 'fluxovendas_studio_state_v1';

  let state = null;
  const listeners = [];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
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
          if (!state.version || state.version < 3) {
            if (FS.NichesDB) {
              const resolved = FS.NichesDB.getNiche(state.activeNicheId);
              state.activeNicheId = resolved.id;
              if (state.context) {
                state.context.isB2B = Boolean(resolved.isB2B);
                state.context.commType = resolved.commType;
              }
            }
            state.version = 3;
            saveState(false);
          }
          return state;
        }
      }
    } catch (err) {
      console.warn('Falha ao carregar estado salvo, usando padrão:', err);
    }
    state = FS.createDefaultData();
    saveState(false);
    return state;
  }

  let saveTimer = null;
  function saveState(showIndicator = true) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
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
    saveState(true);
    notify();
  }

  function resetState() {
    state = FS.createDefaultData();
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
