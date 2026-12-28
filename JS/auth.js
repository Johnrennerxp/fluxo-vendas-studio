/* ==========================================================================
   FluxoVendas Studio — Autenticação, Contas de Clientes & Controle de Acesso
   - 100% no navegador (GitHub Pages Ready)
   - Admin: acesso total (Fluxograma, Mapa Mental, Scripts + Painel de Clientes)
   - Cliente: acesso exclusivo a Scripts isolados (sem Fluxograma e sem Mapa Mental)
   - Link de acesso (?acesso=...) provisiona a conta no navegador do cliente
     mantendo verificação de login e senha (hash SHA-256 na URL, nunca texto puro)
   ========================================================================== */
window.FluxoStudio = window.FluxoStudio || {};

(function (FS) {
  const ACCOUNTS_KEY = 'fluxovendas_accounts_v1';
  const SESSION_KEY = 'fluxovendas_session_v1';

  let db = null;
  let session = null;
  let editingClientId = null;
  let onAuthSuccessCb = null;

  // Hash seguro (Web Crypto SHA-256 com fallback determinístico para file://)
  async function hashPassword(plain, salt = 'fv_salt_2026') {
    const input = `${salt}::${String(plain || '')}`;
    try {
      if (typeof crypto !== 'undefined' && crypto.subtle && typeof TextEncoder !== 'undefined') {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
        return 'sha256:' + Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
      }
    } catch (e) { /* fallback abaixo */ }
    let h1 = 0xdeadbeef ^ input.length;
    let h2 = 0x41c6ce57 ^ input.length;
    for (let i = 0; i < input.length; i++) {
      const ch = input.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return 'fnv:' + (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
  }

  function normalizeLogin(val) {
    return String(val || '').trim().toLowerCase();
  }

  function encodePayloadBase64Url(obj) {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodePayloadBase64Url(token) {
    const b64 = String(token || '').replace(/-/g, '+').replace(/_/g, '/');
    const pad = b64.length % 4 ? '='.repeat(4 - (b64.length % 4)) : '';
    const bin = atob(b64 + pad);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const json = new TextDecoder().decode(bytes);
    return JSON.parse(json);
  }

  function loadDb() {
    if (db) return db;
    try {
      const raw = localStorage.getItem(ACCOUNTS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          db = {
            admin: parsed.admin || null,
            clients: Array.isArray(parsed.clients) ? parsed.clients : []
          };
          return db;
        }
      }
    } catch (e) { /* ignore */ }
    db = { admin: null, clients: [] };
    return db;
  }

  function saveDb() {
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(db));
    } catch (e) {
      console.error('Erro ao salvar contas:', e);
    }
  }

  function loadSession() {
    if (session) return session;
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.role && parsed.id) {
          // Garante que a conta ainda existe e está ativa
          const d = loadDb();
          if (parsed.role === 'admin' && d.admin && d.admin.id === parsed.id) {
            session = parsed;
            return session;
          }
          if (parsed.role === 'client') {
            const cl = d.clients.find(c => c.id === parsed.id);
            if (cl && cl.active !== false) {
              session = {
                role: 'client',
                id: cl.id,
                name: cl.name,
                login: cl.login,
                businessName: cl.businessName,
                businessType: cl.businessType || 'escritorio',
                attendantRole: cl.attendantRole || 'consultor_juridico',
                nicheAccessMode: cl.nicheAccessMode || 'restricted',
                allowedNicheIds: Array.isArray(cl.allowedNicheIds) ? cl.allowedNicheIds : [],
                impersonatingFromAdmin: Boolean(parsed.impersonatingFromAdmin)
              };
              return session;
            }
          }
        }
      }
    } catch (e) { /* ignore */ }
    session = null;
    return null;
  }

  function saveSession(sess) {
    session = sess;
    try {
      if (sess) localStorage.setItem(SESSION_KEY, JSON.stringify(sess));
      else localStorage.removeItem(SESSION_KEY);
    } catch (e) { /* ignore */ }
  }

  // Provisiona conta enviada via link ?acesso=... no navegador do cliente
  function ingestInviteFromUrl() {
    if (typeof window === 'undefined' || !window.location) return null;
    try {
      const params = new URLSearchParams(window.location.search);
      const token = params.get('acesso');
      if (!token) return null;
      const payload = decodePayloadBase64Url(token);
      if (!payload || payload.v !== 1 || !payload.id || !payload.login || !payload.passHash) {
        return null;
      }

      const d = loadDb();
      const incoming = {
        id: String(payload.id),
        name: String(payload.name || 'Cliente'),
        businessName: String(payload.businessName || 'Seu Escritório'),
        businessType: payload.businessType === 'empresa' ? 'empresa' : 'escritorio',
        attendantRole: String(payload.attendantRole || 'consultor_juridico'),
        login: normalizeLogin(payload.login),
        passHash: String(payload.passHash),
        nicheAccessMode: payload.nicheAccessMode === 'all' ? 'all' : 'restricted',
        allowedNicheIds: Array.isArray(payload.allowedNicheIds) && payload.allowedNicheIds.length
          ? payload.allowedNicheIds.map(String)
          : ['trab_vinculo_geral'],
        active: payload.active !== false,
        updatedAt: payload.updatedAt || Date.now(),
        createdAt: payload.createdAt || Date.now()
      };

      const idx = d.clients.findIndex(c => c.id === incoming.id || c.login === incoming.login);
      if (idx >= 0) {
        d.clients[idx] = Object.assign({}, d.clients[idx], incoming);
      } else {
        d.clients.push(incoming);
      }
      saveDb();

      // Remove o token da URL para mantê-la limpa
      if (window.history && window.history.replaceState) {
        const cleanUrl = window.location.origin + window.location.pathname;
        window.history.replaceState({}, document.title, cleanUrl);
      }

      // Desloga sessão anterior para forçar login na conta recebida
      saveSession(null);
      return incoming;
    } catch (e) {
      console.warn('Link de acesso inválido:', e);
      return null;
    }
  }

  function buildClientAccessLink(client) {
    const payload = {
      v: 1,
      id: client.id,
      name: client.name,
      businessName: client.businessName,
      businessType: client.businessType || 'escritorio',
      attendantRole: client.attendantRole || 'consultor_juridico',
      login: client.login,
      passHash: client.passHash,
      nicheAccessMode: client.nicheAccessMode || 'restricted',
      allowedNicheIds: Array.isArray(client.allowedNicheIds) ? client.allowedNicheIds : [],
      active: client.active !== false,
      updatedAt: client.updatedAt || Date.now()
    };
    const token = encodePayloadBase64Url(payload);
    const base = (typeof window !== 'undefined' && window.location)
      ? (window.location.origin + window.location.pathname)
      : 'https://johnrennerxp.github.io/fluxo-vendas-studio/';
    return `${base}?acesso=${token}`;
  }

  function getCurrentUser() {
    return loadSession();
  }

  function isAuthenticated() {
    return Boolean(getCurrentUser());
  }

  function isAdmin() {
    const u = getCurrentUser();
    return Boolean(u && u.role === 'admin');
  }

  function isClient() {
    const u = getCurrentUser();
    return Boolean(u && u.role === 'client');
  }

  function getActiveClientRecord() {
    const u = getCurrentUser();
    if (!u || u.role !== 'client') return null;
    const d = loadDb();
    return d.clients.find(c => c.id === u.id) || u;
  }

  // Retorna null se todas as teses estão liberadas, ou array de IDs permitidos
  function getAllowedNicheIds() {
    const u = getCurrentUser();
    if (!u || u.role === 'admin') return null;
    const rec = getActiveClientRecord();
    if (!rec || rec.nicheAccessMode === 'all') return null;
    return Array.isArray(rec.allowedNicheIds) && rec.allowedNicheIds.length
      ? rec.allowedNicheIds.slice()
      : ['trab_vinculo_geral'];
  }

  function getDefaultNichesForCurrentUser() {
    const rec = getActiveClientRecord();
    if (!rec) return null;
    return Array.isArray(rec.allowedNicheIds) && rec.allowedNicheIds.length
      ? rec.allowedNicheIds.slice()
      : ['trab_vinculo_geral'];
  }

  function getStorageKeyForCurrentUser() {
    const u = getCurrentUser();
    if (!u || u.role === 'admin') return 'fluxovendas_studio_state_v1';
    return `fluxovendas_client_state_${u.id}`;
  }

  function generateRandomPassword(len = 8) {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    let out = '';
    for (let i = 0; i < len; i++) {
      out += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return out;
  }

  // =========================================================================
  // CONTROLE DE UI: TELA DE LOGIN / PRIMEIRO ACESSO ADMIN
  // =========================================================================
  function showAuthScreen(mode, prefillLogin, noticeMsg) {
    const overlay = document.getElementById('authOverlay');
    const appShell = document.getElementById('app');
    const setupForm = document.getElementById('authSetupForm');
    const loginForm = document.getElementById('authLoginForm');
    const noticeEl = document.getElementById('authNotice');
    const errorEl = document.getElementById('authError');
    if (!overlay) return;

    overlay.hidden = false;
    if (appShell) appShell.hidden = true;

    const isSetup = mode === 'setup';
    if (setupForm) setupForm.hidden = !isSetup;
    if (loginForm) loginForm.hidden = isSetup;

    if (errorEl) {
      errorEl.textContent = '';
      errorEl.hidden = true;
    }
    if (noticeEl) {
      if (noticeMsg) {
        noticeEl.textContent = noticeMsg;
        noticeEl.hidden = false;
      } else {
        noticeEl.textContent = '';
        noticeEl.hidden = true;
      }
    }

    if (!isSetup && prefillLogin) {
      const loginInput = document.getElementById('authLoginInput');
      const passInput = document.getElementById('authPasswordInput');
      if (loginInput) loginInput.value = prefillLogin;
      if (passInput) {
        passInput.value = '';
        passInput.focus();
      }
    }
  }

  function hideAuthScreen() {
    const overlay = document.getElementById('authOverlay');
    const appShell = document.getElementById('app');
    if (overlay) overlay.hidden = true;
    if (appShell) appShell.hidden = false;
  }

  function setAuthError(msg) {
    const errorEl = document.getElementById('authError');
    if (!errorEl) return;
    errorEl.textContent = msg;
    errorEl.hidden = !msg;
  }

  function applyRoleToUI() {
    const u = getCurrentUser();
    const app = document.getElementById('app');
    const btnClients = document.getElementById('btnOpenClientsModal');
    const userBadge = document.getElementById('authUserBadge');
    const btnBackAdmin = document.getElementById('btnReturnToAdmin');
    if (!u || !app) return;

    const clientMode = u.role === 'client';
    document.body.classList.toggle('role-client', clientMode);
    app.classList.toggle('role-client', clientMode);

    document.querySelectorAll('.main-tabs .tab-btn').forEach(btn => {
      const tab = btn.dataset.tab;
      if (clientMode && (tab === 'flowchart' || tab === 'mindmap')) {
        btn.hidden = true;
        btn.style.display = 'none';
        btn.setAttribute('aria-hidden', 'true');
      } else {
        btn.hidden = false;
        btn.style.display = '';
        btn.removeAttribute('aria-hidden');
      }
    });

    ['view-flowchart', 'view-mindmap'].forEach(vid => {
      const v = document.getElementById(vid);
      if (!v) return;
      if (clientMode) {
        v.hidden = true;
        v.style.display = 'none';
        v.classList.remove('active');
      } else {
        v.hidden = false;
        v.style.display = '';
      }
    });

    if (btnClients) {
      btnClients.hidden = clientMode;
      btnClients.style.display = clientMode ? 'none' : '';
    }
    if (btnBackAdmin) {
      const showBack = clientMode && Boolean(u.impersonatingFromAdmin);
      btnBackAdmin.hidden = !showBack;
      btnBackAdmin.style.display = showBack ? '' : 'none';
    }

    if (userBadge) {
      const roleTag = clientMode ? 'Cliente' : 'Admin';
      userBadge.innerHTML = `<span class="user-role-dot ${clientMode ? 'client' : 'admin'}"></span><span>${escapeHtml(u.name || u.login)}</span><span class="user-role-tag">${roleTag}</span>`;
    }

    // Oculta opção "Adaptar Mapa Mental junto" no drawer do cliente
    const mmChkRow = document.getElementById('chkAlsoAdaptMindmap');
    if (mmChkRow && mmChkRow.closest('.check-row')) {
      mmChkRow.closest('.check-row').hidden = clientMode;
    }

    // Ajusta rótulo do botão restaurar no menu ⋯
    const btnReset = document.getElementById('btnResetAll');
    if (btnReset) {
      btnReset.textContent = clientMode ? 'Restaurar scripts padrão' : 'Restaurar modelos originais';
    }
  }

  async function completeLogin(sess) {
    saveSession(sess);
    hideAuthScreen();
    applyRoleToUI();
    if (onAuthSuccessCb) {
      onAuthSuccessCb(sess);
    }
  }

  function logout() {
    saveSession(null);
    document.body.classList.remove('role-client');
    const modal = document.getElementById('clientsModal');
    if (modal) modal.hidden = true;

    const d = loadDb();
    const hasAnyAccount = Boolean(d.admin || d.clients.length);
    showAuthScreen(hasAnyAccount ? 'login' : 'setup', '', '');
  }

  function returnToAdminFromImpersonation() {
    const d = loadDb();
    if (!d.admin) return;
    completeLogin({
      role: 'admin',
      id: d.admin.id,
      name: d.admin.name,
      login: d.admin.login
    });
    if (FS.Store && FS.Store.toast) {
      FS.Store.toast('Você voltou para o modo Administrador.', 'success');
    }
  }

  // =========================================================================
  // PAINEL ADMIN: CRIAR / EDITAR / LISTAR / COPIAR LINK DE CLIENTES
  // =========================================================================
  function openClientsModal() {
    if (!isAdmin()) return;
    const modal = document.getElementById('clientsModal');
    if (!modal) return;
    modal.hidden = false;
    resetClientForm();
    renderClientNichesPicker();
    renderClientsList();
    syncAdminProfileInputs();
  }

  function closeClientsModal() {
    const modal = document.getElementById('clientsModal');
    if (modal) modal.hidden = true;
    editingClientId = null;
  }

  function syncAdminProfileInputs() {
    const d = loadDb();
    const nameEl = document.getElementById('adminCfgName');
    const loginEl = document.getElementById('adminCfgLogin');
    const passEl = document.getElementById('adminCfgPass');
    if (d.admin) {
      if (nameEl) nameEl.value = d.admin.name || '';
      if (loginEl) loginEl.value = d.admin.login || '';
    }
    if (passEl) passEl.value = '';
  }

  function renderClientNichesPicker(selectedIds, searchStr = '') {
    const wrap = document.getElementById('clientNichesChecklist');
    const countEl = document.getElementById('clientNichesSelectedCount');
    if (!wrap || !FS.NichesDB) return;

    const picked = new Set(selectedIds || getCheckedNicheIdsFromForm());
    const q = String(searchStr || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const all = FS.NichesDB.listNiches();
    const filtered = all.filter(n => {
      if (!q) return true;
      const hay = `${n.label} ${n.shortLabel} ${n.group} ${n.keywords}`.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      return hay.includes(q);
    });

    const groups = {};
    filtered.forEach(n => {
      if (!groups[n.group]) groups[n.group] = [];
      groups[n.group].push(n);
    });

    wrap.innerHTML = '';
    (FS.NichesDB.GROUP_ORDER || Object.keys(groups)).forEach(gName => {
      const items = groups[gName];
      if (!items || !items.length) return;

      const gTitle = document.createElement('div');
      gTitle.className = 'client-niche-group-title';
      gTitle.textContent = gName;
      wrap.appendChild(gTitle);

      items.forEach(n => {
        const lbl = document.createElement('label');
        lbl.className = 'client-niche-item';
        const chk = document.createElement('input');
        chk.type = 'checkbox';
        chk.value = n.id;
        chk.checked = picked.has(n.id);
        chk.addEventListener('change', updatePickedNichesCount);
        const span = document.createElement('span');
        span.textContent = `${n.shortLabel || n.label} (${n.commType})`;
        lbl.appendChild(chk);
        lbl.appendChild(span);
        wrap.appendChild(lbl);
      });
    });

    if (countEl) countEl.textContent = String(picked.size);
  }

  function getCheckedNicheIdsFromForm() {
    const wrap = document.getElementById('clientNichesChecklist');
    if (!wrap) return [];
    return [...wrap.querySelectorAll('input[type="checkbox"]:checked')].map(el => el.value);
  }

  function updatePickedNichesCount() {
    const countEl = document.getElementById('clientNichesSelectedCount');
    if (countEl) countEl.textContent = String(getCheckedNicheIdsFromForm().length);
  }

  function resetClientForm() {
    editingClientId = null;
    const titleEl = document.getElementById('clientFormTitle');
    const submitBtn = document.getElementById('btnSaveClientAccount');
    const cancelEditBtn = document.getElementById('btnCancelEditClient');
    const passHint = document.getElementById('clientPassHint');

    if (titleEl) titleEl.textContent = 'Nova Conta de Cliente';
    if (submitBtn) submitBtn.textContent = '+ Criar Conta do Cliente';
    if (cancelEditBtn) cancelEditBtn.hidden = true;
    if (passHint) passHint.textContent = 'Defina a senha que você enviará ao cliente.';

    const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
    setVal('clientNameInput', '');
    setVal('clientBusinessInput', '');
    setVal('clientBusinessTypeSelect', 'escritorio');
    setVal('clientRoleSelect', 'consultor_juridico');
    setVal('clientLoginInput', '');
    setVal('clientPasswordInput', generateRandomPassword(8));
    setVal('clientNicheModeSelect', 'restricted');
    setVal('clientNicheSearchInput', '');

    const activeNiche = (FS.Store && FS.Store.getState && FS.Store.getState().activeNicheId) || 'trab_vinculo_geral';
    renderClientNichesPicker([activeNiche], '');
  }

  function loadClientIntoForm(clientId) {
    const d = loadDb();
    const cl = d.clients.find(c => c.id === clientId);
    if (!cl) return;

    editingClientId = cl.id;
    const titleEl = document.getElementById('clientFormTitle');
    const submitBtn = document.getElementById('btnSaveClientAccount');
    const cancelEditBtn = document.getElementById('btnCancelEditClient');
    const passHint = document.getElementById('clientPassHint');

    if (titleEl) titleEl.textContent = `Editar: ${cl.name}`;
    if (submitBtn) submitBtn.textContent = 'Salvar Alterações';
    if (cancelEditBtn) cancelEditBtn.hidden = false;
    if (passHint) passHint.textContent = 'Deixe em branco para manter a senha atual, ou digite uma nova.';

    const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
    setVal('clientNameInput', cl.name || '');
    setVal('clientBusinessInput', cl.businessName || '');
    setVal('clientBusinessTypeSelect', cl.businessType || 'escritorio');
    setVal('clientRoleSelect', cl.attendantRole || 'consultor_juridico');
    setVal('clientLoginInput', cl.login || '');
    setVal('clientPasswordInput', '');
    setVal('clientNicheModeSelect', cl.nicheAccessMode || 'restricted');
    setVal('clientNicheSearchInput', '');

    renderClientNichesPicker(cl.allowedNicheIds || ['trab_vinculo_geral'], '');
  }

  function buildShareMessage(client, plainPass) {
    const link = buildClientAccessLink(client);
    const lines = [
      `Olá ${client.name}! Seu acesso ao painel de Scripts (${client.businessName}) está pronto:`,
      ``,
      `Link de acesso: ${link}`,
      `Login: ${client.login}`,
      plainPass ? `Senha: ${plainPass}` : `Senha: (use a senha definida no cadastro)`,
      ``,
      `Basta abrir o link e entrar com seu login e senha.`
    ];
    return lines.join('\n');
  }

  function copyTextToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        if (FS.Store && FS.Store.toast) FS.Store.toast(successMsg, 'success');
      }).catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    if (FS.Store && FS.Store.toast) FS.Store.toast(successMsg, 'success');
  }

  function renderClientsList() {
    const listEl = document.getElementById('clientsListContainer');
    const countEl = document.getElementById('clientsTotalCount');
    if (!listEl) return;

    const d = loadDb();
    if (countEl) countEl.textContent = String(d.clients.length);
    listEl.innerHTML = '';

    if (!d.clients.length) {
      listEl.innerHTML = `
        <div class="clients-empty">
          <strong>Nenhum cliente cadastrado ainda.</strong>
          <p>Crie a primeira conta ao lado para gerar o link de acesso exclusivo aos Scripts (sem Fluxograma e sem Mapa Mental).</p>
        </div>
      `;
      return;
    }

    d.clients.forEach(cl => {
      const card = document.createElement('div');
      card.className = 'client-card' + (cl.active === false ? ' paused' : '');
      const accessLabel = cl.nicheAccessMode === 'all'
        ? 'Todas as 66 teses liberadas'
        : `${(cl.allowedNicheIds || []).length} ${(cl.allowedNicheIds || []).length === 1 ? 'tese liberada' : 'teses liberadas'}`;
      const statusBadge = cl.active === false
        ? '<span class="client-status paused">Pausado</span>'
        : '<span class="client-status active">Ativo</span>';

      card.innerHTML = `
        <div class="client-card-head">
          <div>
            <div class="client-card-name">${escapeHtml(cl.name)} ${statusBadge}</div>
            <div class="client-card-sub">${escapeHtml(cl.businessName)} • Login: <code>${escapeHtml(cl.login)}</code></div>
          </div>
          <span class="client-access-pill">${escapeHtml(accessLabel)}</span>
        </div>
        <div class="client-card-actions">
          <button type="button" class="btn-client-act primary" data-act="copy">🔗 Copiar Link + Acesso</button>
          <button type="button" class="btn-client-act" data-act="preview">👁 Entrar como Cliente</button>
          <button type="button" class="btn-client-act" data-act="edit">✎ Editar</button>
          <button type="button" class="btn-client-act" data-act="toggle">${cl.active === false ? '▶ Reativar' : '⏸ Pausar'}</button>
          <button type="button" class="btn-client-act danger" data-act="delete">✕</button>
        </div>
      `;

      card.querySelector('[data-act="copy"]').addEventListener('click', () => {
        const msg = buildShareMessage(cl, cl.lastPlainPass || '');
        copyTextToClipboard(msg, 'Link e dados de acesso copiados para enviar ao cliente!');
      });

      card.querySelector('[data-act="preview"]').addEventListener('click', () => {
        if (cl.active === false) {
          FS.Store.toast('Reative a conta antes de testar o acesso.', 'warning');
          return;
        }
        closeClientsModal();
        completeLogin({
          role: 'client',
          id: cl.id,
          name: cl.name,
          login: cl.login,
          businessName: cl.businessName,
          businessType: cl.businessType || 'escritorio',
          attendantRole: cl.attendantRole || 'consultor_juridico',
          nicheAccessMode: cl.nicheAccessMode || 'restricted',
          allowedNicheIds: Array.isArray(cl.allowedNicheIds) ? cl.allowedNicheIds : [],
          impersonatingFromAdmin: true
        });
        FS.Store.toast(`Visualizando como cliente: ${cl.name} (somente Scripts)`, 'info');
      });

      card.querySelector('[data-act="edit"]').addEventListener('click', () => {
        loadClientIntoForm(cl.id);
      });

      card.querySelector('[data-act="toggle"]').addEventListener('click', () => {
        cl.active = cl.active === false;
        cl.updatedAt = Date.now();
        saveDb();
        renderClientsList();
        FS.Store.toast(cl.active ? 'Conta reativada.' : 'Conta pausada.', 'info');
      });

      card.querySelector('[data-act="delete"]').addEventListener('click', () => {
        if (!confirm(`Excluir a conta de "${cl.name}"?`)) return;
        d.clients = d.clients.filter(x => x.id !== cl.id);
        saveDb();
        try { localStorage.removeItem(`fluxovendas_client_state_${cl.id}`); } catch (e) {}
        if (editingClientId === cl.id) resetClientForm();
        renderClientsList();
        FS.Store.toast('Conta do cliente excluída.');
      });

      listEl.appendChild(card);
    });
  }

  function bindAuthEvents() {
    // 1. Formulário de Primeiro Acesso (Criar Admin)
    const setupForm = document.getElementById('authSetupForm');
    if (setupForm) {
      setupForm.addEventListener('submit', async e => {
        e.preventDefault();
        const name = (document.getElementById('setupAdminName').value || '').trim() || 'Administrador';
        const login = normalizeLogin(document.getElementById('setupAdminLogin').value);
        const pass = document.getElementById('setupAdminPass').value || '';
        const pass2 = document.getElementById('setupAdminPassConfirm').value || '';

        if (!login || login.length < 3) {
          setAuthError('Digite um e-mail ou usuário com pelo menos 3 caracteres.');
          return;
        }
        if (pass.length < 4) {
          setAuthError('Crie uma senha com pelo menos 4 caracteres.');
          return;
        }
        if (pass !== pass2) {
          setAuthError('As senhas não conferem.');
          return;
        }

        const passHash = await hashPassword(pass);
        const d = loadDb();
        d.admin = {
          id: 'admin-master',
          name,
          login,
          passHash,
          createdAt: Date.now()
        };
        saveDb();

        await completeLogin({
          role: 'admin',
          id: d.admin.id,
          name: d.admin.name,
          login: d.admin.login
        });
        if (FS.Store && FS.Store.toast) {
          FS.Store.toast('Conta Administrador criada! Você já pode adicionar clientes em "Clientes".', 'success');
        }
      });
    }

    // 2. Formulário de Login (Admin ou Cliente)
    const loginForm = document.getElementById('authLoginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', async e => {
        e.preventDefault();
        const login = normalizeLogin(document.getElementById('authLoginInput').value);
        const pass = document.getElementById('authPasswordInput').value || '';
        if (!login || !pass) {
          setAuthError('Preencha login e senha para entrar.');
          return;
        }

        const d = loadDb();
        const passHash = await hashPassword(pass);

        // Verifica Admin
        if (d.admin && d.admin.login === login) {
          if (d.admin.passHash === passHash) {
            await completeLogin({
              role: 'admin',
              id: d.admin.id,
              name: d.admin.name,
              login: d.admin.login
            });
            return;
          }
          setAuthError('Senha incorreta.');
          return;
        }

        // Verifica Cliente
        const cl = d.clients.find(c => c.login === login);
        if (cl) {
          if (cl.active === false) {
            setAuthError('Esta conta está pausada. Fale com o administrador.');
            return;
          }
          if (cl.passHash === passHash) {
            await completeLogin({
              role: 'client',
              id: cl.id,
              name: cl.name,
              login: cl.login,
              businessName: cl.businessName,
              businessType: cl.businessType || 'escritorio',
              attendantRole: cl.attendantRole || 'consultor_juridico',
              nicheAccessMode: cl.nicheAccessMode || 'restricted',
              allowedNicheIds: Array.isArray(cl.allowedNicheIds) ? cl.allowedNicheIds : []
            });
            return;
          }
          setAuthError('Senha incorreta.');
          return;
        }

        setAuthError('Usuário não encontrado neste navegador. Se você é cliente, abra o link de acesso enviado pelo administrador.');
      });
    }

    // Alternar para criar Admin (se o usuário entrou primeiro por link de cliente mas também é dono)
    const btnSwitchSetup = document.getElementById('btnSwitchToAdminSetup');
    if (btnSwitchSetup) {
      btnSwitchSetup.addEventListener('click', () => {
        const d = loadDb();
        if (d.admin) {
          setAuthError('Já existe um Administrador configurado neste navegador.');
          return;
        }
        showAuthScreen('setup', '', '');
      });
    }

    // Botões na Topbar
    const btnOpenClients = document.getElementById('btnOpenClientsModal');
    if (btnOpenClients) btnOpenClients.addEventListener('click', openClientsModal);

    const btnLogout = document.getElementById('btnLogout');
    if (btnLogout) btnLogout.addEventListener('click', logout);

    const btnBackAdmin = document.getElementById('btnReturnToAdmin');
    if (btnBackAdmin) btnBackAdmin.addEventListener('click', returnToAdminFromImpersonation);

    // Modal de Clientes
    const btnCloseModal = document.getElementById('btnCloseClientsModal');
    if (btnCloseModal) btnCloseModal.addEventListener('click', closeClientsModal);

    const modalOverlay = document.getElementById('clientsModal');
    if (modalOverlay) {
      modalOverlay.addEventListener('click', e => {
        if (e.target === modalOverlay) closeClientsModal();
      });
    }

    const btnGenPass = document.getElementById('btnGenClientPass');
    if (btnGenPass) {
      btnGenPass.addEventListener('click', () => {
        const el = document.getElementById('clientPasswordInput');
        if (el) el.value = generateRandomPassword(8);
      });
    }

    const btnCancelEdit = document.getElementById('btnCancelEditClient');
    if (btnCancelEdit) btnCancelEdit.addEventListener('click', resetClientForm);

    const nicheSearch = document.getElementById('clientNicheSearchInput');
    if (nicheSearch) {
      nicheSearch.addEventListener('input', () => {
        renderClientNichesPicker(getCheckedNicheIdsFromForm(), nicheSearch.value);
      });
    }

    const btnSelectAllNiches = document.getElementById('btnClientSelectAllNiches');
    if (btnSelectAllNiches) {
      btnSelectAllNiches.addEventListener('click', () => {
        document.querySelectorAll('#clientNichesChecklist input[type="checkbox"]').forEach(c => { c.checked = true; });
        updatePickedNichesCount();
      });
    }

    const btnClearNiches = document.getElementById('btnClientClearNiches');
    if (btnClearNiches) {
      btnClearNiches.addEventListener('click', () => {
        document.querySelectorAll('#clientNichesChecklist input[type="checkbox"]').forEach(c => { c.checked = false; });
        updatePickedNichesCount();
      });
    }

    // Salvar Cliente (Criar ou Editar)
    const clientForm = document.getElementById('clientAccountForm');
    if (clientForm) {
      clientForm.addEventListener('submit', async e => {
        e.preventDefault();
        const name = (document.getElementById('clientNameInput').value || '').trim();
        const businessName = (document.getElementById('clientBusinessInput').value || '').trim() || 'Seu Escritório';
        const businessType = document.getElementById('clientBusinessTypeSelect').value || 'escritorio';
        const attendantRole = document.getElementById('clientRoleSelect').value || 'consultor_juridico';
        const login = normalizeLogin(document.getElementById('clientLoginInput').value);
        const plainPass = document.getElementById('clientPasswordInput').value || '';
        const nicheAccessMode = document.getElementById('clientNicheModeSelect').value || 'restricted';
        const pickedNiches = getCheckedNicheIdsFromForm();

        if (!name || !login) {
          FS.Store.toast('Informe o nome e o login (e-mail/usuário) do cliente.', 'warning');
          return;
        }
        if (!editingClientId && plainPass.length < 4) {
          FS.Store.toast('Defina uma senha com pelo menos 4 caracteres.', 'warning');
          return;
        }
        if (nicheAccessMode === 'restricted' && !pickedNiches.length) {
          FS.Store.toast('Selecione pelo menos 1 tese para liberar ao cliente.', 'warning');
          return;
        }

        const d = loadDb();
        if (d.admin && d.admin.login === login) {
          FS.Store.toast('Esse login já está sendo usado pelo Administrador.', 'warning');
          return;
        }
        const dup = d.clients.find(c => c.login === login && c.id !== editingClientId);
        if (dup) {
          FS.Store.toast('Já existe um cliente cadastrado com esse login.', 'warning');
          return;
        }

        const allowedNicheIds = pickedNiches.length ? pickedNiches : ['trab_vinculo_geral'];

        if (editingClientId) {
          const cl = d.clients.find(c => c.id === editingClientId);
          if (!cl) return;
          cl.name = name;
          cl.businessName = businessName;
          cl.businessType = businessType;
          cl.attendantRole = attendantRole;
          cl.login = login;
          cl.nicheAccessMode = nicheAccessMode;
          cl.allowedNicheIds = allowedNicheIds;
          if (plainPass.length >= 4) {
            cl.passHash = await hashPassword(plainPass);
            cl.lastPlainPass = plainPass;
          }
          cl.updatedAt = Date.now();
          saveDb();
          renderClientsList();
          resetClientForm();
          FS.Store.toast('Conta do cliente atualizada! Clique em "Copiar Link + Acesso" para reenviar.', 'success');
        } else {
          const passHash = await hashPassword(plainPass);
          const newClient = {
            id: 'cli-' + Math.random().toString(36).slice(2, 9),
            name,
            businessName,
            businessType,
            attendantRole,
            login,
            passHash,
            lastPlainPass: plainPass,
            nicheAccessMode,
            allowedNicheIds,
            active: true,
            createdAt: Date.now(),
            updatedAt: Date.now()
          };
          d.clients.unshift(newClient);
          saveDb();
          renderClientsList();
          resetClientForm();
          const msg = buildShareMessage(newClient, plainPass);
          copyTextToClipboard(msg, 'Cliente criado e link + credenciais copiados!');
        }
      });
    }

    // Atualizar credenciais do Admin
    const adminCfgForm = document.getElementById('adminProfileForm');
    if (adminCfgForm) {
      adminCfgForm.addEventListener('submit', async e => {
        e.preventDefault();
        const d = loadDb();
        if (!d.admin) return;
        const name = (document.getElementById('adminCfgName').value || '').trim() || 'Administrador';
        const login = normalizeLogin(document.getElementById('adminCfgLogin').value);
        const newPass = document.getElementById('adminCfgPass').value || '';
        if (!login || login.length < 3) {
          FS.Store.toast('Login inválido.', 'warning');
          return;
        }
        d.admin.name = name;
        d.admin.login = login;
        if (newPass) {
          if (newPass.length < 4) {
            FS.Store.toast('A nova senha deve ter pelo menos 4 caracteres.', 'warning');
            return;
          }
          d.admin.passHash = await hashPassword(newPass);
        }
        saveDb();
        saveSession({ role: 'admin', id: d.admin.id, name: d.admin.name, login: d.admin.login });
        applyRoleToUI();
        document.getElementById('adminCfgPass').value = '';
        FS.Store.toast('Dados do Administrador atualizados!', 'success');
      });
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function init(onAuthenticated) {
    onAuthSuccessCb = onAuthenticated;
    loadDb();
    bindAuthEvents();

    // 1. Verifica se chegou via link de convite (?acesso=...)
    const invitedClient = ingestInviteFromUrl();
    if (invitedClient) {
      const btnSwitch = document.getElementById('btnSwitchToAdminSetup');
      if (btnSwitch) btnSwitch.hidden = Boolean(loadDb().admin);
      showAuthScreen(
        'login',
        invitedClient.login,
        `Acesso configurado para ${invitedClient.name} (${invitedClient.businessName}). Digite a senha enviada pelo administrador.`
      );
      return false;
    }

    // 2. Verifica sessão já ativa
    const activeSess = loadSession();
    if (activeSess) {
      hideAuthScreen();
      applyRoleToUI();
      if (onAuthSuccessCb) onAuthSuccessCb(activeSess);
      return true;
    }

    // 3. Sem sessão: exibe setup do Admin (se primeiro uso) ou tela de Login
    const d = loadDb();
    const btnSwitch = document.getElementById('btnSwitchToAdminSetup');
    if (btnSwitch) btnSwitch.hidden = Boolean(d.admin);

    if (!d.admin && !d.clients.length) {
      showAuthScreen('setup', '', '');
    } else {
      showAuthScreen('login', '', '');
    }
    return false;
  }

  FS.Auth = {
    init,
    getCurrentUser,
    isAuthenticated,
    isAdmin,
    isClient,
    getAllowedNicheIds,
    getDefaultNichesForCurrentUser,
    getStorageKeyForCurrentUser,
    getActiveClientRecord,
    buildClientAccessLink,
    decodePayloadBase64Url,
    hashPassword,
    openClientsModal,
    closeClientsModal,
    applyRoleToUI,
    logout
  };
})(window.FluxoStudio);
