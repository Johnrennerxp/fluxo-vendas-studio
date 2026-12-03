/* ==========================================================================
   FluxoVendas Studio — Controlador Principal
   ========================================================================== */
window.FluxoStudio = window.FluxoStudio || {};

(function (FS) {
  function init() {
    FS.Store.loadState();

    FS.Flowchart.init();
    FS.Mindmap.init();
    FS.Scripts.init();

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
          FS.Scripts.syncContextInputsFromState();
          FS.Flowchart.render();
          FS.Mindmap.render();
          FS.Scripts.render();
          switchTab(parsed.activeTab || 'flowchart');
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
      if (!confirm('Restaurar Fluxograma SDR, Mapa Mental e Scripts originais?')) return;
      FS.Store.resetState();
      FS.Scripts.syncContextInputsFromState();
      FS.Flowchart.render();
      FS.Mindmap.render();
      FS.Scripts.render();
      FS.Flowchart.fitView();
      FS.Store.toast('Modelos originais restaurados', 'success');
    });

    switchTab(FS.Store.getState().activeTab || 'flowchart');
  }

  function switchTab(tabName) {
    const s = FS.Store.getState();
    s.activeTab = tabName;
    FS.Store.saveState(false);

    document.querySelectorAll('.main-tabs .tab-btn').forEach(btn => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    document.querySelectorAll('.workspace .view').forEach(view => {
      view.classList.toggle('active', view.id === 'view-' + tabName);
    });

    if (tabName === 'flowchart') {
      FS.Flowchart.render();
      requestAnimationFrame(() => FS.Flowchart.fitView());
    } else if (tabName === 'mindmap') {
      FS.Mindmap.render();
      requestAnimationFrame(() => FS.Mindmap.fitView());
    } else if (tabName === 'scripts') {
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
