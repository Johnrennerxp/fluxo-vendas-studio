/* ==========================================================================
   FluxoVendas Studio — Controlador Principal
   ========================================================================== */
window.FluxoStudio = window.FluxoStudio || {};

(function (FS) {
  let scriptsInitialized = false;
  let adminBoardsInitialized = false;
  let globalEventsBound = false;

  function init() {
    if (FS.Auth && typeof FS.Auth.init === 'function') {
      FS.Auth.init(onAuthenticated);
    } else {
      onAuthenticated({ role: 'admin' });
    }
  }

  function onAuthenticated(session) {
    FS.Store.reloadForCurrentUser();
    const isClient = Boolean(session && session.role === 'client');

    if (!scriptsInitialized) {
      FS.Scripts.init();
      scriptsInitialized = true;
    } else {
      FS.Scripts.refreshForUser();
    }

    if (!isClient) {
      if (!adminBoardsInitialized) {
        FS.Flowchart.init();
        FS.Mindmap.init();
        adminBoardsInitialized = true;
      } else {
        FS.Flowchart.render();
        FS.Mindmap.render();
      }
    }

    if (!globalEventsBound) {
      bindGlobalEvents();
      globalEventsBound = true;
    }

    if (FS.Auth && FS.Auth.applyRoleToUI) {
      FS.Auth.applyRoleToUI();
    }

    if (isClient) {
      switchTab('scripts');
    } else {
      switchTab(FS.Store.getState().activeTab || 'flowchart');
    }
  }

  function bindGlobalEvents() {
    document.querySelectorAll('.main-tabs .tab-btn').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Topbar dropdown menu
    const moreBtn = document.getElementById('btnMoreMenu');
    const moreMenu = document.getElementById('moreMenu');
    moreBtn.addEventListener('click', e => {
      e.stopPropagation();
      moreMenu.hidden = !moreMenu.hidden;
    });
    document.addEventListener('click', () => { moreMenu.hidden = true; });

    document.getElementById('btnExportJson').addEventListener('click', () => {
      moreMenu.hidden = true;
      const data = JSON.stringify(FS.Store.getState(), null, 2);
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'fluxovendas-backup.json';
      a.click();
      URL.revokeObjectURL(url);
      FS.Store.toast('Backup exportado (.json)', 'success');
    });

    document.getElementById('inputImportJson').addEventListener('change', e => {
      moreMenu.hidden = true;
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (!parsed.flowcharts || !parsed.mindmaps || !parsed.scripts) throw new Error('Inválido');
          FS.Store.setState(parsed);
          FS.Scripts.refreshForUser();
          const isClient = Boolean(FS.Auth && FS.Auth.isClient && FS.Auth.isClient());
          if (!isClient) {
            FS.Flowchart.render();
            FS.Mindmap.render();
          }
          switchTab(isClient ? 'scripts' : (parsed.activeTab || 'flowchart'));
          FS.Store.toast('Projeto importado!', 'success');
        } catch (err) {
          FS.Store.toast('Arquivo JSON inválido.', 'warning');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    document.getElementById('btnResetAll').addEventListener('click', () => {
      moreMenu.hidden = true;
      const isClient = Boolean(FS.Auth && FS.Auth.isClient && FS.Auth.isClient());
      const msg = isClient
        ? 'Restaurar seus scripts para o padrão original da conta?'
        : 'Restaurar Fluxograma SDR, Mapa Mental e Scripts originais?';
      if (!confirm(msg)) return;
      FS.Store.resetState();
      FS.Scripts.refreshForUser();
      if (!isClient) {
        FS.Flowchart.render();
        FS.Mindmap.render();
        FS.Flowchart.fitView();
      }
      switchTab(isClient ? 'scripts' : (FS.Store.getState().activeTab || 'flowchart'));
      FS.Store.toast(isClient ? 'Scripts restaurados!' : 'Modelos originais restaurados', 'success');
    });
  }

  function switchTab(tabName) {
    const isClient = Boolean(FS.Auth && FS.Auth.isClient && FS.Auth.isClient());
    // Bloqueio estrito: contas de clientes só podem acessar a aba Scripts
    const targetTab = isClient ? 'scripts' : tabName;
    if (isClient && FS.Auth && FS.Auth.applyRoleToUI) {
      FS.Auth.applyRoleToUI();
    }

    const s = FS.Store.getState();
    s.activeTab = targetTab;
    FS.Store.saveState(false);

    document.querySelectorAll('.main-tabs .tab-btn').forEach(btn => {
      const active = btn.dataset.tab === targetTab;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    document.querySelectorAll('.workspace .view').forEach(view => {
      view.classList.toggle('active', view.id === 'view-' + targetTab);
    });

    if (targetTab === 'flowchart' && !isClient) {
      FS.Flowchart.render();
      requestAnimationFrame(() => FS.Flowchart.fitView());
    } else if (targetTab === 'mindmap' && !isClient) {
      FS.Mindmap.render();
      requestAnimationFrame(() => FS.Mindmap.fitView());
    } else if (targetTab === 'scripts') {
      FS.Scripts.render();
    }
  }

  function openScriptById(scriptId) {
    if (!scriptId) return;
    FS.Scripts.selectScript(scriptId);
    switchTab('scripts');
  }

  FS.App = { init, switchTab, openScriptById };
  document.addEventListener('DOMContentLoaded', init);
})(window.FluxoStudio);
