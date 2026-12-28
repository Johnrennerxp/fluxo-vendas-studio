/* ==========================================================================
   FluxoVendas Studio | Banco de 62 Teses Puras (B2B e B2C)
   - Fala a lingua real do cliente (zero jargao tecnico na abordagem)
   - Quebras de paragrafo para leitura fluida no WhatsApp (\n\n)
   - Uso minimo e pontual de emojis
   - Zero travessoes e zero promessas de resultado
   - Objecoes + Quebras e Gatilhos + Estrategias dedicados para cada tese
   ========================================================================== */
window.FluxoStudio = window.FluxoStudio || {};

(function (FS) {
  const AREAS = [
    { id: 'all', label: 'Todas as Áreas' },
    { id: 'empresarial_b2b', label: 'Agências e Empresarial (B2B)' },
    { id: 'trabalhista', label: 'Direito Trabalhista' },
    { id: 'bancario', label: 'Direito Bancário' },
    { id: 'previdenciario', label: 'Direito Previdenciário' },
    { id: 'imobiliario', label: 'Direito Imobiliário' },
    { id: 'saude', label: 'Direito à Saúde' },
    { id: 'transito', label: 'Direito de Trânsito' },
    { id: 'familia', label: 'Direito de Família' },
    { id: 'tributario', label: 'Direito Tributário PF' },
    { id: 'consumidor', label: 'Direito do Consumidor' },
    { id: 'admin_criminal', label: 'Administrativo e Criminal' }
  ];

  const AREA_LABELS = {};
  AREAS.forEach(a => { AREA_LABELS[a.id] = a.label; });

  const GROUP_ORDER = AREAS.filter(a => a.id !== 'all').map(a => a.label);

  const LEGACY_ALIASES = {
    previdenciario: 'prev_aposentadoria',
    trabalhista: 'trab_vinculo_geral',
    aereo: 'consumidor_aereo',
    bancario: 'bancario_rmc',
    familia: 'familia_divorcio',
    saude: 'saude_medicamento_alto_custo',
    imobiliario: 'imob_distrato',
    tributario: 'tributario_execucao_fiscal',
    transito: 'transito_lei_seca',
    trab_insalubridade_periculosidade: 'trab_insalubridade',
    bancario_revisional_crefisa: 'bancario_juros_abusivos',
    consumidor_geral: 'consumidor_aereo'
  };

  const SERIOUS_THESIS_IDS = new Set([
    'bancario_golpe_pix',
    'bancario_consignado_nao_reconhecido',
    'bancario_busca_apreensao',
    'bancario_superendividamento',
    'bancario_superendividamento_servidores',
    'bancario_emprestimo_ifood',
    'trab_acidente_trabalho',
    'trab_doenca_ocupacional',
    'trab_assedio_moral',
    'trab_estabilidade_gestante',
    'trab_reversao_justa_causa',
    'trab_rescisao_indireta',
    'familia_interdicao_curatela',
    'admin_pad_servidores'
  ]);

  const SERIOUS_AREAS = new Set([
    'empresarial_b2b',
    'previdenciario',
    'saude',
    'familia',
    'tributario',
    'admin_criminal'
  ]);

  function isSeriousNiche(cfg) {
    return Boolean(cfg.isB2B || SERIOUS_AREAS.has(cfg.areaId) || SERIOUS_THESIS_IDS.has(cfg.id));
  }

  const ATTENDANT_ROLES = [
    { id: 'consultor_juridico', label: 'Consultor Jurídico', text: 'consultor jurídico' },
    { id: 'vendedor', label: 'Vendedor', text: 'vendedor' },
    { id: 'advogado', label: 'Advogado', text: 'advogado' },
    { id: 'ceo', label: 'CEO', text: 'CEO' },
    { id: 'atendente', label: 'Atendente', text: 'atendente' },
    { id: 'sdr', label: 'SDR', text: 'SDR' }
  ];

  function resolveAttendantRoleText(roleId) {
    const found = ATTENDANT_ROLES.find(r => r.id === roleId || r.text === roleId);
    return found ? found.text : 'consultor jurídico';
  }

  const AREA_PROFILES = {
    empresarial_b2b: {
      carePhrase: 'olhamos os números reais antes de sugerir qualquer plano',
      financialPhrase: 'entender onde existe irregularidade ou margem de melhoria concreta no negócio',
      qualifyMsg: 'Pelo que você trouxe, vale olharmos os números com calma para entender se há base para agir.\n\nHoje isso já tem gerado impacto direto no seu caixa ou vocês querem se antecipar?',
      inviteLead: 'Em uma conversa objetiva de 15 minutos, conseguimos avaliar se existe base técnica para agir sem tomar tempo da sua operação.',
      confirmNote: 'Não precisa separar nenhum documento agora: vamos só alinhar o cenário com clareza na conversa.',
      fu0Line: 'Entender o cenário real da sua operação leva poucos minutos e não exige separar nenhum relatório agora.',
      fu0Ask: 'Como esse ponto tem impactado a rotina do negócio hoje?',
      fu1Line: 'Ter clareza técnica para proteger o caixa e tomar decisões mais seguras é bem mais simples do que parece.',
      fu1Ask: 'Ainda faz sentido olharmos isso juntos por aqui?',
      fu2Line: 'Se a agenda estiver corrida para digitar, pode mandar um áudio rápido ou marcamos uma ligação curta de 10 minutos.',
      fu2Ask: 'O que fica mais prático para você hoje?',
      fu3Line: 'Conversamos toda semana com gestores passando exatamente por esse mesmo gargalo antes de estruturar um caminho organizado.',
      fu3Ask: 'Quer esclarecer em poucos minutos o que faz sentido no seu cenário?',
      fu4Line: 'Muita empresa adia essa conversa achando que vai dar trabalho para o financeiro, mas fazemos tudo 100% online em todo o Brasil e sem exigir planilhas no início.',
      fu4Ask: 'Quer alinhar em 10 minutinhos ou prefere incluir seu sócio na conversa?',
      fu5Line: 'Deixar o tempo correr pode pesar no resultado porque {prazo_urgencia}. Nossa conversa inicial é bem rápida.',
      fu5Ask: 'Me responde só com um número: 1 ainda quero avaliar ou 2 ficou para outro momento.',
      callFocus: 'verificar com clareza se existe base técnica para agir e qual o melhor caminho para a empresa',
      gatilhos: [
        { nome: 'Autoridade Silenciosa', desc: 'Mostrar com naturalidade que a equipe atende operações parecidas toda semana, sem promessas irreais.' },
        { nome: 'Engajamento pelo Fôlego do Caixa', desc: 'Conectar com o desejo real do decisor (previsibilidade e proteção financeira) sem burocracia.' },
        { nome: 'Conveniência e Baixa Fricção', desc: 'Facilitar áudio ou ligação curta de 15 minutos sem pedir relatórios ou contratos no início.' }
      ],
      estrategias: cfg => [
        `Abrir com Boas-Vindas consultivas explicando o propósito (${cfg.situacao_real}) e fechando com pergunta fácil.`,
        'Nos follow-ups, variar a estratégia entre D4 (quebra de barreira 100% online), D5 (conveniência em áudio/ligação) e D6 (custo da inércia com resposta 1 ou 2).',
        `Deixar a solicitação de ${cfg.doc_pedir} apenas para o fechamento, mantendo foco em diagnóstico transparente.`
      ]
    },
    trabalhista: {
      carePhrase: 'toda conversa aqui é 100% sigilosa e sem expor você no mercado',
      financialPhrase: 'conferir se os cálculos e direitos do período trabalhado foram respeitados',
      qualifyMsg: 'Tudo que conversamos aqui fica em total sigilo, sem expor você em nada.\n\nPelo seu relato, vale conferir se os cálculos e direitos do período trabalhado foram respeitados. Você já conversou com alguém sobre isso ou seria a primeira vez?',
      inviteLead: 'Posso te explicar em uma ligação rápida de 10 minutos, com total sigilo, como funciona essa conferência e o que vale analisar no seu caso.',
      confirmNote: 'Não precisa separar nenhum papel agora: vamos só conversar com calma para tirar todas as suas dúvidas.',
      fu0Line: 'Conversar sobre o que você viveu no trabalho é rápido, sigiloso e não exige separar nenhum papel agora.',
      fu0Ask: 'Me conta por cima como era a sua rotina lá, no seu tempo.',
      fu1Line: 'Ter tranquilidade para saber se os direitos do seu período de trabalho foram respeitados é mais simples e discreto do que parece.',
      fu1Ask: 'Ainda faz sentido conferirmos isso juntos por aqui?',
      fu2Line: 'Se estiver no trabalho ou sem tempo para digitar, pode mandar um áudio curtinho ou combinamos uma ligação rápida no horário que preferir.',
      fu2Ask: 'O que fica mais fácil para você hoje?',
      fu3Line: 'Atendemos todos os dias trabalhadores que passaram por uma situação bem parecida e tinham o mesmo receio antes de entender seus direitos em sigilo.',
      fu3Ask: 'Quer tirar essa dúvida em poucos minutos e sem compromisso?',
      fu4Line: 'Muita gente deixa de tirar dúvida por medo de exposição ou de precisar sair de casa, mas nosso atendimento é 100% online em todo o Brasil e em sigilo absoluto.',
      fu4Ask: 'Ficou alguma dúvida específica que está te segurando hoje?',
      fu5Line: 'Não deixar o tempo passar faz diferença porque {prazo_urgencia}. Essa conversa inicial é rápida e sem burocracia.',
      fu5Ask: 'Me responde só com um número: 1 ainda quero esclarecer ou 2 ficou para depois.',
      callFocus: 'conferir se os cálculos e direitos do período trabalhado foram respeitados, sempre com segurança e sigilo',
      gatilhos: [
        { nome: 'Sigilo e Autoridade Silenciosa', desc: 'Normalizar a situação e remover o receio de exposição ou represália no mercado.' },
        { nome: 'Engajamento por Justiça e Segurança', desc: 'Conectar ao desejo de não sair prejudicado pelo esforço dedicado, sem atacar a empresa nem prometer valores.' },
        { nome: 'Conveniência Sem Burocracia', desc: 'Permitir áudio curto ou ligação rápida no tempo do cliente, pedindo documentos apenas no fechamento.' }
      ],
      estrategias: cfg => [
        `Receber o lead com Boas-Vindas explicando o propósito (${cfg.situacao_real}) com sigilo.`,
        'Variar a cadência entre D4 (quebra de medo/sigilo 100% online), D5 (áudio curto ou ligação) e D6 (aversão à perda ética com resposta 1 ou 2).',
        `Solicitar ${cfg.doc_pedir} somente no fechamento da formalização online, mantendo as etapas iniciais leves e sem papéis.`
      ]
    },
    bancario: {
      carePhrase: 'isso acontece com muita gente e não é culpa sua, pois bancos frequentemente aplicam cobranças ou falhas que precisam ser revistas',
      financialPhrase: 'avaliar se há cobrança indevida ou juros acima do permitido e entender as opções para proteger sua renda',
      qualifyMsg: 'Fica tranquilo que isso acontece com muita gente e não é culpa sua. Bancos frequentemente aplicam encargos ou falhas que passam despercebidos.\n\nHoje esse valor ainda está saindo todo mês ou você já tentou resolver direto com o banco?',
      inviteLead: 'Em uma conversa rápida de 10 minutos, conseguimos avaliar se há cobrança indevida e te mostrar as opções para proteger sua renda com segurança.',
      confirmNote: 'Não precisa procurar contrato nem extrato agora: na conversa eu te explico tudo primeiro de forma bem simples.',
      fu0Line: 'Contar o que aconteceu com o banco é rápido, sem julgamento e você não precisa procurar nenhum extrato agora.',
      fu0Ask: 'Como essa cobrança tem pesado no seu orçamento hoje?',
      fu1Line: 'Buscar fôlego financeiro e entender se há cobrança abusiva do banco é bem mais simples do que enfrentar isso sozinho.',
      fu1Ask: 'Ainda quer avaliar suas opções comigo por aqui?',
      fu2Line: 'Se não puder digitar agora, pode mandar um áudio de 30 segundos ou combinamos uma ligação rápida para eu te ouvir com calma.',
      fu2Ask: 'Prefere por áudio ou ligação hoje?',
      fu3Line: 'Ajudamos todos os dias pessoas que passaram por cobranças ou falhas parecidas do banco e achavam que não havia o que revisar.',
      fu3Ask: 'Quer entender em poucos minutos se existe irregularidade no seu caso?',
      fu4Line: 'Muita gente adia falar sobre banco achando que precisa juntar uma pilha de papéis agora, mas começamos 100% online em todo o Brasil e sem burocracia.',
      fu4Ask: 'O que hoje mais te deixa com pé atrás para conversarmos?',
      fu5Line: 'Olhar para isso cedo protege sua renda porque {prazo_urgencia}. A conversa inicial leva só alguns minutos.',
      fu5Ask: 'Me responde só com um número: 1 ainda quero avaliar ou 2 deixei para depois.',
      callFocus: 'avaliar se há cobrança indevida ou juros acima do permitido e mostrar as opções para proteger sua renda',
      gatilhos: [
        { nome: 'Autoridade Silenciosa Sem Culpa', desc: 'Normalizar o problema como falha ou excesso do banco, eliminando qualquer vergonha do cliente.' },
        { nome: 'Engajamento pelo Fôlego Financeiro', desc: 'Conectar ao alívio da pressão financeira e proteção da renda sem prometer cancelamento ou devolução garantida.' },
        { nome: 'Conveniência Sem Papelada', desc: 'Oferecer áudio curto ou ligação rápida sem exigir contratos ou extratos no início.' }
      ],
      estrategias: cfg => [
        `Iniciar com Boas-Vindas acolhedoras sobre ${cfg.situacao_real}, sem julgamento nem juridiquês.`,
        'Variar a cadência entre D4 (quebra de barreira 100% online sem papéis), D5 (áudio ou ligação) e D6 (custo da inércia com resposta 1 ou 2).',
        `Pedir ${cfg.doc_pedir} apenas perto do fechamento, mantendo equilíbrio financeiro e zero promessa de resultado.`
      ]
    },
    previdenciario: {
      carePhrase: 'vamos olhar a sua história com calma, paciência e respeito total',
      financialPhrase: 'verificar se os requisitos do INSS foram analisados corretamente no seu caso',
      qualifyMsg: 'Vamos olhar a sua situação com calma e clareza, passo a passo.\n\nO nosso papel aqui é verificar se os requisitos do INSS foram analisados corretamente no seu caso. Você prefere que eu te explique por áudio curto ou em uma ligação tranquila?',
      inviteLead: 'Posso te ligar por 10 minutinhos para ouvir seu histórico com paciência e explicar em linguagem simples o que cabe verificar no INSS.',
      confirmNote: 'Não precisa se preocupar com papéis ou exames agora: vamos só conversar com calma para tirar suas dúvidas.',
      fu0Line: 'Conversar sobre o seu histórico no INSS é bem tranquilo, sem burocracia e você não precisa separar nenhum papel agora.',
      fu0Ask: 'Como está a sua situação hoje em relação a esse pedido?',
      fu1Line: 'Ter segurança para saber se os seus requisitos no INSS foram analisados corretamente traz muita paz para a família.',
      fu1Ask: 'Ainda faz sentido conversarmos com calma sobre isso?',
      fu2Line: 'Se achar cansativo digitar no celular, pode mandar um áudio curtinho ou combinamos uma ligação tranquila no horário que ficar melhor.',
      fu2Ask: 'O que fica mais confortável para você?',
      fu3Line: 'Atendemos todos os dias famílias com histórias bem parecidas que tinham dúvida se valia a pena conferir o caso no INSS.',
      fu3Ask: 'Quer esclarecer suas dúvidas em poucos minutos e com toda paciência?',
      fu4Line: 'Você não precisa enfrentar fila nem separar uma pasta de exames agora: atendemos 100% online em todo o Brasil e explicamos tudo em linguagem simples.',
      fu4Ask: 'Ficou alguma dúvida que posso esclarecer para você ou para sua família?',
      fu5Line: 'Conferir a sua situação no tempo certo faz diferença porque {prazo_urgencia}. Nossa conversa inicial é bem simples.',
      fu5Ask: 'Me responde só com um número: 1 ainda quero conversar ou 2 ficou para outro momento.',
      callFocus: 'verificar com paciência se os requisitos do INSS foram analisados corretamente no seu caso',
      gatilhos: [
        { nome: 'Respeito e Autoridade Silenciosa', desc: 'Acolher com paciência e normalizar dúvidas sobre o INSS sem frieza clínica e sem dramatização.' },
        { nome: 'Engajamento por Estabilidade', desc: 'Conectar ao desejo de segurança mensal e tranquilidade familiar sem prometer benefício ou atrasados.' },
        { nome: 'Conveniência Acessível', desc: 'Facilitar áudio curto ou ligação calma, sem pedir CNIS ou laudos nas etapas iniciais.' }
      ],
      estrategias: cfg => [
        `Receber com Boas-Vindas respeitosas sobre ${cfg.situacao_real}, com linguagem simples.`,
        'Variar a cadência entre D4 (atendimento 100% online sem fila ou exames cedo), D5 (áudio ou ligação calma) e D6 (cuidado com prazo em 1 ou 2).',
        `Solicitar ${cfg.doc_pedir} apenas no fechamento da formalização online, sempre com calma e sem prometer aprovação.`
      ]
    },
    consumidor: {
      carePhrase: 'sei como cansa perder tempo em SAC sem resolver nada, por isso aqui somos bem práticos',
      financialPhrase: 'buscar a regularização rápida da situação e avaliar a reparação pelo transtorno',
      qualifyMsg: 'Sei como desgasta tentar resolver no atendimento da empresa e só receber desculpas.\n\nA empresa chegou a dar alguma solução concreta para você ou o problema continua pendente?',
      inviteLead: 'Em uma conversa rápida de 10 minutos, te mostro o caminho mais prático para buscar a regularização e avaliar se cabe reparação pelo transtorno.',
      confirmNote: 'Não precisa juntar protocolos nem notas agora: primeiro te explico como funciona de forma bem direta.',
      fu0Line: 'Resolver um transtorno sem ficar preso em protocolos de SAC é bem mais simples do que parece, e você não precisa mandar nenhum comprovante agora.',
      fu0Ask: 'A empresa chegou a resolver por aí ou ainda continua pendente?',
      fu1Line: 'Recuperar sua paz e buscar a regularização rápida desse problema leva só alguns minutos de conversa objetiva.',
      fu1Ask: 'Ainda quer verificar o que cabe fazer no seu caso?',
      fu2Line: 'Se estiver na correria para digitar, pode mandar um áudio rápido de 30 segundos ou falamos por ligação rapidinho.',
      fu2Ask: 'O que fica mais prático para você hoje?',
      fu3Line: 'Atendemos muitos consumidores que passaram exatamente por esse mesmo desgaste com empresas antes de encontrar uma saída organizada.',
      fu3Ask: 'Quer entender em poucos minutos qual o próximo passo mais prático?',
      fu4Line: 'Você não precisa perder mais nenhuma hora em SAC nem sair de casa: resolvemos tudo de forma 100% online em todo o Brasil, sem burocracia inicial.',
      fu4Ask: 'O problema ainda continua aberto por aí?',
      fu5Line: 'Não deixar esse assunto esfriar ajuda bastante porque {prazo_urgencia}. Nossa orientação inicial é super direta.',
      fu5Ask: 'Me responde só com um número: 1 ainda quero resolver ou 2 já se acertou por aí.',
      callFocus: 'buscar a regularização rápida da situação e avaliar a reparação cabível pelo transtorno',
      gatilhos: [
        { nome: 'Praticidade Pós-SAC', desc: 'Mostrar agilidade real para quem cansou de protocolos sem solução, sem burocracia inicial.' },
        { nome: 'Autoridade Silenciosa', desc: 'Normalizar que outras pessoas enfrentam o mesmo transtorno e existem caminhos organizados sem prometer dano moral.' },
        { nome: 'Conveniência Direta', desc: 'Facilitar áudio curto ou resposta em uma frase, deixando comprovantes apenas para o fechamento.' }
      ],
      estrategias: cfg => [
        `Abrir com Boas-Vindas práticas sobre ${cfg.situacao_real}, validando o desgaste com sobriedade.`,
        'Variar a cadência entre D4 (100% online sem burocracia de SAC), D5 (áudio curto ou ligação) e D6 (custo de deixar esfriar em 1 ou 2).',
        `Deixar o envio de ${cfg.doc_pedir} para o fechamento, mantendo zero promessa de indenização.`
      ]
    },
    saude: {
      carePhrase: 'em assunto de saúde a prioridade é resolver com agilidade, respeito e sem burocracia',
      financialPhrase: 'buscar a regularização rápida da cobertura e avaliar o que é devido no seu caso',
      qualifyMsg: 'Em saúde ninguém deveria ficar travado em burocracia de convênio.\n\nO plano ou o órgão chegou a dar algum retorno definitivo ou a autorização continua parada?',
      inviteLead: 'Posso falar com você em 10 minutinhos para entender a urgência e explicar com clareza quais caminhos existem para buscar essa liberação.',
      confirmNote: 'Não precisa enviar exames nem documentos agora: primeiro vamos conversar rápido para orientar você.',
      fu0Line: 'Entender o caminho para destravar uma negativa de saúde é rápido, acolhedor e você não precisa mandar exames agora.',
      fu0Ask: 'A autorização do tratamento continuou parada por aí?',
      fu1Line: 'Ter agilidade e orientação clara para não atrasar seu cuidado com a saúde traz muito alívio para toda a família.',
      fu1Ask: 'Ainda quer verificar conosco quais caminhos existem hoje?',
      fu2Line: 'Sei que sua atenção está voltada ao cuidado com a saúde: se preferir, pode mandar um áudio curtinho ou combinamos uma ligação rápida.',
      fu2Ask: 'O que fica mais tranquilo para você agora?',
      fu3Line: 'Atendemos toda semana famílias que enfrentaram negativas parecidas do plano ou do SUS e precisavam apenas de orientação organizada.',
      fu3Ask: 'Quer entender em poucos minutos como funciona essa análise?',
      fu4Line: 'Em saúde você não precisa perder tempo com papelada logo de cara: fazemos todo o primeiro alinhamento 100% online em todo o Brasil e com agilidade.',
      fu4Ask: 'Ficou alguma dúvida sobre como funciona essa avaliação?',
      fu5Line: 'Em questões de saúde o tempo conta muito porque {prazo_urgencia}. Nossa primeira conversa é rápida e sem burocracia.',
      fu5Ask: 'Me responde só com um número: 1 ainda preciso de ajuda ou 2 já consegui resolver.',
      callFocus: 'entender a urgência médica e explicar com clareza os caminhos para buscar a regularização da cobertura',
      gatilhos: [
        { nome: 'Acolhimento e Agilidade', desc: 'Tratar saúde com respeito humano e praticidade, sem frieza clínica nem dramatização.' },
        { nome: 'Autoridade Silenciosa', desc: 'Mostrar experiência em negativas parecidas para gerar segurança sem prometer liminar.' },
        { nome: 'Conveniência Sem Exames Cedo', desc: 'Oferecer áudio curto ou ligação rápida sem exigir laudos ou receitas no primeiro contato.' }
      ],
      estrategias: cfg => [
        `Receber com Boas-Vindas serenas e ágeis sobre ${cfg.situacao_real}, sem dramatizar o quadro.`,
        'Variar a cadência entre D4 (alinhamento 100% online sem papelada), D5 (áudio curto ou ligação) e D6 (atenção ao tempo em 1 ou 2).',
        `Pedir ${cfg.doc_pedir} apenas perto do fechamento, com total transparência e sem prometer decisão judicial.`
      ]
    },
    imobiliario: {
      carePhrase: 'cuidar de um imóvel envolve patrimônio construído com esforço, por isso analisamos tudo com calma',
      financialPhrase: 'verificar se existe irregularidade no contrato ou na documentação e proteger seu patrimônio',
      qualifyMsg: 'Imóvel envolve patrimônio construído com muito esforço, então vale olhar cada detalhe antes de assinar qualquer coisa.\n\nVocê já recebeu alguma proposta da outra parte ou ainda está avaliando o melhor caminho?',
      inviteLead: 'Em uma conversa rápida de 10 minutos, te explico com clareza quais opções existem para proteger seu patrimônio sem dor de cabeça.',
      confirmNote: 'Não precisa separar contrato nem matrícula agora: primeiro alinhamos o cenário na conversa.',
      fu0Line: 'Entender o caminho mais seguro para proteger seu imóvel é bem mais direto do que parece, sem precisar separar papéis agora.',
      fu0Ask: 'Como está essa situação do imóvel hoje?',
      fu1Line: 'Ter tranquilidade patrimonial e clareza antes de assinar qualquer acordo evita prejuízos difíceis de reverter depois.',
      fu1Ask: 'Ainda faz sentido conversarmos sobre o seu caso?',
      fu2Line: 'Se estiver sem tempo para digitar, pode mandar um áudio rápido ou combinamos uma ligação curta de 10 minutos.',
      fu2Ask: 'O que fica mais prático para você hoje?',
      fu3Line: 'Atendemos com frequência pessoas que enfrentavam exatamente esse mesmo impasse com imóvel ou construtora antes de organizar tudo.',
      fu3Ask: 'Quer esclarecer suas opções em poucos minutos e sem compromisso?',
      fu4Line: 'Muita gente adia resolver o imóvel achando que exige idas sem fim a cartório, mas conduzimos o atendimento 100% online em todo o Brasil.',
      fu4Ask: 'O que hoje mais te deixa em dúvida para dar esse passo?',
      fu5Line: 'Agir com calma no momento certo faz diferença porque {prazo_urgencia}. Nossa conversa inicial é bem simples.',
      fu5Ask: 'Me responde só com um número: 1 ainda quero avaliar ou 2 ficou para outro momento.',
      callFocus: 'analisar a situação do imóvel com segurança para proteger seu patrimônio e orientar o melhor caminho',
      gatilhos: [
        { nome: 'Proteção Patrimonial', desc: 'Conectar com o desejo real de preservar o investimento e ter segurança sobre o imóvel.' },
        { nome: 'Autoridade Silenciosa', desc: 'Normalizar impasses com construtoras ou cartórios para gerar confiança antes de qualquer acordo.' },
        { nome: 'Conveniência Sem Papelada', desc: 'Manter a conversa leve por áudio ou ligação e pedir contrato ou matrícula apenas no fechamento.' }
      ],
      estrategias: cfg => [
        `Abrir com Boas-Vindas conectadas à proteção patrimonial (${cfg.situacao_real}).`,
        'Variar a cadência entre D4 (atendimento 100% online sem fila de cartório), D5 (áudio ou ligação) e D6 (custo da inércia em 1 ou 2).',
        `Solicitar ${cfg.doc_pedir} apenas no fechamento, explicando etapas e critérios sem prometer resultados.`
      ]
    },
    transito: {
      carePhrase: 'quem depende de dirigir no dia a dia precisa de orientação clara e rápida dentro do prazo',
      financialPhrase: 'verificar se existe irregularidade formal na autuação e entender o que cabe na defesa',
      qualifyMsg: 'Quem depende da direção no dia a dia não pode arriscar ficar sem resposta dentro do prazo.\n\nVocê chegou a protocolar alguma defesa antes ou essa é a primeira vez que está olhando o caso?',
      inviteLead: 'Em uma conversa rápida de 10 minutos, te explico como funciona a conferência técnica da notificação e quais etapas existem.',
      confirmNote: 'Não precisa mandar foto da carta nem da CNH agora: na conversa eu te explico tudo primeiro.',
      fu0Line: 'Entender suas opções para proteger o direito de dirigir leva poucos minutos e não exige mandar foto de nenhum documento agora.',
      fu0Ask: 'Como está a situação dessa notificação hoje?',
      fu1Line: 'Manter a tranquilidade para continuar dirigindo no trabalho e na rotina começa por uma conferência rápida e organizada.',
      fu1Ask: 'Ainda quer verificar o que cabe fazer no seu caso?',
      fu2Line: 'Se estiver no trânsito ou na correria para digitar, pode mandar um áudio curto ou combinamos uma ligação de 5 minutos.',
      fu2Ask: 'O que fica mais prático para você hoje?',
      fu3Line: 'Atendemos todos os dias motoristas que receberam avisos parecidos do DETRAN e achavam que já tinham perdido a habilitação.',
      fu3Ask: 'Quer esclarecer em poucos minutos como funciona a defesa técnica?',
      fu4Line: 'Você não precisa se deslocar nem separar papelada agora: nossa conferência técnica funciona 100% online em todo o Brasil.',
      fu4Ask: 'Ficou alguma dúvida sobre o prazo da sua notificação?',
      fu5Line: 'Cuidar disso dentro da data faz toda diferença porque {prazo_urgencia}. Nossa conversa inicial é super rápida.',
      fu5Ask: 'Me responde só com um número: 1 ainda quero conferir ou 2 deixei para depois.',
      callFocus: 'verificar se existem falhas formais na autuação e explicar as etapas técnicas de defesa dentro do prazo',
      gatilhos: [
        { nome: 'Tranquilidade para Dirigir', desc: 'Falar direto com quem depende do carro todo dia, trazendo calma e direção clara.' },
        { nome: 'Autoridade Silenciosa', desc: 'Mostrar que atendemos motoristas em situações parecidas diariamente, sem prometer anulação.' },
        { nome: 'Conveniência Rápida', desc: 'Permitir áudio curto ou ligação rápida, pedindo foto da notificação e CNH apenas no fechamento.' }
      ],
      estrategias: cfg => [
        `Abrir com Boas-Vindas claras sobre ${cfg.situacao_real}, sem burocracia do DETRAN.`,
        'Variar a cadência entre D4 (atendimento 100% online sem deslocamento), D5 (áudio ou ligação rápida) e D6 (prazo em 1 ou 2).',
        `Solicitar ${cfg.doc_pedir} apenas no fechamento, mantendo clareza sobre prazos e sem prometer anulação.`
      ]
    },
    familia: {
      carePhrase: 'tratamos assuntos de família com total discrição, respeito e zero exposição',
      financialPhrase: 'entender qual o caminho mais organizado e seguro para proteger você, os filhos e o patrimônio',
      qualifyMsg: 'Pode ficar totalmente à vontade: nossa conversa aqui é 100% reservada e sem julgamentos.\n\nHoje existe espaço para conversar de forma amigável ou o cenário está mais travado?',
      inviteLead: 'Podemos fazer uma conversa reservada de 10 minutos para eu te ouvir com calma e explicar os caminhos mais tranquilos para o seu caso.',
      confirmNote: 'Não precisa separar nenhuma certidão ou documento agora: vamos só conversar com calma e sigilo.',
      fu0Line: 'Conversar sobre esse assunto em sigilo total ajuda a trazer clareza, e você não precisa separar nenhum papel agora.',
      fu0Ask: 'Como você está se sentindo em relação a dar esse próximo passo hoje?',
      fu1Line: 'Ter paz, organização e segurança para proteger quem você ama fica muito mais leve com orientação reservada.',
      fu1Ask: 'Ainda faz sentido conversarmos com calma sobre o seu caso?',
      fu2Line: 'Se preferir não escrever mensagens longas agora, pode mandar um áudio reservado ou combinamos uma ligação tranquila no horário mais discreto.',
      fu2Ask: 'O que fica mais confortável para você?',
      fu3Line: 'Acompanhamos muitas famílias em momentos delicados parecidos, sempre com sigilo absoluto e foco em reduzir desgastes.',
      fu3Ask: 'Quer entender em poucos minutos qual o caminho mais sereno para o seu caso?',
      fu4Line: 'Atendemos em todo o Brasil de forma 100% online e reservada, sem exposição e sem precisar separar certidões nesta primeira conversa.',
      fu4Ask: 'Ficou alguma dúvida que posso esclarecer para você ou junto com quem decide contigo?',
      fu5Line: 'Se orientar antes de tomar decisões importantes traz proteção porque {prazo_urgencia}. Tudo acontece sempre no seu ritmo.',
      fu5Ask: 'Me responde só com um número: 1 ainda quero conversar ou 2 prefiro aguardar um pouco.',
      callFocus: 'ouvir sua situação com discrição e mostrar o caminho mais seguro para proteger sua paz e sua família',
      gatilhos: [
        { nome: 'Discrição e Autoridade Silenciosa', desc: 'Garantir sigilo absoluto e acolhimento maduro sem jamais expor ou pressionar a pessoa.' },
        { nome: 'Engajamento por Paz e Proteção', desc: 'Conectar ao desejo real de tranquilidade para os filhos e patrimônio com passo a passo organizado.' },
        { nome: 'Conveniência no Ritmo do Cliente', desc: 'Oferecer áudio ou ligação no horário mais discreto, pedindo certidões apenas no fechamento.' }
      ],
      estrategias: cfg => [
        `Receber com Boas-Vindas acolhedoras e sigilosas sobre ${cfg.situacao_real}.`,
        'Variar a cadência entre D4 (sigilo 100% online sem certidões cedo), D5 (áudio reservado ou ligação) e D6 (proteção e ritmo em 1 ou 2).',
        `Solicitar ${cfg.doc_pedir} apenas quando o cliente estiver seguro para formalizar o atendimento.`
      ]
    },
    tributario: {
      carePhrase: 'tratamos esse assunto com respeito à sua saúde e clareza total sobre o que a lei prevê',
      financialPhrase: 'verificar se o seu caso preenche os requisitos legais de isenção e eventual revisão',
      qualifyMsg: 'Tratamos esse assunto com todo cuidado e respeito.\n\nO nosso objetivo aqui é verificar se o seu histórico preenche os requisitos da lei. Esse desconto do Imposto de Renda ainda vem caindo todo mês?',
      inviteLead: 'Posso te ligar por 10 minutinhos para explicar de forma simples como funciona essa conferência e tirar todas as suas dúvidas.',
      confirmNote: 'Não precisa separar exames nem declarações agora: primeiro vamos conversar com calma.',
      fu0Line: 'Conferir se existe direito à isenção no benefício é um processo simples, respeitoso e sem precisar enviar exames agora.',
      fu0Ask: 'Esse desconto de Imposto de Renda ainda vem caindo todo mês?',
      fu1Line: 'Ter alívio legítimo no orçamento da aposentadoria começa por uma verificação simples e transparente do que a lei prevê.',
      fu1Ask: 'Ainda faz sentido olharmos isso com calma por aqui?',
      fu2Line: 'Se preferir não digitar no celular, pode mandar um áudio curtinho ou combinamos uma ligação tranquila no horário que preferir.',
      fu2Ask: 'O que fica mais confortável para você hoje?',
      fu3Line: 'Atendemos muitos aposentados e pensionistas na mesma situação que nem sabiam que podiam pedir essa análise mesmo sem sintomas atuais.',
      fu3Ask: 'Quer tirar essa dúvida em poucos minutos e com toda calma?',
      fu4Line: 'Todo o atendimento funciona 100% online em todo o Brasil, sem filas e sem precisar procurar exames ou declarações nesta etapa inicial.',
      fu4Ask: 'Ficou alguma dúvida sobre como funciona essa verificação?',
      fu5Line: 'Fazer essa conferência agora ajuda a proteger seus últimos anos porque {prazo_urgencia}.',
      fu5Ask: 'Me responde só com um número: 1 ainda quero conferir ou 2 ficou para outro momento.',
      callFocus: 'verificar com clareza se o seu caso preenche os requisitos da lei para isenção e eventual revisão',
      gatilhos: [
        { nome: 'Respeito e Autoridade Silenciosa', desc: 'Abordar saúde com delicadeza e normalizar que outros aposentados na mesma situação buscam essa conferência.' },
        { nome: 'Engajamento pelo Alívio Legítimo', desc: 'Focar na possibilidade legal de aliviar o orçamento sem nunca prometer restituição garantida.' },
        { nome: 'Conveniência Acessível', desc: 'Facilitar áudio ou ligação calma, deixando exames e declarações apenas para o fechamento.' }
      ],
      estrategias: cfg => [
        `Abrir com Boas-Vindas respeitosas sobre ${cfg.situacao_real}, sem frieza clínica.`,
        'Variar a cadência entre D4 (100% online sem exames cedo), D5 (áudio ou ligação calma) e D6 (atenção aos 5 anos em 1 ou 2).',
        `Solicitar ${cfg.doc_pedir} apenas perto do fechamento, mantendo zero promessa financeira.`
      ]
    },
    admin_criminal: {
      carePhrase: 'nosso atendimento é ágil, técnico e 100% sigiloso do começo ao fim',
      financialPhrase: 'analisar rapidamente o que aconteceu para orientar a defesa técnica dentro do prazo',
      qualifyMsg: 'Nosso atendimento aqui é totalmente sigiloso e direto ao ponto.\n\nVocê já tem algum prazo correndo agora ou quer entender com calma quais medidas cabem?',
      inviteLead: 'Podemos falar rápido por 10 minutos para eu entender o cenário com sigilo e te explicar o caminho técnico mais seguro.',
      confirmNote: 'Não precisa enviar nenhum documento agora: primeiro fazemos esse alinhamento rápido com total discrição.',
      fu0Line: 'Fazer um primeiro alinhamento com sigilo absoluto leva poucos minutos e não exige mandar nenhum papel agora.',
      fu0Ask: 'Qual ponto mais exige atenção no seu caso hoje?',
      fu1Line: 'Ter orientação técnica rápida e segura traz calma imediata para agir certo dentro da lei.',
      fu1Ask: 'Ainda precisa de apoio técnico para esse caso?',
      fu2Line: 'Se preferir não digitar sobre o assunto, pode mandar um áudio reservado ou fazemos uma ligação rápida agora mesmo.',
      fu2Ask: 'O que fica mais seguro e prático para você?',
      fu3Line: 'Acompanhamos situações urgentes e prazos parecidos com frequência, sempre com discrição total e critério técnico.',
      fu3Ask: 'Quer entender em poucos minutos quais medidas cabem no seu caso?',
      fu4Line: 'Nosso atendimento funciona 100% online em todo o Brasil, com sigilo absoluto e sem exigir envio de peças logo nesta primeira troca.',
      fu4Ask: 'Há algum ponto específico que você gostaria de esclarecer antes de conversarmos?',
      fu5Line: 'Agir com atenção ao tempo é decisivo porque {prazo_urgencia}. Nossa conversa inicial é imediata e sigilosa.',
      fu5Ask: 'Me responde só com um número: 1 ainda preciso de apoio ou 2 já está encaminhado.',
      callFocus: 'analisar a situação com sigilo e agilidade para orientar a defesa técnica dentro do prazo',
      gatilhos: [
        { nome: 'Sigilo e Autoridade Silenciosa', desc: 'Passar calma, discrição e domínio técnico sem julgar ou expor o cliente.' },
        { nome: 'Aversão à Perda Ética', desc: 'Lembrar a importância dos prazos curtos sem gerar pânico nem prometer resultados.' },
        { nome: 'Conveniência Discreta', desc: 'Facilitar áudio reservado ou ligação rápida, pedindo papéis apenas no fechamento.' }
      ],
      estrategias: cfg => [
        `Abrir com Boas-Vindas sigilosas sobre ${cfg.situacao_real}, sem tom sensacionalista.`,
        'Variar a cadência entre D4 (sigilo 100% online sem peças no início), D5 (áudio reservado ou ligação) e D6 (prazo decisivo em 1 ou 2).',
        `Pedir ${cfg.doc_pedir} apenas no fechamento da formalização online, com transparência total sobre os passos.`
      ]
    }
  };

  function getAreaProfile(areaId, isB2B) {
    if (isB2B) return AREA_PROFILES.empresarial_b2b;
    return AREA_PROFILES[areaId] || AREA_PROFILES.consumidor;
  }

  function defTese(cfg) {
    const isB2B = Boolean(cfg.isB2B);
    const serious = isSeriousNiche(cfg);
    const profile = getAreaProfile(cfg.areaId, isB2B);

    const defaultObj2 = isB2B
      ? {
          objecao: 'Preciso alinhar com meu sócio ou financeiro antes de decidir.',
          quebra: 'Faz total sentido envolver quem decide com você. Me passa o contato dele para criarmos um grupo rápido no WhatsApp ou fazermos uma ligação de 10 minutos a três, assim ninguém fica com dúvida.'
        }
      : {
          objecao: 'Preciso conversar com meu cônjuge ou familiar antes de decidir.',
          quebra: 'Faz total sentido decidir junto com a família. Se quiser, podemos montar um grupo rápido aqui no WhatsApp com vocês dois ou fazer uma ligação curta juntos para eu explicar tudo com calma.'
        };

    const defaultObj3 = isB2B
      ? {
          objecao: 'Vocês ficam em outra cidade ou atendem presencialmente?',
          quebra: 'Atuamos em todo o Brasil de forma 100% online, com formalização digital e acompanhamento direto por videochamada e WhatsApp, sem você precisar sair da empresa.'
        }
      : {
          objecao: 'Vocês atendem na minha cidade ou tenho medo de cair em golpe pela internet?',
          quebra: 'Atuamos em todo o Brasil de forma 100% online. Podemos fazer uma chamada de vídeo agora para você me ver, validar nossa equipe e tirar todas as dúvidas com total segurança antes de qualquer formalização.'
        };

    const objecoes = [
      { objecao: cfg.obj1_q, quebra: cfg.obj1_a },
      cfg.obj2 || defaultObj2,
      cfg.obj3 || defaultObj3
    ];

    const gatilhos = cfg.gatilhos || profile.gatilhos;
    const estrategias = cfg.estrategias || profile.estrategias(cfg);

    return {
      id: cfg.id,
      areaId: cfg.areaId,
      group: AREA_LABELS[cfg.areaId] || cfg.areaId,
      label: cfg.label,
      shortLabel: cfg.shortLabel || cfg.label.replace(/\s*\([^)]*\)/g, '').trim(),
      isB2B,
      isSerious: serious,
      commType: isB2B ? 'B2B' : 'B2C',
      defaultBusinessType: cfg.defaultBusinessType || (cfg.id === 'marketing_juridico' ? 'empresa' : 'escritorio'),
      leadExample: cfg.leadExample || (isB2B ? 'Carlos Eduardo' : 'Maria Aparecida'),
      keywords: (cfg.keywords || '') + ' ' + cfg.label + ' ' + (cfg.shortLabel || '') + ' ' + (AREA_LABELS[cfg.areaId] || ''),
      objecoes,
      gatilhos,
      estrategias,
      context: {
        nicho: cfg.situacao_real,
        nicho_plural: cfg.nicho_plural || 'clientes nessa situação',
        situacao_real: cfg.situacao_real,
        gancho_abertura: cfg.gancho_abertura,
        oferta: cfg.oferta,
        dor_principal: cfg.dor_principal,
        objetivo: cfg.objetivo,
        insight_direito: cfg.insight_direito,
        autoridade: cfg.autoridade,
        doc_pedir: cfg.doc_pedir,
        prazo_urgencia: cfg.prazo_urgencia,
        condicao_clara: cfg.condicao_clara,
        p1: cfg.p1,
        p2: cfg.p2,
        p3: cfg.p3,
        obj_especifica: cfg.obj1_a
      }
    };
  }

  const NICHES_LIST = [
    // =========================================================================
    // 1. AGÊNCIAS E EMPRESARIAL (B2B - 4 TESES)
    // =========================================================================
    defTese({
      id: 'marketing_juridico',
      areaId: 'empresarial_b2b',
      label: 'Agência de Marketing Jurídico',
      shortLabel: 'Marketing Jurídico',
      isB2B: true,
      defaultBusinessType: 'empresa',
      leadExample: 'Dr. Marcos Silva',
      keywords: 'agencia marketing juridico advocacia leads trafego captacao clientes b2b',
      situacao_real: 'atrair clientes qualificados pelo digital sem depender só de indicação',
      gancho_abertura: 'Depender só de indicação deixa a entrada de clientes muito imprevisível, e existe um jeito organizado de mudar isso.',
      oferta: 'estruturação de aquisição digital e processo comercial no WhatsApp',
      dor_principal: 'depender só de indicação e ver a entrada de contratos oscilar de um mês para o outro',
      objetivo: 'criar uma rotina constante de atendimentos com clientes realmente prontos para contratar',
      insight_direito: 'muitos escritórios perdem ótimos contatos não por falta de procura, mas porque o atendimento no WhatsApp esfria sem cadência',
      autoridade: 'ajudamos operações jurídicas a alinharem atração, triagem e condução comercial no WhatsApp',
      doc_pedir: 'seu Instagram ou site e a área que você mais quer fortalecer',
      prazo_urgencia: 'cada mês sem processo comercial deixa clientes pesquisando a sua área fecharem com quem responde primeiro',
      condicao_clara: 'olhamos primeiro o momento do seu negócio para propor algo que realmente faça sentido para o seu porte',
      p1: 'Hoje a maior parte dos seus clientes chega por indicação ou vocês já anunciam na internet?',
      p2: 'Quando chega uma mensagem nova no WhatsApp, você mesmo responde ou já tem alguém na triagem?',
      p3: 'Qual área você mais gostaria de ver gerando reuniões toda semana?',
      obj1_q: 'Já contratei agência antes e só chegava gente curiosa que não fechava.',
      obj1_a: 'Isso acontece direto quando a agência só sobe anúncio genérico e larga os contatos sem filtro. Aqui olhamos junto a segmentação, a triagem e a forma de conduzir no WhatsApp.'
    }),

    defTese({
      id: 'bancario_revisional_pj',
      areaId: 'empresarial_b2b',
      label: 'Revisional de Dívidas Bancárias (Empresas)',
      shortLabel: 'Revisional Bancária PJ',
      isB2B: true,
      leadExample: 'Carlos Eduardo',
      keywords: 'revisional dividas bancarias empresas pj capital de giro juros ccb b2b',
      situacao_real: 'parcelas de banco e capital de giro pesando no caixa da empresa',
      gancho_abertura: 'Parcelas de empréstimo e capital de giro pesando no caixa podem ser auditadas antes de qualquer renegociação.',
      oferta: 'auditoria técnica dos contratos bancários da empresa para identificar encargos excessivos',
      dor_principal: 'ver parcelas bancárias e renovações drenando o capital de giro mês após mês',
      objetivo: 'enxergar os números reais da operação bancária e avaliar caminhos para aliviar o caixa da empresa',
      insight_direito: 'muitas empresas renovam capital de giro no automático sem nunca conferir se a taxa aplicada passou bem acima da média de mercado',
      autoridade: 'fazemos auditoria técnica de contratos bancários empresariais antes de sugerir qualquer medida',
      doc_pedir: 'os contratos bancários (CCBs) e o extrato das parcelas pagas',
      prazo_urgencia: 'renegociar dívida sem auditoria prévia costuma somar juros sobre juros e reduzir seu poder de negociação',
      condicao_clara: 'primeiro auditamos os números do contrato para você enxergar a realidade antes de decidir qualquer passo',
      p1: 'Esses contratos mais pesados hoje estão em quais bancos?',
      p2: 'As parcelas ainda estão em dia ou vocês já precisaram renegociar alguma vez?',
      p3: 'O quanto esse pagamento mensal tem travado o fôlego do seu caixa hoje?',
      obj1_q: 'Tenho medo de mexer nisso e perder meu crédito na praça com os bancos.',
      obj1_a: 'Esse receio faz muito sentido. Por isso não saímos brigando por impulso: primeiro fazemos o cálculo técnico para te dar munição segura na negociação ou na estratégia jurídica.'
    }),

    defTese({
      id: 'tributario_execucao_fiscal',
      areaId: 'empresarial_b2b',
      label: 'Defesa em Execução Fiscal (Empresas)',
      shortLabel: 'Execução Fiscal',
      isB2B: true,
      leadExample: 'Roberto Mendes',
      keywords: 'execucao fiscal divida ativa cda penhora sisbajud bloqueio tributario empresas b2b',
      situacao_real: 'cobrança judicial de impostos em dívida ativa ameaçando o caixa da empresa',
      gancho_abertura: 'Receber uma cobrança fiscal exige calma e revisão técnica rápida antes de assinar qualquer parcelamento.',
      oferta: 'auditoria da cobrança fiscal e estruturação da defesa técnica para proteger empresa e sócios',
      dor_principal: 'ficar vulnerável a bloqueio de contas bancárias ou penhora de bens por cobrança fiscal',
      objetivo: 'checar nulidades ou prescrições na cobrança e proteger a continuidade da operação',
      insight_direito: 'muitos empresários correm para parcelar uma dívida ativa que já tinha erros formais ou períodos prescritos que poderiam ser questionados antes',
      autoridade: 'revisamos cobranças em dívida ativa e execuções fiscais para mapear defesas técnicas antes de qualquer acordo precipitado',
      doc_pedir: 'o CNPJ e o número do processo ou da notificação recebida',
      prazo_urgencia: 'depois da citação o prazo corre rápido, e olhar o processo cedo amplia muito as saídas antes de qualquer bloqueio',
      condicao_clara: 'fazemos primeiro o levantamento da situação processual para você saber o risco real e os caminhos possíveis',
      p1: 'A empresa já recebeu uma citação judicial ou por enquanto foi só aviso de dívida ativa?',
      p2: 'Essa cobrança veio da Receita Federal, do Estado ou do Município?',
      p3: 'Já houve alguma restrição em conta ou você está se antecipando?',
      obj1_q: 'Meu contador já está vendo um parcelamento direto no portal.',
      obj1_a: 'O contador é essencial na rotina fiscal, mas parcelar sem revisão jurídica faz a empresa confessar até valores prescritos ou com erros. Vale checar antes de assinar.'
    }),

    defTese({
      id: 'empresarial_registro_marca',
      areaId: 'empresarial_b2b',
      label: 'Registro de Marca no INPI',
      shortLabel: 'Registro de Marca',
      isB2B: true,
      leadExample: 'Thiago Almeida',
      keywords: 'registro de marca inpi nome logotipo propriedade industrial patente b2b',
      situacao_real: 'proteger o nome e o logotipo do negócio contra cópias ou perda de uso',
      gancho_abertura: 'Construir o nome da sua empresa leva anos, e conferir a proteção oficial evita surpresas lá na frente.',
      oferta: 'pesquisa de viabilidade e condução completa do pedido de proteção da marca no INPI',
      dor_principal: 'investir anos construindo nome e clientela sem ter a propriedade oficial da marca',
      objetivo: 'conferir se o nome está livre nas classes certas e protocolar a proteção com segurança',
      insight_direito: 'muita gente acha que ter CNPJ e Instagram já garante o nome do negócio, mas na prática quem protocola primeiro no INPI fica com a prioridade legal',
      autoridade: 'fazemos buscas técnicas detalhadas para evitar que o pedido seja barrado por erro de classe ou conflito oculto',
      doc_pedir: 'o nome da marca, o ramo de atuação e o CNPJ ou CPF',
      prazo_urgencia: 'no registro de marca vale a ordem de chegada, então checar a disponibilidade hoje evita ter que trocar fachada e redes depois',
      condicao_clara: 'primeiro checamos a viabilidade do nome para você saber se o caminho está livre antes de avançar',
      p1: 'Qual é o nome da marca que você quer proteger e há quanto tempo já usa ele?',
      p2: 'Em qual segmento vocês atuam hoje? Já chegou a pesquisar se existe alguma parecida?',
      p3: 'Você quer proteger só o nome ou o nome junto com o logotipo?',
      obj1_q: 'Eu já tenho CNPJ aberto e domínio .com.br nesse nome há anos.',
      obj1_a: 'Esse é o engano mais comum. O CNPJ protege apenas a razão social no seu Estado, mas não impede alguém de registrar a marca no Brasil todo e te notificar para parar de usar.'
    }),

    defTese({
      id: 'bancario_emprestimo_ifood',
      areaId: 'empresarial_b2b',
      label: 'Empréstimos Abusivos em Plataformas (iFood / Delivery)',
      shortLabel: 'Empréstimos iFood B2B',
      isB2B: true,
      leadExample: 'André Figueiredo',
      keywords: 'bancario b2b ifood emprestimo abusivo retencao faturamento restaurante delivery caixa',
      situacao_real: 'plataforma de delivery reter quase todo o faturamento do restaurante para abater empréstimo',
      gancho_abertura: 'Ver a plataforma reter quase todo o faturamento da semana para abater parcelas sufoca o caixa da empresa e da família.',
      oferta: 'auditoria técnica do empréstimo na plataforma e revisão de retenções excessivas sobre o faturamento',
      dor_principal: 'vender bem todo dia no delivery e ver quase todo o repasse retido pela plataforma sem sobrar fôlego para fornecedores',
      objetivo: 'revisar os encargos e retenções da plataforma para avaliar caminhos que devolvam respiro ao fluxo de caixa da empresa',
      insight_direito: 'muitos donos de restaurante aceitam retenções pesadas achando que não há revisão possível, quando a taxa e o bloqueio de repasse podem ser auditados',
      autoridade: 'auditamos operações de crédito em plataformas e bancos para proteger o fluxo de caixa de empresas ativas',
      doc_pedir: 'demonstrativos dos repasses retidos e condições do empréstimo na plataforma',
      prazo_urgencia: 'cada semana de repasse retido sem auditoria drena o capital de giro e compromete o funcionamento da operação',
      condicao_clara: 'fazemos primeiro a análise técnica dos números em ligação para mostrar se há excesso real',
      p1: 'Hoje a plataforma está retendo que percentual dos seus repasses semanais no restaurante?',
      p2: 'Além dessa operação, vocês também possuem outros empréstimos bancários pesando no caixa?',
      p3: 'Essa retenção já começou a apertar o pagamento de fornecedores ou equipe?',
      obj1_q: 'Tenho medo de questionar isso e a plataforma derrubar minha loja no aplicativo.',
      obj1_a: 'Esse receio é muito comum entre donos de restaurante. Nossa equipe analisa o contrato com critério técnico para buscar respiro no caixa de forma segura e formalizada.'
    }),

    // =========================================================================
    // 2. DIREITO TRABALHISTA (B2C - 14 TESES)
    // =========================================================================
    defTese({
      id: 'trab_vinculo_geral',
      areaId: 'trabalhista',
      label: 'Reconhecimento de Vínculo Empregatício',
      shortLabel: 'Reconhecimento de Vínculo',
      leadExample: 'Lucas Pereira',
      keywords: 'trabalhista vinculo empregaticio sem carteira assinada pj registro clt',
      situacao_real: 'trabalhar sem carteira assinada cumprindo horário e ordens fixas',
      gancho_abertura: 'Trabalhar sem registro gera bastante insegurança, e toda conversa aqui acontece com sigilo total.',
      oferta: 'análise trabalhista sobre período sem registro para levantar direitos como FGTS, férias e décimo terceiro',
      dor_principal: 'dar o seu melhor todo dia como funcionário fixo e sair de mãos vazias sem registro nem FGTS',
      objetivo: 'entender se a sua rotina preenche os critérios de emprego e ver o que pode ter ficado para trás',
      insight_direito: 'muita gente deixa de ir atrás porque não assinou contrato nenhum, mas o que conta de verdade são as provas da rotina do dia a dia',
      autoridade: 'orientamos trabalhadores que atuaram sem registro a entenderem exatamente quais provas valem e o que cabe analisar',
      doc_pedir: 'prints de conversas de trabalho, comprovantes de pagamento e datas aproximadas',
      prazo_urgencia: 'quem já saiu tem até 2 anos para cobrar, e deixar o tempo correr pode apagar meses lá de trás',
      condicao_clara: 'olhamos seu caso com calma e sigilo para você decidir sem pressão',
      p1: 'Você ainda está trabalhando lá hoje ou já saiu desse lugar?',
      p2: 'Quanto tempo você ficou trabalhando sem registro e o que fazia no dia a dia?',
      p3: 'Você tinha horário certinho para entrar e sair e respondia para algum chefe lá?',
      obj1_q: 'Mas eu nunca assinei contrato, era tudo combinado só de boca.',
      obj1_a: 'Fica tranquilo que isso é super comum. Prints de WhatsApp combinando horário, comprovantes de Pix do pagamento e colegas que viram sua rotina já ajudam muito a comprovar.'
    }),

    defTese({
      id: 'trab_vinculo_garcons',
      areaId: 'trabalhista',
      label: 'Reconhecimento de Vínculo para Garçons',
      shortLabel: 'Vínculo para Garçons',
      leadExample: 'Diego Nascimento',
      keywords: 'trabalhista vinculo garcom garcons bar restaurante freelancer diarista',
      situacao_real: 'trabalhar fixo como garçom sem carteira assinada em bar ou restaurante',
      gancho_abertura: 'Quem faz escala fixa em bar ou restaurante sem registro muitas vezes fica em dúvida sobre o que é devido no período, e aqui conversamos em sigilo.',
      oferta: 'avaliação trabalhista para garçons que cumprem escala semanal fixa sem registro',
      dor_principal: 'virar noite, feriado e fim de semana como fixo da casa sem receber férias, décimo terceiro ou FGTS',
      objetivo: 'conferir se a sua rotina de escalas se enquadra como emprego fixo e ver o que ficou pendente',
      insight_direito: 'chamar o garçom de freelancer não apaga os direitos quando existe escala fixa toda semana e ordens diretas do gerente',
      autoridade: 'analisamos rotinas de garçons e atendentes para verificar o que cabe cobrar em cima das escalas e pagamentos',
      doc_pedir: 'prints dos grupos ou escalas no WhatsApp e comprovantes de Pix das diárias',
      prazo_urgencia: 'depois de sair do restaurante existe prazo de 2 anos, e cada mês parado pode reduzir o período contado',
      condicao_clara: 'tudo é analisado com sigilo e linguagem simples antes de qualquer decisão sua',
      p1: 'Você ainda está trabalhando nessa casa hoje ou já saiu de lá?',
      p2: 'Quantos dias por semana você costumava fazer lá e por quanto tempo ficou?',
      p3: 'O gerente colocava seu nome na escala fixa toda semana?',
      obj1_q: 'O dono sempre falava que eu era só freelancer e recebia por diária.',
      obj1_a: 'Muitos restaurantes usam esse nome mesmo quando o garçom é fixo. Se você ia toda semana, seguia escala e não podia mandar outra pessoa no lugar, vale muito analisar.'
    }),

    defTese({
      id: 'trab_vinculo_motoboys',
      areaId: 'trabalhista',
      label: 'Reconhecimento de Vínculo para Motoboys',
      shortLabel: 'Vínculo para Motoboys',
      leadExample: 'Bruno Henrique',
      keywords: 'trabalhista vinculo motoboy entregador moto delivery restaurante farmacia',
      situacao_real: 'fazer entregas fixas de moto para uma loja ou restaurante sem registro',
      gancho_abertura: 'Quem faz entregas fixas de moto sem registro costuma ter dúvidas sobre os direitos do período, e aqui você pode tirar tudo em sigilo.',
      oferta: 'análise trabalhista para motoboys que cumprem escala fixa para lojas, farmácias ou restaurantes',
      dor_principal: 'rodar todo dia na chuva e no trânsito para o mesmo lugar sem carteira assinada e sem segurança',
      objetivo: 'avaliar se a sua rotina de entregas se enquadra como emprego fixo e quais direitos entram na conta',
      insight_direito: 'muita gente acha que usar a própria moto tira qualquer direito, mas o que a lei olha é se havia escala fixa e ordens diretas da loja',
      autoridade: 'ajudamos entregadores fixos a organizarem prints de escala e pagamentos para entenderem o que pode ser analisado',
      doc_pedir: 'prints de escalas ou pedidos no WhatsApp e comprovantes das diárias recebidas',
      prazo_urgencia: 'guardar as conversas agora e observar o prazo de 2 anos da saída evita perder provas importantes',
      condicao_clara: 'conversa rápida, sigilosa e direto ao ponto pelo WhatsApp',
      p1: 'Você rodava fixo para qual tipo de lugar (restaurante, farmácia, distribuidora) e ainda está lá?',
      p2: 'Quantos dias por semana você precisava ir e por quanto tempo trabalhou assim?',
      p3: 'Eles te pagavam valor fixo por diária ou semana direto da empresa?',
      obj1_q: 'Mas eu usava minha própria moto e pagava minha gasolina.',
      obj1_a: 'Usar moto própria não impede a análise de vínculo. O mais importante é se você tinha horário fixo, cumpria ordens da loja e trabalhava com frequência lá.'
    }),

    defTese({
      id: 'trab_horas_extras',
      areaId: 'trabalhista',
      label: 'Horas Extras e Banco de Horas Não Pagos',
      shortLabel: 'Horas Extras',
      leadExample: 'Rafael Oliveira',
      keywords: 'trabalhista horas extras banco de horas intervalo almoco ponto britanico',
      situacao_real: 'trabalhar além do horário ou sem intervalo de almoço sem receber por isso',
      gancho_abertura: 'Ficar além do horário ou reduzir o almoço deixa a dúvida se os cálculos do período foram respeitados, e aqui conversamos com total sigilo.',
      oferta: 'análise da sua jornada real, banco de horas e intervalo de almoço para levantar eventuais diferenças',
      dor_principal: 'sair tarde todo dia ou almoçar correndo e sentir que o seu tempo extra simplesmente some no holerite',
      objetivo: 'conferir a sua rotina dos últimos anos para ver o que pode ter ficado sem pagamento',
      insight_direito: 'muita gente aceita o banco de horas achando que está tudo certo, mas quando o ponto não reflete o horário real ou o almoço é cortado, a conta muda bastante',
      autoridade: 'conferimos holerites, espelhos de ponto e rotina real para apontar diferenças que passam batidas',
      doc_pedir: 'alguns holerites, espelho de ponto se tiver e prints de mensagens fora do horário',
      prazo_urgencia: 'a conta trabalhista alcança os últimos 5 anos, então cada mês que passa pode deixar um mês antigo de fora',
      condicao_clara: 'fazemos primeiro a conferência da sua rotina para você saber se existe diferença que compense',
      p1: 'Você ainda está nessa empresa ou já saiu? Qual era seu horário real de entrada e saída?',
      p2: 'Você conseguia fazer 1 hora inteira de almoço ou acabava voltando antes?',
      p3: 'No registro de ponto saía o horário de verdade ou pediam para bater antes e continuar trabalhando?',
      obj1_q: 'Eu não tenho acesso às folhas de ponto antigas da empresa.',
      obj1_a: 'Não precisa se preocupar com isso agora. Mensagens fora do horário, colegas que trabalhavam com você e seus holerites já permitem fazer uma ótima avaliação inicial.'
    }),

    defTese({
      id: 'trab_rescisao_indireta',
      areaId: 'trabalhista',
      label: 'Rescisão Indireta (Falta Grave da Empresa)',
      shortLabel: 'Rescisão Indireta',
      leadExample: 'Camila Santos',
      keywords: 'trabalhista rescisao indireta justa causa empregador fgts atrasado salario atrasado',
      situacao_real: 'querer sair de um emprego onde a empresa atrasa salário ou FGTS sem perder os direitos',
      gancho_abertura: 'Quando o dia a dia no trabalho desgasta e há pendências no contrato, vale conferir seus direitos em sigilo antes de tomar qualquer decisão.',
      oferta: 'análise sobre falhas graves da empresa para avaliar saída pela Justiça sem precisar pedir demissão',
      dor_principal: 'não aguentar mais continuar na empresa, mas ter medo de pedir as contas e abrir mão de FGTS e seguro',
      objetivo: 'verificar se as irregularidades no trabalho permitem encerrar o vínculo preservando os seus direitos',
      insight_direito: 'muita gente pede demissão por cansaço sem saber que falta de depósito de FGTS ou atraso frequente de salário podem abrir caminho para sair sem perder as verbas',
      autoridade: 'orientamos trabalhadores em sigilo antes de assinarem pedido de demissão para evitar decisões irreversíveis',
      doc_pedir: 'extrato do FGTS no aplicativo da Caixa e últimos holerites',
      prazo_urgencia: 'antes de entregar carta de pedido de demissão, vale muito conversar para não abrir mão do que construiu',
      condicao_clara: 'nossa conversa é 100% sigilosa e você só toma alguma atitude quando estiver seguro',
      p1: 'Você recebeu seu salário ou acerto até o dia 7? O que a empresa vem deixando de cumprir hoje?',
      p2: 'Você ainda está trabalhando lá normalmente e há quanto tempo está de casa?',
      p3: 'Você já chegou a conferir no aplicativo se os depósitos do FGTS estão em dia?',
      obj1_q: 'Tenho medo de buscar meus direitos e acabar ficando fichado no mercado.',
      obj1_a: 'Entendo totalmente esse receio. Além de tudo ser conduzido em sigilo, após o encerramento nossa equipe pode auxiliar na solicitação de remoção do seu nome em portais públicos de consulta.',
      obj2: {
        objecao: 'Fiz um acordo informal com o patrão ou tenho consideração pelo tempo de casa.',
        quebra: 'Não se trata de briga nem de atacar ninguém. Enquadramos tudo como um acordo justo formalizado para que você não saia prejudicado nos direitos que ficaram de fora, como FGTS e verbas.'
      },
      estrategias: [
        'Usar o gatilho do dia 7 ("recebeu salário ou acerto até o dia 7?") e nunca demonizar o empregador se o lead demonstrar consideração.',
        'Quebrar o medo de ficar fichado explicando o apoio na remoção de portais públicos após o encerramento e enquadrar como "acordo justo formalizado".',
        'Guiar a formalização online na própria ligação para evitar perda entre o sim verbal e a assinatura, pedindo indicação de colegas da mesma empresa no pós-fechamento.'
      ]
    }),

    defTese({
      id: 'trab_verbas_rescisorias',
      areaId: 'trabalhista',
      label: 'Verbas Rescisórias e FGTS Não Depositado',
      shortLabel: 'Verbas Rescisórias',
      leadExample: 'Marcelo Gomes',
      keywords: 'trabalhista verbas rescisorias acerto demissao fgts multa 40 atraso pagamento',
      situacao_real: 'sair da empresa e não receber o acerto ou descobrir FGTS sem depositar',
      gancho_abertura: 'Sair do emprego e ficar em dúvida sobre o acerto ou o FGTS traz bastante preocupação, e vale conferir se os cálculos foram respeitados.',
      oferta: 'conferência detalhada do acerto rescisório, depósitos de FGTS e eventual multa por atraso',
      dor_principal: 'contar com o dinheiro do acerto depois da demissão e ficar esperando ou descobrir valores faltando',
      objetivo: 'conferir cada centavo do que deveria ter sido pago e avaliar como cobrar a diferença',
      insight_direito: 'a empresa tem 10 dias corridos após o fim do contrato para pagar o acerto, e passar desse prazo pode gerar inclusive uma multa extra de um salário',
      autoridade: 'conferimos termos de rescisão e extratos do FGTS item por item para apontar exatamente onde está a diferença',
      doc_pedir: 'foto do termo de rescisão se tiver, carteira digital e extrato do FGTS',
      prazo_urgencia: 'conferir logo após o desligamento evita que a empresa feche as portas ou suma antes de acertar',
      condicao_clara: 'olhamos os documentos do seu acerto primeiro para te mostrar se realmente falta dinheiro',
      p1: 'Em que data você saiu da empresa e eles chegaram a te pagar alguma parte do acerto?',
      p2: 'Faltaram meses de FGTS na conta da Caixa ou o valor do acerto veio menor do que você esperava?',
      p3: 'Eles chegaram a explicar certinho o que entrou no pagamento da saída?',
      obj1_q: 'Eu já assinei o papel da rescisão quando saí, será que ainda posso reclamar?',
      obj1_a: 'Pode sim. Assinar o papel não valida erro de cálculo, FGTS que não foi depositado nem valor que não caiu na sua conta.'
    }),

    defTese({
      id: 'trab_acidente_trabalho',
      areaId: 'trabalhista',
      label: 'Acidente de Trabalho',
      shortLabel: 'Acidente de Trabalho',
      leadExample: 'Anderson Silva',
      keywords: 'trabalhista acidente de trabalho cat estabilidade indenizacao sequela lesao',
      situacao_real: 'se machucar trabalhando para a empresa e ficar sem orientação ou amparo',
      gancho_abertura: 'Passar por um acidente durante o trabalho exige cuidado primeiro com a sua recuperação e depois clareza sobre seus direitos, sempre em sigilo.',
      oferta: 'orientação trabalhista e análise completa sobre registro do acidente, estabilidade e eventuais reparações',
      dor_principal: 'passar pelo susto de se machucar no trabalho e ainda ficar preocupado com gastos, afastamento ou demissão',
      objetivo: 'verificar todos os seus direitos ligados ao acidente e organizar as provas enquanto estão recentes',
      insight_direito: 'mesmo quando a empresa tenta evitar abrir o comunicado de acidente, existem outras formas de comprovar o ocorrido e avaliar a proteção do seu emprego',
      autoridade: 'orientamos trabalhadores acidentados em cada passo médico e trabalhista para não deixarem direitos escaparem',
      doc_pedir: 'atestados, exames, prontuário do hospital e a CAT se a empresa emitiu',
      prazo_urgencia: 'reunir os documentos do atendimento médico agora facilita muito a comprovação do que aconteceu',
      condicao_clara: 'conversa acolhedora e sigilosa para você entender seus caminhos sem pressa',
      p1: 'Quando aconteceu o acidente e qual parte do corpo você machucou?',
      p2: 'A empresa chegou a emitir a CAT ou você precisou ficar afastado pelo INSS?',
      p3: 'Ficou alguma dor ou limitação depois disso?',
      obj1_q: 'A empresa não quis abrir a CAT e disse que foi descuido meu.',
      obj1_a: 'É muito comum a empresa tentar tirar a responsabilidade. Mas prontuários do dia, exames e testemunhas permitem avaliar o caso independentemente da empresa querer colaborar.'
    }),

    defTese({
      id: 'trab_doenca_ocupacional',
      areaId: 'trabalhista',
      label: 'Doença Ocupacional (LER, Coluna, Burnout)',
      shortLabel: 'Doença Ocupacional',
      leadExample: 'Sandra Regina',
      keywords: 'trabalhista doenca ocupacional ler dort coluna hernia burnout depressao trabalho',
      situacao_real: 'desenvolver problema de coluna, tendinite ou esgotamento pela rotina de trabalho',
      gancho_abertura: 'Quando a rotina pesada do trabalho acaba refletindo na saúde, vale entender seus direitos com calma e total sigilo.',
      oferta: 'análise dos exames e da sua atividade profissional para verificar ligação da doença com o trabalho',
      dor_principal: 'conviver com dor na coluna, nos braços ou esgotamento emocional causados pelo esforço no trabalho e ficar sem apoio',
      objetivo: 'avaliar a ligação do seu quadro de saúde com a rotina de trabalho e ver quais proteções cabem no seu caso',
      insight_direito: 'pouca gente sabe que mesmo quando a pessoa já tinha alguma predisposição, se o esforço repetitivo ou o ambiente agravaram o quadro, a lei permite analisar responsabilidade',
      autoridade: 'analisamos documentação médica e rotina profissional em conjunto para dar um retorno técnico sincero',
      doc_pedir: 'exames recentes, laudos com CID, receitas e carteira de trabalho',
      prazo_urgencia: 'manter os laudos organizados e respeitar o prazo de 2 anos após sair da empresa é fundamental',
      condicao_clara: 'primeiro olhamos seus exames em sigilo para te dizer com honestidade se o caso tem base',
      p1: 'Qual problema de saúde apareceu ou piorou e o que você fazia no trabalho todo dia?',
      p2: 'Você ainda está trabalhando lá, afastado pelo INSS ou já saiu da empresa?',
      p3: 'Você já está fazendo acompanhamento médico para cuidar disso?',
      obj1_q: 'O médico falou que meu problema também pode ter relação com idade ou genética.',
      obj1_a: 'Isso não fecha a porta. Quando o peso, o movimento repetitivo ou a pressão do trabalho pioram uma condição existente, a análise técnica verifica essa contribuição.'
    }),

    defTese({
      id: 'trab_insalubridade',
      areaId: 'trabalhista',
      label: 'Adicional de Insalubridade',
      shortLabel: 'Adicional de Insalubridade',
      leadExample: 'Fabiano Costa',
      keywords: 'trabalhista adicional de insalubridade nr15 ruido calor quimico hospitalar limpeza epi',
      situacao_real: 'trabalhar exposto a barulho forte, calor, químicos ou sujeira pesada sem receber adicional',
      gancho_abertura: 'Quem trabalha exposto a barulho intenso, calor ou produtos químicos muitas vezes fica em dúvida se os adicionais do período foram respeitados.',
      oferta: 'análise técnica das condições do seu trabalho para verificar enquadramento de insalubridade dos últimos 5 anos',
      dor_principal: 'colocar a própria saúde à prova todo dia em ambiente agressivo sem ver o adicional no holerite',
      objetivo: 'checar se a sua função se enquadra nas regras de insalubridade e calcular o que ficou para trás',
      insight_direito: 'muita gente desiste só porque a empresa entregava luva ou protetor, mas nem sempre o EPI elimina o risco de verdade ou é trocado no prazo certo',
      autoridade: 'analisamos funções e ambientes de trabalho todos os dias para verificar se há base técnica para cobrar o adicional',
      doc_pedir: 'carteira de trabalho, alguns holerites e o relato do que você fazia lá',
      prazo_urgencia: 'como a conta olha os últimos 5 anos, cada mês que passa pode deixar um mês antigo fora do alcance',
      condicao_clara: 'primeiro conferimos a sua atividade para te dizer claramente se existe enquadramento',
      p1: 'Você já saiu da empresa ou ainda está com o contrato ativo? Tem interesse em buscar esse direito mesmo trabalhando lá?',
      p2: 'Qual função você fazia e o que mais pesava no ambiente (barulho forte, calor, câmara fria ou químicos)?',
      p3: 'Você chegava a receber algum adicional mensal por trabalhar nessas condições?',
      obj1_q: 'A empresa me dava bota, luva e protetor auricular.',
      obj1_a: 'Entregar equipamento de proteção não elimina automaticamente o direito. O que conta é se o equipamento realmente neutralizava o risco e era trocado no prazo certo, o que avaliamos tecnicamente.',
      estrategias: [
        'Aplicar logo no início a pergunta-filtro de contrato ativo vs. ex-funcionário para evitar curiosos ou candidatos a vaga.',
        'Reforçar que entrega de EPI inadequado não elimina o direito e usar a conversa como porta de entrada para checar horas extras e outras verbas.',
        'Guiar a formalização online durante a ligação com cláusula de avaliação, solicitando documentos completos apenas depois.'
      ]
    }),

    defTese({
      id: 'trab_periculosidade',
      areaId: 'trabalhista',
      label: 'Adicional de Periculosidade (30%)',
      shortLabel: 'Adicional de Periculosidade',
      leadExample: 'Wellington Souza',
      keywords: 'trabalhista adicional de periculosidade 30 eletricidade inflamaveis moto vigilancia seguranca',
      situacao_real: 'trabalhar exposto a risco de vida com moto, eletricidade, inflamáveis ou vigilância sem receber os 30%',
      gancho_abertura: 'Atividades com exposição habitual a risco costumam gerar dúvida sobre o adicional de 30%, e aqui conferimos tudo em sigilo.',
      oferta: 'avaliação da sua função para verificar direito ao adicional de 30% sobre o salário nos últimos 5 anos',
      dor_principal: 'assumir risco real todo dia no serviço sem receber o acréscimo de 30% previsto em lei',
      objetivo: 'conferir se a sua rotina se enquadra na periculosidade para avaliar a cobrança das diferenças',
      insight_direito: 'diferente do que muita gente pensa, não precisa ficar o dia inteiro exposto ao perigo para o adicional ser avaliado, bastando o contato habitual na rotina',
      autoridade: 'verificamos a atividade real de quem trabalha com moto, elétrica, inflamáveis ou segurança para confirmar o enquadramento',
      doc_pedir: 'carteira de trabalho, holerites e descrição rápida do serviço',
      prazo_urgencia: 'a conta alcança os últimos 5 anos, então cada mês adiado pode reduzir o período retroativo',
      condicao_clara: 'fazemos primeiro essa checagem rápida com total transparência',
      p1: 'Qual era sua função e qual risco fazia parte do seu dia a dia (moto, eletricidade, inflamáveis ou segurança)?',
      p2: 'Você ainda está nessa empresa ou já saiu? Quanto tempo ficou nessa função?',
      p3: 'Você chegava a receber o adicional de 30% junto com o salário mensal?',
      obj1_q: 'Eu não mexia com isso o dia inteiro, só em algumas partes do turno.',
      obj1_a: 'Mesmo não sendo o expediente todo, se o contato com o risco fazia parte da sua rotina normal e não era algo raro, vale muito fazer a análise.'
    }),

    defTese({
      id: 'trab_assedio_moral',
      areaId: 'trabalhista',
      label: 'Assédio Moral no Trabalho',
      shortLabel: 'Assédio Moral',
      leadExample: 'Patrícia Moura',
      keywords: 'trabalhista assedio moral humilhacao perseguicao chefia danos morais',
      situacao_real: 'sofrer humilhações, perseguição ou cobranças abusivas no trabalho',
      gancho_abertura: 'Enfrentar situações desgastantes no ambiente de trabalho pede acolhimento e sigilo absoluto para você entender como se proteger com segurança.',
      oferta: 'atendimento sigiloso para analisar provas e orientar o caminho mais seguro diante de assédio no trabalho',
      dor_principal: 'chegar em casa esgotado por humilhações constantes da chefia e não saber como se proteger',
      objetivo: 'avaliar em sigilo o que você já tem registrado e orientar como agir sem se expor à toa',
      insight_direito: 'muita gente acha que não tem prova nenhuma, mas prints de grupos, áudios e o testemunho de colegas costumam ter um peso enorme na análise',
      autoridade: 'atendemos esse tipo de situação com sigilo rigoroso e orientação prática sobre como preservar provas',
      doc_pedir: 'prints de conversas, áudios, e-mails ou atestados médicos se tiver',
      prazo_urgencia: 'salvar essas mensagens em um lugar seguro agora evita perder provas caso o celular ou o grupo seja apagado',
      condicao_clara: 'tudo fica 100% entre nós e você decide cada passo no seu tempo',
      p1: 'O que vem acontecendo lá que mais tem te incomodado e há quanto tempo isso se repete?',
      p2: 'Você ainda está trabalhando lá hoje ou já saiu?',
      p3: 'Você já tem alguma mensagem, áudio ou colega que presenciou essas situações?',
      obj1_q: 'Tenho medo de me expor e acabar piorando o clima no trabalho.',
      obj1_a: 'Você tem toda razão em ser cauteloso. O primeiro passo é só uma conversa sigilosa para analisar o cenário e te mostrar as opções sem a empresa saber de nada.'
    }),

    defTese({
      id: 'trab_estabilidade_gestante',
      areaId: 'trabalhista',
      label: 'Estabilidade da Gestante (Demissão Grávida)',
      shortLabel: 'Estabilidade da Gestante',
      leadExample: 'Amanda Ribeiro',
      keywords: 'trabalhista estabilidade gestante gravida demitida demissao gravidez indenizacao',
      situacao_real: 'ser demitida estando grávida ou descobrir a gravidez logo após sair do emprego',
      gancho_abertura: 'Passar por um desligamento durante a gestação traz preocupação imediata, e vale conferir suas datas com calma e acolhimento.',
      oferta: 'conferência das datas do exame e do desligamento para orientar os direitos de proteção da gestante',
      dor_principal: 'perder a renda justamente durante a gestação, quando você mais precisa de tranquilidade',
      objetivo: 'conferir a data provável do início da gravidez frente ao desligamento para orientar seus direitos',
      insight_direito: 'muitas mães acham que não têm direito porque só descobriram a gravidez depois da demissão ou estavam na experiência, mas a lei olha a data em que a gestação começou',
      autoridade: 'conferimos rapidamente o exame e a rescisão para te dar clareza imediata sobre o enquadramento legal',
      doc_pedir: 'foto do exame ou ultrassom com as semanas e o termo de demissão',
      prazo_urgencia: 'checar essas datas logo agora agiliza muito a orientação para proteger você e o bebê',
      condicao_clara: 'fazemos essa conferência inicial com acolhimento e clareza total',
      p1: 'Em qual data foi a sua demissão e de quantas semanas o exame apontou que você estava?',
      p2: 'Você estava na experiência, aviso prévio ou já era efetiva?',
      p3: 'A empresa chegou a saber da gravidez antes ou você descobriu só depois?',
      obj1_q: 'Mas eu estava no contrato de experiência e nem sabia que estava grávida ainda.',
      obj1_a: 'Justamente por isso vale conferir as datas! A proteção legal considera se a gravidez já havia começado durante o contrato ou aviso prévio, mesmo na experiência.'
    }),

    defTese({
      id: 'trab_desvio_funcao',
      areaId: 'trabalhista',
      label: 'Desvio e Acúmulo de Função',
      shortLabel: 'Desvio de Função',
      leadExample: 'Renato Lima',
      keywords: 'trabalhista desvio de funcao acumulo diferenca salarial cargo salario',
      situacao_real: 'fazer trabalho de um cargo maior ou de dois funcionários ganhando o mesmo salário',
      gancho_abertura: 'Assumir responsabilidades bem maiores do que a função registrada deixa a dúvida se o pagamento acompanhou o seu esforço, e aqui olhamos isso em sigilo.',
      oferta: 'análise trabalhista comparando seu cargo registrado com as atividades cobradas no dia a dia',
      dor_principal: 'carregar responsabilidade de um cargo mais alto ou de duas pessoas e continuar recebendo o salário antigo',
      objetivo: 'verificar se a diferença de atividades tem base para discutir reajuste e diferenças salariais',
      insight_direito: 'quando a empresa passa a exigir tarefas de outro cargo mais complexo sem contrapartida, a Justiça olha o que você fazia de verdade e não só o que está na carteira',
      autoridade: 'avaliamos carteira, holerites e provas da rotina para dizer com franqueza se há fundamento no pedido',
      doc_pedir: 'carteira de trabalho, holerites e prints de cobranças dessas tarefas extras',
      prazo_urgencia: 'a conta olha os últimos 5 anos, então revisar sua rotina agora evita perder meses antigos',
      condicao_clara: 'primeiro olhamos os detalhes do seu caso para te dar um parecer honesto',
      p1: 'Para qual cargo você foi registrado e o que passaram a cobrar de você além disso?',
      p2: 'Há quanto tempo você vem fazendo essas atividades extras e ainda está lá?',
      p3: 'Outras pessoas que faziam essa função maior recebiam um salário mais alto?',
      obj1_q: 'No contrato dizia que eu podia ajudar em outras tarefas quando precisasse.',
      obj1_a: 'Uma ajuda pontual é normal, mas assumir de forma fixa a responsabilidade de outro cargo mais alto sem aumento já foge disso e merece análise.'
    }),

    defTese({
      id: 'trab_reversao_justa_causa',
      areaId: 'trabalhista',
      label: 'Reversão de Demissão por Justa Causa',
      shortLabel: 'Reversão de Justa Causa',
      leadExample: 'Fábio Teixeira',
      keywords: 'trabalhista reversao justa causa demissao indevida fgts seguro desemprego',
      situacao_real: 'ser mandado embora por justa causa de forma injusta ou exagerada',
      gancho_abertura: 'Receber uma demissão por justa causa quando você sente que houve excesso pesa muito, e vale revisar a situação com calma e sigilo.',
      oferta: 'análise técnica do motivo da justa causa para verificar falhas ou excesso na punição da empresa',
      dor_principal: 'sair com justa causa sem motivo proporcional e ficar travado sem acessar o FGTS nem o seguro',
      objetivo: 'revisar o que a empresa alegou e ver se existem falhas para contestar a justa causa na Justiça',
      insight_direito: 'pouca gente sabe que a justa causa exige prova firme e proporcionalidade da empresa, e muitas demissões são aplicadas sem cumprir esses passos legais',
      autoridade: 'analisamos cartas de desligamento, advertências anteriores e o contexto real para apontar se há base para contestação',
      doc_pedir: 'carta de demissão, advertências se recebeu alguma e carteira de trabalho',
      prazo_urgencia: 'reunir os detalhes e mensagens enquanto tudo está fresco fortalece muito a sua versão',
      condicao_clara: 'ouvimos o que aconteceu com atenção e te falamos com franqueza se vale questionar',
      p1: 'Qual motivo a empresa colocou para aplicar a justa causa e quando isso aconteceu?',
      p2: 'Você já tinha recebido advertências pelo mesmo assunto antes ou foi direto para a justa causa?',
      p3: 'Quanto tempo você tinha trabalhado nessa empresa?',
      obj1_q: 'Eu acabei assinando a carta na hora porque fiquei nervoso.',
      obj1_a: 'Assinar a carta só confirma que você recebeu o aviso, não significa que a empresa estava certa. O que vale é se houve prova real e proporcionalidade na punição.'
    }),

    // =========================================================================
    // 3. DIREITO BANCÁRIO (B2C - 12 TESES)
    // =========================================================================
    defTese({
      id: 'bancario_juros_abusivos',
      areaId: 'bancario',
      label: 'Revisão de Juros Abusivos (Empréstimo Pessoal / CREFISA)',
      shortLabel: 'Revisão de Juros Abusivos',
      leadExample: 'Sra. Terezinha Lima',
      keywords: 'bancario revisional juros abusivos emprestimo pessoal crefisa financeira banco',
      situacao_real: 'pagar um empréstimo pessoal onde os juros fizeram a dívida multiplicar',
      gancho_abertura: 'Ver um empréstimo pessoal multiplicar por causa de juros excessivos acontece com muita gente, e vale avaliar se a taxa cobrada está acima do permitido.',
      oferta: 'cálculo comparativo do seu empréstimo frente à taxa média oficial do Banco Central',
      dor_principal: 'pegar um valor pequeno na hora do aperto e ver que no final vai pagar três ou quatro vezes mais',
      objetivo: 'avaliar se a taxa aplicada no seu empréstimo fugiu da média permitida e entender suas opções',
      insight_direito: 'muita gente aceita pagar sem questionar porque assinou o contrato, mas quando a taxa foge muito da média do Banco Central o contrato pode ser revisto',
      autoridade: 'fazemos primeiro a conta exata dos juros do seu contrato para te mostrar se realmente existe abuso',
      doc_pedir: 'o contrato ou extratos bancários mostrando quanto entrou e o valor das parcelas',
      prazo_urgencia: 'conferir a taxa agora evita continuar pagando meses seguidos de encargos excessivos',
      condicao_clara: 'checamos a taxa do seu empréstimo primeiro para você só dar o próximo passo se fizer sentido',
      p1: 'Qual é o banco ou financeira do empréstimo e mais ou menos quanto entrou na sua conta?',
      p2: 'Quanto estão cobrando por mês e em quantas parcelas ficou?',
      p3: 'Esse valor está saindo direto da sua conta todo mês?',
      obj1_q: 'Eu não guardei o papel do contrato, só tenho os descontos na conta.',
      obj1_a: 'Não tem problema nenhum. Só com o valor que entrou, o valor da parcela e a quantidade de meses já conseguimos fazer a checagem inicial da taxa.'
    }),

    defTese({
      id: 'bancario_revisional_veiculo',
      areaId: 'bancario',
      label: 'Revisão de Financiamento de Veículo',
      shortLabel: 'Revisão de Financiamento',
      leadExample: 'Leandro Batista',
      keywords: 'bancario revisional financiamento veiculo carro moto juros abusivos parcelas',
      situacao_real: 'parcelas pesadas no financiamento do carro ou da moto',
      gancho_abertura: 'Parcelas puxadas no financiamento do carro ou da moto muitas vezes escondem taxas extras do banco que podem ser revisadas.',
      oferta: 'auditoria técnica do contrato de financiamento de veículo (juros, tarifas e seguros embutidos)',
      dor_principal: 'pagar em dia todo mês e sentir que no final vai pagar quase dois carros pelo preço de um',
      objetivo: 'avaliar se existem encargos excessivos no financiamento do seu veículo e quais caminhos cabem',
      insight_direito: 'além da taxa de juros, muitos contratos de veículos colocam tarifas de cadastro, avaliação e seguros sem o cliente perceber',
      autoridade: 'comparamos o contrato com os índices oficiais antes de recomendar qualquer medida judicial',
      doc_pedir: 'contrato do financiamento ou carnê com valor financiado e parcelas',
      prazo_urgencia: 'revisar o contrato antes de atrasar parcelas te dá muito mais margem e tranquilidade',
      condicao_clara: 'só sugerimos avançar se o cálculo mostrar diferença concreta que valha a pena para você',
      p1: 'Qual banco financiou o veículo, quanto foi financiado e qual o valor da parcela?',
      p2: 'São quantas parcelas ao todo e quantas você já pagou?',
      p3: 'As parcelas estão em dia ou alguma chegou a atrasar?',
      obj1_q: 'Ouvi falar que revisional de veículo nunca dá em nada.',
      obj1_a: 'Só dá errado quando entram sem fazer conta antes. Por isso primeiro fazemos o cálculo técnico do seu contrato e só indicamos avançar se existir abuso comprovado.'
    }),

    defTese({
      id: 'bancario_revisional_cartao',
      areaId: 'bancario',
      label: 'Revisão de Juros de Cartão de Crédito',
      shortLabel: 'Juros de Cartão de Crédito',
      leadExample: 'Juliana Costa',
      keywords: 'bancario revisional juros cartao de credito rotativo fatura bola de neve',
      situacao_real: 'fatura de cartão de crédito que virou bola de neve no rotativo ou parcelamento',
      gancho_abertura: 'Quando os encargos do cartão de crédito fazem a fatura virar bola de neve, existem caminhos legais para revisar esses excessos sem julgamento.',
      oferta: 'análise da evolução das faturas e encargos do cartão para avaliar revisão e negociação justa',
      dor_principal: 'pagar o mínimo ou parcelar a fatura e ver a dívida continuar subindo todo mês',
      objetivo: 'levantar os encargos aplicados pelo banco e ver quais caminhos existem para estancar essa subida',
      insight_direito: 'muita gente ainda não sabe que regras recentes passaram a limitar o crescimento descontrolado dos juros do rotativo do cartão',
      autoridade: 'analisamos suas faturas para separar o que você realmente gastou do que virou juro sobre juro',
      doc_pedir: 'as últimas faturas do cartão e qualquer proposta de parcelamento enviada',
      prazo_urgencia: 'olhar isso agora impede que o saldo continue multiplicando mês a mês',
      condicao_clara: 'revisamos suas faturas primeiro para te mostrar opções reais que caibam no bolso',
      p1: 'Qual é o banco do cartão e quanto era mais ou menos a fatura antes dos juros dispararem?',
      p2: 'Em quanto está a cobrança hoje e há quanto tempo entrou no rotativo ou parcelamento?',
      p3: 'Você já tentou negociar no aplicativo e as parcelas ficaram fora da realidade?',
      obj1_q: 'Como eu realmente usei o cartão, acho que sou obrigado a aceitar qualquer juro que o banco cobrar.',
      obj1_a: 'Usar o cartão não dá carta branca para o banco cobrar encargos fora dos limites legais. A análise serve justamente para separar a dívida real do excesso.'
    }),

    defTese({
      id: 'bancario_golpe_pix',
      areaId: 'bancario',
      label: 'Fraude e Golpe do Pix',
      shortLabel: 'Golpe do Pix',
      leadExample: 'Eduardo Nogueira',
      keywords: 'bancario fraude golpe do pix invasao conta transferencia indevida med estorno',
      situacao_real: 'perder dinheiro em uma transferência indevida, invasão de conta ou golpe no Pix',
      gancho_abertura: 'Passar por um golpe ou transferência indevida no Pix assusta muito, e isso acontece com gente muito atenta por falhas de segurança do próprio sistema bancário.',
      oferta: 'análise de responsabilidade do banco em casos de fraude, invasão de conta ou golpe no Pix',
      dor_principal: 'ver o dinheiro sumir da conta em segundos e o banco responder de forma automática que não pode fazer nada',
      objetivo: 'checar se houve falha de segurança do banco ou movimentação fora do seu perfil para avaliar os próximos passos',
      insight_direito: 'muita gente desiste na primeira resposta automática do banco, sem saber que a Justiça analisa se a transferência fugiu do padrão normal da conta e se houve falha de segurança',
      autoridade: 'avaliamos boletim de ocorrência, protocolo do MED e histórico da conta para te dar um parecer sincero sobre o caso',
      doc_pedir: 'boletim de ocorrência, comprovantes do Pix e protocolo aberto no banco',
      prazo_urgencia: 'abrir o boletim de ocorrência e registrar a contestação (MED) no banco o mais rápido possível é fundamental',
      condicao_clara: 'olhamos como tudo aconteceu primeiro para te falar com honestidade se há responsabilidade do banco',
      p1: 'Como aconteceu exatamente esse episódio com o Pix e qual foi o valor envolvido?',
      p2: 'Você já chegou a avisar o banco pelo aplicativo sobre o que aconteceu?',
      p3: 'Esse valor saiu bem fora do que você costuma transferir no dia a dia?',
      obj1_q: 'O banco já me mandou mensagem dizendo que a transação foi autenticada e não devolve.',
      obj1_a: 'Essa é a resposta padrão dos bancos quase sempre. O que precisa ser analisado é se eles falharam ao não bloquear uma movimentação atípica ou ao permitir conta fraudulenta.',
      estrategias: [
        'Manter foto humana no WhatsApp e priorizar ligação rápida com postura calma e validação formal do escritório antes de pedir qualquer comprovante (barreira de confiança máxima após golpe).',
        'Nunca prometer devolução garantida do Pix; focar em auditar falha de segurança do banco e movimentação fora do perfil da conta.',
        'Guiar a formalização online na ligação (com cláusula de avaliação) e coletar boletim, protocolo MED e extratos somente após formalizar.'
      ]
    }),

    defTese({
      id: 'bancario_consignado_nao_reconhecido',
      areaId: 'bancario',
      label: 'Empréstimo Consignado Não Reconhecido (Fraude)',
      shortLabel: 'Consignado Não Reconhecido',
      leadExample: 'Sr. José Carlos',
      keywords: 'bancario emprestimo consignado nao reconhecido fraude inss desconto indevido',
      situacao_real: 'desconto de empréstimo no benefício ou salário que você nunca contratou',
      gancho_abertura: 'Descobrir um desconto de empréstimo no benefício ou salário sem ter pedido revolta qualquer um, e vale verificar rápido a origem dessa cobrança.',
      oferta: 'análise urgente de descontos de empréstimo não contratado no benefício ou salário',
      dor_principal: 'ter dinheiro descontado todo mês por um empréstimo que você nunca pediu nem assinou',
      objetivo: 'identificar a origem dessa cobrança que você não reconhece e orientar as medidas para suspender o desconto',
      insight_direito: 'quando alguém não contratou o empréstimo, é o banco quem precisa provar que houve contratação legítima e regular',
      autoridade: 'conferimos o histórico de consignados para localizar exatamente o contrato irregular e orientar a contestação',
      doc_pedir: 'extrato de descontos (Meu INSS ou contracheque) e extrato bancário do período',
      prazo_urgencia: 'agir logo que percebe o desconto ajuda a buscar a suspensão mais rápida na folha',
      condicao_clara: 'primeiro conferimos o seu extrato para identificar certinho a origem da cobrança',
      p1: 'Qual banco está descontando esse valor e quanto está saindo por mês?',
      p2: 'Faz quantos meses que esse desconto começou e chegou a cair algum dinheiro na sua conta?',
      p3: 'Você já tentou falar com o banco sobre isso?',
      obj1_q: 'Caiu um valor na minha conta que eu nem sabia de onde era.',
      obj1_a: 'Mesmo quando o banco deposita sem você pedir, isso não valida um contrato que você nunca autorizou. Vale muito analisar o extrato com cuidado.'
    }),

    defTese({
      id: 'bancario_rmc',
      areaId: 'bancario',
      label: 'Ação de RMC / RCC (Cartão Consignado)',
      shortLabel: 'Ação de RMC / RCC',
      leadExample: 'Dona Maria Helena',
      keywords: 'bancario rmc rcc cartao credito consignado margem inss servidor desconto infinito',
      situacao_real: 'desconto mensal no benefício ou contracheque de um cartão consignado que parece nunca acabar',
      gancho_abertura: 'Um desconto mensal no benefício ou contracheque que nunca termina costuma ser sinal de cartão consignado embutido sem explicação clara.',
      oferta: 'auditoria de descontos de cartão consignado na folha para verificar irregularidade na contratação',
      dor_principal: 'pagar todo mês um desconto no benefício achando que era empréstimo normal e ver a dívida não acabar nunca',
      objetivo: 'verificar se incluíram um cartão consignado sem explicação clara e orientar a revisão dessa cobrança',
      insight_direito: 'muita gente pediu um empréstimo consignado normal e só anos depois descobriu que o banco colocou um cartão consignado sem prazo final',
      autoridade: 'revisamos extratos do INSS e contracheques todos os dias para identificar esse tipo de desconto',
      doc_pedir: 'extrato de empréstimos do Meu INSS ou contracheque recente',
      prazo_urgencia: 'cada mês com esse desconto ativo mantém a cobrança rodando sem reduzir o valor principal',
      condicao_clara: 'olhamos o seu extrato primeiro sem compromisso para confirmar se é mesmo esse caso',
      p1: 'Você recebe pelo INSS ou é servidor público? Qual banco aparece nesse desconto?',
      p2: 'Faz mais ou menos quanto tempo que esse valor vem saindo todo mês?',
      p3: 'Na época, você pediu um empréstimo comum com parcelas fixas ou sabia que era cartão?',
      obj1_q: 'Mas eu cheguei a receber um dinheiro na conta quando fiz o pedido.',
      obj1_a: 'Isso acontece na maioria dos casos. O ponto analisado é se você queria um empréstimo normal e o banco empurrou um cartão sem prazo para terminar sem explicar direito.'
    }),

    defTese({
      id: 'bancario_busca_apreensao',
      areaId: 'bancario',
      label: 'Defesa em Busca e Apreensão de Veículo',
      shortLabel: 'Busca e Apreensão de Veículo',
      leadExample: 'Rodrigo Santana',
      keywords: 'bancario busca e apreensao veiculo carro financiamento atraso mandado oficial',
      situacao_real: 'risco de perder o carro ou a moto financiada por causa de parcelas atrasadas',
      gancho_abertura: 'O receio de perder o carro ou a moto financiada tira a paz de qualquer família, e existem meios legais de defesa para proteger seu bem.',
      oferta: 'consulta imediata de processo e análise técnica de defesa contra busca e apreensão',
      dor_principal: 'ficar tenso todo dia com o risco de perder o veículo que você usa para trabalhar ou levar a família',
      objetivo: 'checar se já existe processo aberto, verificar falhas na notificação do banco e montar a defesa no prazo',
      insight_direito: 'para a apreensão ser válida o banco precisa seguir regras muito rígidas na notificação prévia, e muitos processos têm falhas formais importantes',
      autoridade: 'consultamos imediatamente a situação do contrato e do processo para orientar a defesa com agilidade',
      doc_pedir: 'contrato do financiamento, eventual carta ou mandado e documento do veículo',
      prazo_urgencia: 'nessas situações os prazos correm muito rápido (de 5 a 15 dias), então conferir hoje faz toda diferença',
      condicao_clara: 'primeiro checamos a situação real do seu CPF e do contrato para você agir com segurança',
      p1: 'Hoje você está com parcelas atrasadas, já chegou alguma carta ou o oficial já apareceu?',
      p2: 'Qual é o banco, quantas parcelas atrasaram e quantas você já tinha pago?',
      p3: 'Você depende desse veículo no dia a dia para trabalhar?',
      obj1_q: 'Se eu não tiver o dinheiro todo à vista agora, eu perco o carro de qualquer jeito?',
      obj1_a: 'Nem sempre. Erros na notificação do banco e encargos irregulares no contrato costumam abrir espaço real de defesa e de negociação mais justa.'
    }),

    defTese({
      id: 'bancario_negativacao_indevida',
      areaId: 'bancario',
      label: 'Negativação Indevida (SPC / Serasa)',
      shortLabel: 'Negativação Indevida',
      leadExample: 'Camila Andrade',
      keywords: 'bancario negativacao indevida nome sujo spc serasa danos morais limpar nome',
      situacao_real: 'ter o nome sujo por uma conta já paga, cancelada ou que você nunca fez',
      gancho_abertura: 'Ter o nome restrito por uma conta já paga ou desconhecida gera um transtorno enorme, e vale avaliar a retirada rápida dessa cobrança.',
      oferta: 'análise da restrição indevida para orientar pedido urgente de retirada do nome e avaliação de reparação',
      dor_principal: 'ter o crédito bloqueado e passar constrangimento por uma dívida que já pagou ou nem conhece',
      objetivo: 'entender essa restrição indevida no seu nome e orientar o caminho rápido para regularizar',
      insight_direito: 'quando não há outras restrições legítimas no CPF, a negativação sem dívida real permite pedir urgência na exclusão do nome e avaliar reparação',
      autoridade: 'conferimos seus prints e comprovantes antes de tudo para te orientar com clareza',
      doc_pedir: 'print da consulta no Serasa ou SPC e comprovante de pagamento se tiver',
      prazo_urgencia: 'com o print da restrição já conseguimos analisar rapidamente e orientar o próximo passo',
      condicao_clara: 'olhamos seus prints primeiro sem complicação para confirmar o cenário',
      p1: 'Qual empresa colocou seu nome lá e o que aconteceu (já pagou, cancelou ou nunca contratou)?',
      p2: 'Além dessa cobrança, tem alguma outra pendência no seu CPF hoje?',
      p3: 'Você já chegou a reclamar com a empresa pedindo para tirarem?',
      obj1_q: 'Se eu entrar na Justiça vai demorar meses com meu nome sujo?',
      obj1_a: 'Nesse tipo de ação costuma-se pedir uma decisão de urgência justamente para o juiz avaliar a retirada do nome logo no início.'
    }),

    defTese({
      id: 'bancario_venda_casada',
      areaId: 'bancario',
      label: 'Venda Casada Bancária (Seguro Prestamista)',
      shortLabel: 'Venda Casada Bancária',
      leadExample: 'Paulo Sérgio',
      keywords: 'bancario venda casada seguro prestamista titulo capitalizacao tarifa embutida',
      situacao_real: 'banco embutir seguro ou título de capitalização no empréstimo sem sua escolha',
      gancho_abertura: 'É muito comum o banco incluir seguro ou título junto do empréstimo sem dar escolha livre, e vale conferir se houve cobrança indevida.',
      oferta: 'revisão do contrato bancário para identificar seguros ou títulos embutidos sem escolha livre',
      dor_principal: 'descobrir que pagou mais caro no empréstimo por causa de um seguro que o gerente disse ser obrigatório',
      objetivo: 'verificar se houve seguro ou produto embutido sem sua escolha livre e orientar o que pode ser revisto',
      insight_direito: 'a Justiça já proíbe bancos de obrigarem o cliente a contratar seguro da própria instituição para liberar crédito',
      autoridade: 'revisamos contratos bancários para separar exatamente o que foi embutido sem autorização livre',
      doc_pedir: 'cópia do contrato ou demonstrativo de valores do empréstimo',
      prazo_urgencia: 'conferir o contrato dentro do prazo legal permite avaliar a devolução desses valores',
      condicao_clara: 'olhamos o documento primeiro para te mostrar se houve venda casada de verdade',
      p1: 'Em qual banco foi esse empréstimo e qual item extra colocaram junto (seguro ou capitalização)?',
      p2: 'Você lembra quanto cobraram por esse item e em qual ano assinou?',
      p3: 'O atendente deixou claro que você podia recusar ou disse que era obrigatório?',
      obj1_q: 'O aplicativo do banco só mostra o resumo e eu não tenho o contrato inteiro em mãos.',
      obj1_a: 'Isso é muito comum nos aplicativos bancários. Primeiro fazemos uma simulação de mercado não vinculativa e, após a formalização online com cláusula de saída, nossa equipe te orienta ou auxilia a obter o contrato completo no banco.',
      estrategias: [
        'Usar simulação de mercado não vinculativa (sempre em faixa estimada, nunca promessa fechada) até a leitura integral do contrato.',
        'Explicar que o app do banco mostra apenas o demonstrativo e fechar a formalização online com cláusula de saída ANTES para puxar o contrato completo.',
        'Apresentar o investimento apenas em ligação ou videochamada (Pitch de 4 Etapas), evitando enviar preço por texto.'
      ]
    }),

    defTese({
      id: 'bancario_superendividamento',
      areaId: 'bancario',
      label: 'Superendividamento (Lei 14.181/21)',
      shortLabel: 'Superendividamento',
      leadExample: 'Cláudia Mendes',
      keywords: 'bancario superendividamento lei 14181 repactuacao dividas minimo existencial pf',
      situacao_real: 'dívidas de bancos e cartões consumindo quase toda a renda da casa',
      gancho_abertura: 'Quando as parcelas de bancos e cartões tomam quase toda a renda da casa, existe uma lei criada justamente para reorganizar tudo sem julgamento.',
      oferta: 'análise de enquadramento na lei de repactuação global de dívidas preservando o sustento da família',
      dor_principal: 'trabalhar o mês inteiro e ver quase todo o dinheiro sumir em parcelas sem sobrar para o básico',
      objetivo: 'levantar sua renda e dívidas para avaliar um plano único de pagamento que caiba na sua realidade',
      insight_direito: 'muita gente não conhece a lei federal criada justamente para quem quer pagar suas contas de boa-fé, mas precisa reorganizar tudo sem faltar o essencial em casa',
      autoridade: 'montamos o mapeamento completo de renda, contas básicas e credores para verificar se o caso se enquadra',
      doc_pedir: 'comprovante de renda, lista das dívidas bancárias e principais contas fixas da casa',
      prazo_urgencia: 'pegar novos empréstimos para cobrir parcelas antigas só piora a bola de neve, então parar e organizar agora alivia muito',
      condicao_clara: 'conversa sem julgamento e totalmente transparente para não criar mais peso no seu orçamento',
      p1: 'Hoje mais ou menos quanto da sua renda mensal está indo para parcelas de bancos e cartões?',
      p2: 'Quais dívidas mais tiram o seu sono hoje?',
      p3: 'Esses descontos já estão apertando contas básicas como mercado, aluguel ou remédios?',
      obj1_q: 'Tenho vergonha da situação e medo de os bancos não aceitarem negociar.',
      obj1_a: 'Fica tranquilo, isso acontece com milhões de famílias. A lei existe justamente para levar os credores a uma mesa de conciliação respeitando o mínimo para o seu sustento.'
    }),

    defTese({
      id: 'bancario_superendividamento_servidores',
      areaId: 'bancario',
      label: 'Superendividamento para Servidores Públicos',
      shortLabel: 'Superendividamento Servidores',
      leadExample: 'Prof. Marcelo Tavares',
      keywords: 'bancario superendividamento servidores publicos consignado contracheque margem',
      situacao_real: 'contracheque sufocado por consignados e empréstimos bancários',
      gancho_abertura: 'Ver o contracheque tomado por consignados e débitos bancários tira o fôlego de qualquer servidor, e existe caminho legal e discreto para proteger sua renda.',
      oferta: 'análise do comprometimento do contracheque e estratégia de repactuação pela Lei do Superendividamento',
      dor_principal: 'ver o salário cair quase zerado por causa da soma de consignados e débitos em conta',
      objetivo: 'analisar todos os descontos para verificar caminhos legais que preservem o sustento da família',
      insight_direito: 'muitos servidores acham que não dá para questionar a soma de consignados com empréstimos em conta, mas a lei protege o mínimo existencial',
      autoridade: 'avaliamos contracheques e contratos de servidores municipais, estaduais e federais com total discrição',
      doc_pedir: 'os últimos 3 contracheques, lista dos bancos e despesas fixas da família',
      prazo_urgencia: 'interromper renovações de consignado agora evita que o salário fique preso por mais anos',
      condicao_clara: 'conversa 100% reservada, sem julgamento e com total clareza sobre cada passo',
      p1: 'Você é servidor municipal, estadual ou federal e qual parte do salário os descontos estão levando hoje?',
      p2: 'Os descontos acontecem só na folha ou o banco também puxa direto da conta corrente?',
      p3: 'Isso já está apertando contas essenciais da casa?',
      obj1_q: 'Isso pode me trazer algum problema no órgão público onde trabalho?',
      obj1_a: 'De forma alguma. É uma medida civil de proteção ao consumidor prevista em lei federal e não gera nenhum prejuízo ao seu cargo.'
    }),

    defTese({
      id: 'bancario_tarifas',
      areaId: 'bancario',
      label: 'Cobrança Indevida de Tarifas Bancárias',
      shortLabel: 'Tarifas Bancárias Indevidas',
      leadExample: 'Valdir Oliveira',
      keywords: 'bancario tarifas bancarias cesta servicos cessao cobranca indevida conta corrente',
      situacao_real: 'descontos mensais de pacotes ou tarifas na conta que você nunca autorizou',
      gancho_abertura: 'Descontos mensais de pacotes ou cestas na conta sem você ter pedido acontecem direto, e vale avaliar se essa cobrança do banco é irregular.',
      oferta: 'auditoria dos extratos bancários para conferir cobranças de tarifas sem contratação clara',
      dor_principal: 'ver dinheiro saindo todo mês da conta por pacotes que você nem usa nem contratou',
      objetivo: 'somar o que foi descontado ao longo dos anos e avaliar pedido de cancelamento e devolução',
      insight_direito: 'muita gente não sabe que todo cliente tem direito a um pacote gratuito de serviços essenciais e não pode ser cobrado por cesta sem consentimento claro',
      autoridade: 'revisamos extratos para verificar há quanto tempo a cobrança acontece e se houve falha do banco',
      doc_pedir: 'extratos bancários mostrando o nome e o valor das tarifas descontadas',
      prazo_urgencia: 'conferir o extrato agora ajuda a encerrar o desconto mensal e avaliar o período retroativo',
      condicao_clara: 'olhamos seu extrato primeiro para confirmar se realmente existe cobrança irregular',
      p1: 'Qual é o banco e esse desconto de tarifa ou cesta ainda está caindo todo mês?',
      p2: 'Faz mais ou menos quanto tempo que estão descontando e qual o valor por mês?',
      p3: 'Você já pediu para cancelar no banco e continuaram cobrando?',
      obj1_q: 'O valor por mês parece baixo, vale a pena olhar isso?',
      obj1_a: 'Quando somamos vários anos de cobranças mensais, o acumulado costuma surpreender bastante, além de cortar de vez um gasto que sai todo mês.'
    }),

    // =========================================================================
    // 4. DIREITO PREVIDENCIÁRIO (B2C - 12 TESES)
    // =========================================================================
    defTese({
      id: 'prev_bpc_autismo_tdah',
      areaId: 'previdenciario',
      label: 'BPC / LOAS para Autismo (TEA) e TDAH',
      shortLabel: 'BPC / LOAS Autismo e TDAH',
      leadExample: 'Mariana Souza',
      keywords: 'previdenciario bpc loas autismo tea tdah crianca deficiencia inss salario minimo',
      situacao_real: 'buscar o apoio mensal do INSS para famílias que convivem com autismo ou TDAH',
      gancho_abertura: 'Cuidar de quem convive com autismo ou TDAH envolve dedicação diária, e vale verificar com calma se a família preenche os requisitos do apoio mensal do INSS.',
      oferta: 'análise de elegibilidade, laudos e CadÚnico para orientar o pedido assistencial corretamente',
      dor_principal: 'arcar com terapias e cuidados diários sem saber se a família tem direito ao apoio mensal ou após uma negativa do INSS',
      objetivo: 'verificar com calma se a sua família preenche os requisitos para o apoio mensal do INSS',
      insight_direito: 'muitas famílias desistem achando que a renda passou um pouco do limite, sem saber que gastos comprovados com terapias, remédios e saúde podem ser analisados na Justiça',
      autoridade: 'ajudamos famílias a organizarem laudos e CadÚnico de forma clara antes de enfrentar a avaliação do INSS',
      doc_pedir: 'laudo médico com CID, comprovante do CadÚnico e dados da renda da casa',
      prazo_urgencia: 'deixar os documentos certos antes do pedido evita meses de espera ou negativa por detalhe simples',
      condicao_clara: 'primeiro conferimos a realidade da família com calma para te dizer se há enquadramento',
      p1: 'Esse atendimento é para o seu filho ou para outro familiar? Vocês já fazem acompanhamento com especialista?',
      p2: 'Quantas pessoas moram na casa hoje e o CadÚnico já está atualizado?',
      p3: 'Vocês já chegaram a tentar pedir no INSS antes ou seria a primeira vez?',
      obj1_q: 'A renda da minha casa passa um pouquinho de um quarto do salário mínimo.',
      obj1_a: 'Esse é o motivo que mais faz famílias desistirem sem saber que na Justiça podem ser descontados gastos com saúde, terapias e medicamentos. Vale muito fazer a conta completa.'
    }),

    defTese({
      id: 'prev_bpc_idoso',
      areaId: 'previdenciario',
      label: 'BPC / LOAS para Idoso (65+ anos)',
      shortLabel: 'BPC / LOAS Idoso',
      leadExample: 'Sr. Antônio Carlos',
      keywords: 'previdenciario bpc loas idoso 65 anos assistencial inss salario minimo',
      situacao_real: 'conseguir apoio mensal do INSS para idoso com 65 anos ou mais sem aposentadoria',
      gancho_abertura: 'Chegar aos 65 anos merece tranquilidade e respeito, e muitas famílias não sabem que existe um apoio mensal do INSS mesmo sem nunca ter pago carnê.',
      oferta: 'verificação de requisitos, CadÚnico e renda familiar para pedido assistencial do idoso',
      dor_principal: 'chegar aos 65 anos sem renda própria ou travar na burocracia do INSS e do CadÚnico',
      objetivo: 'conferir idade, grupo familiar e cadastro para encaminhar o pedido da forma correta',
      insight_direito: 'muita gente deixa de pedir porque o idoso nunca pagou carnê do INSS, sem saber que esse benefício assistencial não exige contribuição anterior',
      autoridade: 'orientamos idosos e familiares passo a passo na conferência do CadÚnico e da renda para evitar erros no pedido',
      doc_pedir: 'RG e CPF de quem mora na casa e comprovante atualizado do CadÚnico',
      prazo_urgencia: 'protocolar certinho desde o começo evita meses de atraso por exigência simples no cadastro',
      condicao_clara: 'explicamos tudo de um jeito bem simples pelo WhatsApp antes de qualquer passo',
      p1: 'Esse atendimento é para você mesmo ou para um familiar? A pessoa já completou 65 anos?',
      p2: 'Quem mora na mesma casa hoje e já existe cadastro no CadÚnico?',
      p3: 'Já tentaram dar entrada no INSS antes ou seria o primeiro pedido?',
      obj1_q: 'Ele nunca contribuiu com o INSS na vida, tem como pedir mesmo assim?',
      obj1_a: 'Tem sim! Esse benefício é assistencial e foi criado justamente para idosos com 65 anos ou mais em situação de vulnerabilidade, sem precisar ter pago INSS.'
    }),

    defTese({
      id: 'prev_aposentadoria',
      areaId: 'previdenciario',
      label: 'Aposentadoria (Idade e Regras de Transição)',
      shortLabel: 'Aposentadoria',
      leadExample: 'José Roberto',
      keywords: 'previdenciario aposentadoria idade tempo contribuicao inss reforma transicao pontos',
      situacao_real: 'saber se já pode se aposentar e qual regra traz o melhor valor no INSS',
      gancho_abertura: 'Depois de anos de trabalho, conferir direitinho as regras do INSS evita escolher uma opção desfavorável na hora de se aposentar.',
      oferta: 'auditoria completa do extrato CNIS e análise das regras de transição da aposentadoria',
      dor_principal: 'pedir sozinho no aplicativo e descobrir tarde demais que aceitou uma regra pior ou que faltou tempo no registro',
      objetivo: 'conferir todo o seu histórico de trabalho e identificar a regra mais favorável para o seu caso',
      insight_direito: 'o simulador automático do Meu INSS frequentemente ignora períodos antigos, pendências na carteira e tempo especial, o que pode derrubar o valor do benefício',
      autoridade: 'revisamos o CNIS junto com as carteiras de trabalho antes do pedido para evitar prejuízo definitivo',
      doc_pedir: 'extrato do CNIS no Meu INSS e fotos das carteiras de trabalho',
      prazo_urgencia: 'as regras de transição sobem todo ano, então conferir seu histórico agora ajuda a escolher o momento certo',
      condicao_clara: 'primeiro conferimos o seu tempo e extrato para você ter clareza total antes de protocolar',
      p1: 'Qual é a sua idade hoje e mais ou menos quantos anos de contribuição você soma?',
      p2: 'Você já chegou a dar entrada pelo aplicativo ou ainda vai fazer o pedido?',
      p3: 'Teve algum emprego antigo que não aparece direito no sistema do INSS?',
      obj1_q: 'Mas eu mesmo consigo clicar e pedir pelo aplicativo Meu INSS.',
      obj1_a: 'Conseguir consegue, mas o aplicativo não corrige pendências nem compara todas as regras com precisão. Um erro ali pode significar receber menos pelo resto da vida.'
    }),

    defTese({
      id: 'prev_aposentadoria_rural',
      areaId: 'previdenciario',
      label: 'Aposentadoria Rural',
      shortLabel: 'Aposentadoria Rural',
      leadExample: 'Dona Francisca',
      keywords: 'previdenciario aposentadoria rural roca campo agricultura lavrador 55 60 anos',
      situacao_real: 'se aposentar mais cedo por ter trabalhado na roça ou no campo',
      gancho_abertura: 'Quem dedicou a vida ao trabalho na roça tem regras próprias no INSS, e vale verificar com paciência se já fechou os requisitos.',
      oferta: 'levantamento e organização de provas rurais para pedido de aposentadoria no campo',
      dor_principal: 'ter trabalhado a vida inteira na roça e ficar perdido com os papéis que o INSS pede para comprovar',
      objetivo: 'verificar com paciência se o tempo trabalhado no campo já preenche os requisitos do INSS',
      insight_direito: 'muita gente do campo desiste achando que precisa de nota fiscal no próprio nome, mas certidões antigas, documento dos pais e declaração do sindicato podem ajudar muito',
      autoridade: 'orientamos trabalhadores rurais na organização das provas para evitar negativas por documento incompleto',
      doc_pedir: 'RG/CPF e documentos antigos que mostrem a atividade na roça (sindicato, notas, certidões)',
      prazo_urgencia: 'quem já tem 55 anos (mulher) ou 60 anos (homem) e 15 anos na roça já pode conferir os papéis agora',
      condicao_clara: 'olhamos o que você já tem em casa de um jeito simples pelo WhatsApp',
      p1: 'Esse atendimento é para você ou para um familiar? Qual a idade hoje?',
      p2: 'O trabalho sempre foi na roça em família ou teve períodos registrados na cidade também?',
      p3: 'Já chegaram a tentar pedir no INSS antes ou querem saber quais papéis servem?',
      obj1_q: 'Eu quase não tenho documento da terra no meu nome.',
      obj1_a: 'Fica tranquilo que isso acontece com quase todo mundo do campo. Certidão de casamento, nascimento dos filhos, histórico escolar e papéis dos pais costumam ajudar bastante.'
    }),

    defTese({
      id: 'prev_aposentadoria_esp_industria',
      areaId: 'previdenciario',
      label: 'Aposentadoria Especial (Indústria)',
      shortLabel: 'Aposentadoria Especial Indústria',
      leadExample: 'Marcos Vinícius',
      keywords: 'previdenciario aposentadoria especial industria ruido calor quimico ppp ltcat',
      situacao_real: 'aproveitar anos de trabalho em fábrica com ruído, calor ou químicos para se aposentar melhor',
      gancho_abertura: 'Anos trabalhados em fábrica com barulho forte, calor ou químicos podem contar de forma diferenciada no INSS, e vale conferir se esse período foi considerado.',
      oferta: 'auditoria de PPPs e períodos especiais na indústria para melhorar ou antecipar a aposentadoria',
      dor_principal: 'trabalhar décadas em fábrica barulhenta ou quente e ver o INSS ignorar esse tempo por erro no documento da empresa',
      objetivo: 'verificar se os seus anos de trabalho em ambiente industrial podem contar como tempo especial no INSS',
      insight_direito: 'muitos PPPs vêm preenchidos de forma incompleta ou dizendo que o EPI resolveu tudo, o que leva o INSS a cortar anos importantes sem que o trabalhador saiba',
      autoridade: 'auditamos PPPs e carteiras de trabalhadores industriais para corrigir falhas antes de protocolar',
      doc_pedir: 'carteiras de trabalho, extrato CNIS e os PPPs das fábricas onde trabalhou',
      prazo_urgencia: 'pedir e conferir o PPP enquanto a empresa está aberta evita dor de cabeça lá na frente',
      condicao_clara: 'primeiro olhamos seus documentos e PPPs para te mostrar exatamente o que pode ser aproveitado',
      p1: 'Qual a sua idade hoje e em qual função na indústria você trabalhou exposto a esses agentes?',
      p2: 'Mais ou menos quantos anos você trabalhou nesse ambiente e já chegou a pedir no INSS?',
      p3: 'O INSS já chegou a negar algum período especial seu?',
      obj1_q: 'No meu PPP está escrito que eu usava protetor auricular.',
      obj1_a: 'Mesmo com essa anotação, quando o ruído passa do limite legal os tribunais costumam analisar o período como especial. Por isso vale muito revisar o PPP tecnicamente.'
    }),

    defTese({
      id: 'prev_aposentadoria_esp_caminhoneiros',
      areaId: 'previdenciario',
      label: 'Aposentadoria Especial para Caminhoneiros',
      shortLabel: 'Aposentadoria Caminhoneiros',
      leadExample: 'Sérgio Rodrigues',
      keywords: 'previdenciario aposentadoria especial caminhoneiros motorista caminhao 25 anos estrada',
      situacao_real: 'usar os anos de estrada dirigindo caminhão para se aposentar com condições especiais',
      gancho_abertura: 'Quem passou anos na estrada dirigindo caminhão merece atenção especial na contagem do INSS para não deixar tempo de fora.',
      oferta: 'análise previdenciária do tempo de estrada para caminhoneiros registrados ou autônomos',
      dor_principal: 'passar décadas na boleia enfrentando vibração e peso e não saber como comprovar isso no INSS',
      objetivo: 'verificar se o seu tempo de estrada no caminhão preenche os requisitos especiais no INSS',
      insight_direito: 'muitos caminhoneiros autônomos acham que só quem tem carteira assinada consegue analisar tempo especial, quando notas de frete, CNH e laudo também entram na avaliação',
      autoridade: 'analisamos históricos de motoristas CLT e autônomos para orientar quais documentos realmente contam',
      doc_pedir: 'CNH, extrato CNIS, PPPs se registrado ou notas e recibos de frete se autônomo',
      prazo_urgencia: 'juntar papéis antigos de transportadoras fica mais difícil com o tempo, então vale checar logo',
      condicao_clara: 'tudo bem direto pelo WhatsApp para não atrapalhar sua rotina na estrada',
      p1: 'Qual a sua idade hoje e há quantos anos você trabalha no caminhão (registrado ou autônomo)?',
      p2: 'Você conseguiu manter as contribuições do INSS em dia nesse período?',
      p3: 'Já chegou a pedir no INSS ou quer conferir quanto tempo fecha?',
      obj1_q: 'Eu sempre fui caminhoneiro autônomo e não tenho PPP de empresa.',
      obj1_a: 'Fica tranquilo! Para autônomo a avaliação olha outros comprovantes da atividade, como CNH, notas de frete, recibos e laudo técnico.'
    }),

    defTese({
      id: 'prev_auxilio_doenca',
      areaId: 'previdenciario',
      label: 'Auxílio-Doença (Incapacidade Temporária)',
      shortLabel: 'Auxílio-Doença',
      leadExample: 'Cláudio Ferreira',
      keywords: 'previdenciario auxilio doenca incapacidade temporaria pericia inss negado afastamento',
      situacao_real: 'estar sem conseguir trabalhar por problema de saúde e ter o benefício negado ou cortado pelo INSS',
      gancho_abertura: 'Não conseguir trabalhar como antes por uma questão de saúde e enfrentar negativa no INSS traz muita insegurança, e vale verificar se o seu caso foi analisado corretamente.',
      oferta: 'análise dos laudos médicos e da carta do INSS para orientar recurso ou ação de benefício por incapacidade',
      dor_principal: 'não ter condições físicas de voltar ao trabalho e ouvir na perícia rápida que estaria apto',
      objetivo: 'verificar se os requisitos do INSS foram analisados corretamente diante da sua situação de saúde',
      insight_direito: 'muitos pedidos são negados no INSS por um detalhe simples faltando no laudo médico (como prazo de afastamento ou ligação com a função), e não porque a pessoa não tem direito',
      autoridade: 'olhamos cada detalhe dos seus exames e da carta de indeferimento para orientar o caminho mais seguro',
      doc_pedir: 'laudos e atestados recentes com CID, exames e a carta de negativa do INSS',
      prazo_urgencia: 'agir logo após a negativa ajuda a não perder a qualidade de segurado nem os prazos de recurso',
      condicao_clara: 'analisamos seus laudos com cuidado primeiro para te orientar com sinceridade',
      p1: 'Qual problema de saúde está te impedindo de trabalhar hoje e há quanto tempo você está afastado?',
      p2: 'Você já passou pela perícia do INSS e foi negado ou ainda vai pedir?',
      p3: 'Você continua passando por acompanhamento médico para cuidar desse quadro?',
      obj1_q: 'O perito do INSS mal olhou meus exames e disse que eu podia trabalhar.',
      obj1_a: 'Infelizmente isso acontece muito nas perícias administrativas. Na via judicial um médico perito analisa sua história com muito mais calma e atenção.',
      estrategias: [
        'Priorizar casos em que o benefício já foi negado pelo INSS e manter linguagem ultra simples (sem siglas como DER, NB ou perícia biopsicossocial).',
        'Ligar ANTES de enviar qualquer link de formalização online; quando o contato vier pelo Instagram, incluir o familiar decisor desde o início.',
        'Rodar a cadência completa de 7 dias nos leads silenciosos (metade dos leads não responde no primeiro contato) e pedir laudos apenas após formalizar.'
      ]
    }),

    defTese({
      id: 'prev_auxilio_acidente',
      areaId: 'previdenciario',
      label: 'Auxílio-Acidente (Sequela Permanente)',
      shortLabel: 'Auxílio-Acidente',
      leadExample: 'Marcos Antônio',
      keywords: 'previdenciario auxilio acidente sequela reducao capacidade indenizatorio inss',
      situacao_real: 'ficar com sequela ou limitação física depois de um acidente e continuar trabalhando',
      gancho_abertura: 'Quando um acidente deixa alguma limitação no dia a dia, muita gente não sabe que o INSS prevê análise de um apoio mensal mesmo continuando no trabalho.',
      oferta: 'análise de elegibilidade para o benefício mensal do INSS destinado a quem ficou com sequela após acidente',
      dor_principal: 'conviver com uma limitação no corpo depois de um acidente sem saber que pode existir um apoio mensal mesmo trabalhando',
      objetivo: 'verificar com calma o seu histórico após o acidente e entender se há direito ao apoio mensal do INSS',
      insight_direito: 'muita gente que sofreu acidente (no trabalho ou até no trânsito) não sabe que a lei prevê análise de um benefício mensal pago mesmo continuando de carteira assinada',
      autoridade: 'conferimos seus exames antigos e sua situação no INSS para confirmar se existe elegibilidade real',
      doc_pedir: 'exames e laudos da lesão, prontuário da época e carteira de trabalho',
      prazo_urgencia: 'mesmo que o acidente tenha sido há anos, conferir agora evita deixar meses de direito sem análise',
      condicao_clara: 'olhamos primeiro seus exames e datas para te responder com total clareza se vale avançar',
      p1: 'Quando aconteceu esse acidente e em qual hospital você passou pelo atendimento na época?',
      p2: 'Na época do acidente você trabalhava de carteira assinada ou contribuía ao INSS?',
      p3: 'Ficou alguma limitação no dia a dia depois da recuperação e você já chegou a pedir algo no INSS?',
      obj1_q: 'Mas eu já voltei a trabalhar registrado, achei que não podia receber nada do INSS.',
      obj1_a: 'Esse é justamente o detalhe que quase ninguém sabe! Esse benefício tem caráter indenizatório pela sequela e pode ser analisado mesmo continuando de carteira assinada.',
      estrategias: [
        'Filtrar logo no início se contribuiu ao INSS na época do acidente (descartar DPVAT e cesta básica) e adotar postura de médico para identificar benefícios paralelos na família.',
        'Evitar pedir laudo formalmente no começo: puxar o gancho natural do hospital onde foi atendido e valorizar com entusiasmo se o lead já mencionar exames.',
        'Fechar a formalização online por telefone com cláusula de avaliação ANTES de exigir toda a pilha de exames, enquadrando o êxito como divisão de ganho.'
      ]
    }),

    defTese({
      id: 'prev_salario_maternidade',
      areaId: 'previdenciario',
      label: 'Salário-Maternidade',
      shortLabel: 'Salário-Maternidade',
      leadExample: 'Juliana Oliveira',
      keywords: 'previdenciario salario maternidade auxilio bebe gestante mae desempregada mei inss',
      situacao_real: 'verificar se tem direito ao apoio do INSS pelo nascimento do bebê mesmo desempregada ou MEI',
      gancho_abertura: 'Cuidar de um bebê recém-nascido já ocupa o dia inteiro, e muitas mães nem sabem que podem verificar o apoio do INSS mesmo desempregadas ou como MEI.',
      oferta: 'conferência do extrato CNIS e orientação para pedido de salário-maternidade no INSS',
      dor_principal: 'estar cuidando do bebê sem saber se pode receber o benefício por ter saído do emprego antes ou pagar MEI',
      objetivo: 'checar suas contribuições anteriores no INSS para confirmar se existe elegibilidade',
      insight_direito: 'muitas mães que saíram do emprego antes de engravidar acham que perderam o direito, mas ainda podem estar cobertas pelo período de graça do INSS',
      autoridade: 'conferimos as datas no seu extrato do Meu INSS para confirmar rapidamente se o caso se enquadra',
      doc_pedir: 'certidão de nascimento do bebê, carteira de trabalho e extrato CNIS',
      prazo_urgencia: 'dá para conferir e pedir até 5 anos após o parto, então olhar seu extrato agora já tira essa dúvida',
      condicao_clara: 'fazemos essa verificação inicial de forma bem simples pelo WhatsApp',
      p1: 'Seu bebê já nasceu ou você está gestante? Se já nasceu, qual a data de nascimento?',
      p2: 'Antes do parto você trabalhava registrada, pagava MEI ou tinha saído do emprego recentemente?',
      p3: 'Você já tentou pedir pelo aplicativo ou ainda vai conferir se tem direito?',
      obj1_q: 'Eu estava desempregada quando engravidei, será que dá certo mesmo?',
      obj1_a: 'Quem trabalhou de carteira assinada costuma manter cobertura no INSS por 12 a 36 meses depois da saída. Uma olhada rápida nas datas do seu CNIS já esclarece.'
    }),

    defTese({
      id: 'prev_salario_maternidade_pescadoras',
      areaId: 'previdenciario',
      label: 'Salário-Maternidade para Pescadoras Artesanais',
      shortLabel: 'Salário-Maternidade Pescadoras',
      leadExample: 'Raimunda Nonata',
      keywords: 'previdenciario salario maternidade pescadora artesanal pesca rgp colonia inss',
      situacao_real: 'pedir o benefício maternidade para mães que trabalham com pesca artesanal',
      gancho_abertura: 'Mães que trabalham com pesca artesanal têm regras próprias no INSS, e vale verificar com simplicidade o que cabe no seu caso.',
      oferta: 'análise dos comprovantes da pesca artesanal e orientação para pedido no INSS',
      dor_principal: 'esbarrar na burocracia do INSS por causa do registro da pesca ou ter o pedido negado',
      objetivo: 'verificar com simplicidade se os requisitos do benefício maternidade na pesca artesanal já estão completos',
      insight_direito: 'a pescadora artesanal tem regras próprias como segurada especial e não precisa pagar carnê mensal quando comprova a atividade na pesca',
      autoridade: 'ajudamos mães pescadoras a organizarem as provas da atividade pesqueira de forma simples pelo celular',
      doc_pedir: 'RG/CPF, certidão de nascimento do bebê e comprovantes da pesca ou colônia',
      prazo_urgencia: 'se o bebê nasceu nos últimos 5 anos e você ainda não pediu, vale conferir seus papéis agora',
      condicao_clara: 'resolvemos a análise pelo WhatsApp em linguagem simples e sem burocracia',
      p1: 'Seu bebê já nasceu ou você está grávida agora?',
      p2: 'Você tem carteirinha da pesca (RGP) ou ligação com colônia de pescadores?',
      p3: 'Já chegou a pedir no INSS antes ou seria a primeira vez?',
      obj1_q: 'Minha carteira de pescadora está atrasada ou em andamento.',
      obj1_a: 'Não precisa desistir por causa disso. Podemos olhar outros comprovantes da colônia e da atividade na pesca que também entram na análise.'
    }),

    defTese({
      id: 'prev_planejamento',
      areaId: 'previdenciario',
      label: 'Planejamento Previdenciário',
      shortLabel: 'Planejamento Previdenciário',
      leadExample: 'Ricardo Nogueira',
      keywords: 'previdenciario planejamento simulacao aposentadoria cnis contribuicao valor',
      situacao_real: 'organizar as contribuições do INSS para não pagar à toa e escolher a melhor aposentadoria',
      gancho_abertura: 'Organizar suas contribuições no INSS com calma ajuda a evitar pagamentos desnecessários e escolher o melhor caminho para o seu futuro.',
      oferta: 'estudo matemático completo do seu CNIS com projeção de cenários de aposentadoria',
      dor_principal: 'pagar guia do INSS no escuro sem saber se está contribuindo no valor certo ou deixando lacunas no cadastro',
      objetivo: 'organizar seu histórico previdenciário e traçar um plano claro de contribuição para o melhor futuro',
      insight_direito: 'muita gente descobre tarde demais que pagou anos acima do necessário ou deixou pendências simples no CNIS que mudam todo o cálculo',
      autoridade: 'montamos estudos previdenciários personalizados com números reais para guiar sua decisão',
      doc_pedir: 'extrato CNIS completo do Meu INSS e carteiras de trabalho',
      prazo_urgencia: 'cada mês contribuindo sem cálculo pode ser dinheiro desperdiçado no INSS',
      condicao_clara: 'explicamos exatamente o que entra no estudo e o valor fechado antes de iniciar',
      p1: 'Qual a sua idade hoje e como você contribui atualmente (CLT, autônomo, empresário ou servidor)?',
      p2: 'Em quantos anos você imagina se aposentar e qual sua maior dúvida hoje?',
      p3: 'Hoje você já sabe mais ou menos quantos anos de contribuição tem somados?',
      obj1_q: 'Ainda faltam vários anos para eu me aposentar, não é cedo demais?',
      obj1_a: 'Na verdade esse é o melhor momento, porque ainda dá tempo de corrigir falhas no extrato e ajustar o valor das guias antes de fechar a média.'
    }),

    defTese({
      id: 'prev_revisao_vida_toda',
      areaId: 'previdenciario',
      label: 'Revisão de Benefício / Vida Toda',
      shortLabel: 'Revisão de Benefício',
      leadExample: 'Sr. Paulo Henrique',
      keywords: 'previdenciario revisao vida toda calculo beneficio aposentadoria 1994 erro inss',
      situacao_real: 'conferir se o valor da aposentadoria foi calculado certo pelo INSS',
      gancho_abertura: 'Ficar com a sensação de que a aposentadoria veio abaixo do esperado é muito comum, e vale conferir se os cálculos do INSS foram feitos corretamente.',
      oferta: 'auditoria matemática da carta de concessão para checar erros de cálculo ou períodos esquecidos',
      dor_principal: 'contribuir por anos e receber um benefício abaixo do esperado sem saber se o INSS errou na conta',
      objetivo: 'verificar com transparência se houve erro de cálculo ou períodos esquecidos na sua aposentadoria',
      insight_direito: 'muitos benefícios têm erros simples de cálculo, salários mal lançados ou períodos antigos que ficaram fora da conta do INSS',
      autoridade: 'fazemos sempre o cálculo prévio na carta de concessão antes de recomendar qualquer passo',
      doc_pedir: 'carta de concessão, extrato CNIS e comprovantes antigos se tiver',
      prazo_urgencia: 'existe o prazo de 10 anos desde o primeiro pagamento para pedir revisão do cálculo',
      condicao_clara: 'nunca sugerimos ação sem antes provar nos números se realmente existe erro e viabilidade',
      p1: 'Em que ano você começou a receber a sua aposentadoria?',
      p2: 'Você desconfia de algum período trabalhado ou salário antigo que não entrou na conta?',
      p3: 'Você já chegou a pedir alguma revisão no INSS antes ou seria a primeira conferência?',
      obj1_q: 'Ouvi dizer que a Revisão da Vida Toda foi barrada no STF.',
      obj1_a: 'Você está bem informado! Justamente por isso nossa auditoria não olha só uma tese, mas confere também erros de fato, vínculos esquecidos e cálculos errados do próprio INSS.'
    }),

    // =========================================================================
    // 5. DIREITO IMOBILIÁRIO (B2C - 4 TESES)
    // =========================================================================
    defTese({
      id: 'imob_distrato',
      areaId: 'imobiliario',
      label: 'Distrato Imobiliário',
      shortLabel: 'Distrato Imobiliário',
      leadExample: 'Felipe Augusto',
      keywords: 'imobiliario distrato rescisao contrato imovel construtora devolucao valores loteamento',
      situacao_real: 'precisar cancelar a compra de um imóvel ou lote sem perder quase tudo que pagou',
      gancho_abertura: 'Precisar cancelar a compra de um imóvel ou lote sem abrir mão do que pagou exige cuidado antes de assinar o termo da construtora.',
      oferta: 'revisão contratual e orientação jurídica para cancelar a compra com proteção dos valores pagos',
      dor_principal: 'precisar encerrar o contrato e ver a construtora querer reter uma fatia enorme do dinheiro que você pagou',
      objetivo: 'avaliar o percentual justo de devolução antes de você assinar qualquer cancelamento com a construtora',
      insight_direito: 'muita gente assina o papel pronto da construtora sem saber que cláusulas de perda total ou multas exageradas podem ser questionadas',
      autoridade: 'revisamos contratos e extratos pagos para mostrar exatamente o que a lei prevê antes de qualquer acordo',
      doc_pedir: 'contrato de compra e venda e extrato das parcelas pagas',
      prazo_urgencia: 'revisar o contrato antes de assinar o termo da construtora evita abrir mão de valores importantes',
      condicao_clara: 'olhamos seu contrato primeiro para você decidir com clareza total dos números',
      p1: 'A compra foi de apartamento na planta ou loteamento? Em que ano você assinou?',
      p2: 'Mais ou menos quanto você já pagou até agora?',
      p3: 'A construtora já te mandou alguma proposta de quanto pretende devolver?',
      obj1_q: 'No meu contrato está escrito que se eu desistir perco quase tudo.',
      obj1_a: 'As construtoras colocam cláusulas duras no contrato padrão, mas o que está ali não vale quando contraria a lei. Por isso vale revisar antes de aceitar.'
    }),

    defTese({
      id: 'imob_atraso_obra',
      areaId: 'imobiliario',
      label: 'Atraso na Entrega de Obra',
      shortLabel: 'Atraso de Obra',
      leadExample: 'Daniela Ferreira',
      keywords: 'imobiliario atraso entrega obra construtora chaves aluguel indenizacao',
      situacao_real: 'esperar meses além do prazo pela entrega das chaves do imóvel na planta',
      gancho_abertura: 'Esperar meses além do combinado pela entrega das chaves desgasta qualquer família, e vale conferir seus direitos antes de aceitar prorrogações.',
      oferta: 'análise contratual sobre atraso na entrega da obra, aluguéis do período e taxa de obra',
      dor_principal: 'pagar tudo em dia e ficar preso no aluguel ou na taxa de evolução de obra enquanto as chaves não chegam',
      objetivo: 'conferir a data contratual e o prazo de tolerância para orientar se cabe compensação ou cancelamento',
      insight_direito: 'quando passa o prazo de tolerância de 180 dias previsto em contrato, o comprador pode avaliar compensação pelos meses de atraso e revisão de cobranças',
      autoridade: 'conferimos datas, tolerância e boletos de obra para mostrar com clareza quais caminhos existem',
      doc_pedir: 'contrato com a data de entrega prevista e comprovantes dos pagamentos',
      prazo_urgencia: 'assim que o prazo de tolerância vence, já vale documentar os gastos extras e revisar o contrato',
      condicao_clara: 'conferimos o contrato primeiro para te orientar sem compromisso',
      p1: 'Qual era a previsão inicial de entrega das chaves e há quantos meses está atrasada?',
      p2: 'Você pretende ficar com o imóvel ou pensa em cancelar a compra?',
      p3: 'Você está pagando aluguel ou taxa de evolução de obra nesse período?',
      obj1_q: 'A construtora falou que o atraso foi por chuva ou falta de material.',
      obj1_a: 'Esse argumento é muito usado, mas problemas normais de construção fazem parte do risco da construtora e não costumam justificar passar do prazo de tolerância.'
    }),

    defTese({
      id: 'imob_usucapiao',
      areaId: 'imobiliario',
      label: 'Usucapião de Imóvel',
      shortLabel: 'Usucapião',
      leadExample: 'Sr. Geraldo Magela',
      keywords: 'imobiliario usucapiao escritura matricula posse imovel urbano rural cartorio',
      situacao_real: 'morar ou cuidar de um imóvel há anos sem ter a escritura definitiva no nome',
      gancho_abertura: 'Cuidar de um imóvel há anos sem escritura definitiva deixa o patrimônio vulnerável, e em muitos casos dá para regularizar de forma mais simples do que parece.',
      oferta: 'análise documental para regularizar o imóvel no seu nome em cartório ou na Justiça',
      dor_principal: 'ter um patrimônio de anos sem escritura definitiva, sem conseguir vender pelo valor justo ou financiar',
      objetivo: 'verificar qual prazo legal se encaixa no seu caso e se é possível resolver direto em cartório',
      insight_direito: 'muita gente adia regularizar achando que demora 10 anos na Justiça, sem saber que vários casos podem ser resolvidos direto em cartório',
      autoridade: 'mapeamos a documentação de posse para indicar o caminho mais rápido e seguro para o seu imóvel',
      doc_pedir: 'contas antigas de água, luz ou IPTU e recibos ou contrato de gaveta se tiver',
      prazo_urgencia: 'regularizar o imóvel agora protege sua família e evita desvalorização na hora de vender ou dividir',
      condicao_clara: 'apresentamos as etapas e custos estimados com transparência antes de começar',
      p1: 'O imóvel é urbano ou rural e há quantos anos você ou sua família está lá?',
      p2: 'A posse sempre foi tranquila ou existe alguma discussão com antigos donos?',
      p3: 'As contas de água, luz ou IPTU já vêm em nome da família?',
      obj1_q: 'Eu só tenho um contrato de gaveta antigo e o antigo dono já faleceu.',
      obj1_a: 'Essa é justamente uma das situações mais comuns. O contrato de gaveta junto com contas antigas ajuda muito a comprovar o tempo de posse para regularizar o imóvel.',
      estrategias: [
        'Triar logo no início para excluir locatários e terras públicas; para casos ainda incertos, avaliar oferecer consultoria inicial paga.',
        'Conduzir o fechamento ágil pedindo apenas 2 a 3 documentos-chave após a formalização online (certidão do imóvel e comprovante da compra).',
        'Usar o reajuste anual das taxas de cartório como argumento real de planejamento para não adiar a regularização.'
      ]
    }),

    defTese({
      id: 'imob_regularizacao',
      areaId: 'imobiliario',
      label: 'Regularização de Imóveis',
      shortLabel: 'Regularização de Imóveis',
      leadExample: 'Patrícia Campos',
      keywords: 'imobiliario regularizacao imoveis escritura averbacao matricula cartorio contrato gaveta',
      situacao_real: 'resolver pendências de escritura, matrícula ou construção não averbada de um imóvel',
      gancho_abertura: 'Deixar a documentação de um imóvel em dia protege o patrimônio da família e evita perder bons negócios por pendência de cartório.',
      oferta: 'diagnóstico documental completo para regularizar matrícula, escritura ou averbação do imóvel',
      dor_principal: 'perder compradores ou travar financiamento porque a papelada do imóvel não está regular no cartório',
      objetivo: 'identificar o que está travando a situação do seu imóvel e orientar a regularização com segurança',
      insight_direito: 'um imóvel sem documentação em dia costuma desvalorizar bastante e afasta qualquer comprador que dependa de financiamento bancário',
      autoridade: 'analisamos toda a cadeia documental antes de ir ao cartório para evitar gastos repetidos',
      doc_pedir: 'contrato de compra, matrícula atual se tiver e carnê de IPTU',
      prazo_urgencia: 'resolver a documentação antes de precisar vender ou fazer inventário evita pressa e custos maiores',
      condicao_clara: 'primeiro olhamos os documentos para te mostrar o caminho exato e os custos',
      p1: 'Hoje a pendência do imóvel é falta de escritura, construção ainda não averbada ou alguma trava no cartório?',
      p2: 'Em qual cidade fica o imóvel e ele é urbano ou rural?',
      p3: 'Você quer regularizar para vender em breve ou para deixar o patrimônio seguro?',
      obj1_q: 'Não dá para resolver isso só com um despachante?',
      obj1_a: 'Quando envolve cadeia de contratos, cartório de registro ou riscos jurídicos na matrícula, a análise jurídica evita gastar dinheiro duas vezes no caminho errado.'
    }),

    // =========================================================================
    // 6. DIREITO À SAÚDE (B2C - 3 TESES)
    // =========================================================================
    defTese({
      id: 'saude_medicamento_alto_custo',
      areaId: 'saude',
      label: 'Negativa de Medicamento de Alto Custo',
      shortLabel: 'Medicamento de Alto Custo',
      leadExample: 'Renata Vasconcelos',
      keywords: 'saude negativa medicamento alto custo plano de saude sus liminar receita',
      situacao_real: 'ter um remédio caro receitado pelo médico negado pelo plano de saúde ou pelo SUS',
      gancho_abertura: 'Ter um medicamento receitado pelo médico negado pelo plano ou pelo SUS atrasa o cuidado que você precisa, e vale avaliar rápido os caminhos para regularizar.',
      oferta: 'análise prioritária da receita, relatório médico e negativa para avaliar pedido urgente',
      dor_principal: 'estar com o tratamento travado por causa de um remédio caro que o convênio ou o SUS se recusa a liberar',
      objetivo: 'entender a recusa do plano ou do SUS e orientar o caminho mais rápido para buscar a liberação do medicamento',
      insight_direito: 'mesmo quando o plano diz que o remédio está fora do rol da ANS, um relatório médico bem detalhado permite avaliar o pedido de urgência na Justiça',
      autoridade: 'revisamos prescrições e negativas com agilidade para orientar o que o relatório precisa demonstrar',
      doc_pedir: 'receita médica, relatório detalhado do médico e a negativa ou protocolo',
      prazo_urgencia: 'em saúde cada dia sem a medicação faz diferença, então olhar o relatório hoje já adianta o caminho',
      condicao_clara: 'atendimento prioritário e transparente sobre todas as etapas desde o primeiro contato',
      p1: 'Qual é o medicamento receitado e a recusa veio de um plano de saúde ou do SUS?',
      p2: 'Você já chegou a pedir a liberação formalmente e o retorno foi negativo?',
      p3: 'O tratamento está parado agora aguardando essa liberação?',
      obj1_q: 'O plano disse que o remédio é de uso domiciliar ou fora do rol.',
      obj1_a: 'Essa é a justificativa mais comum dos convênios. Quando o médico justifica a necessidade clínica e a ausência de substituto, vale muito avaliar a via judicial.'
    }),

    defTese({
      id: 'saude_reparadora_bariatrica',
      areaId: 'saude',
      label: 'Negativa de Cirurgia Reparadora Pós-Bariátrica',
      shortLabel: 'Cirurgia Reparadora Pós-Bariátrica',
      leadExample: 'Vanessa Cristina',
      keywords: 'saude negativa cirurgia reparadora bariatrica excesso pele plano de saude estetica',
      situacao_real: 'ter a cirurgia de retirada de excesso de pele após a bariátrica negada pelo plano',
      gancho_abertura: 'Depois de vencer a bariátrica, ouvir do plano de saúde que a cirurgia reparadora seria apenas estética frustra muito, e vale revisar a indicação do seu médico.',
      oferta: 'análise do relatório médico e da negativa do convênio para cobertura de cirurgias pós-bariátrica',
      dor_principal: 'sofrer com excesso de pele, assaduras e desconforto físico depois de vencer a obesidade e ouvir negativa do plano',
      objetivo: 'entender a negativa do convênio e orientar o caminho para buscar a cobertura da cirurgia reparadora',
      insight_direito: 'a Justiça diferencia cirurgia puramente estética de cirurgia reparadora pós-bariátrica, entendendo-a como continuidade do tratamento da obesidade quando há indicação médica',
      autoridade: 'conferimos se o relatório médico descreve bem as complicações físicas para fortalecer a análise',
      doc_pedir: 'laudo do médico detalhando o excesso de pele e incômodos, pedido cirúrgico e negativa do plano',
      prazo_urgencia: 'com o relatório médico e a negativa em mãos já conseguimos analisar sem demora',
      condicao_clara: 'revisamos seu laudo primeiro para dizer se já está completo ou se precisa de algum ajuste simples',
      p1: 'Você já realizou a cirurgia bariátrica e possui plano de saúde ativo hoje?',
      p2: 'O convênio já deu alguma negativa para a cirurgia reparadora ou você ainda vai solicitar?',
      p3: 'Esse excesso de pele tem causado assaduras, dermatites ou dor nas costas?',
      obj1_q: 'O convênio falou que cirurgia plástica não tem cobertura no contrato.',
      obj1_a: 'Os planos quase sempre chamam de estética para recusar. Mas com indicação médica detalhando os incômodos físicos, a cirurgia é analisada como reparadora e parte do tratamento.',
      estrategias: [
        'Aplicar as 3 perguntas obrigatórias de triagem (fez bariátrica? tem plano ativo? já tem negativa?) e orientar como obter o relatório médico se ainda não tiver negativa.',
        'Antecipar sempre a objeção do cônjuge propondo grupo no WhatsApp ou ligação rápida com os dois para decidir juntos.',
        'Apresentar o investimento apenas em ligação ou videochamada (Pitch de 4 Etapas), sem enviar preço por texto.'
      ]
    }),

    defTese({
      id: 'saude_negativa_cirurgia',
      areaId: 'saude',
      label: 'Negativa de Cirurgia ou Exame pelo Plano',
      shortLabel: 'Negativa de Cirurgia ou Exame',
      leadExample: 'André Luiz',
      keywords: 'saude negativa cirurgia exame procedimento home care terapia plano de saude liminar',
      situacao_real: 'ter uma cirurgia, exame ou tratamento negado pelo plano de saúde mesmo pagando em dia',
      gancho_abertura: 'Pagar o plano de saúde em dia e esbarrar em uma negativa bem na hora de uma cirurgia ou exame desgasta demais, e vale agir rápido para destravar.',
      oferta: 'análise prioritária de negativa do plano de saúde para avaliar pedido judicial de urgência',
      dor_principal: 'pagar o convênio todo mês e na hora em que mais precisa ouvir uma recusa burocrática',
      objetivo: 'avaliar o motivo da negativa e o pedido médico para orientar a medida urgente cabível',
      insight_direito: 'muitas negativas por carência, material cirúrgico ou rol da ANS contrariam o entendimento dos tribunais quando existe indicação médica clara',
      autoridade: 'avaliamos o relatório médico e a recusa do plano com agilidade para não atrasar seu cuidado',
      doc_pedir: 'pedido e relatório médico, negativa do plano e carteirinha',
      prazo_urgencia: 'quando o médico indica urgência, revisar o relatório hoje permite agir rápido',
      condicao_clara: 'atendimento ágil e transparente sobre cada passo antes de qualquer protocolo',
      p1: 'Qual cirurgia, exame ou tratamento o plano de saúde negou?',
      p2: 'Qual é o convênio e qual desculpa eles deram para recusar?',
      p3: 'O seu médico indicou urgência para fazer esse procedimento logo?',
      obj1_q: 'O plano disse que estou em período de carência ainda.',
      obj1_a: 'Em situações de urgência ou emergência, a lei limita muito a exigência de carência longa. Vale olhar o relatório médico para ver qual medida cabe imediatamente.'
    }),

    // =========================================================================
    // 7. DIREITO DE TRÂNSITO (B2C - 4 TESES)
    // =========================================================================
    defTese({
      id: 'transito_lei_seca',
      areaId: 'transito',
      label: 'Defesa da Lei Seca (Bafômetro)',
      shortLabel: 'Defesa da Lei Seca',
      leadExample: 'Gustavo Henrique',
      keywords: 'transito lei seca bafometro recusa blitz multa 2934 suspensao cnh',
      situacao_real: 'levar multa da blitz da Lei Seca e correr o risco de ficar 12 meses sem dirigir',
      gancho_abertura: 'Passar por uma autuação na blitz da Lei Seca preocupa quem depende do carro todo dia, e existem critérios técnicos rigorosos que precisam ser conferidos no prazo.',
      oferta: 'auditoria técnica do auto de infração e defesa administrativa ou judicial',
      dor_principal: 'encarar uma multa de quase R$ 3 mil e o risco de ficar um ano inteiro sem poder dirigir',
      objetivo: 'auditar erros formais na autuação e conduzir a defesa técnica dentro da data limite',
      insight_direito: 'mesmo quando houve recusa ao bafômetro, o agente precisa cumprir vários requisitos formais no auto que frequentemente apresentam falhas anuláveis',
      autoridade: 'auditamos cada campo da autuação para montar defesa técnica real, sem modelos genéricos',
      doc_pedir: 'foto frente e verso do auto de infração ou notificação e foto da CNH',
      prazo_urgencia: 'o prazo da notificação de trânsito é curto, e agir dentro da data mantém todas as fases de defesa abertas',
      condicao_clara: 'primeiro olhamos a foto da autuação para te mostrar com sinceridade quais falhas existem',
      p1: 'Na blitz houve recusa ao bafômetro ou você soprou o aparelho? Em qual data foi?',
      p2: 'Isso aconteceu recentemente e você já recebeu algum aviso pelo correio ou aplicativo?',
      p3: 'Você precisa dirigir todo dia para trabalhar ou cuidar da família?',
      obj1_q: 'Eu recusei o bafômetro, tem mesmo o que fazer?',
      obj1_a: 'Tem sim. Na recusa a lei exige procedimentos e informações específicas no auto de infração e no processo administrativo, e muitas autuações têm vícios formais.'
    }),

    defTese({
      id: 'transito_suspensao_cassacao',
      areaId: 'transito',
      label: 'Suspensão ou Cassação de CNH',
      shortLabel: 'Suspensão ou Cassação de CNH',
      leadExample: 'Marcelo Dias',
      keywords: 'transito suspensao cassacao cnh pontos detran recurso carteira motorista',
      situacao_real: 'receber aviso do DETRAN de suspensão ou cassação da CNH',
      gancho_abertura: 'Receber aviso de suspensão ou cassação da habilitação assusta, mas enquanto a defesa corre dentro do prazo o motorista costuma continuar dirigindo.',
      oferta: 'análise do processo no DETRAN e defesa técnica para preservar o direito de dirigir dentro da lei',
      dor_principal: 'correr o risco de ficar meses sem poder dirigir ou precisar refazer a habilitação do zero',
      objetivo: 'auditar falhas nas notificações e prazos do DETRAN para exercer sua defesa completa',
      insight_direito: 'muita gente entrega a CNH logo na primeira carta sem saber que, enquanto o recurso tramita no prazo, o motorista continua dirigindo normalmente',
      autoridade: 'revisamos sua pontuação e as cartas do DETRAN para checar prescrições e erros de procedimento',
      doc_pedir: 'foto da notificação do DETRAN, CNH e extrato de pontuação',
      prazo_urgencia: 'protocolar a defesa antes da data limite evita o bloqueio automático da habilitação',
      condicao_clara: 'olhamos sua notificação primeiro para explicar exatamente em que pé o processo está',
      p1: 'Esse aviso do DETRAN fala em suspensão temporária ou cassação da habilitação?',
      p2: 'Qual é a data limite para defesa que aparece na notificação?',
      p3: 'Você usa o carro para trabalhar no dia a dia?',
      obj1_q: 'Enquanto o recurso corre eu posso continuar dirigindo?',
      obj1_a: 'Sim! Enquanto a defesa administrativa está rodando dentro do prazo no DETRAN, a penalidade fica suspensa e sua habilitação segue ativa.',
      estrategias: [
        'Priorizar motoristas profissionais com CNH cassada cuja subsistência depende da direção (urgência comercial muito maior que suspensão simples).',
        'Fazer ligação rápida nos primeiros 5 minutos e apresentar o investimento apenas por voz ou vídeo (Pitch de 4 Etapas).',
        'Formalizar online antes de exigir toda a papelada do DETRAN, pedindo foto da notificação e CNH após a autorização.'
      ]
    }),

    defTese({
      id: 'transito_anulacao_multas',
      areaId: 'transito',
      label: 'Anulação de Multas de Trânsito',
      shortLabel: 'Anulação de Multas',
      leadExample: 'Eduardo Martins',
      keywords: 'transito anulacao multas recurso jari cetran defesa previa sinalizacao',
      situacao_real: 'receber multa de trânsito indevida ou com erro nos dados',
      gancho_abertura: 'Receber uma multa irregular e somar pontos injustos na carteira incomoda muito, e vale conferir se há falhas formais antes de pagar.',
      oferta: 'auditoria técnica da notificação da multa e elaboração de defesa prévia e recursos',
      dor_principal: 'pagar multa cara e somar pontos na carteira por um erro de autuação ou falta de sinalização',
      objetivo: 'checar prazos de expedição e requisitos formais da autuação para estruturar a defesa',
      insight_direito: 'muitas multas têm falhas simples no prazo de envio da notificação, no local ou na sinalização que passam despercebidas para quem só olha o boleto',
      autoridade: 'analisamos a notificação linha por linha antes de recomendar o recurso',
      doc_pedir: 'foto da notificação da multa, CNH, documento do carro e fotos do local se tiver',
      prazo_urgencia: 'entrar já na defesa prévia aproveita todas as chances administrativas disponíveis',
      condicao_clara: 'conferimos a notificação primeiro para te dizer com franqueza se há falha técnica real',
      p1: 'Qual foi a multa e o que você percebeu de errado na autuação?',
      p2: 'Você já sabe se o prazo para apresentar defesa ainda está aberto?',
      p3: 'Essa pontuação coloca sua habilitação definitiva ou provisória em risco?',
      obj1_q: 'Recurso de multa funciona mesmo ou é só perda de tempo?',
      obj1_a: 'Modelo pronto da internet realmente quase nunca passa. O que funciona é auditar falhas formais reais na notificação e no processo do órgão autuador.'
    }),

    defTese({
      id: 'transito_indicacao_condutor',
      areaId: 'transito',
      label: 'Ação de Indicação de Condutor (Fora do Prazo)',
      shortLabel: 'Indicação de Condutor',
      leadExample: 'Henrique Rocha',
      keywords: 'transito indicacao condutor transferir pontos fora do prazo ppd provisoria',
      situacao_real: 'perder o prazo do DETRAN para passar os pontos de uma multa para quem realmente dirigia',
      gancho_abertura: 'Levar pontos na carteira por uma multa de outro motorista porque o prazo do DETRAN venceu tem saída judicial quando quem dirigia assume a infração.',
      oferta: 'análise para transferir judicialmente a pontuação ao real condutor mesmo após o prazo do DETRAN',
      dor_principal: 'correr risco de perder a carteira provisória ou estourar pontos por uma infração que outra pessoa cometeu',
      objetivo: 'conferir a multa e a documentação dos dois motoristas para avaliar o pedido judicial de transferência',
      insight_direito: 'muita gente acha que vencido o prazo do DETRAN não há mais saída, mas a Justiça admite analisar a transferência quando o real motorista assume a infração',
      autoridade: 'verificamos a multa e os documentos das duas partes para orientar o pedido judicial com segurança',
      doc_pedir: 'notificação da multa e CNH do dono do carro e de quem estava dirigindo',
      prazo_urgencia: 'agir rápido é ainda mais importante para quem está na carteira provisória (PPD) ou perto do limite',
      condicao_clara: 'olhamos os documentos primeiro para confirmar se tudo está coerente antes de protocolar',
      p1: 'Quem dirigia o carro no dia aceita assinar assumindo que foi o condutor?',
      p2: 'Sua carteira hoje é provisória (PPD) ou já é definitiva?',
      p3: 'Qual foi a infração e já venceu o prazo de indicação no DETRAN?',
      obj1_q: 'O DETRAN já bloqueou o sistema porque passou a data.',
      obj1_a: 'No balcão do DETRAN realmente trava depois do prazo, mas na via judicial o juiz pode analisar a transferência quando quem dirigia assina assumindo os pontos.'
    }),

    // =========================================================================
    // 8. DIREITO DE FAMÍLIA E SUCESSÕES (B2C - 3 TESES)
    // =========================================================================
    defTese({
      id: 'familia_divorcio',
      areaId: 'familia',
      label: 'Divórcio (Consensual ou Litigioso)',
      shortLabel: 'Divórcio',
      leadExample: 'Fernanda Ribeiro',
      keywords: 'familia divorcio separacao consensual cartorio litigioso partilha bens',
      situacao_real: 'encerrar o casamento com sigilo, segurança para os filhos e partilha justa',
      gancho_abertura: 'Decidir por uma separação exige tranquilidade, proteção para os filhos e total discrição. Nossa conversa aqui é 100% sigilosa.',
      oferta: 'orientação reservada e condução do divórcio em cartório ou judicial conforme o seu cenário',
      dor_principal: 'arrastar um desgaste emocional sem saber como proteger os filhos e o patrimônio na separação',
      objetivo: 'escolher o caminho mais tranquilo e seguro entre cartório ou Justiça para virar essa página',
      insight_direito: 'muita gente adia a decisão achando que depende da boa vontade do outro cônjuge para assinar, mas a lei permite decretar o divórcio mesmo sem acordo',
      autoridade: 'conduzimos divórcios em cartório e judiciais com total sigilo, cuidando de cada detalhe patrimonial e familiar',
      doc_pedir: 'certidão de casamento, documentos pessoais e lista básica de bens se houver',
      prazo_urgencia: 'se orientar antes de sair de casa ou fazer acordos de boca evita prejuízos lá na frente',
      condicao_clara: 'explicamos prazos, etapas e valores com total transparência desde a primeira conversa',
      p1: 'Hoje existe diálogo entre vocês para resolver de forma amigável ou precisaria seguir na Justiça?',
      p2: 'Existem filhos menores ou bens a partilhar envolvidos?',
      p3: 'Qual é a sua maior preocupação agora: rapidez, guarda ou partilha?',
      obj1_q: 'A outra pessoa disse que não vai assinar o divórcio de jeito nenhum.',
      obj1_a: 'Fica tranquilo quanto a isso. Hoje ninguém é obrigado a permanecer casado, e mesmo sem assinatura da outra parte é possível resolver a situação com segurança.',
      estrategias: [
        'Adaptar a abordagem ao perfil: com mulheres priorizar segurança emocional, moradia e estabilidade dos filhos; com homens priorizar objetividade, proteção patrimonial e acordo acessível.',
        'Assumir o controle da decisão pedindo o contato do outro cônjuge quando consensual para criar grupo no WhatsApp com os dois.',
        'Apresentar o investimento somente em ligação ou videochamada (Pitch de 4 Etapas em parcela mensal) e adiar coleta completa de docs até formalização.'
      ]
    }),

    defTese({
      id: 'familia_alimentos',
      areaId: 'familia',
      label: 'Ação de Alimentos (Pensão Alimentícia)',
      shortLabel: 'Pensão Alimentícia',
      leadExample: 'Aline Costa',
      keywords: 'familia acao alimentos pensao alimenticia filhos revisao cobranca atrasada',
      situacao_real: 'definir, revisar ou cobrar pensão alimentícia para os filhos',
      gancho_abertura: 'Organizar a pensão dos filhos traz paz para toda a rotina da casa, e nossa conversa aqui é totalmente reservada.',
      oferta: 'orientação e ação judicial para fixar, cobrar atrasados ou revisar pensão alimentícia',
      dor_principal: 'carregar sozinho todas as contas das crianças ou depender de combinados de boca que falham todo mês',
      objetivo: 'formalizar um valor justo na Justiça ou cobrar o que ficou em atraso com segurança',
      insight_direito: 'combinados feitos só de boca não podem ser cobrados na Justiça quando atrasam, por isso formalizar traz tranquilidade real para os filhos',
      autoridade: 'estruturamos pedidos de pensão demonstrando as despesas reais da criança e a capacidade do outro responsável',
      doc_pedir: 'certidão de nascimento dos filhos, resumo das despesas e dados do outro responsável',
      prazo_urgencia: 'quanto antes formalizar o pedido, mais cedo o juiz analisa a fixação de um valor provisório',
      condicao_clara: 'conversa reservada e transparente sobre documentos, prazos e condições',
      p1: 'Você precisa definir a pensão pela primeira vez, cobrar meses atrasados ou rever um valor atual?',
      p2: 'Quantos filhos são e o outro responsável trabalha registrado ou por conta própria?',
      p3: 'Hoje existe alguma ajuda sendo paga por acordo informal?',
      obj1_q: 'Ele diz que está sem carteira assinada e que não tem como pagar.',
      obj1_a: 'Mesmo sem registro formal, o dever de sustento continua existindo. A análise avalia sinais de renda para buscar uma base justa para os filhos.',
      estrategias: [
        'Validar capacidade mínima antes de consumir agenda, confirmar a videochamada 4 horas antes e ligar em 2 minutos oferecendo WhatsApp Vídeo se houver atraso.',
        'Na videochamada, aplicar o Pitch de 4 Etapas evitando o termo "ação judicial" e apresentando o investimento em parcela mensal digerível.',
        'Priorizar escuta empática e acolhimento (80% a 90% dos leads de pensão são mães buscando estabilidade emocional e segurança dos filhos).'
      ]
    }),

    defTese({
      id: 'familia_inventario',
      areaId: 'familia',
      label: 'Inventário (Cartório ou Judicial)',
      shortLabel: 'Inventário',
      leadExample: 'Sérgio Almeida',
      keywords: 'familia inventario heranca partilha falecimento cartorio extrajudicial itcmd 60 dias',
      situacao_real: 'regularizar e dividir os bens da família após um falecimento sem pagar multa',
      gancho_abertura: 'Antes de tudo, meus sentimentos à sua família. Quando estiverem prontos, ajudamos a organizar a partilha dos bens com tranquilidade e sem dor de cabeça.',
      oferta: 'planejamento e condução de inventário em cartório ou judicial com organização e economia',
      dor_principal: 'ficar com imóveis e contas travados e correr o risco de multa por não saber o prazo ou por onde começar',
      objetivo: 'ver se dá para fazer mais rápido em cartório e organizar a partilha evitando multas',
      insight_direito: 'muita família só descobre depois que existe um prazo de 60 dias do falecimento para abrir o inventário sem multa sobre o imposto, e que havendo acordo dá para fazer em cartório',
      autoridade: 'cuidamos de toda a parte burocrática e tributária do inventário para poupar a família de desgastes',
      doc_pedir: 'certidão de óbito, documentos dos herdeiros e lista dos bens deixados',
      prazo_urgencia: 'observar o prazo de 60 dias a partir do falecimento ajuda a evitar multa sobre o imposto de herança',
      condicao_clara: 'mapeamos prazos, impostos e honorários com transparência antes de dar entrada',
      p1: 'Quando ocorreu o falecimento e quais bens principais a família precisa regularizar?',
      p2: 'Todos os herdeiros são maiores de idade e estão de acordo com a divisão?',
      p3: 'Vocês têm urgência para vender algum bem ou liberar valores em banco?',
      obj1_q: 'A família não tem dinheiro em conta agora para pagar os custos do inventário.',
      obj1_a: 'Isso é muito comum. Em vários casos dá para solicitar autorização para usar valores deixados em conta ou vender um bem específico para cobrir os custos.'
    }),

    defTese({
      id: 'familia_interdicao_curatela',
      areaId: 'familia',
      label: 'Interdição / Curatela (Movimentar Contas e Bens)',
      shortLabel: 'Interdição e Curatela',
      leadExample: 'Cláudia Moreira',
      keywords: 'familia interdicao curatela movimentar contas bancarias administrar imovel beneficio idoso alzheimer',
      situacao_real: 'precisar de autorização legal para movimentar contas bancárias, receber benefício ou administrar bens de um familiar que não consegue mais assinar',
      gancho_abertura: 'Cuidar de um familiar que já não consegue movimentar contas bancárias ou administrar o próprio imóvel traz muita responsabilidade, e existe um caminho organizado para ajudar a família.',
      oferta: 'orientação reservada e condução do pedido legal para que a família possa movimentar contas, receber benefícios e administrar bens com segurança',
      dor_principal: 'ficar com o benefício ou as contas do familiar travados no banco justamente quando a família mais precisa custear cuidados',
      objetivo: 'orientar o caminho mais seguro para a família conseguir movimentar contas, receber benefícios ou administrar o imóvel sem burocracia',
      insight_direito: 'muitas famílias ficam paradas com contas e benefícios bloqueados por receio da burocracia, quando com orientação médica e jurídica correta o pedido corre de forma organizada',
      autoridade: 'conduzimos esse processo familiar com sigilo, acolhimento e clareza em cada passo para proteger o familiar',
      doc_pedir: 'laudo médico recente descrevendo a limitação, documentos pessoais do familiar e do responsável',
      prazo_urgencia: 'organizar essa autorização quanto antes evita que bancos bloqueiem saques ou pagamentos essenciais de saúde',
      condicao_clara: 'apresentamos todas as etapas e o investimento em parcela mensal durante nossa ligação ou videochamada',
      p1: 'Hoje o que mais está travando a rotina da família: movimentar contas bancárias, receber benefício ou administrar algum imóvel?',
      p2: 'Esse familiar já faz acompanhamento médico regular sobre essa condição?',
      p3: 'Mais alguém da família participa dessa decisão com você?',
      obj1_q: 'Tenho medo de ser algo muito frio ou demorado demais para a família.',
      obj1_a: 'Fica tranquila que conduzimos tudo com muito respeito. Em situações urgentes de saúde ou sustento, avaliamos pedido rápido para liberar a movimentação das contas.',
      estrategias: [
        'NUNCA escrever o termo técnico "curatela provisória" na abordagem do WhatsApp: falar sempre em "movimentar contas bancárias", "receber benefício" ou "administrar o imóvel".',
        'Dar prioridade máxima a famílias que já acompanham o quadro com médico e incluir outros familiares decisores em grupo ou ligação a três.',
        'Rodar cadência intensa de 7 dias (mensagem, áudio curto e ligação) e apresentar o investimento em parcela mensal somente por voz ou vídeo.'
      ]
    }),

    // =========================================================================
    // 9. DIREITO TRIBUTÁRIO PF (B2C - 1 TESE)
    // =========================================================================
    defTese({
      id: 'trib_isencao_ir_doenca_grave',
      areaId: 'tributario',
      label: 'Isenção de IR por Doença Grave',
      shortLabel: 'Isenção de IR por Doença Grave',
      leadExample: 'Sr. Antônio José',
      keywords: 'tributario isencao imposto de renda ir doenca grave cancer cardiopatia aposentado restituicao',
      situacao_real: 'aposentado ou pensionista que enfrentou doença grave e continua pagando Imposto de Renda',
      gancho_abertura: 'Aposentados e pensionistas que enfrentaram uma doença grave muitas vezes continuam pagando Imposto de Renda sem saber que a lei prevê análise de isenção.',
      oferta: 'análise de elegibilidade para isenção de Imposto de Renda no benefício e conferência dos últimos 5 anos',
      dor_principal: 'arcar com cuidados de saúde enquanto o Imposto de Renda continua saindo todo mês da aposentadoria',
      objetivo: 'conferir se o diagnóstico está na lista da lei para pedir isenção e avaliar restituição dos últimos 5 anos',
      insight_direito: 'muitos aposentados que trataram câncer ou problema grave no coração acham que por estarem bem hoje perderam o direito, mas a Justiça dispensa sintomas atuais',
      autoridade: 'analisamos laudos, contracheques e declarações para confirmar o enquadramento previsto na lei',
      doc_pedir: 'laudos médicos com a data do diagnóstico, contracheques e declarações de IR recentes',
      prazo_urgencia: 'a eventual restituição olha os últimos 5 anos, então conferir agora evita perder meses anteriores',
      condicao_clara: 'checamos primeiro o diagnóstico e os descontos para te responder com transparência',
      p1: 'Você ou o familiar recebe aposentadoria, pensão ou reforma com desconto de Imposto de Renda?',
      p2: 'Qual foi o diagnóstico médico e em que ano foi descoberto?',
      p3: 'Esse acompanhamento médico ainda continua ou o tratamento já foi concluído?',
      obj1_q: 'Eu fiz o tratamento há alguns anos e hoje graças a Deus estou bem, ainda conta?',
      obj1_a: 'Conta sim! Para diversas doenças previstas na lei, como neoplasia maligna, os tribunais entendem que não é preciso ter sintomas atuais para pedir a isenção.'
    }),

    // =========================================================================
    // 10. DIREITO DO CONSUMIDOR (B2C - 3 TESES)
    // =========================================================================
    defTese({
      id: 'consumidor_aereo',
      areaId: 'consumidor',
      label: 'Direito do Passageiro Aéreo (Voo / Bagagem)',
      shortLabel: 'Direito do Passageiro Aéreo',
      leadExample: 'Camila Ferreira',
      keywords: 'consumidor direito aereo passageiro voo cancelado atraso overbooking bagagem extraviada',
      situacao_real: 'sofrer cancelamento de voo, atraso longo ou extravio de bagagem',
      gancho_abertura: 'Passar por cancelamento de voo, atraso longo ou bagagem extraviada cansa qualquer passageiro, ainda mais quando o atendimento não resolve.',
      oferta: 'análise rápida dos bilhetes e comprovantes para verificar reembolso e reparação pelo transtorno',
      dor_principal: 'perder horas no aeroporto ou compromissos importantes sem assistência decente da companhia aérea',
      objetivo: 'entender o transtorno ocorrido na sua viagem e orientar se cabe pedido de reembolso e reparação',
      insight_direito: 'muita gente aceita só a remarcação ou um voucher simples sem saber que cada passageiro da reserva pode ter o transtorno avaliado individualmente',
      autoridade: 'analisamos os prints do voo e gastos extras pelo WhatsApp para te dar uma resposta rápida',
      doc_pedir: 'cartão de embarque, prints do atraso ou cancelamento e recibos de gastos',
      prazo_urgencia: 'separar o bilhete e os prints enquanto ainda estão no celular facilita muito a análise',
      condicao_clara: 'tudo é analisado de forma 100% digital e transparente pelo WhatsApp',
      p1: 'O que aconteceu na sua viagem (cancelamento, atraso acima de 4 horas ou bagagem) e qual foi a companhia?',
      p2: 'Em que data foi o voo e mais alguém viajou com você?',
      p3: 'A companhia chegou a resolver a situação ou você ficou com gastos e prejuízo pendentes?',
      obj1_q: 'A companhia acabou me encaixando em outro voo no dia seguinte.',
      obj1_a: 'Mesmo com a realocação, atrasos longos, perda de compromissos ou falta de assistência de hospedagem e alimentação podem ser avaliados.'
    }),

    defTese({
      id: 'consumidor_rede_social',
      areaId: 'consumidor',
      label: 'Recuperação de Conta de Rede Social',
      shortLabel: 'Recuperação de Rede Social',
      leadExample: 'Beatriz Alves',
      keywords: 'consumidor recuperacao conta rede social instagram facebook whatsapp bloqueada hackeada',
      situacao_real: 'perder o acesso ao Instagram, Facebook ou WhatsApp sem resposta do suporte',
      gancho_abertura: 'Perder o acesso à sua rede social e receber só resposta automática do suporte desgasta demais, e existem caminhos rápidos para buscar a recuperação.',
      oferta: 'análise urgente dos prints do bloqueio ou invasão para avaliar pedido judicial de recuperação',
      dor_principal: 'ficar sem sua conta pessoal ou de trabalho travando contatos, vendas e deixando seguidores em risco',
      objetivo: 'entender o bloqueio ou invasão da sua conta e orientar o caminho rápido para buscar a recuperação do acesso',
      insight_direito: 'quando o suporte automático da plataforma ignora o usuário, a via judicial permite solicitar análise de urgência para restabelecer o acesso',
      autoridade: 'avaliamos os prints da invasão ou suspensão e o impacto profissional para agir com rapidez',
      doc_pedir: 'prints do bloqueio ou invasão, nome de usuário e protocolos enviados ao suporte',
      prazo_urgencia: 'agir rápido reduz o risco de exclusão definitiva do perfil ou de golpes nos seus contatos',
      condicao_clara: 'olhamos os prints primeiro para te orientar sobre a viabilidade do pedido urgente',
      p1: 'Qual rede social foi afetada e a conta foi suspensa pela plataforma ou invadida?',
      p2: 'Em qual data você perdeu o acesso? Você usa essa conta para trabalhar?',
      p3: 'A plataforma chegou a dar alguma resposta concreta ou o acesso continua bloqueado?',
      obj1_q: 'Já tentei várias vezes pelo aplicativo e eles só mandam resposta automática.',
      obj1_a: 'Esses prints das respostas automáticas são ótimos! Eles mostram justamente que você tentou resolver e a plataforma não deu suporte adequado.'
    }),

    defTese({
      id: 'consumidor_produto_entrega',
      areaId: 'consumidor',
      label: 'Falha na Entrega ou Produto com Defeito',
      shortLabel: 'Falha na Entrega ou Defeito',
      leadExample: 'Leonardo Souza',
      keywords: 'consumidor cdc falha entrega produto defeito vicio compra online reembolso',
      situacao_real: 'pagar por um produto que não chegou ou veio com defeito sem solução da loja',
      gancho_abertura: 'Pagar por um produto que não chegou ou veio com defeito e ficar preso em protocolos de SAC sem solução cansa qualquer um.',
      oferta: 'análise pelo Código de Defesa do Consumidor para exigir entrega, devolução corrigida ou reparação',
      dor_principal: 'pagar em dia, ficar sem o produto e perder horas no atendimento levando desculpas',
      objetivo: 'entender essa falha na compra e orientar a medida mais rápida para regularizar ou reaver o valor pago',
      insight_direito: 'pelo Código de Defesa do Consumidor, se o defeito passa de 30 dias sem conserto ou o prazo de entrega não é cumprido, você pode escolher receber seu dinheiro de volta corrigido',
      autoridade: 'analisamos nota fiscal, prazo e protocolos do SAC para indicar o caminho mais efetivo',
      doc_pedir: 'nota fiscal ou comprovante de pagamento, prints do pedido e protocolos do SAC',
      prazo_urgencia: 'manter os protocolos salvos e conferir o prazo de 30 dias já permite avaliar o próximo passo',
      condicao_clara: 'olhamos seus comprovantes primeiro com transparência total',
      p1: 'Qual loja vendeu e o problema foi falta de entrega ou defeito sem solução?',
      p2: 'Qual foi o valor pago e em que data você fez a compra?',
      p3: 'A loja deu algum prazo real de solução ou o problema continua totalmente pendente?',
      obj1_q: 'Já abri reclamação no Reclame Aqui e no Procon e a loja ignorou.',
      obj1_a: 'Esses registros ajudam bastante, porque comprovam a má vontade da empresa na hora de avaliar a medida pelo Código de Defesa do Consumidor.'
    }),

    defTese({
      id: 'consumidor_contas_banidas_ml',
      areaId: 'consumidor',
      label: 'Recuperação de Contas Banidas (Mercado Livre / Shopee)',
      shortLabel: 'Contas Banidas ML / Shopee',
      leadExample: 'Diego Cavalcante',
      keywords: 'consumidor marketplace conta banida bloqueada mercado livre shopee saldo retido vendedor',
      situacao_real: 'ter a conta de vendas no Mercado Livre ou Shopee suspensa ou banida com saldo travado',
      gancho_abertura: 'Ter a conta de vendas no Mercado Livre ou Shopee bloqueada de repente trava seu faturamento, e vale avaliar rápido a recuperação do acesso e eventual reparação.',
      oferta: 'análise urgente de bloqueio ou banimento de conta em marketplaces para buscar reativação, liberação de saldo e avaliar reparação pelo transtorno',
      dor_principal: 'ficar sem faturar e com saldo preso na plataforma recebendo apenas respostas automáticas do suporte',
      objetivo: 'avaliar o bloqueio recente da sua conta para buscar a recuperação do acesso, liberação de valores e eventual reparação',
      insight_direito: 'quando a plataforma suspende a conta sem aviso claro ou chance real de defesa, a análise técnica verifica se houve abuso para pedir reativação urgente',
      autoridade: 'analisamos bloqueios recentes em marketplaces com foco ágil na retomada das vendas e proteção do saldo retido',
      doc_pedir: 'prints do bloqueio, saldo retido, histórico recente da conta e protocolos abertos na plataforma',
      prazo_urgencia: 'banimentos recentes (nos últimos 1 a 2 meses) têm muito mais força na avaliação de urgência',
      condicao_clara: 'avaliamos o histórico do bloqueio com rigor técnico em ligação antes de qualquer formalização online',
      p1: 'Em qual plataforma aconteceu o bloqueio (Mercado Livre, Shopee ou outra) e há quanto tempo a conta foi suspensa?',
      p2: 'Ficou algum saldo retido lá dentro ou o principal prejuízo hoje é a parada nas vendas?',
      p3: 'A plataforma chegou a explicar o motivo real ou só enviou resposta automática?',
      obj1_q: 'Será que vale a pena mexer com isso contra uma plataforma tão grande?',
      obj1_a: 'Com certeza vale analisar. Os tribunais já vêm reconhecendo abusos em bloqueios sem justificativa clara, avaliando tanto a reativação quanto reparação pelo prejuízo.',
      estrategias: [
        'Usar abordagem direta de valor logo no início (recuperação da conta + avaliação de reparação pelo bloqueio indevido), priorizando banimentos recentes (1 a 2 meses).',
        'Validar rigorosamente o histórico da conta e a legitimidade da documentação antes de protocolar para evitar qualquer risco de indeferimento.',
        'Apresentar o modelo de investimento apenas em ligação ou videochamada e formalizar online com cláusula de avaliação antes dos prints completos.'
      ]
    }),

    // =========================================================================
    // 11. ADMINISTRATIVO E CRIMINAL (B2C - 2 TESES)
    // =========================================================================
    defTese({
      id: 'admin_concurseiro',
      areaId: 'admin_criminal',
      label: 'Direitos do Concurseiro',
      shortLabel: 'Direitos do Concurseiro',
      leadExample: 'Gabriel Siqueira',
      keywords: 'administrativo direitos concurseiro concurso publico taf psicotecnico exame medico eliminacao',
      situacao_real: 'ser eliminado de forma injusta em uma etapa de concurso público',
      gancho_abertura: 'Dedicar meses de estudo a um concurso e ser barrado em uma etapa duvidosa exige leitura rápida e técnica dentro do prazo.',
      oferta: 'leitura técnica do edital e da eliminação para avaliar recurso ou medida judicial urgente',
      dor_principal: 'ver anos de estudo ameaçados por uma avaliação desproporcional no TAF, exame médico, psicotécnico ou edital',
      objetivo: 'verificar rapidamente se houve ilegalidade na eliminação do concurso para orientar sua defesa no prazo',
      insight_direito: 'a Justiça não corrige prova comum no lugar da banca, mas analisa ilegalidades, falta de motivação e exigências fora do edital ou desproporcionais',
      autoridade: 'cruzamos o edital com o boletim da sua eliminação rapidamente para verificar se existe ilegalidade questionável',
      doc_pedir: 'edital do concurso, resultado da eliminação e recurso administrativo se fez',
      prazo_urgencia: 'em concurso os prazos entre etapas são curtíssimos, então olhar o edital hoje é decisivo',
      condicao_clara: 'analisamos o edital e o motivo da eliminação primeiro para te dar um parecer sincero',
      p1: 'Qual é o concurso e em qual etapa ocorreu a eliminação (TAF, exame médico, psicotécnico, heteroidentificação ou prova)?',
      p2: 'Quando saiu o resultado e quando será a próxima fase?',
      p3: 'Você já chegou a apresentar recurso administrativo para a banca?',
      obj1_q: 'A Justiça pode mesmo rever uma eliminação feita pela banca?',
      obj1_a: 'Quando existe erro formal, critério subjetivo sem justificativa ou violação ao próprio edital, o Judiciário pode sim analisar a legalidade do ato.'
    }),

    defTese({
      id: 'admin_pad_servidores',
      areaId: 'admin_criminal',
      label: 'Defesa em PAD (Servidores Públicos Federais)',
      shortLabel: 'Defesa em PAD',
      leadExample: 'Marcelo Nogueira',
      keywords: 'administrativo pad processo administrativo disciplinar servidor publico federal sindicancia defesa',
      situacao_real: 'responder a sindicância ou processo administrativo disciplinar (PAD) no serviço público',
      gancho_abertura: 'Enfrentar um processo administrativo no órgão público gera grande apreensão sobre a carreira, e nossa conversa aqui é 100% sigilosa e técnica.',
      oferta: 'defesa técnica especializada em sindicância e processo administrativo disciplinar para servidores públicos federais',
      dor_principal: 'correr risco de punição funcional ou prejuízo na carreira por conduzir a defesa administrativa sem acompanhamento especializado',
      objetivo: 'analisar em sigilo a fase atual do procedimento e estruturar a defesa técnica dentro do prazo legal',
      insight_direito: 'muitos procedimentos disciplinares possuem falhas de notificação, cerceamento de defesa ou excesso de enquadramento que precisam ser apontados logo na fase administrativa',
      autoridade: 'atuamos com total discrição na defesa técnica de servidores federais em sindicâncias e procedimentos disciplinares',
      doc_pedir: 'portaria de instauração, intimação recebida e peças principais do procedimento',
      prazo_urgencia: 'os prazos administrativos correm rápido, e agir antes do interrogatório ou relatório final protege muito melhor sua defesa',
      condicao_clara: 'conversa 100% reservada para avaliar o cenário e apresentar as etapas por ligação ou videochamada',
      p1: 'Você é servidor público federal ativo (autarquia, ministério ou banco público) e em qual fase o procedimento está hoje?',
      p2: 'Já houve alguma intimação com data marcada para defesa ou depoimento?',
      p3: 'Você já tem acompanhamento técnico nesse caso ou está buscando orientação agora?',
      obj1_q: 'Posso fazer minha própria defesa administrativa sem advogado?',
      obj1_a: 'Embora a lei permita se defender sozinho, nulidades técnicas e teses decisivas costumam passar despercebidas sem olhar especializado, o que pesa muito se precisar levar o tema adiante.',
      estrategias: [
        'Priorizar servidores públicos federais ativos (autarquias federais, bancos públicos), filtrando casos de baixa urgência antes de ocupar agenda.',
        'Manter sigilo absoluto, postura técnica serena e zero promessa de arquivamento garantido.',
        'Conduzir o alinhamento e apresentação do investimento apenas por ligação ou videochamada (Pitch de 4 Etapas).'
      ]
    }),

    defTese({
      id: 'criminal',
      areaId: 'admin_criminal',
      label: 'Defesa Criminal e Progressão de Regime',
      shortLabel: 'Defesa Criminal',
      leadExample: 'Carlos Henrique',
      keywords: 'criminal flagrante delegacia custodia habeas corpus defesa progressao de regime',
      situacao_real: 'lidar com urgência criminal, intimação ou demora na progressão de regime',
      gancho_abertura: 'Situações criminais exigem calma, agilidade e discrição absoluta. Pode falar com total tranquilidade, nosso atendimento é 100% sigiloso.',
      oferta: 'atendimento criminal imediato para delegacia, custódia, defesa técnica ou acompanhamento de execução penal',
      dor_principal: 'enfrentar uma prisão, intimação ou processo parado na execução penal sem saber o que fazer agora',
      objetivo: 'levantar imediatamente a situação do caso e orientar a defesa técnica com agilidade e discrição',
      insight_direito: 'na execução penal, muitos pedidos de progressão de regime ou remição ficam parados por meses simplesmente por falta de acompanhamento ativo do cálculo',
      autoridade: 'fazemos o levantamento rápido dos autos ou da ocorrência com sigilo absoluto para orientar a família com clareza',
      doc_pedir: 'nome completo da pessoa, cidade ou delegacia e número do processo se já tiver',
      prazo_urgencia: 'na área criminal cada hora conta, principalmente em flagrante, custódia ou prazo de defesa',
      condicao_clara: 'atendimento sigiloso com transparência imediata sobre os passos e honorários',
      p1: 'É uma urgência agora (delegacia ou flagrante), intimação em andamento ou pedido de progressão de regime?',
      p2: 'Em qual cidade aconteceu e você já sabe se o caso está na delegacia ou no fórum?',
      p3: 'Já houve depoimento prestado ou existe alguma audiência marcada?',
      obj1_q: 'Já existe defensor público no caso, mas faz meses que nada anda.',
      obj1_a: 'A Defensoria tem um volume imenso de processos. Um acompanhamento particular dedicado permite revisar o cálculo da pena, despachar de perto e agilizar os pedidos cabíveis.'
    })
  ];

  const NICHES_DB = {};
  NICHES_LIST.forEach(n => { NICHES_DB[n.id] = n; });

  // =========================================================================
  // TEMPLATES DE INTELIGÊNCIA COMERCIAL POR ÁREA (WHATSAPP DE BAIXA FRICÇÃO)
  // Primeiras palavras prendem atenção | Zero docs no início | Zero * e —
  // =========================================================================
  function buildB2BTemplates(niche) {
    const c = niche.context;
    const p = getAreaProfile(niche.areaId, true);
    return [
      {
        id: 'sc-primeiro-contato',
        title: 'Boas-Vindas (Acolhimento + Autoridade)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Dia 0 | Boas-Vindas',
        baseBody: `#saudação, #primeiroNome! Tudo bem? Seja bem-vindo {ao_negocio} {sua_empresa}, me chamo {seu_nome}.

Sou {cargo_atendente} aqui e serei o responsável em te ajudar a {objetivo}.

{abertura_nome}${c.p1}`
      },
      {
        id: 'sc-gerar-conexao',
        title: 'Conexão e Interesse',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Dia 0 | Conexão',
        baseBody: `Faz muito sentido, #primeiroNome. Um ponto que costuma passar despercebido é que {insight_direito}.

${c.p2}`
      },
      {
        id: 'sc-abordagem-consultiva',
        title: 'Aprofundamento do Cenário',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Qualificação 1/4',
        baseBody: `Entendi o quadro, #primeiroNome. Aqui {no_negocio} {sua_empresa} ${p.carePhrase}.

${c.p3}`
      },
      {
        id: 'sc-qualificacao',
        title: 'Qualificação Leve (Sem Documentos)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Qualificação 2/4',
        baseBody: `${p.qualifyMsg}`
      },
      {
        id: 'sc-oferta-convite',
        title: 'Convite para Conversa',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Qualificação 3/4',
        baseBody: `#primeiroNome, ${p.inviteLead}

Fica melhor na sua agenda amanhã às 10h ou às 15h?`
      },
      {
        id: 'sc-autoridade-compromisso',
        title: 'Confirmação do Horário',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Qualificação 4/4',
        baseBody: `Combinado, #primeiroNome! Horário confirmado na agenda {do_negocio} {sua_empresa}.

${p.confirmNote}`
      },
      // Follow-up Sem Resposta (Cadência D0-D7 do Playbook | Ordem Invertida: 1ª frase gancho, 2ª saudação)
      {
        id: 'sc-fu-d0',
        title: 'Follow-up Dia 0 (Reapresentação)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 0',
        baseBody: `${p.fu0Line}

#saudação, #primeiroNome! ${p.fu0Ask}`
      },
      {
        id: 'sc-fu-d1',
        title: 'Follow-up Dia 1 (Autoridade em Áudio)',
        category: 'sdr',
        channel: 'Áudio Wpp',
        stageTag: 'Follow-up | Dia 1',
        baseBody: `${p.fu3Line}

#saudação, #primeiroNome! Conseguiu ouvir rapidinho? ${p.fu3Ask}`
      },
      {
        id: 'sc-fu-d2',
        title: 'Follow-up Dia 2 (Engajamento de Valor)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 2',
        baseBody: `${p.fu1Line}

#saudação, #primeiroNome! ${p.fu1Ask}`
      },
      {
        id: 'sc-fu-d3',
        title: 'Follow-up Dia 3 (Informativo e Reciprocidade)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 3',
        baseBody: `Vi uma orientação hoje sobre isso e lembrei logo do seu cenário: {insight_direito}.

#saudação, #primeiroNome! Quer que eu te explique em 2 minutos como olhamos isso na prática?`
      },
      {
        id: 'sc-fu-d4',
        title: 'Follow-up Dia 4 (Quebra de Barreira Online)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 4',
        baseBody: `${p.fu4Line}

#saudação, #primeiroNome! ${p.fu4Ask}`
      },
      {
        id: 'sc-fu-d5',
        title: 'Follow-up Dia 5 (Conveniência em Áudio)',
        category: 'sdr',
        channel: 'Áudio Wpp',
        stageTag: 'Follow-up | Dia 5',
        baseBody: `${p.fu2Line}

#saudação, #primeiroNome! ${p.fu2Ask}`
      },
      {
        id: 'sc-fu-d6',
        title: 'Follow-up Dia 6 (Aversão à Perda e Decisão)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 6',
        baseBody: `${p.fu5Line}

#saudação, #primeiroNome! ${p.fu5Ask}`
      },
      {
        id: 'sc-fu-d7',
        title: 'Follow-up Dia 7 (Ultimato e Porta Aberta)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 7',
        baseBody: `Sei que esse ponto ainda pesa no dia a dia da empresa, mas parece que acabou ficando para depois. Vou encerrar esse atendimento por enquanto para respeitar sua agenda.

#saudação, #primeiroNome! Quando fizer sentido retomar com calma, a porta segue aberta por aqui.`
      },
      // Reunião Marcada / Anti No-Show / Remarcação
      {
        id: 'sc-noshow',
        title: 'Lembrete 4h Antes da Call',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Dia da Call | 4h Antes',
        baseBody: `#saudação, #primeiroNome! Passando para confirmar nossa conversa de hoje com {meu_negocio} {sua_empresa}.

Tudo mantido no horário combinado? Se preferir, podemos fazer direto por WhatsApp Vídeo para facilitar.`
      },
      {
        id: 'sc-rem-d1',
        title: 'Remarcação Dia 1 (Ligação Direta)',
        category: 'sdr',
        channel: 'Ligação',
        stageTag: 'Remarcação | Dia 1',
        baseBody: `#saudação, #primeiroNome! Tentei falar contigo no horário combinado e imaginei que surgiu algum imprevisto na operação.

Tudo bem por aí? Qual o melhor dia e horário amanhã para já deixarmos confirmado?`
      },
      {
        id: 'sc-rem-d2',
        title: 'Remarcação Dia 2 (Recado em Vídeo)',
        category: 'sdr',
        channel: 'Vídeo',
        stageTag: 'Remarcação | Dia 2',
        baseBody: `#saudação, #primeiroNome! Aqui é {seu_nome}, {do_negocio} {sua_empresa}.

Nosso espaço para ouvir seu cenário continua reservado. Fica melhor amanhã de manhã ou à tarde?`
      },
      {
        id: 'sc-rem-d3',
        title: 'Remarcação Dia 3 (Áudio Objetivo)',
        category: 'sdr',
        channel: 'Áudio Wpp',
        stageTag: 'Remarcação | Dia 3',
        baseBody: `#saudação, #primeiroNome! Lembrei da nossa conversa porque {insight_direito}.

Vamos encaixar 15 minutinhos ainda esta semana para você ter clareza dos caminhos?`
      },
      {
        id: 'sc-rem-d5',
        title: 'Remarcação Dia 5 (Confirmação de Interesse)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Remarcação | Dia 5',
        baseBody: `#primeiroNome, ainda faz sentido deixarmos um horário reservado essa semana {no_negocio} {sua_empresa}, ou prefere retomar em outro momento?`
      },
      {
        id: 'sc-rem-d7',
        title: 'Remarcação Dia 7 (Liberação de Agenda)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Remarcação | Dia 7',
        baseBody: `#primeiroNome, estou liberando o espaço reservado na agenda para manter tudo organizado.

Quando quiser retomar a conversa, é só chamar por aqui!`
      },
      // Follow de Fechamento (D0 a D8) — Formalização online guiada ANTES da documentação completa
      {
        id: 'sc-ff-d0',
        title: 'Fechamento Dia 0 (Formalização Online)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Fechamento | Dia 0',
        baseBody: `#primeiroNome, excelente conversa hoje! Segue o link da formalização online {do_negocio} {sua_empresa} com cláusula de avaliação (sem custo caso não haja viabilidade).

Assim que concluirmos essa autorização, você já pode nos encaminhar {doc_pedir} para nossa equipe técnica iniciar.`
      },
      {
        id: 'sc-ff-d1',
        title: 'Fechamento Dia 1 (Apoio na Formalização)',
        category: 'sdr',
        channel: 'Áudio Wpp',
        stageTag: 'Fechamento | Dia 1',
        baseBody: `#saudação, #primeiroNome! Conseguiu abrir o link da formalização online certinho por aí?

Se quiser, fazemos juntos em 2 minutos por ligação para deixar tudo pronto sem travar sua agenda.`
      },
      {
        id: 'sc-ff-d2',
        title: 'Fechamento Dia 2 (Reforço Estratégico)',
        category: 'sdr',
        channel: 'Documento / PDF',
        stageTag: 'Fechamento | Dia 2',
        baseBody: `#primeiroNome, reforçando um ponto importante da nossa conversa: {prazo_urgencia}.

Assim que finalizar a autorização online e mandar {doc_pedir}, nossa equipe jurídica já inicia os trabalhos.`
      },
      {
        id: 'sc-ff-d4',
        title: 'Fechamento Dia 4 (Alinhamento Franco)',
        category: 'sdr',
        channel: 'Vídeo',
        stageTag: 'Fechamento | Dia 4',
        baseBody: `#primeiroNome, sendo bem transparente contigo: o que hoje está segurando o sinal verde, alguma dúvida técnica ou precisa alinhar com seu sócio?

Se ajudar, fazemos uma ligação rápida de 10 minutos com vocês dois.`
      },
      {
        id: 'sc-ff-d6',
        title: 'Fechamento Dia 6 (Programação da Semana)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Fechamento | Dia 6',
        baseBody: `#saudação, #primeiroNome! Estou fechando a pauta da semana {no_negocio} {sua_empresa} e deixei sua formalização separada.

Conseguimos concluir até amanhã ou você decidiu aguardar mais um pouco?`
      },
      {
        id: 'sc-ff-d8',
        title: 'Fechamento Dia 8 (Encerramento)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Fechamento | Dia 8',
        baseBody: `#primeiroNome, vou encerrar essa formalização em aberto por enquanto para respeitar o seu tempo.

Obrigado pela conversa com {meu_negocio} {sua_empresa}. Quando decidir avançar, é só chamar!`
      },
      {
        id: 'sc-follow-infinito',
        title: 'Follow Infinito (Nutrição Leve)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Pós-D7 | Nutrição',
        baseBody: `#saudação, #primeiroNome! Lembrei da nossa conversa porque {prazo_urgencia}.

Aqui é {seu_nome}, {do_negocio} {sua_empresa}. Como evoluiu esse cenário por aí?`
      },
      // Roteiros de Atendimento / Call (B2B — Pitch de 4 Etapas na Voz/Vídeo, NUNCA preço por texto)
      {
        id: 'sc-at-pre',
        title: 'Abertura da Reunião',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Abertura',
        baseBody: `#saudação, #primeiroNome! Prazer falar contigo, sou {seu_nome}, {do_negocio} {sua_empresa}.

Atuamos em todo o Brasil de forma 100% online, e preparei nossa conversa para ${p.callFocus}.`
      },
      {
        id: 'sc-at-quebragelo',
        title: 'Alinhamento Inicial',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Alinhamento',
        baseBody: `#primeiroNome, primeiro quero te ouvir em poucos minutos para entender o cenário real da empresa.

Se fizer sentido atuarmos juntos {no_negocio} {sua_empresa}, eu te apresento o plano e o investimento aqui mesmo na conversa. Combinado?`
      },
      {
        id: 'sc-at-spin',
        title: 'Perguntas de Contexto',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Contexto',
        baseBody: `${c.p1}

${c.p2}`
      },
      {
        id: 'sc-at-spin-prob',
        title: 'Exploração do Gargalo',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Problema',
        baseBody: `${c.p3}

Vocês já tentaram resolver isso de outra forma antes e o que acabou travando?`
      },
      {
        id: 'sc-at-implicacao',
        title: 'Peso da Inação',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Impacto',
        baseBody: `Lembrando que {prazo_urgencia}.

Se esse cenário continuar igual nos próximos meses, quanto isso pesa no resultado do negócio?`
      },
      {
        id: 'sc-at-recap',
        title: 'Pitch Etapa 1 (Resumo e Autoridade)',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Pitch | Etapa 1',
        baseBody: `#primeiroNome, resumindo o que você me trouxe: o maior gargalo hoje é {dor_principal}, e a prioridade é {objetivo}.

Aqui {no_negocio} {sua_empresa} {autoridade}. Posso te mostrar como conduzimos isso na prática?`
      },
      {
        id: 'sc-at-apresentacao',
        title: 'Pitch Etapas 2 e 3 (Valor + Concordância)',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Pitch | Etapas 2-3',
        baseBody: `Nossa equipe atua com {oferta}, tirando esse peso da sua rotina para você ganhar fôlego e segurança na operação.

Isso faz sentido para você e era exatamente essa solução que você buscava?`
      },
      {
        id: 'sc-at-objecoes',
        title: 'Contorno de Objeção',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Objeções',
        baseBody: `Entendo perfeitamente, #primeiroNome. ${c.obj_especifica}

Além disso, {condicao_clara}. Ficou algum ponto que você queira revisar comigo agora?`
      },
      {
        id: 'sc-fechamento',
        title: 'Pitch Etapa 4 (Formalização Online na Call)',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Pitch | Fechamento',
        baseBody: `#primeiroNome, como alinhamos, {condicao_clara}. O investimento pode ser organizado em parcelas mensais acessíveis.

Vou enviar agora a autorização online no seu WhatsApp (#numero) com cláusula de avaliação e já te guio no clique por aqui. Só depois você nos manda {doc_pedir}.`
      }
    ];
  }

  function buildB2CTemplates(niche) {
    const c = niche.context;
    const p = getAreaProfile(niche.areaId, false);
    const confirmMark = niche.isSerious ? '.' : ' ✅';
    return [
      {
        id: 'sc-primeiro-contato',
        title: 'Boas-Vindas (Acolhimento + Autoridade)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Dia 0 | Boas-Vindas',
        baseBody: `#saudação, #primeiroNome! Tudo bem? Seja bem-vindo {ao_negocio} {sua_empresa}, me chamo {seu_nome}.

Sou {cargo_atendente} aqui e serei o responsável em te ajudar a {objetivo}.

{abertura_nome}${c.p1}`
      },
      {
        id: 'sc-gerar-conexao',
        title: 'Conexão e Clareza',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Dia 0 | Conexão',
        baseBody: `Entendi, #primeiroNome. Um detalhe que quase ninguém explica direito é que {insight_direito}.

${c.p2}`
      },
      {
        id: 'sc-abordagem-consultiva',
        title: 'Escuta e Aprofundamento',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Qualificação 1/4',
        baseBody: `Obrigado por explicar, #primeiroNome. Aqui {no_negocio} {sua_empresa}, ${p.carePhrase}.

${c.p3}`
      },
      {
        id: 'sc-qualificacao',
        title: 'Qualificação Leve (Sem Documentos)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Qualificação 2/4',
        baseBody: `${p.qualifyMsg}`
      },
      {
        id: 'sc-oferta-convite',
        title: 'Convite Leve para Voz',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Qualificação 3/4',
        baseBody: `#primeiroNome, ${p.inviteLead}

Fica melhor falarmos hoje nessa #periodo-dia ou amanhã às 10h?`
      },
      {
        id: 'sc-autoridade-compromisso',
        title: 'Confirmação do Horário',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Qualificação 4/4',
        baseBody: `Combinado, #primeiroNome! Seu horário com {meu_negocio} {sua_empresa} está confirmado${confirmMark}

${p.confirmNote}`
      },
      // Follow-up Sem Resposta (Cadência D0-D7 do Playbook | Ordem Invertida: 1ª frase gancho, 2ª saudação)
      {
        id: 'sc-fu-d0',
        title: 'Follow-up Dia 0 (Reapresentação)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 0',
        baseBody: `${p.fu0Line}

#saudação, #primeiroNome! ${p.fu0Ask}`
      },
      {
        id: 'sc-fu-d1',
        title: 'Follow-up Dia 1 (Autoridade em Áudio)',
        category: 'sdr',
        channel: 'Áudio Wpp',
        stageTag: 'Follow-up | Dia 1',
        baseBody: `${p.fu3Line}

#saudação, #primeiroNome! Conseguiu ouvir rapidinho? ${p.fu3Ask}`
      },
      {
        id: 'sc-fu-d2',
        title: 'Follow-up Dia 2 (Engajamento de Valor)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 2',
        baseBody: `${p.fu1Line}

#saudação, #primeiroNome! ${p.fu1Ask}`
      },
      {
        id: 'sc-fu-d3',
        title: 'Follow-up Dia 3 (Informativo e Reciprocidade)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 3',
        baseBody: `Vi uma orientação hoje sobre isso e lembrei logo do seu caso: {insight_direito}.

#saudação, #primeiroNome! Quer tirar essa dúvida em 5 minutinhos comigo por aqui?`
      },
      {
        id: 'sc-fu-d4',
        title: 'Follow-up Dia 4 (Quebra de Barreira Online)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 4',
        baseBody: `${p.fu4Line}

#saudação, #primeiroNome! ${p.fu4Ask}`
      },
      {
        id: 'sc-fu-d5',
        title: 'Follow-up Dia 5 (Conveniência em Áudio)',
        category: 'sdr',
        channel: 'Áudio Wpp',
        stageTag: 'Follow-up | Dia 5',
        baseBody: `${p.fu2Line}

#saudação, #primeiroNome! ${p.fu2Ask}`
      },
      {
        id: 'sc-fu-d6',
        title: 'Follow-up Dia 6 (Aversão à Perda e Decisão)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 6',
        baseBody: `${p.fu5Line}

#saudação, #primeiroNome! ${p.fu5Ask}`
      },
      {
        id: 'sc-fu-d7',
        title: 'Follow-up Dia 7 (Ultimato e Porta Aberta)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 7',
        baseBody: `Sei que você está passando por essa situação, mas parece que acabou deixando para depois. Vou encerrar o atendimento por enquanto para não incomodar no WhatsApp.

#saudação, #primeiroNome! Quando quiser retomar com calma, a porta segue aberta por aqui.`
      },
      // Atendimento Agendado / Anti No-Show / Remarcação
      {
        id: 'sc-noshow',
        title: 'Lembrete 4h Antes da Call',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Dia da Call | 4h Antes',
        baseBody: `#saudação, #primeiroNome! Passando para confirmar nossa conversa de hoje com {meu_negocio} {sua_empresa}.

Tudo mantido no horário combinado? Se ficar mais fácil, fazemos direto por WhatsApp Vídeo.`
      },
      {
        id: 'sc-rem-d1',
        title: 'Remarcação Dia 1 (Ligação Direta)',
        category: 'sdr',
        channel: 'Ligação',
        stageTag: 'Remarcação | Dia 1',
        baseBody: `#saudação, #primeiroNome! Tentei falar contigo no horário combinado e imaginei que surgiu algum imprevisto.

Está tudo bem por aí? Qual dia e horário amanhã fica melhor para já deixarmos confirmado?`
      },
      {
        id: 'sc-rem-d2',
        title: 'Remarcação Dia 2 (Recado em Vídeo)',
        category: 'sdr',
        channel: 'Vídeo',
        stageTag: 'Remarcação | Dia 2',
        baseBody: `#saudação, #primeiroNome! Aqui é {seu_nome}, {do_negocio} {sua_empresa}.

Seu espaço para conversar com calma continua aberto por aqui. Prefere remarcar amanhã de manhã ou à tarde?`
      },
      {
        id: 'sc-rem-d3',
        title: 'Remarcação Dia 3 (Áudio de Clareza)',
        category: 'sdr',
        channel: 'Áudio Wpp',
        stageTag: 'Remarcação | Dia 3',
        baseBody: `#saudação, #primeiroNome! Lembrei da nossa conversa porque {insight_direito}.

Vamos encaixar 10 minutinhos ainda essa semana para você ficar tranquilo com a orientação certa?`
      },
      {
        id: 'sc-rem-d5',
        title: 'Remarcação Dia 5 (Agenda Aberta)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Remarcação | Dia 5',
        baseBody: `#primeiroNome, ainda quer que eu guarde um horário essa semana {no_negocio} {sua_empresa} para conversarmos, ou prefere retomar em outro momento?`
      },
      {
        id: 'sc-rem-d7',
        title: 'Remarcação Dia 7 (Liberação de Horário)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Remarcação | Dia 7',
        baseBody: `#primeiroNome, vou liberar o horário reservado para atender outras pessoas que estão aguardando.

Quando quiser retomar nossa conversa, é só chamar aqui!`
      },
      // Follow de Fechamento (D0 a D8) — Formalização online ANTES da documentação completa
      {
        id: 'sc-ff-d0',
        title: 'Fechamento Dia 0 (Autorização Online)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Fechamento | Dia 0',
        baseBody: `#primeiroNome, foi muito bom falar com você hoje! Segue o link da formalização online {do_negocio} {sua_empresa}, já com cláusula de avaliação (sem nenhum custo se não houver viabilidade).

Assim que concluirmos a autorização pelo celular, você me manda {doc_pedir} para nossa equipe jurídica iniciar.`
      },
      {
        id: 'sc-ff-d1',
        title: 'Fechamento Dia 1 (Apoio no Clique)',
        category: 'sdr',
        channel: 'Áudio Wpp',
        stageTag: 'Fechamento | Dia 1',
        baseBody: `#saudação, #primeiroNome! Conseguiu abrir certinho o link da formalização online no celular?

Se preferir, eu te ligo em 2 minutinhos e fazemos juntos passo a passo para ficar bem fácil.`
      },
      {
        id: 'sc-ff-d2',
        title: 'Fechamento Dia 2 (Segurança)',
        category: 'sdr',
        channel: 'Documento / PDF',
        stageTag: 'Fechamento | Dia 2',
        baseBody: `#primeiroNome, reforçando que aqui {no_negocio} {sua_empresa} {autoridade}.

Assim que finalizar a autorização online e enviar {doc_pedir}, nossa equipe jurídica já inicia a organização técnica do seu caso.`
      },
      {
        id: 'sc-ff-d4',
        title: 'Fechamento Dia 4 (Conversa Aberta)',
        category: 'sdr',
        channel: 'Vídeo',
        stageTag: 'Fechamento | Dia 4',
        baseBody: `#primeiroNome, o que hoje está te deixando na dúvida: ficou alguma questão ou quer conversar junto com alguém da família?

Se ajudar, podemos fazer uma ligação rápida de 10 minutos com vocês dois.`
      },
      {
        id: 'sc-ff-d6',
        title: 'Fechamento Dia 6 (Lembrete de Prazo)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Fechamento | Dia 6',
        baseBody: `#saudação, #primeiroNome! Lembrando com cuidado que {prazo_urgencia}.

Conseguimos concluir sua formalização online até amanhã para iniciarmos, ou você prefere aguardar mais um pouco?`
      },
      {
        id: 'sc-ff-d8',
        title: 'Fechamento Dia 8 (Encerramento)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Fechamento | Dia 8',
        baseBody: `#primeiroNome, vou encerrar esse atendimento em aberto por enquanto para respeitar o seu tempo.

Quando decidir dar andamento, {meu_negocio} {sua_empresa} continua de portas abertas para te orientar.`
      },
      {
        id: 'sc-follow-infinito',
        title: 'Follow Infinito (Nutrição Leve)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Pós-D7 | Nutrição',
        baseBody: `#saudação, #primeiroNome! Lembrei da sua situação porque {prazo_urgencia}.

Aqui é {seu_nome}, {do_negocio} {sua_empresa}. Você conseguiu resolver por aí ou ainda quer conversar sobre isso?`
      },
      // Roteiros de Atendimento / Ligação (B2C — Pitch de 4 Etapas na Voz/Vídeo, NUNCA preço por texto)
      {
        id: 'sc-at-pre',
        title: 'Abertura da Ligação',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Abertura',
        baseBody: `#saudação, #primeiroNome! Aqui é {seu_nome}, {do_negocio} {sua_empresa}.

Atuamos em todo o Brasil de forma 100% online, e vamos ${p.callFocus}.`
      },
      {
        id: 'sc-at-quebragelo',
        title: 'Alinhamento Inicial',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Alinhamento',
        baseBody: `#primeiroNome, me conte um pouco mais sobre o seu caso com calma, sem pressa e sem complicação.

Se houver base real para buscar o seu direito, te explico cada passo aqui mesmo. Se não valer a pena, te falo com total sinceridade. Combinado?`
      },
      {
        id: 'sc-at-spin',
        title: 'Perguntas de História',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Situação',
        baseBody: `${c.p1}

${c.p2}`
      },
      {
        id: 'sc-at-spin-prob',
        title: 'Aprofundamento Respeitoso',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Problema',
        baseBody: `${c.p3}

Você já chegou a tentar resolver isso antes e qual retorno recebeu?`
      },
      {
        id: 'sc-at-implicacao',
        title: 'Cuidado com o Tempo',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Impacto',
        baseBody: `Um detalhe importante para cuidar bem do seu caso é que {prazo_urgencia}.

Se essa situação ficar parada, o quanto isso pesa na sua tranquilidade hoje?`
      },
      {
        id: 'sc-at-recap',
        title: 'Pitch Etapa 1 (Resumo e Autoridade)',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Pitch | Etapa 1',
        baseBody: `#primeiroNome, resumindo o que você me contou: hoje o ponto central é {dor_principal}, e o seu foco é {objetivo}.

Aqui {no_negocio} {sua_empresa} {autoridade}. Posso te explicar como nossa equipe jurídica conduz isso passo a passo?`
      },
      {
        id: 'sc-at-apresentacao',
        title: 'Pitch Etapas 2 e 3 (Valor + Concordância)',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Pitch | Etapas 2-3',
        baseBody: `Nossa equipe cuida de {oferta} de forma 100% online para você resolver a situação com tranquilidade e sem dor de cabeça.

Isso faz sentido para você e era exatamente essa solução que você buscava?`
      },
      {
        id: 'sc-at-objecoes',
        title: 'Contorno de Objeção',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Objeções',
        baseBody: `Entendo perfeitamente, #primeiroNome. ${c.obj_especifica}

Além disso, {condicao_clara}. Ficou alguma dúvida que eu possa tirar agora?`
      },
      {
        id: 'sc-fechamento',
        title: 'Pitch Etapa 4 (Formalização Online na Call)',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Pitch | Fechamento',
        baseBody: `#primeiroNome, como alinhamos, {condicao_clara}. Na formalização online já colocamos cláusula de avaliação (se não houver viabilidade, encerramos sem custo).

Vou mandar o link da autorização para te ajudar agora no seu WhatsApp (#numero) e já te guio no clique aqui na ligação. Só depois você nos manda {doc_pedir}.`
      }
    ];
  }

  // =========================================================================
  // MOTOR DE GRAMÁTICA DINÂMICA (EMPRESA/ESCRITÓRIO + LEAD + #SAUDAÇÃO)
  // =========================================================================
  function sanitizeNoEmDash(str) {
    return String(str || '')
      .replace(/\s*[—–]\s*/g, ', ')
      .replace(/\*/g, '')
      .replace(/,{2,}/g, ',')
      .replace(/[ \t]{2,}/g, ' ');
  }

  function resolveGreetingDefault(customGreeting) {
    if (customGreeting === 'Bom dia' || customGreeting === 'Boa tarde' || customGreeting === 'Boa noite') {
      return customGreeting;
    }
    const hour = new Date().getHours();
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
  }

  function greetingToPeriod(greeting) {
    if (greeting === 'Bom dia') return 'manhã';
    if (greeting === 'Boa tarde') return 'tarde';
    return 'noite';
  }

  function applyGreetingToggle(text, useGreetingTag, defaultGreeting) {
    let out = String(text || '');
    if (useGreetingTag !== false) return out;
    const g = resolveGreetingDefault(defaultGreeting);
    const p = greetingToPeriod(g);
    out = out.split('#saudação').join(g);
    out = out.split('#periodo-dia').join(p);
    return out;
  }

  function applyLeadNameToggle(text, includeLeadName) {
    let out = String(text || '');
    if (includeLeadName !== false) return out;

    out = out.replace(/(^|\n)\s*(?:#primeiroNome|#nome)\s*,\s*([a-záéíóúâêôãõçA-ZÁÉÍÓÚÂÊÔÃÕÇ])/g, (_, prefix, ch) => {
      return prefix + ch.toUpperCase();
    });
    out = out.replace(/,\s*(?:#primeiroNome|#nome)\s*([!?.:,])/g, '$1');
    out = out.replace(/\s+(?:#primeiroNome|#nome)\s*([!?.:,])/g, '$1');
    out = out.replace(/,\s*(?:#primeiroNome|#nome)\s*,/g, ',');
    out = out.replace(/(?:#primeiroNome|#nome)/g, '');

    out = out
      .replace(/[ \t]+([!?.,;:])/g, '$1')
      .replace(/,\s*([!?.])/g, '$1')
      .replace(/([!?.])\s*,/g, '$1')
      .replace(/,,+/g, ',')
      .replace(/[ \t]{2,}/g, ' ')
      .replace(/^[ \t]+/gm, '')
      .replace(/[ \t]+$/gm, '')
      .replace(/\n{3,}/g, '\n\n')
      .trim();

    return out;
  }

  function resolveBusinessTypeMap(businessType) {
    const isEmpresa = businessType === 'empresa';
    return {
      '{tipo_negocio}': isEmpresa ? 'empresa' : 'escritório',
      '{do_negocio}': isEmpresa ? 'da empresa' : 'do escritório',
      '{no_negocio}': isEmpresa ? 'na empresa' : 'no escritório',
      '{ao_negocio}': isEmpresa ? 'à empresa' : 'ao escritório',
      '{meu_negocio}': isEmpresa ? 'nossa empresa' : 'nosso escritório',
      '{o_negocio}': isEmpresa ? 'a empresa' : 'o escritório',
      '{pelo_negocio}': isEmpresa ? 'pela empresa' : 'pelo escritório'
    };
  }

  function renderNicheTemplate(template, ctx) {
    let out = FS.renderBusinessContext ? FS.renderBusinessContext(template, ctx) : String(template || '');
    const c = ctx || {};
    const bizMap = resolveBusinessTypeMap(c.businessType || 'escritorio');
    const aberturaNome = c.includeLeadName === false
      ? 'Para começarmos de forma bem simples, como posso te chamar? '
      : '';
    const extra = Object.assign({}, bizMap, {
      '{cargo_atendente}': resolveAttendantRoleText(c.attendantRole),
      '{abertura_nome}': aberturaNome,
      '{situacao_real}': c.situacao_real || c.nicho || 'a sua situação',
      '{gancho_abertura}': c.gancho_abertura || 'Buscar orientação clara ajuda a resolver essa situação com segurança.',
      '{doc_pedir}': c.doc_pedir || 'os documentos principais',
      '{prazo_urgencia}': c.prazo_urgencia || 'agir dentro do prazo ajuda a proteger seus direitos',
      '{condicao_clara}': c.condicao_clara || 'explicamos tudo com transparência antes de qualquer passo',
      '{insight_direito}': c.insight_direito || 'muitos detalhes importantes só aparecem em uma conferência cuidadosa',
      '{autoridade}': c.autoridade || 'analisamos casos semelhantes com atenção técnica todos os dias',
      '{diagnostico_nome}': c.diagnostico_nome || 'análise inicial do seu caso'
    });
    Object.keys(extra).forEach(k => {
      out = out.split(k).join(extra[k]);
    });
    out = sanitizeNoEmDash(out);
    out = applyLeadNameToggle(out, c.includeLeadName !== false);
    out = applyGreetingToggle(out, c.useGreetingTag !== false, c.defaultGreeting);
    return out;
  }

  function getNiche(id) {
    const resolvedId = LEGACY_ALIASES[id] || id;
    return NICHES_DB[resolvedId] || NICHES_DB.marketing_juridico;
  }

  function buildScriptsForNiche(nicheId, ctxOverride, prefixIdWithNiche = false) {
    const niche = getNiche(nicheId);
    const ctx = Object.assign({}, niche.context, ctxOverride || {}, {
      nicho: niche.context.nicho,
      nicho_plural: niche.context.nicho_plural,
      nicheId: niche.id,
      isB2B: Boolean(niche.isB2B),
      commType: niche.commType,
      businessType: (ctxOverride && ctxOverride.businessType) || niche.defaultBusinessType || 'escritorio',
      attendantRole: (ctxOverride && ctxOverride.attendantRole) || 'consultor_juridico',
      includeLeadName: (ctxOverride && typeof ctxOverride.includeLeadName === 'boolean') ? ctxOverride.includeLeadName : true,
      useGreetingTag: (ctxOverride && typeof ctxOverride.useGreetingTag === 'boolean') ? ctxOverride.useGreetingTag : true,
      defaultGreeting: (ctxOverride && ctxOverride.defaultGreeting) || 'auto'
    });

    const templates = niche.isB2B ? buildB2BTemplates(niche) : buildB2CTemplates(niche);

    return templates.map(t => {
      const fullCtx = Object.assign({}, ctx, {
        doc_pedir: niche.context.doc_pedir,
        prazo_urgencia: niche.context.prazo_urgencia,
        condicao_clara: niche.context.condicao_clara,
        insight_direito: niche.context.insight_direito,
        autoridade: niche.context.autoridade
      });
      return {
        id: prefixIdWithNiche ? `${niche.id}__${t.id}` : t.id,
        stageKey: t.id,
        title: sanitizeNoEmDash(t.title),
        category: t.category,
        channel: t.channel,
        stageTag: sanitizeNoEmDash(t.stageTag),
        nicheId: niche.id,
        areaId: niche.areaId,
        commType: niche.commType,
        baseBody: sanitizeNoEmDash(t.baseBody),
        body: renderNicheTemplate(t.baseBody, fullCtx)
      };
    });
  }

  function buildScriptsForNiches(nicheIds, ctxOverride) {
    const uniqueIds = [];
    (nicheIds || []).forEach(id => {
      const r = getNiche(id).id;
      if (!uniqueIds.includes(r)) uniqueIds.push(r);
    });
    if (!uniqueIds.length) uniqueIds.push('marketing_juridico');
    const multi = uniqueIds.length > 1;
    let combined = [];
    uniqueIds.forEach(nid => {
      combined = combined.concat(buildScriptsForNiche(nid, ctxOverride, multi));
    });
    return combined;
  }

  function buildSingleScriptForNiche(stageOrScriptId, nicheId, ctxOverride) {
    const rawKey = String(stageOrScriptId || '').includes('__')
      ? String(stageOrScriptId).split('__').pop()
      : stageOrScriptId;
    const all = buildScriptsForNiche(nicheId, ctxOverride, false);
    return all.find(sc => sc.stageKey === rawKey || sc.id === rawKey) || all[0];
  }

  function searchNiches(areaId, query) {
    const q = String(query || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return NICHES_LIST.filter(n => {
      if (areaId && areaId !== 'all' && n.areaId !== areaId) return false;
      if (!q) return true;
      const hay = (n.keywords + ' ' + n.context.nicho + ' ' + n.context.oferta + ' ' + n.commType)
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
      return hay.includes(q);
    });
  }

  FS.NichesDB = {
    AREAS,
    AREA_LABELS,
    GROUP_ORDER,
    ATTENDANT_ROLES,
    resolveAttendantRoleText,
    LEGACY_ALIASES,
    NICHES_DB,
    listNiches() { return NICHES_LIST.slice(); },
    searchNiches,
    getNiche,
    buildScriptsForNiche,
    buildScriptsForNiches,
    buildSingleScriptForNiche,
    renderNicheTemplate,
    applyLeadNameToggle,
    applyGreetingToggle,
    sanitizeNoEmDash
  };
})(window.FluxoStudio);
