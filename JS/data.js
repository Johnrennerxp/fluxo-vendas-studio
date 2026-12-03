/* ==========================================================================
   FluxoVendas Studio — Dados Iniciais (Fiéis às Imagens Enviadas)
   ========================================================================== */
window.FluxoStudio = window.FluxoStudio || {};

window.FluxoStudio.NODE_COLORS = [
  { name: 'Vermelho Lead', bg: '#a50c32', border: '#e11d48' },
  { name: 'Terracota', bg: '#7a413e', border: '#b86b66' },
  { name: 'Oliva', bg: '#685a3a', border: '#a38d5b' },
  { name: 'Laranja Decisão', bg: '#c85a00', border: '#f97316' },
  { name: 'Marrom Conexão', bg: '#4f2200', border: '#ea580c' },
  { name: 'Cinza Experiência', bg: '#262f3b', border: '#94a3b8' },
  { name: 'Roxo Reunião', bg: '#260a3c', border: '#7e3af2' },
  { name: 'Verde Realizada', bg: '#072e22', border: '#10b981' },
  { name: 'Azul Fechado', bg: '#072a4a', border: '#0ea5e9' },
  { name: 'Azul Follow', bg: '#0062ad', border: '#38bdf8' },
  { name: 'Azul Marinho', bg: '#07233f', border: '#2563eb' },
  { name: 'Esmeralda Cadência', bg: '#0a7a6e', border: '#2dd4bf' },
  { name: 'Vinho Perigo', bg: '#4a0c1f', border: '#f43f5e' },
  { name: 'Verde Escuro', bg: '#07211d', border: '#14b8a6' },
  { name: 'Ouro Escuro', bg: '#2d2418', border: '#8a6f44' }
];

window.FluxoStudio.BRANCH_COLORS = [
  '#f43f5e', '#d946ef', '#3b82f6', '#14b8a6', '#a855f7', '#f97316', '#eab308', '#22c55e', '#06b6d4'
];

window.FluxoStudio.PRESETS = {
  advocacia: {
    label: 'Advocacia (Original)',
    speech: 'Eu ajudo escritórios de advocacia a terem um processo estruturado e previsível de entrada de clientes pelo digital. Meu público são advogados e sócios que hoje dependem só de indicação e querem fechar mais contratos todos os meses com previsibilidade. Meu nome é Rafael da Acelera Jurídico. Quero um tom consultivo e de autoridade.',
    context: {
      seu_nome: 'Rafael',
      sua_empresa: 'Acelera Jurídico',
      nome_lead: 'Dr. Marcos',
      nicho: 'escritório de advocacia',
      nicho_plural: 'escritórios de advocacia',
      cliente_termo: 'advogado',
      oferta: 'processo estruturado e previsível de entrada de clientes pelo digital',
      dor_principal: 'depender apenas de indicações e ficar sem previsibilidade de caixa',
      objetivo: 'fechar 10 novos contratos qualificados por semana com previsibilidade',
      prova_social: 'ajudamos escritórios parceiros a saírem da dependência de indicação e triplicarem reuniões qualificadas em 60 dias',
      tom: 'consultivo'
    }
  },
  clinica: {
    label: 'Clínica / Saúde',
    speech: 'Vendo estruturação de marketing e comercial para clínicas odontológicas e médicas. O público são donos de clínicas que sofrem com agenda vazia ou leads desqualificados no WhatsApp e querem lotar a agenda com procedimentos de alto ticket como implantes e estética. Meu nome é Camila da Scale Med. Tom consultivo.',
    context: {
      seu_nome: 'Camila',
      sua_empresa: 'Scale Med',
      nome_lead: 'Dra. Juliana',
      nicho: 'clínica odontológica',
      nicho_plural: 'clínicas odontológicas',
      cliente_termo: 'dono de clínica',
      oferta: 'sistema de captação e comercial para lotar a agenda com pacientes de alto ticket',
      dor_principal: 'ter agenda oscilando e receber leads curiosos que só perguntam preço no WhatsApp',
      objetivo: 'encher a agenda com avaliações qualificadas e aumentar o faturamento mensal com previsibilidade',
      prova_social: 'clínicas parceiras aumentaram em 2,8x o comparecimento de pacientes particulares em menos de 45 dias',
      tom: 'consultivo'
    }
  },
  imobiliaria: {
    label: 'Imobiliária / Corretores',
    speech: 'Ajudo imobiliárias e incorporadoras a gerarem leads qualificados e acelerarem o fechamento de imóveis de médio e alto padrão. O problema deles é gastar em portais e receber curiosos sem perfil de compra. Meu nome é Lucas da Venda Imob. Quero tom direto e objetivo.',
    context: {
      seu_nome: 'Lucas',
      sua_empresa: 'Venda Imob',
      nome_lead: 'Eduardo',
      nicho: 'imobiliária',
      nicho_plural: 'imobiliárias',
      cliente_termo: 'gestor imobiliário',
      oferta: 'máquina de aquisição e qualificação SDR para vendas de imóveis de médio e alto padrão',
      dor_principal: 'investir em portais e perder tempo dos corretores com leads sem perfil financeiro',
      objetivo: 'gerar visitas qualificadas toda semana e previsibilidade de VGV mensal',
      prova_social: 'reduzimos em 42% o ciclo de venda e dobramos as visitas qualificadas de imobiliárias parceiras',
      tom: 'direto'
    }
  },
  b2b: {
    label: 'Agência / Consultoria B2B',
    speech: 'Ofereço consultoria de máquina de vendas B2B e estruturação de SDR para empresas de serviços e agências que dependem do dono para vender e querem escalar faturamento com um processo comercial previsível. Meu nome é André da Growth B2B. Tom executivo.',
    context: {
      seu_nome: 'André',
      sua_empresa: 'Growth B2B',
      nome_lead: 'Fernando',
      nicho: 'empresa B2B',
      nicho_plural: 'empresas B2B',
      cliente_termo: 'empresário',
      oferta: 'estruturação de máquina comercial B2B com SDR, cadências e playbook de fechamento',
      dor_principal: 'ter as vendas 100% centralizadas no sócio e sem cadência de follow-up estruturada',
      objetivo: 'escalar a receita recorrente com um time comercial previsível e independente',
      prova_social: 'empresas B2B que aplicaram nosso playbook aumentaram a taxa de conversão de reuniões em 38%',
      tom: 'executivo'
    }
  }
};

window.FluxoStudio.renderBusinessContext = function (template, ctx) {
  let out = String(template || '');
  const c = ctx || {};
  const map = {
    '{nome_lead}': '#primeiroNome',
    '{seu_nome}': c.seu_nome || 'Seu Nome',
    '{sua_empresa}': c.sua_empresa || 'Sua Empresa',
    '{nicho}': c.nicho || 'negócio',
    '{nicho_plural}': c.nicho_plural || ((c.nicho || 'negócio') + 's'),
    '{oferta}': c.oferta || 'nossa solução',
    '{dor_principal}': c.dor_principal || 'falta de previsibilidade',
    '{objetivo}': c.objetivo || 'crescer com previsibilidade',
    '{prova_social}': c.prova_social || 'geramos resultados comprovados para clientes do setor'
  };
  Object.keys(map).forEach(k => {
    out = out.split(k).join(map[k]);
  });
  return out;
};

