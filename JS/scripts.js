/* ==========================================================================
   FluxoVendas Studio — Espaço de Scripts + Moldador Inteligente (Voz & Texto)
   ========================================================================== */
window.FluxoStudio = window.FluxoStudio || {};

(function (FS) {
  let filterCat = 'all';
  let searchQuery = '';
  let viewMode = 'edit'; // 'edit' | 'preview'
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
    populateNicheSelector();
    bindIdentityBarEvents();
    bindSidebarEvents();
    bindEditorEvents();
    bindMolderEvents();
    syncContextInputsFromState();
    render();
  }

  function populateNicheSelector() {
    const sel = document.getElementById('scNicheSelect');
    if (!sel || !FS.NichesDB) return;
    sel.innerHTML = '';

    const groups = {};
    FS.NichesDB.listNiches().forEach(n => {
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
        const tag = n.isB2B ? '[B2B]' : '[B2C]';
        opt.textContent = `${n.emoji} ${n.label} ${tag}`;
        og.appendChild(opt);
      });
      sel.appendChild(og);
    });
  }

  function buildFullNicheCtx(baseCtx, niche) {
    if (!niche || !niche.context) return Object.assign({}, baseCtx);
    return Object.assign({}, baseCtx, {
      doc_pedir: niche.context.doc_pedir,
      diagnostico_nome: niche.context.diagnostico_nome,
      prazo_urgencia: niche.context.prazo_urgencia,
      modelo_honorarios: niche.context.modelo_honorarios,
      objecao_especifica: niche.context.objecao_especifica || '',
      isB2B: Boolean(niche.isB2B),
      commType: niche.commType || (niche.isB2B ? 'B2B' : 'B2C')
    });
  }

  function renderNicheCommBar() {
    if (!FS.NichesDB) return;
    const s = FS.Store.getState();
    const niche = FS.NichesDB.getNiche(s.activeNicheId);
    const badgeEl = document.getElementById('nicheCommBadge');
    const statusEl = document.getElementById('nicheStatusBadge');
    const guideEl = document.getElementById('nicheCommGuidance');
    if (!niche || !badgeEl || !guideEl) return;

    const isB2B = Boolean(niche.isB2B);
    badgeEl.className = 'comm-badge ' + (isB2B ? 'b2b' : 'b2c');
    badgeEl.textContent = isB2B ? '🏢 B2B • Corporativo' : '👤 B2C • Pessoa Física';

    if (statusEl) {
      const st = niche.status || 'Validada';
      statusEl.textContent = st;
      statusEl.className = 'status-badge ' + (st === 'Validada' ? 'validada' : (st === 'Em validação' ? 'validacao' : ''));
    }

    guideEl.textContent = niche.commGuidance || '';
    guideEl.title = niche.commGuidance || '';
  }

  function bindIdentityBarEvents() {
    const atInput = document.getElementById('scAtendenteInput');
    const empInput = document.getElementById('scEmpresaInput');
    const nicheSel = document.getElementById('scNicheSelect');

    function onIdentityTyping() {
      const s = FS.Store.getState();
      s.context.seu_nome = atInput.value.trim() || 'Atendente';
      s.context.sua_empresa = empInput.value.trim() || 'Sua Empresa';
      document.getElementById('ctxSeuNome').value = atInput.value;
      document.getElementById('ctxSuaEmpresa').value = empInput.value;

      const niche = FS.NichesDB ? FS.NichesDB.getNiche(s.activeNicheId) : null;
      const renderCtx = buildFullNicheCtx(s.context, niche);

      s.scripts.forEach(sc => {
        const tpl = sc.baseBody || sc.body;
        sc.body = FS.NichesDB
          ? FS.NichesDB.renderNicheTemplate(applyToneToTemplate(tpl, s.context.tom), renderCtx)
          : FS.renderBusinessContext(applyToneToTemplate(tpl, s.context.tom), renderCtx);
      });

      FS.Store.saveState();
      renderEditor();
    }

    atInput.addEventListener('input', onIdentityTyping);
    empInput.addEventListener('input', onIdentityTyping);

    nicheSel.addEventListener('change', () => {
      switchNicheDatabase(nicheSel.value);
    });
  }

  function switchNicheDatabase(nicheId) {
    if (!FS.NichesDB) return;
    const s = FS.Store.getState();
    const niche = FS.NichesDB.getNiche(nicheId);
    s.activeNicheId = niche.id;

    // Preserva nome do atendente e nome da empresa; ajusta exemplo de lead para B2B ou B2C
    const preserved = {
      seu_nome: document.getElementById('scAtendenteInput').value.trim() || s.context.seu_nome || 'Rafael',
      sua_empresa: document.getElementById('scEmpresaInput').value.trim() || s.context.sua_empresa || 'Sua Empresa',
      nome_lead: niche.leadExample || (niche.isB2B ? 'Dr. Marcos Silva' : 'Maria Aparecida')
    };

    s.context = Object.assign({}, niche.context, preserved, {
      isB2B: Boolean(niche.isB2B),
      commType: niche.commType || (niche.isB2B ? 'B2B' : 'B2C')
    });

    // Mantém scripts criados pelo usuário ("Meus") e carrega o pacote completo do nicho escolhido
    const userCustomScripts = s.scripts.filter(sc => sc.category === 'custom');
    const nicheScripts = FS.NichesDB.buildScriptsForNiche(niche.id, preserved);
    s.scripts = [...nicheScripts, ...userCustomScripts];

    // Mantém na mesma etapa se existir no novo nicho
    const sameStage = s.scripts.find(sc => sc.id === s.activeScriptId);
    if (!sameStage) s.activeScriptId = s.scripts[0].id;

    syncContextInputsFromState();

    if (document.getElementById('chkAlsoAdaptMindmap').checked) {
      FS.Mindmap.adaptQuestionsToContext(s.context);
    }

    FS.Store.saveState();
    render();
    FS.Store.toast(`Tese carregada (${niche.commType}): ${niche.emoji} ${niche.label}`, 'success');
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
      const ctx = FS.Store.getState().context;
      const base = `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}.\n\nQueria conversar rapidinho sobre como podemos ajudar o seu {nicho} com {oferta} para alcançar {objetivo}.\n\nFaz sentido conversarmos 10 minutos essa semana?`;
      createScript({
        title: 'Novo Script Personalizado',
        category: 'custom',
        channel: 'WhatsApp',
        stageTag: 'Personalizado',
        baseBody: base,
        body: FS.renderBusinessContext(base, ctx)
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
      if (!sc) return;
      FS.Exporter.exportScriptsPdf([sc], FS.Store.getState().context, fillVariables, sc.title || 'Script');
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
      FS.Exporter.exportScriptsPdf(s.scripts, s.context, fillVariables, 'Playbook Completo de Scripts');
    });

    document.getElementById('scQuickDownloadAllPdfBtn').addEventListener('click', () => {
      const s = FS.Store.getState();
      FS.Exporter.exportScriptsPdf(s.scripts, s.context, fillVariables, 'Playbook Completo de Scripts');
    });

    document.getElementById('scExportAllDocBtn').addEventListener('click', () => {
      scDownloadMenu.hidden = true;
      const s = FS.Store.getState();
      FS.Exporter.exportScriptsDoc(s.scripts, s.context, fillVariables, 'Playbook Completo de Scripts');
    });

    document.getElementById('scExportAllTxtBtn').addEventListener('click', () => {
      scDownloadMenu.hidden = true;
      const s = FS.Store.getState();
      FS.Exporter.exportScriptsTxt(s.scripts, s.context, fillVariables, 'Playbook Completo de Scripts');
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
    document.getElementById('scBodyTextarea').hidden = mode !== 'edit';
    document.getElementById('scPreviewBox').hidden = mode !== 'preview';
    if (mode === 'preview') renderPreview();
  }

  function createScript(data) {
    const s = FS.Store.getState();
    const sc = {
      id: FS.Store.uid('sc'),
      title: data.title || 'Novo Script',
      category: data.category || 'custom',
      channel: data.channel || 'WhatsApp',
      stageTag: data.stageTag || 'Personalizado',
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

      if (document.getElementById('chkAlsoAdaptMindmap').checked) {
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
        if (document.getElementById('chkAlsoAdaptMindmap').checked) {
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
      if (document.getElementById('chkAlsoAdaptMindmap').checked) {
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

  function applyToneToTemplate(body, tom) {
    let text = body;
    if (tom === 'direto') {
      text = text
        .replace(/#saudação #primeiroNome, tudo bem\?/g, '#saudação #primeiroNome, direto ao ponto:')
        .replace(/Show, #primeiroNome! Obrigado por responder tão rápido\./g, 'Perfeito, #primeiroNome.')
        .replace(/tudo bem\? Passando sem cobrar nada, só pra compartilhar algo rápido que lembrei de você\./g, 'passando rápido com um dado direto pra você.')
        .replace(/quando tiver 2 minutinhos, me dá um "oi" aqui/gi, 'me responde com um "sim" aqui');
    } else if (tom === 'amigavel') {
      text = text
        .replace(/#saudação #primeiroNome, tudo bem\?/g, '#saudação #primeiroNome, tudo ótimo por aí? 😊')
        .replace(/Excelente, #primeiroNome!/g, 'Maravilha, #primeiroNome! 🙌')
        .replace(/Vou encerrar meu acompanhamento ativo por aqui/g, 'Vou dar uma pausa nas mensagens por aqui pra não te incomodar');
    } else if (tom === 'executivo') {
      text = text
        .replace(/👋|😄|🚀|👏|✅|🤝/g, '')
        .replace(/Oi #primeiroNome/g, '#saudação, #primeiroNome')
        .replace(/Fala #primeiroNome/g, '#saudação, #primeiroNome')
        .replace(/Show, #primeiroNome!/g, 'Excelente retorno, #primeiroNome.')
        .replace(/rapidinho/g, 'de forma objetiva')
        .replace(/textão/g, 'uma mensagem extensa')
        .replace(/bora remarcar/g, 'podemos reagendar');
    }
    return text.replace(/  +/g, ' ').trim();
  }

  function moldAllScriptsWithContext(ctx) {
    const s = FS.Store.getState();
    const niche = FS.NichesDB ? FS.NichesDB.getNiche(s.activeNicheId) : null;
    const fullCtx = buildFullNicheCtx(ctx, niche);
    s.scripts.forEach(sc => {
      const template = sc.baseBody || sc.body;
      const toned = applyToneToTemplate(template, ctx.tom);
      sc.body = FS.NichesDB
        ? FS.NichesDB.renderNicheTemplate(toned, fullCtx)
        : FS.renderBusinessContext(toned, fullCtx);
    });
  }

  function generateCustomScriptBody(speechText, ctx) {
    const channel = detectChannelFromSpeech(speechText);
    const s = FS.Store.getState();
    const niche = FS.NichesDB ? FS.NichesDB.getNiche(s.activeNicheId) : null;
    const isB2B = niche ? Boolean(niche.isB2B) : (ctx.isB2B !== false);
    const greeting = ctx.tom === 'executivo'
      ? `#saudação, #primeiroNome. Aqui é {seu_nome}, da {sua_empresa}.`
      : ctx.tom === 'direto'
        ? `#saudação #primeiroNome, {seu_nome} da {sua_empresa} aqui — vou ser bem direto:`
        : `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}! 👋`;

    const isMeeting = channel === 'Reunião';
    const raw = isB2B
      ? (isMeeting
        ? `[ROTEIRO B2B PERSONALIZADO — MOLDADO A PARTIR DA SUA FALA]

1️⃣ ABERTURA & CONEXÃO (EXECUTIVA):
"${greeting} Antes de te mostrar qualquer solução, quero entender exatamente como está hoje a operação do seu {nicho}."

2️⃣ DIAGNÓSTICO DA DOR:
"Tenho visto muitos sócios e gestores de {nicho_plural} travados por {dor_principal}. Hoje, o quanto isso está pesando no caixa ou no crescimento?"

3️⃣ CONSTRUÇÃO DO GAP & OFERTA:
"Nosso foco aqui na {sua_empresa} é implementar {oferta} para você alcançar {objetivo} com previsibilidade. Inclusive, {prova_social}."

4️⃣ FECHAMENTO / PRÓXIMO PASSO:
"Pelo que você me contou, faz sentido estruturarmos esse plano juntos ainda esta semana?"

---
📌 Referência da sua fala original:
"${speechText}"`
        : `${greeting}

Vi o cenário do seu {nicho} e quis falar contigo sobre um ponto estratégico: hoje muitos gestores de {nicho_plural} acabam sofrendo com {dor_principal}.

Aqui na {sua_empresa}, resolvemos isso com {oferta} — inclusive, {prova_social}.

Se eu te mostrar em 15 minutos como aplicar isso para o seu {nicho} alcançar {objetivo}, faz sentido fazermos uma call rápida nessa #periodo-dia ou amanhã?`)
      : (isMeeting
        ? `[ROTEIRO B2C PERSONALIZADO — LINGUAGEM HUMANA E DIRETA]

1️⃣ ACOLHIMENTO:
"${greeting} Que bom falar contigo! Quero ouvir sua situação com calma sobre {nicho} para te orientar sem complicação."

2️⃣ ENTENDENDO A DOR:
"Sei o quanto desgasta passar por {dor_principal}. Como isso tem impactado você e sua família no dia a dia?"

3️⃣ SOLUÇÃO CLARA SEM JURIDIQUÊS:
"Aqui na {sua_empresa} cuidamos de tudo com foco em {oferta} para buscar {objetivo}. Inclusive, {prova_social}."

4️⃣ PRÓXIMO PASSO SIMPLES:
"Já posso gerar o contrato digital aqui no seu WhatsApp para darmos andamento com prioridade?"

---
📌 Referência da sua fala original:
"${speechText}"`
        : `${greeting}

Vi seu contato buscando ajuda com {nicho}. Sei o quanto é desgastante enfrentar {dor_principal}.

Aqui na {sua_empresa} nós cuidamos de tudo de forma simples e 100% digital com {oferta} — inclusive, {prova_social}.

Me conta rapidinho (pode mandar áudio se preferir!) como está o seu caso hoje para já te orientarmos rumo a {objetivo}?`);

    const fullCtx = buildFullNicheCtx(ctx, niche);
    return FS.NichesDB ? FS.NichesDB.renderNicheTemplate(raw, fullCtx) : FS.renderBusinessContext(raw, fullCtx);
  }

  function applyQuickTransform(action) {
    const sc = FS.Store.getActiveScript();
    if (!sc) return;
    const s = FS.Store.getState();
    const ctx = s.context;
    const niche = FS.NichesDB ? FS.NichesDB.getNiche(s.activeNicheId) : null;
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
        sc.body = renderTpl(applyToneToTemplate(sc.baseBody || sc.body, extracted.tom), extracted);
      } else {
        sc.body = renderTpl(applyToneToTemplate(sc.baseBody || sc.body, ctx.tom), ctx);
      }
      FS.Store.saveState();
      renderEditor();
      FS.Store.toast('Script atual moldado!', 'success');
      return;
    }

    if (action === 'shorten') {
      const lines = sc.body.split('\n').map(l => l.trim()).filter(Boolean);
      const compact = lines.slice(0, Math.max(2, Math.ceil(lines.length * 0.6))).join('\n\n');
      sc.body = compact;
      FS.Store.saveState();
      renderEditor();
      FS.Store.toast('Script encurtado para leitura rápida!');
      return;
    }

    if (action === 'consultive') {
      if (!sc.body.includes('diagnóstico') && !sc.body.includes('entender melhor')) {
        const isB2B = niche ? Boolean(niche.isB2B) : true;
        const addendum = isB2B
          ? `\n\nAntes de te passar qualquer proposta fechada, quero entender o cenário atual do seu {nicho}: hoje o que mais trava vocês de alcançar {objetivo}?`
          : `\n\nAntes de qualquer passo, quero entender melhor a sua situação sobre {nicho} para te orientar com segurança: o que mais está te preocupando hoje?`;
        sc.body = sc.body.trim() + renderTpl(addendum, ctx);
      }
      FS.Store.saveState();
      renderEditor();
      FS.Store.toast('Pergunta consultiva adicionada!');
      return;
    }

    if (action === 'audio') {
      const clean = sc.body
        .replace(/\[ROTEIRO[^\]]*\]\n*/g, '')
        .replace(/👋|✅|😄|🚀|👏|⭐|1️⃣|2️⃣|3️⃣/g, '')
        .replace(/\n+/g, ' ... ');
      sc.body = `[ROTEIRO DE ÁUDIO NATURAL — FALE COM CALMA E SORRISO NA VOZ]\n\n"${clean.trim()}"\n\n(Pausa de 1 segundo no final — não pareça robótico!)`;
      sc.channel = 'Áudio Wpp';
      FS.Store.saveState();
      render();
      FS.Store.toast('Adaptado para roteiro de áudio!');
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
      const prompt = `Você é um especialista sênior em vendas consultivas, SDR e SPIN Selling.
Reescreva o script abaixo em português do Brasil, moldando-o completamente para o contexto falado pelo usuário.
Mantenha a estrutura clara, persuasiva e natural para o canal "${sc.channel}" na etapa "${sc.stageTag}".
Use APENAS as tags oficiais quando precisar referenciar dados dinâmicos do contato: #nome, #primeiroNome, #numero, #periodo-dia, #saudação, #mencionar-todos.

O que o usuário falou sobre o negócio/objetivo:
"""${speech || JSON.stringify(s.context)}"""

Script base atual ("${sc.title}"):
"""${sc.body}"""

Retorne APENAS o texto final do script reescrito, sem explicações extras.`;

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

      sc.body = generated.trim();
      FS.Store.saveState();
      renderEditor();
      FS.Store.toast('Script reescrito com Gemini IA! ✨', 'success');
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
  function fillVariables(template, ctx, highlightHtml = false) {
    // 1. Resolve qualquer marcador interno de negócio ({seu_nome}, {nicho}, etc.) preservando as tags #...
    const niche = FS.NichesDB ? FS.NichesDB.getNiche(FS.Store.getState().activeNicheId) : null;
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
    const fullName = (ctx && ctx.nome_lead) ? ctx.nome_lead : (niche && niche.leadExample ? niche.leadExample : 'Dr. Marcos Silva');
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
      nicheEl.value = resolvedNiche ? resolvedNiche.id : s.activeNicheId;
    }
    renderNicheCommBar();

    document.getElementById('molderSpeechInput').value = s.speechText || '';
    document.getElementById('ctxSeuNome').value = c.seu_nome || '';
    document.getElementById('ctxSuaEmpresa').value = c.sua_empresa || '';
    document.getElementById('ctxNomeLead').value = c.nome_lead || '';
    document.getElementById('ctxTom').value = c.tom || 'consultivo';
    document.getElementById('ctxNicho').value = c.nicho || '';
    document.getElementById('ctxOferta').value = c.oferta || '';
    document.getElementById('ctxDor').value = c.dor_principal || '';
    document.getElementById('ctxObjetivo').value = c.objetivo || '';
    document.getElementById('ctxProvaSocial').value = c.prova_social || '';
  }

  function readContextInputs() {
    const nicho = document.getElementById('ctxNicho').value.trim() || 'negócio';
    return {
      seu_nome: document.getElementById('ctxSeuNome').value.trim(),
      sua_empresa: document.getElementById('ctxSuaEmpresa').value.trim(),
      nome_lead: document.getElementById('ctxNomeLead').value.trim(),
      tom: document.getElementById('ctxTom').value,
      nicho,
      nicho_plural: nicho.endsWith('s') ? nicho : nicho + 's',
      oferta: document.getElementById('ctxOferta').value.trim(),
      dor_principal: document.getElementById('ctxDor').value.trim(),
      objetivo: document.getElementById('ctxObjetivo').value.trim(),
      prova_social: document.getElementById('ctxProvaSocial').value.trim()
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

    const filtered = s.scripts.filter(sc => {
      if (filterCat !== 'all' && sc.category !== filterCat) return false;
      if (searchQuery) {
        const hay = `${sc.title} ${sc.stageTag} ${sc.channel} ${sc.body}`.toLowerCase();
        if (!hay.includes(searchQuery)) return false;
      }
      return true;
    });

    if (!filtered.length) {
      listEl.innerHTML = `<div style="padding:16px;text-align:center;color:var(--text-muted);font-size:12px;">Nenhum script encontrado.</div>`;
      return;
    }

    filtered.forEach(sc => {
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
      });
      listEl.appendChild(div);
    });
  }

  function renderEditor() {
    const sc = FS.Store.getActiveScript();
    if (!sc) return;
    document.getElementById('scTitleInput').value = sc.title || '';
    document.getElementById('scCategorySelect').value = sc.category || 'custom';
    document.getElementById('scChannelSelect').value = sc.channel || 'WhatsApp';
    document.getElementById('scStageTagInput').value = sc.stageTag || '';
    document.getElementById('scBodyTextarea').value = sc.body || '';
    updateStats();
    renderPreview();
  }

  function renderPreview() {
    const sc = FS.Store.getActiveScript();
    if (!sc) return;
    const html = fillVariables(sc.body, FS.Store.getState().context, true);
    document.getElementById('scPreviewBox').innerHTML = html;
  }

  function updateStats() {
    const sc = FS.Store.getActiveScript();
    if (!sc) return;
    const filled = fillVariables(sc.body, FS.Store.getState().context, false);
    const words = filled.trim() ? filled.trim().split(/\s+/).length : 0;
    const secs = Math.max(1, Math.round(words / 2.4));
    document.getElementById('scStats').textContent = `${words} palavras • ~${secs}s de fala`;
  }

  function selectScript(scriptId) {
    const s = FS.Store.getState();
    const exists = s.scripts.find(sc => sc.id === scriptId);
    if (!exists) return;
    s.activeScriptId = scriptId;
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

  FS.Scripts = { init, render, selectScript, syncContextInputsFromState };
})(window.FluxoStudio);
