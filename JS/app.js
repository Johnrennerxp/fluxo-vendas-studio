/* ==========================================================================
   FluxoVendas Studio — Controlador Principal da Aplicação
   ========================================================================== */
window.FluxoStudio = window.FluxoStudio || {};

(function (FS) {
  function init() {
    FS.Store.loadState();

    // Initialize all 3 modules
    FS.Flowchart.init();
    FS.Mindmap.init();
    FS.Scripts.init();

    // Tab navigation
    document.querySelectorAll('.main-tabs .tab-btn').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Export full project JSON
    document.getElementById('btnExportJson').addEventListener('click', () => {
      const data = JSON.stringify(FS.Store.getState(), null, 2);
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'fluxovendas-studio-backup.json';
      a.click();
      URL.revokeObjectURL(url);
      FS.Store.toast('Backup completo (.json) exportado!', 'success');
    });

    // Import project JSON
    document.getElementById('inputImportJson').addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (!parsed.flowcharts || !parsed.mindmaps || !parsed.scripts) {
            throw new Error('Formato inválido');
          }
          FS.Store.setState(parsed);
          FS.Scripts.syncContextInputsFromState();
          FS.Flowchart.render();
          FS.Mindmap.render();
          FS.Scripts.render();
          switchTab(parsed.activeTab || 'flowchart');
          FS.Store.toast('Projeto importado com sucesso!', 'success');
        } catch (err) {
          FS.Store.toast('Arquivo JSON inválido.', 'warning');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    // Reset all to original templates from user's images
    document.getElementById('btnResetAll').addEventListener('click', () => {
      if (!confirm('Restaurar o Fluxograma SDR, o Mapa Mental de Atendimento e todos os Scripts originais?')) return;
      FS.Store.resetState();
      FS.Scripts.syncContextInputsFromState();
      FS.Flowchart.render();
      FS.Mindmap.render();
      FS.Scripts.render();
      FS.Flowchart.fitView();
      FS.Store.toast('Sistema restaurado para os modelos originais!', 'success');
    });

    // Restore last active tab
    const initialTab = FS.Store.getState().activeTab || 'flowchart';
    switchTab(initialTab);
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
      setTimeout(() => FS.Flowchart.fitView(), 30);
    } else if (tabName === 'mindmap') {
      FS.Mindmap.render();
      setTimeout(() => FS.Mindmap.fitView(), 30);
    } else if (tabName === 'scripts') {
      FS.Scripts.render();
    }
  }

  function openScriptById(scriptId) {
    if (!scriptId) return;
    FS.Scripts.selectScript(scriptId);
    switchTab('scripts');
    FS.Store.toast('Script aberto para edição e moldagem!');
  }

  FS.App = { init, switchTab, openScriptById };

  document.addEventListener('DOMContentLoaded', init);
})(window.FluxoStudio);