window.FluxoStudio.createDefaultData = function () {
  const defaultContext = JSON.parse(JSON.stringify(window.FluxoStudio.PRESETS.advocacia.context));

  // =========================================================================
  // 1. FLUXOGRAMA SDR (Fiel às Imagens 1 e 2)
  // =========================================================================
  const sdrFlowchart = {
    id: 'fc-sdr-main',
    name: 'Fluxograma SDR',
    nodes: [
      // TOPO — Fechamento & Follow de Fechamento (Imagem 1)
      { id: 'n-ff-d8', shape: 'parallelogram', x: 90, y: 110, w: 120, h: 52, title: 'Break Final', topBadge: 'DIA 8', bottomSub: 'Mensagem', bg: '#07233f', border: '#2563eb', scriptId: 'sc-ff-d8' },
      { id: 'n-ff-d6', shape: 'parallelogram', x: 235, y: 110, w: 120, h: 52, title: 'Pré Break', topBadge: 'DIA 6', bottomSub: 'Mensagem', bg: '#07233f', border: '#2563eb', scriptId: 'sc-ff-d6' },
      { id: 'n-ff-d4', shape: 'parallelogram', x: 380, y: 110, w: 125, h: 52, title: 'Quebra de Silêncio 2.0', topBadge: 'DIA 4', bottomSub: 'Recado por Vídeo', bg: '#07233f', border: '#2563eb', scriptId: 'sc-ff-d4' },
      { id: 'n-ff-d2', shape: 'parallelogram', x: 530, y: 110, w: 125, h: 52, title: 'Prova Social Nutrição', topBadge: 'DIA 2', bottomSub: 'Documento case', bg: '#07233f', border: '#2563eb', scriptId: 'sc-ff-d2' },
      { id: 'n-ff-d1', shape: 'parallelogram', x: 680, y: 110, w: 125, h: 52, title: 'Quebra de Silêncio 1.0', topBadge: 'DIA 1', bottomSub: 'Recado por Áudio', bg: '#07233f', border: '#2563eb', scriptId: 'sc-ff-d1' },
      { id: 'n-ff-d0', shape: 'parallelogram', x: 830, y: 110, w: 125, h: 52, title: 'Reforço de Proposta', topBadge: 'Dia 0', bottomSub: 'Mensagem Wpp', bg: '#07233f', border: '#2563eb', scriptId: 'sc-ff-d0' },
      { id: 'n-follow-fechamento', shape: 'parallelogram', x: 995, y: 108, w: 175, h: 56, title: 'Follow de Fechamento', bg: '#0062ad', border: '#38bdf8', scriptId: 'sc-ff-d0' },
      { id: 'n-negocio-fechado', shape: 'pill', x: 1275, y: 102, w: 165, h: 68, title: 'NEGÓCIO FECHADO', topIcon: '♟️', topBadge: 'CHECK MATE', bg: '#072a4a', border: '#0ea5e9', scriptId: 'sc-fechamento' },

      // REUNIÃO REALIZADA (Imagem 1)
      { id: 'n-reuniao-realizada', shape: 'pill', x: 1280, y: 278, w: 155, h: 64, title: 'Reunião Realizada', topBadge: '2ª MISSÃO CUMPRIDA', bottomIcon: '🎯', bg: '#072e22', border: '#10b981', scriptId: 'sc-at-apresentacao' },

      // REUNIÃO MARCADA + FLUXO DE REMARCAÇÃO (Imagens 1 e 2)
      { id: 'n-reuniao-marcada', shape: 'rect', x: 1280, y: 492, w: 155, h: 66, title: 'Reunião Marcada', topBadge: '1ª MISSÃO CUMPRIDA', bottomIcon: '🎯', bg: '#260a3c', border: '#7e3af2', scriptId: 'sc-noshow' },
      { id: 'n-fluxo-remarcacao', shape: 'pill', x: 1560, y: 494, w: 145, h: 62, title: 'Fluxo de Remarcação', bg: '#2c0748', border: '#9333ea', scriptId: 'sc-rem-d1' },
      { id: 'n-rem-d1', shape: 'parallelogram', x: 1745, y: 498, w: 122, h: 52, title: 'JUSTIFICATIVA', topBadge: 'DIA 1', bottomSub: 'Ligação / Mensagem Wpp', bg: '#260a3c', border: '#7e3af2', scriptId: 'sc-rem-d1' },
      { id: 'n-rem-d2', shape: 'parallelogram', x: 1888, y: 498, w: 128, h: 52, title: 'REAGENDAMENTO', topBadge: 'DIA 2', bottomSub: 'Ligação / Recado vídeo', bg: '#260a3c', border: '#7e3af2', scriptId: 'sc-rem-d2' },
      { id: 'n-rem-d3', shape: 'parallelogram', x: 2036, y: 498, w: 118, h: 52, title: 'NUTRIÇÃO', topBadge: 'DIA 3', bottomSub: 'Ligação / Áudio Wpp', bg: '#260a3c', border: '#7e3af2', scriptId: 'sc-rem-d3' },
      { id: 'n-rem-d5', shape: 'parallelogram', x: 2174, y: 498, w: 118, h: 52, title: 'PRÉ BREAK', topBadge: 'DIA 5', bottomSub: 'Mensagem WhatsApp', bg: '#260a3c', border: '#7e3af2', scriptId: 'sc-rem-d5' },
      { id: 'n-rem-d7', shape: 'parallelogram', x: 2312, y: 498, w: 118, h: 52, title: 'BREAK FINAL', topBadge: 'DIA 7', bottomSub: 'Mensagem WhatsApp', bg: '#260a3c', border: '#7e3af2', scriptId: 'sc-rem-d7' },

      // ENTRADA DE LEADS (Imagem 2)
      { id: 'n-lead-novo', shape: 'rect', x: 195, y: 865, w: 145, h: 62, title: 'Lead Novo', bg: '#a50c32', border: '#e11d48', scriptId: 'sc-primeiro-contato' },
      { id: 'n-primeiro-contato', shape: 'pill', x: 420, y: 865, w: 165, h: 64, title: 'Primeiro Contato Automatizado', topIcon: '🧠', bg: '#7a413e', border: '#b86b66', scriptId: 'sc-primeiro-contato' },
      { id: 'n-contato-efetivo', shape: 'pill', x: 675, y: 865, w: 155, h: 64, title: 'Contato Efetivo', bg: '#685a3a', border: '#a38d5b', scriptId: 'sc-gerar-conexao' },

      // CAMINHO SIM — GERAR CONEXÃO & EXPERIÊNCIA DE COMPRA (Imagem 2)
      { id: 'n-dec-sim', shape: 'diamond', x: 718, y: 696, w: 68, h: 68, title: 'Sim', bg: '#c85a00', border: '#f97316' },
      { id: 'n-gerar-conexao', shape: 'rect', x: 895, y: 698, w: 155, h: 64, title: 'GERAR CONEXÃO', bg: '#4f2200', border: '#ea580c', scriptId: 'sc-gerar-conexao' },
      { id: 'n-exp-1', shape: 'parallelogram', x: 1110, y: 702, w: 128, h: 56, title: 'Abordagem Consultiva', bg: '#262f3b', border: '#94a3b8', scriptId: 'sc-abordagem-consultiva' },
      { id: 'n-exp-2', shape: 'parallelogram', x: 1256, y: 702, w: 132, h: 56, title: 'Qualificação Perfil de compra', bg: '#262f3b', border: '#94a3b8', scriptId: 'sc-qualificacao' },
      { id: 'n-exp-3', shape: 'parallelogram', x: 1406, y: 702, w: 125, h: 56, title: 'Oferta Proposta', bg: '#262f3b', border: '#94a3b8', scriptId: 'sc-oferta-convite' },
      { id: 'n-exp-4', shape: 'parallelogram', x: 1550, y: 702, w: 130, h: 56, title: 'Autoridade Compromisso', bg: '#262f3b', border: '#94a3b8', scriptId: 'sc-autoridade-compromisso' },

      // CAMINHO NÃO — CADÊNCIA FOLLOW UP (ZONA DE PERIGO) (Imagem 2)
      { id: 'n-dec-nao', shape: 'diamond', x: 718, y: 1038, w: 68, h: 68, title: 'Não', bg: '#4a0c1f', border: '#f43f5e' },
      { id: 'n-cadencia-fu', shape: 'rect', x: 895, y: 1040, w: 155, h: 64, title: 'Cadência Follow Up', dangerTag: 'ZONA DE PERIGO', bg: '#07211d', border: '#14b8a6', scriptId: 'sc-fu-d1' },
      { id: 'n-fu-d1', shape: 'parallelogram', x: 1110, y: 1045, w: 125, h: 54, title: 'Contato Imediato', topBadge: 'DIA 1', bg: '#0a7a6e', border: '#2dd4bf', scriptId: 'sc-fu-d1' },
      { id: 'n-fu-d2', shape: 'parallelogram', x: 1255, y: 1045, w: 130, h: 54, title: 'Nutrição Reaquecimento', topBadge: 'DIA 2', bg: '#0a7a6e', border: '#2dd4bf', scriptId: 'sc-fu-d2' },
      { id: 'n-fu-d3', shape: 'parallelogram', x: 1405, y: 1045, w: 130, h: 54, title: 'Chamada pra decisão', topBadge: 'DIA 3', bg: '#0a7a6e', border: '#2dd4bf', scriptId: 'sc-fu-d3' },
      { id: 'n-fu-d5', shape: 'parallelogram', x: 1555, y: 1045, w: 122, h: 54, title: 'Pré Break', topBadge: 'DIA 5', bg: '#0a7a6e', border: '#2dd4bf', scriptId: 'sc-fu-d5' },
      { id: 'n-fu-d7', shape: 'parallelogram', x: 1697, y: 1045, w: 122, h: 54, title: 'Break Final', topBadge: 'DIA 7', bg: '#0a7a6e', border: '#2dd4bf', scriptId: 'sc-fu-d7' },

      // FOLLOW INFINITO + NOTA ESTRATÉGICA (Imagem 2)
      { id: 'n-follow-infinito', shape: 'pill', x: 1965, y: 865, w: 150, h: 66, title: 'FOLLOW INFINITO', bg: '#2d2418', border: '#8a6f44', scriptId: 'sc-follow-infinito' },
      {
        id: 'n-nota-infinito',
        shape: 'note',
        x: 2165,
        y: 765,
        w: 295,
        h: 270,
        title: 'Leads Frios: Mensagem de WhatsApp + 1x disparo por mês (novidades, cases).\n\nLeads Perdidos por preço/prazo: reativar em campanhas sazonais (ex: Black Friday, feiras, lançamentos).\n\nLeads Interessados mas sem Timing: criar tag "Futuro" e automatizar lembrete SDR para retornar no prazo combinado.',
        bg: '#1c2430',
        border: '#8a6f44',
        scriptId: 'sc-follow-infinito'
      }
    ],
    edges: [
      // Entrada
      { id: 'e-1', from: 'n-lead-novo', to: 'n-primeiro-contato', label: '', dashed: true },
      { id: 'e-2', from: 'n-primeiro-contato', to: 'n-contato-efetivo', label: '', dashed: true },
      { id: 'e-3', from: 'n-contato-efetivo', to: 'n-dec-sim', label: '', dashed: true },
      { id: 'e-4', from: 'n-contato-efetivo', to: 'n-dec-nao', label: '', dashed: true },

      // Sim -> Experiência de compra
      { id: 'e-5', from: 'n-dec-sim', to: 'n-gerar-conexao', label: '', dashed: true },
      { id: 'e-6', from: 'n-gerar-conexao', to: 'n-exp-1', label: '', dashed: true },
      { id: 'e-7', from: 'n-exp-1', to: 'n-exp-2', label: '', dashed: true },
      { id: 'e-8', from: 'n-exp-2', to: 'n-exp-3', label: '', dashed: true },
      { id: 'e-9', from: 'n-exp-3', to: 'n-exp-4', label: '', dashed: true },

      // Qualificado vs Desqualificado
      { id: 'e-10', from: 'n-exp-2', to: 'n-reuniao-marcada', label: 'Lead qualificado', dashed: true },
      { id: 'e-11', from: 'n-exp-4', to: 'n-follow-infinito', label: 'Lead desqualificado', dashed: true, routing: 'elbow-right' },

      // Reunião Marcada -> Realizada / Remarcação
      { id: 'e-12', from: 'n-reuniao-marcada', to: 'n-reuniao-realizada', label: 'SIM | Cadência de No-Show', dashed: true },
      { id: 'e-13', from: 'n-reuniao-marcada', to: 'n-fluxo-remarcacao', label: 'Não', dashed: true },
      { id: 'e-14', from: 'n-fluxo-remarcacao', to: 'n-rem-d1', label: '', dashed: true },
      { id: 'e-15', from: 'n-rem-d1', to: 'n-rem-d2', label: '', dashed: true },
      { id: 'e-16', from: 'n-rem-d2', to: 'n-rem-d3', label: '', dashed: true },
      { id: 'e-17', from: 'n-rem-d3', to: 'n-rem-d5', label: '', dashed: true },
      { id: 'e-18', from: 'n-rem-d5', to: 'n-rem-d7', label: '', dashed: true },

      // Realizada -> Negócio Fechado -> Follow de Fechamento
      { id: 'e-19', from: 'n-reuniao-realizada', to: 'n-negocio-fechado', label: '', dashed: true },
      { id: 'e-20', from: 'n-negocio-fechado', to: 'n-follow-fechamento', label: 'NÃO', dashed: true },
      { id: 'e-21', from: 'n-follow-fechamento', to: 'n-ff-d0', label: '', dashed: true },
      { id: 'e-22', from: 'n-ff-d0', to: 'n-ff-d1', label: '', dashed: true },
      { id: 'e-23', from: 'n-ff-d1', to: 'n-ff-d2', label: '', dashed: true },
      { id: 'e-24', from: 'n-ff-d2', to: 'n-ff-d4', label: '', dashed: true },
      { id: 'e-25', from: 'n-ff-d4', to: 'n-ff-d6', label: '', dashed: true },
      { id: 'e-26', from: 'n-ff-d6', to: 'n-ff-d8', label: '', dashed: true },

      // Loop longo do Break Final (Dia 8) contornando pela esquerda/baixo até Follow Infinito
      { id: 'e-27', from: 'n-ff-d8', to: 'n-follow-infinito', label: '', dashed: true, routing: 'outer-loop' },

      // Não -> Cadência Follow Up -> Follow Infinito
      { id: 'e-28', from: 'n-dec-nao', to: 'n-cadencia-fu', label: '', dashed: true },
      { id: 'e-29', from: 'n-cadencia-fu', to: 'n-fu-d1', label: '', dashed: true },
      { id: 'e-30', from: 'n-fu-d1', to: 'n-fu-d2', label: '', dashed: true },
      { id: 'e-31', from: 'n-fu-d2', to: 'n-fu-d3', label: '', dashed: true },
      { id: 'e-32', from: 'n-fu-d3', to: 'n-fu-d5', label: '', dashed: true },
      { id: 'e-33', from: 'n-fu-d5', to: 'n-fu-d7', label: '', dashed: true },
      { id: 'e-34', from: 'n-fu-d7', to: 'n-follow-infinito', label: '', dashed: true, routing: 'elbow-right' }
    ],
    annotations: [
      {
        id: 'ann-exp',
        x: 1110,
        y: 775,
        w: 570,
        style: 'split',
        leftText: 'EXPERIÊNCIA DE COMPRA',
        rightText: 'O raso não me serve mais'
      },
      {
        id: 'ann-vend',
        x: 1110,
        y: 1116,
        w: 710,
        style: 'center',
        leftText: 'VENDEDOR INTERESSANTE  ×  VENDEDOR INTERESSEIRO',
        rightText: ''
      }
    ]
  };

  // =========================================================================
  // 2. MAPA MENTAL — Fluxo de Atendimento / Apresentação de Impacto (Imagens 3, 4 e 5)
  // =========================================================================
  const atendimentoMindmap = {
    id: 'mm-atendimento',
    name: 'Fluxo de Atendimento — Apresentação de Impacto',
    root: {
      id: 'mm-root',
      text: 'Apresentação de Impacto',
      color: '#60a5fa',
      collapsed: false,
      children: [
        {
          id: 'mm-pre',
          text: 'Pré Apresentação',
          color: '#f43f5e',
          collapsed: false,
          scriptId: 'sc-at-pre',
          children: [
            { id: 'mm-pre-1', text: 'Mentalidade/Mindset', children: [] },
            { id: 'mm-pre-2', text: 'Confiança', children: [] },
            { id: 'mm-pre-3', text: 'Espaço de Qualidade', children: [] },
            {
              id: 'mm-pre-4',
              text: 'Estudo Prévio',
              children: [
                { id: 'mm-pre-4-1', text: 'Abrir Documento domínio de teses', children: [] }
              ]
            },
            { id: 'mm-pre-5', text: 'Apresentação Pessoal & Cenário', children: [] },
            { id: 'mm-pre-6', text: 'Treino Oratória', children: [] }
          ]
        },
        {
          id: 'mm-intro',
          text: 'Introdução / Quebra Gelo',
          color: '#d946ef',
          collapsed: false,
          scriptId: 'sc-at-quebragelo',
          children: [
            { id: 'mm-intro-1', text: 'Quebrar Gelo', children: [] },
            { id: 'mm-intro-2', text: 'Rapport', children: [] },
            { id: 'mm-intro-3', text: 'Ponto em Comum', children: [] },
            { id: 'mm-intro-4', text: 'Perguntas de conexão', children: [] },
            { id: 'mm-intro-5', text: 'Marketing Pessoal', children: [] },
            { id: 'mm-intro-6', text: 'Transição, micropacto', children: [] }
          ]
        },
        {
          id: 'mm-quest',
          text: 'Questionário',
          color: '#3b82f6',
          collapsed: false,
          scriptId: 'sc-at-spin',
          children: [
            {
              id: 'mm-spin',
              text: 'Spin Selling',
              collapsed: false,
              scriptId: 'sc-at-spin',
              children: [
                {
                  id: 'mm-sit',
                  text: 'Situação',
                  collapsed: false,
                  scriptId: 'sc-at-spin',
                  children: [
                    { id: 'mm-sit-1', text: 'Me explica hoje quanto tempo advogando e como funciona a estrutura do teu escritório?', adaptable: 'sit_tempo', children: [] },
                    { id: 'mm-sit-2', text: 'Quais áreas do direito você atua, ou é sua especialidade?', adaptable: 'sit_area', children: [] },
                    { id: 'mm-sit-3', text: '"Hoje, me explica como funciona sua entrada de clientes — você depende mais de indicação ou tem algo previsível?"', children: [] },
                    { id: 'mm-sit-4', text: 'Hoje você tem previsibilidade de quantos clientes entram por mês ou é mais variável?', children: [] },
                    { id: 'mm-sit-5', text: '"Quantos clientes novos você fecha por mês, em média?"', children: [] },
                    { id: 'mm-sit-6', text: '"Hoje você sente que está mais estruturado pra crescer ou ainda organizando a casa?"', children: [] },
                    { id: 'mm-sit-7', text: 'Qual é hoje o teu principal objetivo para esse ano?', highlight: true, children: [] }
                  ]
                },
                {
                  id: 'mm-mod',
                  text: 'Modelo de Negócio',
                  collapsed: true,
                  children: [
                    { id: 'mm-mod-1', text: 'Qual o ticket médio dos contratos hoje?', children: [] },
                    { id: 'mm-mod-2', text: 'Como funciona a equipe e capacidade de atendimento?', children: [] },
                    { id: 'mm-mod-3', text: 'Quais canais já trazem clientes atualmente?', children: [] }
                  ]
                },
                {
                  id: 'mm-prob',
                  text: 'Problema',
                  collapsed: false,
                  scriptId: 'sc-at-spin-prob',
                  children: [
                    {
                      id: 'mm-prob-mkt',
                      text: 'Marketing (Pergunta Base)\nJá chegou a investir em marketing ou tentou estruturar algo nesse sentido?',
                      collapsed: false,
                      children: [
                        {
                          id: 'mm-prob-sim',
                          text: 'Sim',
                          collapsed: false,
                          children: [
                            { id: 'mm-prob-sim-1', text: 'APROFUNDAMENTO (não para na superfície)\nE quanto você chegou a investir mais ou menos?\nE o que de fato voltou disso?', highlight: true, children: [] },
                            { id: 'mm-prob-sim-2', text: 'FRUSTRAÇÃO (aqui começa a dor)\nE por que você acha que não funcionou como deveria?', highlight: true, children: [] },
                            { id: 'mm-prob-sim-3', text: 'IMPACTO REAL\nIsso chegou a impactar teu faturamento ou mais tua confiança em investir nisso de novo?', children: [] },
                            { id: 'mm-prob-sim-4', text: 'Pergunta MATADORA\nHoje, quanto você acredita que está deixando de faturar por não ter um processo previsível de entrada de clientes?', highlight: true, children: [] }
                          ]
                        },
                        {
                          id: 'mm-prob-nao',
                          text: 'Não',
                          collapsed: false,
                          children: [
                            { id: 'mm-prob-nao-1', text: 'CONSCIÊNCIA (abre a mente)\nHoje a maior parte dos escritórios que estão crescendo já têm um processo previsível de entrada de clientes pelo digital...\nvocê já chegou a olhar isso mais a fundo ou ainda não?', adaptable: 'consciencia', children: [] },
                            { id: 'mm-prob-nao-2', text: 'OPORTUNIDADE (ativa desejo)\nSe você tivesse hoje um fluxo constante de pessoas te chamando no WhatsApp com interesse no teu serviço...\nisso mudaria o quê na tua operação hoje?', children: [] },
                            { id: 'mm-prob-nao-3', text: 'CONSEQUÊNCIA (aqui entra dor)\nE isso hoje te limita mais no crescimento do escritório...\nou já impacta teu faturamento também?', adaptable: 'consequencia', children: [] },
                            { id: 'mm-prob-nao-4', text: 'PERGUNTA MATADORA (adaptação perfeita)\n• Como ele não investiu, você troca a lógica\nHoje, quanto você acredita que está deixando de crescer por ainda não ter um processo estruturado de entrada de clientes?', highlight: true, children: [] }
                          ]
                        }
                      ]
                    },
                    {
                      id: 'mm-prob-vendas',
                      text: 'Vendas (Pergunta Base)\nDesde o primeiro contato até o fechamento, está mais centralizado em você ou já tem alguém responsável por isso?',
                      collapsed: true,
                      children: [
                        { id: 'mm-prob-v1', text: 'Qual o tempo médio de resposta quando chega um lead?', children: [] },
                        { id: 'mm-prob-v2', text: 'Existe cadência de follow-up para quem não fecha na hora?', children: [] },
                        { id: 'mm-prob-v3', text: 'Quantas reuniões/atendimentos você precisa fazer para fechar 1 cliente?', children: [] }
                      ]
                    }
                  ]
                },
                {
                  id: 'mm-imp',
                  text: 'Implicação',
                  collapsed: false,
                  scriptId: 'sc-at-implicacao',
                  children: [
                    { id: 'mm-imp-1', text: 'Se você continuar sem essa previsibilidade de caixa, acredita que irá alcançar objetivo X para esse ano?\nPessoais e Profissionais', children: [] },
                    { id: 'mm-imp-2', text: '"Hoje, o que mais te impede de ter previsibilidade na entrada de novos clientes?"', children: [] },
                    { id: 'mm-imp-3', text: '"Se você tivesse 10 contratos fechando por semana, o que mudaria hoje?"', children: [] },
                    { id: 'mm-imp-4', text: '"Isso impacta mais teu faturamento ou tua tranquilidade no dia a dia?"', highlight: true, children: [] }
                  ]
                },
                {
                  id: 'mm-recap',
                  text: 'Recap Inteligente\nConstruir o GAP',
                  subtitle: '(onde está, onde quer chegar)',
                  collapsed: false,
                  scriptId: 'sc-at-recap',
                  children: [
                    {
                      id: 'mm-recap-1',
                      text: '"Pelo que você me trouxe..."\n1. "Hoje você depende muito de [X]"\n2. "Isso te gera [dor real]"\n3. "E você quer chegar em [objetivo]"\n"Só que hoje você não tem um processo estruturado que te leve até isso com previsibilidade"',
                      highlight: true,
                      children: []
                    },
                    { id: 'mm-recap-2', text: '"E é exatamente nesse ponto que a gente entra."', children: [] }
                  ]
                },
                {
                  id: 'mm-mpacto',
                  text: 'Micro Pacto',
                  collapsed: true,
                  children: [
                    { id: 'mm-mpacto-1', text: '"Se eu te mostrar um método claro para resolver esse GAP hoje, faz sentido avaliarmos juntos?"', children: [] }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: 'mm-apres',
          text: 'Apresentação',
          color: '#14b8a6',
          collapsed: false,
          scriptId: 'sc-at-apresentacao',
          children: [
            { id: 'mm-ap-1', text: 'Gerar Autoridade', children: [] },
            { id: 'mm-ap-2', text: 'Tática (soco no queixo)', children: [] },
            { id: 'mm-ap-3', text: 'Vender o Método + Vender produto', children: [] },
            { id: 'mm-ap-4', text: 'Vender benefícios, cenários futuros', children: [] },
            { id: 'mm-ap-5', text: 'Antecipar Objeções', children: [] },
            {
              id: 'mm-ap-6',
              text: 'Variação de tonalidade',
              collapsed: false,
              children: [
                { id: 'mm-ap-6-1', text: 'Emoção', children: [] },
                { id: 'mm-ap-6-2', text: 'Técnico', children: [] }
              ]
            },
            {
              id: 'mm-ap-7',
              text: 'Rechear de cases',
              collapsed: false,
              children: [
                { id: 'mm-ap-7-1', text: 'Antes de comprar o método, ele compra empresa', children: [] }
              ]
            },
            { id: 'mm-ap-8', text: 'Micro Pacto', children: [] }
          ]
        },
        {
          id: 'mm-obj',
          text: 'Quebra de Objeções',
          color: '#a855f7',
          collapsed: false,
          scriptId: 'sc-at-objecoes',
          children: [
            { id: 'mm-obj-1', text: 'Antecipar objeções', children: [] },
            { id: 'mm-obj-2', text: 'Criar Slide com principais objeções', children: [] }
          ]
        },
        {
          id: 'mm-anc',
          text: 'Ancoragem',
          color: '#f97316',
          collapsed: true,
          scriptId: 'sc-fechamento',
          children: [
            { id: 'mm-anc-1', text: 'Comparar custo da inação vs. investimento', children: [] },
            { id: 'mm-anc-2', text: 'Empilhar valor dos entregáveis antes do preço', children: [] }
          ]
        },
        {
          id: 'mm-fech',
          text: 'Fechamento',
          color: '#eab308',
          collapsed: true,
          scriptId: 'sc-fechamento',
          children: [
            { id: 'mm-fech-1', text: 'Pergunta de decisão direta + silêncio estratégico', children: [] },
            { id: 'mm-fech-2', text: 'Alinhar próximos passos e onboarding imediato', children: [] }
          ]
        }
      ]
    }
  };

  // =========================================================================
  // 3. BIBLIOTECA COMPLETA DE SCRIPTS (Vinculados ao Fluxograma e Mapa Mental)
  // =========================================================================
  const scripts = [
    // --- FLUXOGRAMA SDR ---
    {
      id: 'sc-primeiro-contato',
      title: 'Primeiro Contato Automatizado (Lead Novo)',
      category: 'sdr',
      channel: 'WhatsApp',
      stageTag: 'Lead Novo',
      baseBody: `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}! 👋

Vi que você demonstrou interesse em estruturar {oferta} para o seu {nicho}.

Antes de te enviar qualquer material genérico, me diz rapidinho: hoje qual é o maior gargalo aí no seu {nicho} para conseguir {objetivo}?`,
      body: ''
    },
    {
      id: 'sc-gerar-conexao',
      title: 'Gerar Conexão (Contato Efetivo -> Sim)',
      category: 'sdr',
      channel: 'WhatsApp',
      stageTag: 'Gerar Conexão',
      baseBody: `Show, {nome_lead}! Obrigado por responder tão rápido.

Eu converso todos os dias com responsáveis de {nicho_plural} e sei exatamente o peso de {dor_principal}.

Pra eu entender seu cenário sem tomar muito do seu tempo: hoje você já tem algum processo rodando para atrair clientes ou ainda depende muito de indicação?`,
      body: ''
    },
    {
      id: 'sc-abordagem-consultiva',
      title: 'Experiência de Compra — Abordagem Consultiva',
      category: 'sdr',
      channel: 'WhatsApp',
      stageTag: 'Experiência 1/4',
      baseBody: `{nome_lead}, faz total sentido o que você me trouxe.

Aqui na {sua_empresa} a gente foge do atendimento raso — antes de falar de valores, gosto de diagnosticar se realmente conseguimos gerar resultado real no seu {nicho}.

Hoje, quantos novos clientes/contratos você gostaria de estar fechando por mês para considerar o ano um sucesso?`,
      body: ''
    },
    {
      id: 'sc-qualificacao',
      title: 'Experiência de Compra — Qualificação Perfil de Compra',
      category: 'sdr',
      channel: 'WhatsApp',
      stageTag: 'Experiência 2/4',
      baseBody: `Perfeito, {nome_lead}! Para chegarmos perto de {objetivo}, deixa eu te fazer 2 perguntas rápidas de diagnóstico:

1) Hoje o atendimento e fechamento ficam centralizados em você ou você já tem equipe?
2) Você busca implementar essa estrutura ainda neste mês ou está só pesquisando para o futuro?`,
      body: ''
    },
    {
      id: 'sc-oferta-convite',
      title: 'Experiência de Compra — Oferta / Convite para Reunião',
      category: 'sdr',
      channel: 'WhatsApp',
      stageTag: 'Experiência 3/4',
      baseBody: `{nome_lead}, pelo que você me falou, o seu cenário encaixa exatamente com o que resolvemos aqui na {sua_empresa}. Inclusive, {prova_social}.

Em vez de te mandar um textão no WhatsApp, o ideal é fazermos um diagnóstico rápido de 25 minutos por vídeo onde te mostro o plano prático de {oferta} adaptado ao seu {nicho}.

Fica melhor pra você amanhã às 10h ou às 15h?`,
      body: ''
    },
    {
      id: 'sc-autoridade-compromisso',
      title: 'Experiência de Compra — Autoridade & Compromisso',
      category: 'sdr',
      channel: 'WhatsApp',
      stageTag: 'Experiência 4/4',
      baseBody: `Excelente, {nome_lead}! Agendamento confirmado ✅

Vou preparar um estudo prévio específico para o seu {nicho} antes da nossa call, então conto com a sua presença pontual no horário combinado.

Se surgir qualquer imprevisto antes, só me avisar aqui com antecedência para eu liberar a agenda para outro cliente, combinado?`,
      body: ''
    },
    // Cadência Follow Up (Zona de Perigo)
    {
      id: 'sc-fu-d1',
      title: 'Cadência Follow Up — DIA 1: Contato Imediato',
      category: 'sdr',
      channel: 'WhatsApp',
      stageTag: 'Follow Up • DIA 1',
      baseBody: `#saudação #primeiroNome! Oi, {seu_nome} da {sua_empresa} por aqui!

Tentei falar contigo sobre {oferta} para o seu {nicho}, mas imagino que a rotina nessa #periodo-dia esteja corrida.

Quando tiver 2 minutinhos, me dá um "oi" aqui que te explico de forma direta como podemos destravar {objetivo}.`,
      body: ''
    },
    {
      id: 'sc-fu-d2',
      title: 'Cadência Follow Up — DIA 2: Nutrição Reaquecimento',
      category: 'sdr',
      channel: 'WhatsApp',
      stageTag: 'Follow Up • DIA 2',
      baseBody: `{nome_lead}, tudo bem? Passando sem cobrar nada, só pra compartilhar algo rápido que lembrei de você.

Recentemente {prova_social} — e o ponto de virada foi justamente sair de {dor_principal}.

Se quiser, te mando um resumo de 1 minuto de como essa estrutura funcionaria no seu {nicho}. Faz sentido?`,
      body: ''
    },
    {
      id: 'sc-fu-d3',
      title: 'Cadência Follow Up — DIA 3: Chamada pra Decisão',
      category: 'sdr',
      channel: 'WhatsApp',
      stageTag: 'Follow Up • DIA 3',
      baseBody: `{nome_lead}, quero ser um vendedor interessante e não interesseiro por aqui 😄

Resolver {dor_principal} e estruturar {oferta} ainda é uma prioridade para o seu {nicho} neste trimestre, ou mudou o foco por aí?`,
      body: ''
    },
    {
      id: 'sc-fu-d5',
      title: 'Cadência Follow Up — DIA 5: Pré Break',
      category: 'sdr',
      channel: 'WhatsApp',
      stageTag: 'Follow Up • DIA 5',
      baseBody: `Oi {nome_lead}! Como não nos falamos nos últimos dias, imagino que uma dessas 3 coisas aconteceu:

1️⃣ A correria engoliu sua agenda
2️⃣ Não é o momento ideal agora
3️⃣ Você já resolveu essa frente de outra forma

Me responde só com o número (1, 2 ou 3) pra eu saber como te ajudar melhor!`,
      body: ''
    },
    {
      id: 'sc-fu-d7',
      title: 'Cadência Follow Up — DIA 7: Break Final',
      category: 'sdr',
      channel: 'WhatsApp',
      stageTag: 'Follow Up • DIA 7',
      baseBody: `{nome_lead}, tudo bem? Vou encerrar meu acompanhamento ativo por aqui para não lotar o seu WhatsApp.

Fica com meu contato salvo — quando decidir virar a chave no seu {nicho} e buscar {objetivo}, é só me chamar. Sucesso por aí! 🤝`,
      body: ''
    },
    // Reunião Marcada / No-Show & Remarcação
    {
      id: 'sc-noshow',
      title: 'Cadência Anti No-Show (Reunião Marcada)',
      category: 'sdr',
      channel: 'WhatsApp',
      stageTag: '1ª Missão • Anti No-Show',
      baseBody: `#saudação, #primeiroNome! Tudo certo?

Passando só para confirmar nosso diagnóstico de hoje sobre {oferta} para o seu {nicho}. Já separei os pontos principais e cases para nossa conversa!

Te mando o link da sala 10 minutinhos antes. Tudo mantido no nosso horário? ✅`,
      body: ''
    },
    {
      id: 'sc-rem-d1',
      title: 'Fluxo de Remarcação — DIA 1: Justificativa',
      category: 'sdr',
      channel: 'Ligação',
      stageTag: 'Remarcação • DIA 1',
      baseBody: `Oi {nome_lead}, tudo bem? Fiquei na sala te aguardando no horário combinado e imaginei que deve ter acontecido algum imprevisto urgente aí no {nicho}.

Fica tranquilo(a), sei como a rotina é puxada! Tá tudo bem por aí?`,
      body: ''
    },
    {
      id: 'sc-rem-d2',
      title: 'Fluxo de Remarcação — DIA 2: Reagendamento (Vídeo)',
      category: 'sdr',
      channel: 'Vídeo',
      stageTag: 'Remarcação • DIA 2',
      baseBody: `[ROTEIRO DE VÍDEO CURTO — 30 SEGUNDOS]

"Fala {nome_lead}, aqui é {seu_nome} da {sua_empresa}! Gravando esse vídeo rapidinho porque já tinha deixado pronto o diagnóstico do seu {nicho} para resolver {dor_principal}.

Me avisa qual janela funciona melhor pra remarcarmos: amanhã de manhã ou à tarde?"`,
      body: ''
    },
    {
      id: 'sc-rem-d3',
      title: 'Fluxo de Remarcação — DIA 3: Nutrição (Áudio Wpp)',
      category: 'sdr',
      channel: 'Áudio Wpp',
      stageTag: 'Remarcação • DIA 3',
      baseBody: `[ROTEIRO DE ÁUDIO — 40 SEGUNDOS]

"Oi {nome_lead}, tudo bem? Olha, acabei de sair de uma reunião com outro cliente de {nicho} que tinha exatamente o desafio de {dor_principal}. A gente aplicou {oferta} e {prova_social}. Lembrei na hora do que tínhamos combinado — bora remarcar esses 20 minutinhos essa semana?"`,
      body: ''
    },
    {
      id: 'sc-rem-d5',
      title: 'Fluxo de Remarcação — DIA 5: Pré Break',
      category: 'sdr',
      channel: 'WhatsApp',
      stageTag: 'Remarcação • DIA 5',
      baseBody: `{nome_lead}, ainda faz sentido deixarmos seu diagnóstico reservado aqui na minha agenda para essa semana, ou prefere que eu libere o horário e a gente retoma em outro momento?`,
      body: ''
    },
    {
      id: 'sc-rem-d7',
      title: 'Fluxo de Remarcação — DIA 7: Break Final',
      category: 'sdr',
      channel: 'WhatsApp',
      stageTag: 'Remarcação • DIA 7',
      baseBody: `{nome_lead}, estou liberando o slot reservado da nossa reunião para manter a agenda organizada. Quando quiser retomar o plano de {oferta} no seu {nicho}, é só mandar um "vamos" por aqui! Um abraço.`,
      body: ''
    },
    // Follow de Fechamento (Dia 0 ao Dia 8)
    {
      id: 'sc-ff-d0',
      title: 'Follow de Fechamento — Dia 0: Reforço de Proposta',
      category: 'sdr',
      channel: 'WhatsApp',
      stageTag: 'Fechamento • Dia 0',
      baseBody: `{nome_lead}, foi excelente nossa conversa hoje! 👏

Conforme combinamos, segue o resumo da proposta de {oferta} desenhada para tirar o seu {nicho} de {dor_principal} e acelerar rumo a {objetivo}.

Qualquer dúvida que surgir ao revisar com calma, pode me chamar direto aqui!`,
      body: ''
    },
    {
      id: 'sc-ff-d1',
      title: 'Follow de Fechamento — DIA 1: Quebra de Silêncio 1.0',
      category: 'sdr',
      channel: 'Áudio Wpp',
      stageTag: 'Fechamento • DIA 1',
      baseBody: `[ROTEIRO DE ÁUDIO — 35 SEGUNDOS]

"Fala {nome_lead}, {seu_nome} aqui! Passando só pra saber o que você achou olhando a proposta com mais calma. Ficou alguma dúvida técnica sobre a implantação ou sobre as condições?"`,
      body: ''
    },
    {
      id: 'sc-ff-d2',
      title: 'Follow de Fechamento — DIA 2: Prova Social Nutrição',
      category: 'sdr',
      channel: 'Documento / PDF',
      stageTag: 'Fechamento • DIA 2',
      baseBody: `{nome_lead}, te enviei aqui um case bem parecido com o momento atual do seu {nicho}.

Nesse projeto, {prova_social}. Dá uma olhada nessa página 2 — mostra exatamente como a previsibilidade começou a girar já nas primeiras semanas!`,
      body: ''
    },
    {
      id: 'sc-ff-d4',
      title: 'Follow de Fechamento — DIA 4: Quebra de Silêncio 2.0',
      category: 'sdr',
      channel: 'Vídeo',
      stageTag: 'Fechamento • DIA 4',
      baseBody: `[ROTEIRO DE VÍDEO — 35 SEGUNDOS]

"{nome_lead}, tudo bem? Sei que decisão importante exige calma, mas queria ser transparente contigo: o que hoje está te travando para darmos o start — é alguma questão de escopo, timing ou investimento? Me fala aberto que a gente ajusta juntos."`,
      body: ''
    },
    {
      id: 'sc-ff-d6',
      title: 'Follow de Fechamento — DIA 6: Pré Break',
      category: 'sdr',
      channel: 'WhatsApp',
      stageTag: 'Fechamento • DIA 6',
      baseBody: `Oi {nome_lead}! Estou fechando a grade de onboarding da {sua_empresa} dessa semana e ainda deixei sua vaga pré-reservada.

Conseguimos bater o martelo até amanhã para iniciarmos ainda esse mês, ou você decidiu adiar esse projeto?`,
      body: ''
    },
    {
      id: 'sc-ff-d8',
      title: 'Follow de Fechamento — DIA 8: Break Final',
      category: 'sdr',
      channel: 'WhatsApp',
      stageTag: 'Fechamento • DIA 8',
      baseBody: `{nome_lead}, vou encerrar essa proposta em aberto por enquanto para respeitar seu tempo e não ser inconveniente.

Agradeço demais pela confiança na nossa conversa! Assim que o timing virar aí no {nicho}, será um prazer colocarmos {oferta} pra rodar juntos. Sucesso! 🚀`,
      body: ''
    },
    {
      id: 'sc-follow-infinito',
      title: 'Follow Infinito (Reativação Mensal / Sazonal / Tag Futuro)',
      category: 'sdr',
      channel: 'WhatsApp',
      stageTag: 'Follow Infinito',
      baseBody: `--- [1] DISPARO MENSAL (LEADS FRIOS) ---
Oi {nome_lead}, {seu_nome} da {sua_empresa}! Passando com uma novidade rápida: publicamos um estudo novo de como {nicho_plural} estão resolvendo {dor_principal}. Quer que eu te envie?

--- [2] REATIVAÇÃO SAZONAL (PREÇO / PRAZO) ---
{nome_lead}, abrimos uma condição especial de entrada neste mês aqui na {sua_empresa} para estruturar {oferta}. Lembrei da nossa conversa anterior — faz sentido olharmos agora?

--- [3] RETORNO TAG "FUTURO" (TIMING) ---
Fala {nome_lead}, conforme combinamos lá atrás, deixei um lembrete pra te chamar hoje! Como estão as metas de {objetivo} aí no {nicho}?`,
      body: ''
    },

    // --- MAPA MENTAL: FLUXO DE ATENDIMENTO (APRESENTAÇÃO DE IMPACTO) ---
    {
      id: 'sc-at-pre',
      title: 'Atendimento — Pré-Apresentação (Checklist Mental)',
      category: 'atendimento',
      channel: 'Reunião',
      stageTag: 'Pré-Apresentação',
      baseBody: `CHECKLIST PRÉ-CALL — {sua_empresa}

1. Mentalidade / Mindset: Você é o médico diagnosticando o problema do {nicho}, não um tirador de pedidos.
2. Estudo Prévio: Abrir site/Instagram do lead (#nome — #numero), verificar posicionamento e teses/serviços principais.
3. Cenário & Oratória: Câmera na altura dos olhos, iluminação limpa, voz firme e pausada.
4. Meta da reunião: Construir o GAP real entre {dor_principal} e {objetivo}.`,
      body: ''
    },
    {
      id: 'sc-at-quebragelo',
      title: 'Atendimento — Introdução, Quebra-Gelo & Micropacto',
      category: 'atendimento',
      channel: 'Reunião',
      stageTag: 'Quebra-Gelo',
      baseBody: `[ABERTURA & RAPPORT]
"Fala {nome_lead}, prazer falar contigo! Tudo bem por aí? Vi seu perfil/site do seu {nicho} antes da nossa call, trabalho bem sólido."

[TRANSIÇÃO & MICROPACTO]
"{nome_lead}, pra nossa reunião ser super produtiva: nos primeiros 15 minutos eu quero entender a fundo como funciona hoje a entrada de clientes e vendas no seu {nicho}. Se eu ver que realmente faz sentido e que a {sua_empresa} consegue te gerar resultado, eu te mostro nosso método completo no final. Se não fizer sentido, eu mesmo te aviso com transparência. Combinado?"`,
      body: ''
    },
    {
      id: 'sc-at-spin',
      title: 'Atendimento — SPIN Selling: Situação',
      category: 'atendimento',
      channel: 'Reunião',
      stageTag: 'SPIN • Situação',
      baseBody: `PERGUNTAS DE SITUAÇÃO ({nicho}):

1. "Me explica hoje há quanto tempo você atua e como funciona a estrutura do teu {nicho}?"
2. "Quais são hoje os serviços ou frentes principais que mais trazem receita?"
3. "Hoje, me explica como funciona sua entrada de clientes — você depende mais de indicação ou tem algo previsível?"
4. "Hoje você tem previsibilidade de quantos clientes entram por mês ou é mais variável?"
5. "Quantos clientes novos você fecha por mês, em média?"
6. "Hoje você sente que está mais estruturado pra crescer ou ainda organizando a casa?"
7. ⭐ "Qual é hoje o teu principal objetivo para esse ano?"`,
      body: ''
    },
    {
      id: 'sc-at-spin-prob',
      title: 'Atendimento — SPIN Selling: Problema (Sim / Não)',
      category: 'atendimento',
      channel: 'Reunião',
      stageTag: 'SPIN • Problema',
      baseBody: `PERGUNTA BASE (MARKETING):
"Já chegou a investir em marketing ou tentou estruturar algo nesse sentido no teu {nicho}?"

▶ SE RESPONDER "SIM":
• APROFUNDAMENTO: "E quanto você chegou a investir mais ou menos? E o que de fato voltou disso?"
• FRUSTRAÇÃO: "E por que você acha que não funcionou como deveria?"
• IMPACTO REAL: "Isso chegou a impactar teu faturamento ou mais tua confiança em investir nisso de novo?"
• ⭐ PERGUNTA MATADORA: "Hoje, quanto você acredita que está deixando de faturar por não ter um processo previsível de entrada de clientes?"

▶ SE RESPONDER "NÃO":
• CONSCIÊNCIA: "Hoje a maior parte dos {nicho_plural} que estão crescendo já têm um processo previsível de entrada de clientes pelo digital... você já chegou a olhar isso mais a fundo ou ainda não?"
• OPORTUNIDADE: "Se você tivesse hoje um fluxo constante de pessoas te chamando no WhatsApp com interesse no teu serviço... isso mudaria o quê na tua operação hoje?"
• CONSEQUÊNCIA: "E isso hoje te limita mais no crescimento do teu {nicho}... ou já impacta teu faturamento também?"
• ⭐ PERGUNTA MATADORA: "Hoje, quanto você acredita que está deixando de crescer por ainda não ter um processo estruturado de entrada de clientes?"

PERGUNTA BASE (VENDAS):
"Desde o primeiro contato até o fechamento, está mais centralizado em você ou já tem alguém responsável por isso?"`,
      body: ''
    },
    {
      id: 'sc-at-implicacao',
      title: 'Atendimento — SPIN Selling: Implicação',
      category: 'atendimento',
      channel: 'Reunião',
      stageTag: 'SPIN • Implicação',
      baseBody: `PERGUNTAS DE IMPLICAÇÃO:

1. "Se você continuar sem essa previsibilidade de caixa, acredita que irá alcançar {objetivo} para esse ano? (Pessoais e Profissionais)"
2. "Hoje, o que mais te impede de ter previsibilidade na entrada de novos clientes?"
3. "Se você tivesse um fluxo constante de novos contratos fechando toda semana, o que mudaria hoje na sua rotina?"
4. ⭐ "Isso impacta mais teu faturamento ou tua tranquilidade no dia a dia?"`,
      body: ''
    },
    {
      id: 'sc-at-recap',
      title: 'Atendimento — Recap Inteligente (Construir o GAP)',
      category: 'atendimento',
      channel: 'Reunião',
      stageTag: 'Recap • GAP',
      baseBody: `[CONSTRUIR O GAP: ONDE ESTÁ -> ONDE QUER CHEGAR]

"{nome_lead}, pelo que você me trouxe até aqui:
1. Hoje você depende muito de [canal atual / indicação].
2. Isso te gera {dor_principal}.
3. E você quer chegar em {objetivo}.

⭐ Só que hoje você não tem um processo estruturado que te leve até isso com previsibilidade.

E é exatamente nesse ponto que a {sua_empresa} entra."

[MICRO PACTO]
"Faz sentido eu te mostrar agora exatamente como estruturamos isso na prática?"`,
      body: ''
    },
    {
      id: 'sc-at-apresentacao',
      title: 'Atendimento — Apresentação do Método & Cases',
      category: 'atendimento',
      channel: 'Reunião',
      stageTag: 'Apresentação',
      baseBody: `[GERAR AUTORIDADE + TÁTICA SOCO NO QUEIXO]
"{nome_lead}, a maioria tenta resolver isso fazendo ações soltas — e é por isso que queima dinheiro. Aqui na {sua_empresa}, nós aplicamos {oferta} em 3 pilares claros."

[VENDER MÉTODO + CENÁRIO FUTURO (Alternar Emoção & Técnico)]
• Técnico: Captação qualificada + Cadência SDR + Processo de Apresentação.
• Emoção: Imagina você abrir a semana já sabendo quantas reuniões qualificadas tem na agenda, sem depender da sorte.

[RECHEAR DE CASES — Antes do método, ele compra a empresa]
"Inclusive, {prova_social}."

[MICRO PACTO]
"Olhando para essa estrutura aplicada ao teu {nicho}, o que mais fez sentido pra você até agora?"`,
      body: ''
    },
    {
      id: 'sc-at-objecoes',
      title: 'Atendimento — Quebra de Objeções',
      category: 'atendimento',
      channel: 'Reunião',
      stageTag: 'Objeções',
      baseBody: `ROTEIRO DE QUEBRA DE OBJEÇÕES ({sua_empresa}):

1️⃣ "Preciso pensar / falar com sócio":
"Perfeito, {nome_lead}! Geralmente quando alguém precisa pensar, ou ficou alguma dúvida no método, ou na parte financeira. Qual dos dois pontos você quer revisar comigo agora para já levar clareza total?"

2️⃣ "Está caro / sem orçamento agora":
"Entendo totalmente. Mas lembra do número que você mesmo me trouxe agora pouco sobre quanto está deixando na mesa por {dor_principal}? O custo real não é implementar {oferta}, é passar mais 6 meses sem previsibilidade."

3️⃣ "Já tentei marketing antes e não funcionou":
"E faz total sentido seu pé atrás! A diferença é que antes não havia processo comercial completo — aqui nós alinhamos atração + qualificação SDR + fechamento."`,
      body: ''
    },
    {
      id: 'sc-fechamento',
      title: 'Atendimento — Ancoragem & Fechamento (Check Mate)',
      category: 'atendimento',
      channel: 'Reunião',
      stageTag: 'Ancoragem & Fechamento',
      baseBody: `[ANCORAGEM]
"{nome_lead}, com apenas 1 ou 2 novos contratos fechados através dessa estrutura, o investimento já se paga e o resto do ano é escala com previsibilidade para o seu {nicho}."

[FECHAMENTO DIRETO]
"Diante do cenário que desenhamos para você atingir {objetivo}, você prefere começar na condição à vista ou parcelada para já agendarmos o onboarding ainda essa semana?"

(Fazer silêncio estratégico e aguardar a resposta ♟️)`,
      body: ''
    }
  ];

  // Substitui apenas os dados do negócio do usuário, preservando intactas as tags #nome, #primeiroNome, #numero, #periodo-dia, #saudação, #mencionar-todos
  scripts.forEach(s => {
    s.baseBody = s.baseBody.split('{nome_lead}').join('#primeiroNome');
    s.body = window.FluxoStudio.renderBusinessContext(s.baseBody, defaultContext);
  });

  return {
    version: 2,
    activeTab: 'flowchart',
    activeFlowchartId: sdrFlowchart.id,
    activeMindmapId: atendimentoMindmap.id,
    activeScriptId: scripts[0].id,
    activeNicheId: 'marketing_juridico',
    speechText: window.FluxoStudio.PRESETS.advocacia.speech,
    context: defaultContext,
    geminiApiKey: '',
    flowcharts: [sdrFlowchart],
    mindmaps: [atendimentoMindmap],
    scripts: scripts
  };
};
