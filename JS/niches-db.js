/* ==========================================================================
   FluxoVendas Studio | Banco de 62 Teses Puras (B2B e B2C)
   - Linguagem humana, persuasiva e eticamente segura (zero promessas de resultado)
   - Zero travessoes em todo o banco
   - Scripts objetivos (2 a 3 linhas) sem metadados ou instrucoes internas
   - Uma unica tese por script + suporte a multiplas teses sequenciais
   - Suporte dinamico: Empresa/Escritorio, Nome do Lead e Tag #saudacao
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

  function defTese(cfg) {
    return {
      id: cfg.id,
      areaId: cfg.areaId,
      group: AREA_LABELS[cfg.areaId] || cfg.areaId,
      label: cfg.label,
      shortLabel: cfg.shortLabel || cfg.label.replace(/\s*\([^)]*\)/g, '').trim(),
      isB2B: Boolean(cfg.isB2B),
      commType: cfg.isB2B ? 'B2B' : 'B2C',
      defaultBusinessType: cfg.defaultBusinessType || (cfg.id === 'marketing_juridico' ? 'empresa' : 'escritorio'),
      leadExample: cfg.leadExample || (cfg.isB2B ? 'Carlos Eduardo' : 'Maria Aparecida'),
      keywords: (cfg.keywords || '') + ' ' + cfg.label + ' ' + (cfg.shortLabel || '') + ' ' + (AREA_LABELS[cfg.areaId] || ''),
      context: {
        nicho: cfg.nicho,
        nicho_plural: cfg.nicho_plural || (cfg.nicho + 's'),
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
        obj_especifica: cfg.obj_especifica
      },
      customScripts: cfg.customScripts || {}
    };
  }

  const NICHES_LIST = [
    // =========================================================================
    // 1. AGÊNCIAS E EMPRESARIAL (B2B - 4 TESES PURAS)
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
      nicho: 'aquisição de clientes no digital para advocacia',
      nicho_plural: 'escritórios de advocacia',
      oferta: 'estruturação de aquisição qualificada e processo comercial para advocacia',
      dor_principal: 'depender só de indicações e ter meses muito irregulares de novos contratos',
      objetivo: 'criar uma rotina previsível de reuniões com potenciais clientes realmente qualificados',
      insight_direito: 'a maioria dos escritórios perde contatos bons não por falta de demanda, mas por falta de triagem e cadência no WhatsApp',
      autoridade: 'atuamos diariamente estruturando funis de aquisição e atendimento comercial para escritórios de diversas áreas',
      doc_pedir: 'o link do seu Instagram ou site e a área principal que você quer fortalecer',
      prazo_urgencia: 'cada mês sem processo estruturado deixa clientes buscando a sua área irem para quem já aparece organizado no digital',
      condicao_clara: 'primeiro mapeamos seu cenário atual para ver se o formato faz sentido para o momento da sua operação',
      p1: 'Hoje a entrada de novos clientes aí vem mais de indicação ou vocês já rodam campanhas digitais?',
      p2: 'Quando chega um contato novo no WhatsApp, quem faz a triagem inicial hoje?',
      p3: 'Qual área do direito você mais quer transformar em fonte constante de atendimentos?',
      obj_especifica: 'Anúncio solto sem processo de qualificação realmente só traz curiosos. Por isso olhamos da segmentação até a condução no WhatsApp.'
    }),

    defTese({
      id: 'bancario_revisional_pj',
      areaId: 'empresarial_b2b',
      label: 'Revisional de Dívidas Bancárias (Empresas)',
      shortLabel: 'Revisional Bancária PJ',
      isB2B: true,
      leadExample: 'Carlos Eduardo',
      keywords: 'revisional dividas bancarias empresas pj capital de giro juros ccb b2b',
      nicho: 'revisão de contratos bancários empresariais',
      nicho_plural: 'empresas com passivo bancário',
      oferta: 'auditoria técnica e análise revisional de contratos bancários empresariais',
      dor_principal: 'ver parcelas de capital de giro e refinanciamentos comprimindo o caixa da empresa mês após mês',
      objetivo: 'identificar eventuais encargos excessivos e avaliar estratégias jurídicas para reequilibrar o passivo',
      insight_direito: 'muitas empresas renovam capital de giro no escuro sem nunca auditar se a taxa aplicada passou muito da média de mercado',
      autoridade: 'realizamos análises técnico-periciais de contratos bancários PJ para mapear abusos reais antes de qualquer medida',
      doc_pedir: 'os contratos bancários (CCBs) e o extrato das parcelas pagas',
      prazo_urgencia: 'renovar dívidas sem auditoria prévia costuma incorporar juros sobre juros e reduzir sua margem de negociação',
      condicao_clara: 'começamos pela análise documental para você visualizar os números reais antes de definir o próximo passo',
      p1: 'Com quais bancos estão hoje os contratos de capital de giro ou financiamentos mais pesados da empresa?',
      p2: 'Qual o volume aproximado desse passivo e os pagamentos ainda estão em dia ou já houve renegociação?',
      p3: 'O quanto essas parcelas estão travando o capital de giro da operação hoje?',
      obj_especifica: 'O objetivo não é entrar em conflito sem critério, mas ter um cálculo técnico sólido na mesa para proteger o caixa e negociar melhor.'
    }),

    defTese({
      id: 'tributario_execucao_fiscal',
      areaId: 'empresarial_b2b',
      label: 'Defesa em Execução Fiscal (Empresas)',
      shortLabel: 'Execução Fiscal',
      isB2B: true,
      leadExample: 'Roberto Mendes',
      keywords: 'execucao fiscal divida ativa cda penhora sisbajud bloqueio tributario empresas b2b',
      nicho: 'defesa em execução fiscal',
      nicho_plural: 'empresas em execução fiscal',
      oferta: 'auditoria da Certidão de Dívida Ativa e defesa técnica em execução fiscal',
      dor_principal: 'ficar exposto a bloqueios bancários, penhora de bens ou reflexos no patrimônio dos sócios',
      objetivo: 'verificar prescrições, nulidades na cobrança e definir a estratégia mais segura de defesa',
      insight_direito: 'muitos empresários correm para parcelar uma dívida ativa que já tinha falhas formais ou períodos prescritos passíveis de questionamento',
      autoridade: 'atuamos na revisão técnica de execuções fiscais para mapear nulidades e estruturar defesas com foco na continuidade do negócio',
      doc_pedir: 'o CNPJ e o número do processo ou da Certidão de Dívida Ativa',
      prazo_urgencia: 'após a citação judicial o prazo corre rápido, e agir cedo amplia as opções antes de medidas constritivas',
      condicao_clara: 'fazemos primeiro o levantamento processual para mostrar exatamente o risco e os caminhos disponíveis',
      p1: 'A empresa já recebeu citação judicial ou está na fase de notificação em dívida ativa?',
      p2: 'A cobrança é federal, estadual ou municipal, e qual o valor aproximado envolvido?',
      p3: 'Já houve alguma restrição bancária ou você está agindo de forma preventiva?',
      obj_especifica: 'O contador cuida muito bem da rotina fiscal, mas na execução judicial existem defesas processuais específicas que precisam de análise jurídica antes de qualquer parcelamento.'
    }),

    defTese({
      id: 'empresarial_registro_marca',
      areaId: 'empresarial_b2b',
      label: 'Registro de Marca no INPI',
      shortLabel: 'Registro de Marca',
      isB2B: true,
      leadExample: 'Thiago Almeida',
      keywords: 'registro de marca inpi nome logotipo propriedade industrial patente b2b',
      nicho: 'registro de marca no INPI',
      nicho_plural: 'empresas e marcas',
      oferta: 'busca de anterioridade e condução técnica do pedido de registro de marca no INPI',
      dor_principal: 'investir anos construindo nome e reputação sem saber se outra empresa pode registrar antes',
      objetivo: 'verificar a viabilidade real nas classes corretas e protocolar a proteção da marca com segurança',
      insight_direito: 'muita gente acredita que ter CNPJ e domínio na internet protege o nome, quando na prática apenas o protocolo no INPI gera prioridade sobre a marca',
      autoridade: 'conduzimos pesquisas de anterioridade e acompanhamento técnico junto ao INPI para evitar indeferimentos por erro de classe',
      doc_pedir: 'o nome da marca, o ramo de atuação e o CNPJ ou CPF do titular',
      prazo_urgencia: 'no INPI vale a ordem de protocolo, então checar a disponibilidade agora evita surpresas caras lá na frente',
      condicao_clara: 'primeiro fazemos a pesquisa de viabilidade para você saber se o caminho está livre antes de protocolar',
      p1: 'Qual é o nome da marca que você quer proteger e há quanto tempo ela já está no mercado?',
      p2: 'Em qual segmento sua empresa atua e você já chegou a consultar a disponibilidade no INPI?',
      p3: 'A ideia é proteger apenas o nome ou o nome junto com o logotipo?',
      obj_especifica: 'CNPJ na Junta Comercial e conta em rede social não impedem terceiros de registrarem sua marca. Só o processo no INPI confere exclusividade legal.'
    }),

    // =========================================================================
    // 2. DIREITO TRABALHISTA (B2C - 14 TESES PURAS)
    // =========================================================================
    defTese({
      id: 'trab_vinculo_geral',
      areaId: 'trabalhista',
      label: 'Reconhecimento de Vínculo Empregatício',
      shortLabel: 'Reconhecimento de Vínculo',
      leadExample: 'Lucas Pereira',
      keywords: 'trabalhista vinculo empregaticio sem carteira assinada pj registro clt',
      nicho: 'reconhecimento de vínculo empregatício',
      nicho_plural: 'trabalhadores sem carteira assinada',
      oferta: 'análise trabalhista sobre vínculo sem registro e verificação de verbas como FGTS, férias e décimo terceiro',
      dor_principal: 'cumprir rotina e ordens como funcionário fixo sem carteira assinada e sair sem nada acumulado',
      objetivo: 'verificar se sua rotina preenche os requisitos legais de vínculo e calcular o que pode ser cobrado',
      insight_direito: 'muita gente acha que sem contrato assinado não tem direito, quando na Justiça o que pesa são as provas da rotina diária de trabalho',
      autoridade: 'analisamos diariamente casos de trabalho sem registro para conferir se existem os requisitos de vínculo e orientar o melhor caminho',
      doc_pedir: 'prints de conversas com horários ou ordens, comprovantes de pagamento e datas aproximadas',
      prazo_urgencia: 'existe prazo legal de até 2 anos após sair da empresa, e o tempo que passa pode reduzir o período que entra no cálculo',
      condicao_clara: 'a análise inicial é clara e transparente para você entender seus direitos antes de decidir qualquer coisa',
      p1: 'Você ainda está trabalhando nesse local ou já saiu?',
      p2: 'Quanto tempo você trabalhou sem carteira assinada e qual era a sua função no dia a dia?',
      p3: 'Você tinha dias e horários definidos pela chefia para cumprir?',
      obj_especifica: 'Mesmo sem nada assinado no papel, conversas no WhatsApp, comprovantes de Pix e colegas que viram sua rotina ajudam a avaliar o vínculo.'
    }),

    defTese({
      id: 'trab_vinculo_garcons',
      areaId: 'trabalhista',
      label: 'Reconhecimento de Vínculo para Garçons',
      shortLabel: 'Vínculo para Garçons',
      leadExample: 'Diego Nascimento',
      keywords: 'trabalhista vinculo garcom garcons bar restaurante freelancer diarista',
      nicho: 'reconhecimento de vínculo para garçom',
      nicho_plural: 'garçons sem registro',
      oferta: 'avaliação trabalhista para garçons que atuam de forma fixa sem carteira assinada',
      dor_principal: 'trabalhar toda semana em bar ou restaurante como freelancer fixo sem receber férias, décimo terceiro ou FGTS',
      objetivo: 'conferir se a sua escala se enquadra como vínculo de emprego e levantar os direitos aplicáveis',
      insight_direito: 'chamar o trabalho de freelancer não elimina direitos quando existe escala fixa toda semana e subordinação ao gerente',
      autoridade: 'orientamos profissionais de bares e restaurantes na análise das provas de escala e pagamentos para verificar se cabe o pedido de vínculo',
      doc_pedir: 'prints de escalas no WhatsApp, comprovantes de Pix das diárias e datas trabalhadas',
      prazo_urgencia: 'após sair do estabelecimento o prazo legal é de 2 anos, e cada mês que passa pode diminuir o período analisado',
      condicao_clara: 'primeiro olhamos os detalhes da sua rotina sem complicação para te explicar se o caso se enquadra',
      p1: 'Você ainda está trabalhando nesse bar ou restaurante ou já saiu?',
      p2: 'Quantos dias por semana você costumava cumprir escala lá e por quanto tempo?',
      p3: 'Era o gerente quem definia seus horários e você precisava avisar caso não pudesse ir?',
      obj_especifica: 'Receber por diária ou ser chamado de freelancer não impede a análise de vínculo quando havia rotina fixa e ordens diretas.'
    }),

    defTese({
      id: 'trab_vinculo_motoboys',
      areaId: 'trabalhista',
      label: 'Reconhecimento de Vínculo para Motoboys',
      shortLabel: 'Vínculo para Motoboys',
      leadExample: 'Bruno Henrique',
      keywords: 'trabalhista vinculo motoboy entregador moto delivery restaurante farmacia',
      nicho: 'reconhecimento de vínculo para motoboy',
      nicho_plural: 'motoboys sem registro',
      oferta: 'análise de vínculo trabalhista para motoboys que fazem entregas fixas para estabelecimentos sem registro',
      dor_principal: 'rodar todo dia em escala fixa para uma loja ou restaurante sem carteira assinada e sem amparo',
      objetivo: 'verificar se a relação com o estabelecimento preenche os requisitos legais de emprego',
      insight_direito: 'muita gente pensa que usar moto própria impede vínculo, mas quando há horário fixo e exclusividade para uma loja a lei analisa a realidade do trabalho',
      autoridade: 'analisamos casos de entregadores fixos de restaurantes, farmácias e lojas para verificar quais verbas podem ser discutidas',
      doc_pedir: 'prints de escalas e pedidos no WhatsApp e comprovantes de pagamento das diárias',
      prazo_urgencia: 'depois da saída o prazo judicial é de 2 anos, então vale conferir seus dados enquanto as conversas ainda estão salvas',
      condicao_clara: 'fazemos uma conversa rápida e direta para você entender se o seu caso tem base antes de qualquer passo',
      p1: 'Você fazia entregas fixas para qual tipo de estabelecimento e ainda está rodando lá?',
      p2: 'Há quanto tempo ficou lá e quantos dias por semana cumpria horário fixo?',
      p3: 'Você recebia diária ou taxa fixa direto da loja e precisava seguir as escalas deles?',
      obj_especifica: 'Usar a própria moto não exclui automaticamente a análise de vínculo. O ponto central é se você tinha rotina fixa e subordinação à loja.'
    }),

    defTese({
      id: 'trab_horas_extras',
      areaId: 'trabalhista',
      label: 'Horas Extras e Banco de Horas Não Pagos',
      shortLabel: 'Horas Extras',
      leadExample: 'Rafael Oliveira',
      keywords: 'trabalhista horas extras banco de horas intervalo almoco ponto britanico',
      nicho: 'horas extras e intervalo não pagos',
      nicho_plural: 'trabalhadores com horas extras em aberto',
      oferta: 'auditoria de jornada e cálculo trabalhista de horas extras e intervalo de almoço suprimido',
      dor_principal: 'ficar além do horário todo dia ou almoçar correndo sem ver essas horas refletidas no pagamento',
      objetivo: 'levantar os períodos dos últimos 5 anos e conferir se existem diferenças salariais a cobrar',
      insight_direito: 'mesmo quando a empresa usa banco de horas ou ponto sem horário real, a lei exige critérios rígidos que muitas vezes não são cumpridos',
      autoridade: 'revisamos espelhos de ponto, holerites e rotinas de jornada para identificar diferenças que passam despercebidas no dia a dia',
      doc_pedir: 'holerites, espelhos de ponto se tiver e prints de mensagens fora do expediente',
      prazo_urgencia: 'na esfera trabalhista o cálculo olha os últimos 5 anos, então cada mês de espera pode deixar um mês antigo fora da conta',
      condicao_clara: 'primeiro conferimos sua jornada real para te mostrar com clareza se existe diferença relevante',
      p1: 'Qual era seu horário real de entrada, intervalo de almoço e saída na empresa?',
      p2: 'Você ainda está trabalhando lá ou já saiu? Por quanto tempo fez essa jornada?',
      p3: 'A empresa registrava o horário real no ponto ou pedia para continuar trabalhando fora dele?',
      obj_especifica: 'Não ter a folha de ponto em mãos não impede a análise. Mensagens fora do horário e testemunhas ajudam a reconstruir a jornada real.'
    }),

    defTese({
      id: 'trab_rescisao_indireta',
      areaId: 'trabalhista',
      label: 'Rescisão Indireta (Falta Grave da Empresa)',
      shortLabel: 'Rescisão Indireta',
      leadExample: 'Camila Santos',
      keywords: 'trabalhista rescisao indireta justa causa empregador fgts atrasado salario atrasado',
      nicho: 'rescisão indireta do contrato de trabalho',
      nicho_plural: 'trabalhadores buscando rescisão indireta',
      oferta: 'análise de falta grave do empregador para avaliar o pedido de rescisão indireta',
      dor_principal: 'querer sair de um emprego onde o FGTS não cai ou o salário atrasa, mas temer pedir demissão e perder direitos',
      objetivo: 'avaliar se as falhas da empresa permitem pedir o encerramento do contrato pela Justiça preservando as verbas',
      insight_direito: 'muita gente pede demissão por cansaço e perde multa de 40% e seguro-desemprego sem saber que atraso de FGTS ou salário pode caracterizar rescisão indireta',
      autoridade: 'orientamos trabalhadores em situações de descumprimento contratual antes de tomarem a decisão de pedir demissão',
      doc_pedir: 'extrato do FGTS no aplicativo da Caixa, últimos holerites e comprovantes das falhas',
      prazo_urgencia: 'antes de assinar carta de pedido de demissão, vale muito conferir se o seu caso se enquadra em rescisão indireta',
      condicao_clara: 'tudo é analisado com sigilo absoluto para você decidir com segurança o melhor momento',
      p1: 'O que a empresa tem deixado de cumprir hoje, como depósito de FGTS, pagamento em dia ou outra obrigação?',
      p2: 'Você ainda está ativo na empresa e há quanto tempo trabalha lá?',
      p3: 'Já chegou a consultar o extrato do seu FGTS para ver se os depósitos estão em dia?',
      obj_especifica: 'Pedir demissão antes de analisar o caso costuma dificultar a recuperação dessas verbas. Por isso uma checagem prévia faz tanta diferença.'
    }),

    defTese({
      id: 'trab_verbas_rescisorias',
      areaId: 'trabalhista',
      label: 'Verbas Rescisórias e FGTS Não Depositado',
      shortLabel: 'Verbas Rescisórias',
      leadExample: 'Marcelo Gomes',
      keywords: 'trabalhista verbas rescisorias acerto demissao fgts multa 40 atraso pagamento',
      nicho: 'verbas rescisórias e FGTS em atraso',
      nicho_plural: 'trabalhadores sem receber acerto rescisório',
      oferta: 'conferência de cálculo rescisório e orientação sobre cobrança de acerto, FGTS e multas por atraso',
      dor_principal: 'ser demitido e a empresa atrasar o acerto, parcelar por conta própria ou deixar o FGTS incompleto',
      objetivo: 'conferir cada rubrica do acerto e avaliar a cobrança das diferenças e multas previstas em lei',
      insight_direito: 'a lei estabelece prazo de 10 dias após o desligamento para o acerto, e o atraso pode gerar inclusive multa adicional em favor do trabalhador',
      autoridade: 'fazemos a conferência detalhada de termos de rescisão e extratos de FGTS para apontar exatamente o que ficou faltando',
      doc_pedir: 'termo de rescisão se tiver, carteira de trabalho digital e extrato do FGTS',
      prazo_urgencia: 'o prazo legal para cobrar na Justiça é de até 2 anos da saída, mas agir cedo evita que a empresa desapareça ou encerre atividades',
      condicao_clara: 'conferimos os documentos do seu desligamento com transparência antes de qualquer medida',
      p1: 'Em qual data você saiu da empresa e qual foi o tipo de desligamento?',
      p2: 'Eles deixaram de pagar o acerto inteiro, atrasaram além de 10 dias ou faltaram depósitos de FGTS?',
      p3: 'Você já chegou a receber o termo de rescisão ou o extrato do FGTS?',
      obj_especifica: 'Mesmo que você já tenha assinado o papel da rescisão, se o dinheiro não caiu ou há erro nos cálculos, é possível questionar as diferenças.'
    }),

    defTese({
      id: 'trab_acidente_trabalho',
      areaId: 'trabalhista',
      label: 'Acidente de Trabalho',
      shortLabel: 'Acidente de Trabalho',
      leadExample: 'Anderson Silva',
      keywords: 'trabalhista acidente de trabalho cat estabilidade indenizacao sequela lesao',
      nicho: 'direitos em acidente de trabalho',
      nicho_plural: 'vítimas de acidente de trabalho',
      oferta: 'orientação trabalhista e análise completa sobre CAT, estabilidade e possíveis reparações por acidente de trabalho',
      dor_principal: 'se machucar a serviço da empresa e ficar sem orientação, sem CAT ou com receio de ser demitido no retorno',
      objetivo: 'verificar todos os direitos trabalhistas e previdenciários ligados ao acidente e reunir as provas corretas',
      insight_direito: 'mesmo quando a empresa não emite a CAT, a lei prevê outras formas de registrar o acidente e proteger a estabilidade de 12 meses após o afastamento',
      autoridade: 'acompanhamos trabalhadores que sofreram acidentes em serviço para verificar estabilidade, benefícios e eventuais reparações',
      doc_pedir: 'atestados, exames, prontuário do atendimento, CAT se houver e carteira de trabalho',
      prazo_urgencia: 'organizar os registros médicos enquanto tudo é recente fortalece muito a análise do nexo com o trabalho',
      condicao_clara: 'atendimento sigiloso e direto para você entender todos os seus direitos com calma',
      p1: 'Quando aconteceu o acidente e qual lesão você sofreu?',
      p2: 'A empresa chegou a emitir a CAT ou você precisou se afastar pelo INSS?',
      p3: 'Ficou alguma limitação física ou houve gastos extras com tratamento e remédios?',
      obj_especifica: 'A recusa da empresa em emitir a CAT não encerra o seu direito. Prontuários, exames e testemunhas permitem avaliar o caso com segurança.'
    }),

    defTese({
      id: 'trab_doenca_ocupacional',
      areaId: 'trabalhista',
      label: 'Doença Ocupacional (LER, Coluna, Burnout)',
      shortLabel: 'Doença Ocupacional',
      leadExample: 'Sandra Regina',
      keywords: 'trabalhista doenca ocupacional ler dort coluna hernia burnout depressao trabalho',
      nicho: 'doença ocupacional ligada ao trabalho',
      nicho_plural: 'trabalhadores com doença ocupacional',
      oferta: 'análise de nexo entre a doença e a atividade profissional para verificar estabilidade e reparações cabíveis',
      dor_principal: 'desenvolver problema na coluna, tendinite ou esgotamento pela rotina de trabalho e ficar sem respaldo',
      objetivo: 'avaliar seus exames e histórico laboral para verificar se a condição se enquadra como doença ocupacional',
      insight_direito: 'pouca gente sabe que mesmo doenças com predisposição pessoal podem ser analisadas quando o esforço repetitivo ou o ambiente de trabalho agravaram o quadro',
      autoridade: 'avaliamos documentação médica e histórico funcional para orientar com clareza se há base para reconhecimento ocupacional',
      doc_pedir: 'laudos médicos com CID, exames recentes, receitas e carteira de trabalho',
      prazo_urgencia: 'guardar exames e atestados atualizados e observar o prazo de 2 anos após o desligamento é essencial',
      condicao_clara: 'primeiro olhamos seus laudos e sua função com total sigilo para te dar um retorno honesto',
      p1: 'Qual problema de saúde surgiu ou piorou e qual era a sua atividade diária na empresa?',
      p2: 'Você ainda está trabalhando, afastado pelo INSS ou já houve desligamento?',
      p3: 'Você já possui exames e laudos médicos descrevendo esse diagnóstico?',
      obj_especifica: 'Mesmo quando existem outros fatores, se a rotina de trabalho contribuiu para desencadear ou agravar a doença, vale fazer a análise técnica.'
    }),

    defTese({
      id: 'trab_insalubridade',
      areaId: 'trabalhista',
      label: 'Adicional de Insalubridade',
      shortLabel: 'Adicional de Insalubridade',
      leadExample: 'Fabiano Costa',
      keywords: 'trabalhista adicional de insalubridade nr15 ruido calor quimico hospitalar limpeza epi',
      nicho: 'adicional de insalubridade',
      nicho_plural: 'trabalhadores em ambiente insalubre',
      oferta: 'avaliação trabalhista sobre adicional de insalubridade e diferenças dos últimos 5 anos',
      dor_principal: 'trabalhar exposto a ruído intenso, calor, produtos químicos ou agentes biológicos sem receber o adicional no holerite',
      objetivo: 'verificar se a sua função se enquadra nas normas de insalubridade para cobrar eventuais diferenças',
      insight_direito: 'muita gente desiste porque a empresa entregava EPI, mas só uma análise técnica mostra se o equipamento realmente neutralizava o risco e era trocado no prazo',
      autoridade: 'avaliamos funções expostas a agentes nocivos para verificar se existe direito ao adicional de 10%, 20% ou 40% e reflexos',
      doc_pedir: 'carteira de trabalho, alguns holerites e a descrição do ambiente onde você atuava',
      prazo_urgencia: 'a cada mês que passa sem verificação, um mês mais antigo dos últimos 5 anos pode ser alcançado pela prescrição',
      condicao_clara: 'explicamos primeiro se a sua atividade tem enquadramento real, sem custo escondido',
      p1: 'Qual era ou é a sua função na empresa e a quais agentes nocivos você ficava exposto?',
      p2: 'Por quanto tempo trabalhou nessas condições sem ver o adicional no holerite?',
      p3: 'A empresa fornecia EPI com troca regular ou o risco continuava presente no dia a dia?',
      obj_especifica: 'Entregar máscara, luva ou protetor não afasta automaticamente o adicional. Na prática, a perícia avalia se o EPI realmente eliminava o risco.'
    }),

    defTese({
      id: 'trab_periculosidade',
      areaId: 'trabalhista',
      label: 'Adicional de Periculosidade (30%)',
      shortLabel: 'Adicional de Periculosidade',
      leadExample: 'Wellington Souza',
      keywords: 'trabalhista adicional de periculosidade 30 eletricidade inflamaveis moto vigilancia seguranca',
      nicho: 'adicional de periculosidade',
      nicho_plural: 'trabalhadores em atividade perigosa',
      oferta: 'verificação de enquadramento no adicional de periculosidade de 30% sobre o salário base',
      dor_principal: 'trabalhar com motocicleta, eletricidade, inflamáveis ou segurança patrimonial sem receber os 30% previstos em lei',
      objetivo: 'conferir se a sua atividade se enquadra nas hipóteses legais de periculosidade nos últimos 5 anos',
      insight_direito: 'diferente do que muitos pensam, não é preciso ficar o expediente inteiro no risco para ter o adicional avaliado, bastando a exposição habitual',
      autoridade: 'analisamos rotinas profissionais de risco para confirmar se há base para cobrar o adicional de 30% e seus reflexos',
      doc_pedir: 'carteira de trabalho, holerites e resumo das tarefas desempenhadas',
      prazo_urgencia: 'como a lei limita a cobrança aos últimos 5 anos, deixar o tempo correr reduz os meses que podem entrar no cálculo',
      condicao_clara: 'fazemos a triagem inicial de forma clara e transparente antes de qualquer passo',
      p1: 'Qual era sua função e qual atividade de risco fazia parte da rotina (moto, eletricidade, inflamáveis ou vigilância)?',
      p2: 'Você ainda está nessa empresa ou já saiu? Há quanto tempo exercia essa função?',
      p3: 'No seu holerite nunca constou o adicional de 30% de periculosidade?',
      obj_especifica: 'A lei considera a habitualidade do risco na rotina, não apenas situações permanentes. Uma checagem técnica já esclarece se o caso se enquadra.'
    }),

    defTese({
      id: 'trab_assedio_moral',
      areaId: 'trabalhista',
      label: 'Assédio Moral no Trabalho',
      shortLabel: 'Assédio Moral',
      leadExample: 'Patrícia Moura',
      keywords: 'trabalhista assedio moral humilhacao perseguicao chefia danos morais',
      nicho: 'assédio moral no ambiente de trabalho',
      nicho_plural: 'trabalhadores enfrentando assédio moral',
      oferta: 'orientação sigilosa e análise de provas sobre assédio moral no trabalho',
      dor_principal: 'enfrentar humilhações, cobranças abusivas ou perseguição constante que desgastam sua saúde emocional',
      objetivo: 'avaliar com sigilo as provas disponíveis e definir o caminho mais seguro para proteger sua dignidade',
      insight_direito: 'mensagens em grupos, áudios e o relato de colegas costumam ser muito mais relevantes na análise jurídica do que as pessoas imaginam',
      autoridade: 'atendemos casos sensíveis de assédio com sigilo rigoroso para orientar como preservar provas sem se expor',
      doc_pedir: 'prints de mensagens, áudios, e-mails ou atestados médicos se houver',
      prazo_urgencia: 'preservar as provas enquanto ainda estão no celular evita perder registros importantes',
      condicao_clara: 'nossa conversa é 100% sigilosa e você só decide avançar se sentir total segurança',
      p1: 'O que vem acontecendo no seu ambiente de trabalho e há quanto tempo isso se repete?',
      p2: 'Você ainda está trabalhando lá ou já saiu da empresa?',
      p3: 'Você já guardou prints, áudios ou há colegas que presenciaram essas situações?',
      obj_especifica: 'Tudo é tratado com máxima discrição, e o primeiro passo é apenas organizar e avaliar as provas com calma.'
    }),

    defTese({
      id: 'trab_estabilidade_gestante',
      areaId: 'trabalhista',
      label: 'Estabilidade da Gestante (Demissão Grávida)',
      shortLabel: 'Estabilidade da Gestante',
      leadExample: 'Amanda Ribeiro',
      keywords: 'trabalhista estabilidade gestante gravida demitida demissao gravidez indenizacao',
      nicho: 'estabilidade da gestante',
      nicho_plural: 'gestantes demitidas sem justa causa',
      oferta: 'análise de direito à estabilidade da gestante desde a confirmação da gravidez até 5 meses após o parto',
      dor_principal: 'ser demitida grávida e ficar sem renda justamente numa fase que exige tranquilidade',
      objetivo: 'verificar se a data da gestação garante enquadramento na estabilidade legal para reintegração ou indenização',
      insight_direito: 'muitas mães acham que perderam o direito porque só descobriram a gravidez depois da demissão ou estavam na experiência, mas a lei protege a gestação desde o início',
      autoridade: 'conferimos rapidamente a data do exame e do desligamento para orientar os direitos previstos na legislação trabalhista',
      doc_pedir: 'exame de gravidez ou ultrassom com a idade gestacional e o termo de rescisão',
      prazo_urgencia: 'checar as datas logo após a demissão permite orientar com agilidade sobre o melhor encaminhamento',
      condicao_clara: 'fazemos essa conferência inicial de datas com clareza e sem burocracia',
      p1: 'Em qual data ocorreu a demissão e com quantas semanas o exame indicou a gestação?',
      p2: 'Você estava em contrato efetivo, período de experiência ou aviso prévio?',
      p3: 'A empresa já sabia da gravidez na saída ou você descobriu logo depois?',
      obj_especifica: 'O ponto determinante na lei é a data de início da gravidez em relação ao contrato, mesmo no aviso prévio ou na experiência.'
    }),

    defTese({
      id: 'trab_desvio_funcao',
      areaId: 'trabalhista',
      label: 'Desvio e Acúmulo de Função',
      shortLabel: 'Desvio de Função',
      leadExample: 'Renato Lima',
      keywords: 'trabalhista desvio de funcao acumulo diferenca salarial cargo salario',
      nicho: 'desvio ou acúmulo de função',
      nicho_plural: 'trabalhadores em desvio de função',
      oferta: 'análise trabalhista sobre desvio ou acúmulo de função e eventuais diferenças salariais',
      dor_principal: 'ser registrado em um cargo, assumir responsabilidades bem maiores e continuar recebendo o mesmo salário',
      objetivo: 'verificar se as tarefas extras caracterizam desvio ou acúmulo de função passível de cobrança',
      insight_direito: 'quando um funcionário passa a assumir atribuições de outro cargo mais complexo sem reajuste, a Justiça analisa a diferença entre o combinado e o executado',
      autoridade: 'avaliamos holerites, cargo registrado e provas da rotina para verificar se existe base sólida para o pedido',
      doc_pedir: 'carteira de trabalho, holerites e prints de cobranças das tarefas extras',
      prazo_urgencia: 'os últimos 5 anos entram na conta, então revisar sua situação cedo evita perder meses anteriores',
      condicao_clara: 'avaliamos o seu cenário primeiro e te dizemos com honestidade se o caso tem fundamento',
      p1: 'Para qual cargo você foi registrado e quais atividades fora dele passaram a exigir de você?',
      p2: 'Há quanto tempo você acumula essas tarefas e ainda está na empresa?',
      p3: 'Colegas que faziam essa função superior recebiam um salário maior?',
      obj_especifica: 'Conversas cobrando as tarefas extras e testemunhas da equipe costumam deixar bem clara a diferença entre o cargo registrado e o exercido.'
    }),

    defTese({
      id: 'trab_reversao_justa_causa',
      areaId: 'trabalhista',
      label: 'Reversão de Demissão por Justa Causa',
      shortLabel: 'Reversão de Justa Causa',
      leadExample: 'Fábio Teixeira',
      keywords: 'trabalhista reversao justa causa demissao indevida fgts seguro desemprego',
      nicho: 'reversão de justa causa',
      nicho_plural: 'trabalhadores demitidos por justa causa',
      oferta: 'análise técnica do motivo da justa causa para verificar se houve excesso ou falta de prova da empresa',
      dor_principal: 'sair por justa causa de forma desproporcional e ficar sem acessar o FGTS e as verbas rescisórias',
      objetivo: 'avaliar se existem falhas na punição aplicada pela empresa para discutir a reversão judicial',
      insight_direito: 'a justa causa exige prova robusta, imediatidade e proporcionalidade da empresa, e muitas demissões são aplicadas sem cumprir esses requisitos',
      autoridade: 'analisamos cartas de demissão, advertências anteriores e o contexto do desligamento para verificar a viabilidade da reversão',
      doc_pedir: 'carta de justa causa, carteira de trabalho e eventuais advertências recebidas',
      prazo_urgencia: 'quanto antes registrar os detalhes e guardar mensagens da época, mais consistente fica a análise',
      condicao_clara: 'revisamos o motivo alegado pela empresa com franqueza para te orientar sobre os próximos passos',
      p1: 'Qual motivo a empresa colocou na demissão por justa causa e quando ela aconteceu?',
      p2: 'Você já tinha recebido advertências pelo mesmo motivo ou foi direto para a justa causa?',
      p3: 'Quanto tempo você tinha de casa antes desse desligamento?',
      obj_especifica: 'Na Justiça o ônus de provar a falta grave é da empresa. Quando houve desproporção ou falta de provas, vale muito analisar a reversão.'
    }),

    // =========================================================================
    // 3. DIREITO BANCÁRIO (B2C - 12 TESES PURAS)
    // =========================================================================
    defTese({
      id: 'bancario_juros_abusivos',
      areaId: 'bancario',
      label: 'Revisão de Juros Abusivos (Empréstimo Pessoal / CREFISA)',
      shortLabel: 'Revisão de Juros Abusivos',
      leadExample: 'Sra. Terezinha Lima',
      keywords: 'bancario revisional juros abusivos emprestimo pessoal crefisa financeira banco',
      nicho: 'revisão de juros em empréstimo pessoal',
      nicho_plural: 'clientes com empréstimo pessoal caro',
      oferta: 'cálculo revisional de contrato de empréstimo pessoal frente à taxa média do Banco Central',
      dor_principal: 'pegar um empréstimo na hora do aperto e perceber que o valor total a pagar virou três ou quatro vezes o que entrou na conta',
      objetivo: 'comparar a taxa cobrada com a média do Banco Central e avaliar se cabe ação revisional',
      insight_direito: 'muita gente paga parcelas altíssimas sem saber que quando o juro foge muito da média oficial do Banco Central, o contrato pode ser questionado judicialmente',
      autoridade: 'conferimos a taxa real do seu contrato em comparação com os índices do Banco Central antes de recomendar qualquer medida',
      doc_pedir: 'o contrato do empréstimo ou extratos bancários mostrando os débitos das parcelas',
      prazo_urgencia: 'conferir a taxa agora evita continuar pagando meses seguidos de encargos possivelmente acima do mercado',
      condicao_clara: 'primeiro checamos a taxa aplicada no seu contrato para você saber se realmente existe abuso',
      p1: 'Qual é o banco ou financeira do empréstimo e mais ou menos quanto entrou na sua conta?',
      p2: 'Qual o valor de cada parcela e em quantas vezes ficou o pagamento?',
      p3: 'Essas parcelas estão saindo direto da sua conta todo mês?',
      obj_especifica: 'Mesmo sem o contrato em papel, os extratos dos descontos já ajudam a fazer a checagem inicial da taxa.'
    }),

    defTese({
      id: 'bancario_revisional_veiculo',
      areaId: 'bancario',
      label: 'Revisão de Financiamento de Veículo',
      shortLabel: 'Revisão de Financiamento',
      leadExample: 'Leandro Batista',
      keywords: 'bancario revisional financiamento veiculo carro moto juros abusivos parcelas',
      nicho: 'revisão de financiamento de veículo',
      nicho_plural: 'motoristas com financiamento de veículo',
      oferta: 'auditoria de contrato de financiamento de veículo para verificar juros e tarifas irregulares',
      dor_principal: 'pagar parcelas pesadas de carro ou moto e sentir que vai pagar quase o dobro do valor do veículo',
      objetivo: 'auditar juros, seguros e tarifas embutidas no contrato para avaliar se há margem real de revisão',
      insight_direito: 'além dos juros, muitos financiamentos de veículos embutem tarifas de cadastro, avaliação e seguros sem escolha livre do cliente',
      autoridade: 'fazemos o cálculo técnico do financiamento para mostrar com transparência se existe diferença que justifique a revisão',
      doc_pedir: 'o contrato do financiamento ou carnê com valor financiado e número de parcelas',
      prazo_urgencia: 'fazer a auditoria antes de atrasar parcelas ou renovar o contrato preserva melhor suas alternativas',
      condicao_clara: 'só indicamos avançar se o cálculo pericial confirmar irregularidade concreta no seu contrato',
      p1: 'Qual banco financiou o veículo, qual foi o valor financiado e quanto você paga por parcela?',
      p2: 'Quantas parcelas são ao todo e quantas você já quitou?',
      p3: 'As parcelas estão em dia hoje ou alguma ficou em atraso?',
      obj_especifica: 'Não trabalhamos com achismo: fazemos primeiro o cálculo comparativo com a taxa do Banco Central para você decidir com dados reais.'
    }),

    defTese({
      id: 'bancario_revisional_cartao',
      areaId: 'bancario',
      label: 'Revisão de Juros de Cartão de Crédito',
      shortLabel: 'Juros de Cartão de Crédito',
      leadExample: 'Juliana Costa',
      keywords: 'bancario revisional juros cartao de credito rotativo fatura bola de neve',
      nicho: 'revisão de juros de cartão de crédito',
      nicho_plural: 'consumidores no rotativo do cartão',
      oferta: 'análise de faturas e encargos de cartão de crédito para avaliar revisão e renegociação justa',
      dor_principal: 'pagar o mínimo ou parcelar a fatura e ver a dívida crescer em bola de neve todo mês',
      objetivo: 'levantar os encargos cobrados nas faturas e avaliar caminhos legais para conter o crescimento da dívida',
      insight_direito: 'a legislação recente passou a limitar o crescimento desproporcional dos juros no rotativo do cartão, ponto que muitos clientes ainda desconhecem',
      autoridade: 'analisamos a evolução das faturas e dos parcelamentos para verificar excessos nos encargos cobrados pelo banco',
      doc_pedir: 'as últimas faturas do cartão e eventual termo de parcelamento',
      prazo_urgencia: 'quanto antes revisar a evolução da dívida, mais cedo você evita que o saldo continue multiplicando',
      condicao_clara: 'primeiro olhamos suas faturas para explicar com clareza quais opções fazem sentido no seu caso',
      p1: 'Qual é o banco do cartão e qual era o valor aproximado da dívida original?',
      p2: 'Em quanto está a cobrança hoje e há quanto tempo entrou no rotativo ou parcelamento?',
      p3: 'Você já tentou negociar direto com o banco e as propostas ficaram fora da sua realidade?',
      obj_especifica: 'Analisar as faturas permite verificar se os juros e encargos ultrapassaram limites legais e abrir caminho para uma solução realista.'
    }),

    defTese({
      id: 'bancario_golpe_pix',
      areaId: 'bancario',
      label: 'Fraude e Golpe do Pix',
      shortLabel: 'Golpe do Pix',
      leadExample: 'Eduardo Nogueira',
      keywords: 'bancario fraude golpe do pix invasao conta transferencia indevida med estorno',
      nicho: 'fraude ou golpe envolvendo Pix',
      nicho_plural: 'vítimas de fraude no Pix',
      oferta: 'análise de responsabilidade bancária em casos de golpe, invasão de conta ou fraude no Pix',
      dor_principal: 'sofrer uma fraude ou invasão na conta e ouvir do banco que nada pode ser feito',
      objetivo: 'verificar se houve falha nos sistemas de segurança do banco ou no bloqueio de conta fraudulenta',
      insight_direito: 'muita gente aceita a negativa automática do banco sem saber que a Justiça analisa se a movimentação fugiu do seu perfil e se o banco falhou na segurança',
      autoridade: 'avaliamos cada detalhe do boletim de ocorrência, do MED e do perfil da conta para indicar com honestidade se há responsabilidade bancária',
      doc_pedir: 'boletim de ocorrência, comprovantes do Pix, prints e protocolo do banco (MED)',
      prazo_urgencia: 'registrar o B.O. e acionar o MED no banco o quanto antes é essencial para documentar a falha',
      condicao_clara: 'analisamos a dinâmica do ocorrido primeiro para te dar um parecer sincero sobre a viabilidade',
      p1: 'Como aconteceu a fraude ou golpe no Pix e qual foi o valor envolvido?',
      p2: 'Qual banco você usa e você já registrou boletim de ocorrência e pedido de MED?',
      p3: 'A transferência saiu muito fora do valor que você costuma movimentar ou houve acesso indevido à conta?',
      obj_especifica: 'Cada caso de Pix é único, mas quando há falha na detecção de operações atípicas ou conta laranja aberta sem critério, vale muito a pena analisar.'
    }),

    defTese({
      id: 'bancario_consignado_nao_reconhecido',
      areaId: 'bancario',
      label: 'Empréstimo Consignado Não Reconhecido (Fraude)',
      shortLabel: 'Consignado Não Reconhecido',
      leadExample: 'Sr. José Carlos',
      keywords: 'bancario emprestimo consignado nao reconhecido fraude inss desconto indevido',
      nicho: 'empréstimo consignado não reconhecido',
      nicho_plural: 'clientes com consignado fraudulento',
      oferta: 'análise urgente de descontos de empréstimo consignado não contratado no benefício ou salário',
      dor_principal: 'descobrir um desconto mensal no benefício ou holerite de um empréstimo que você nunca pediu',
      objetivo: 'checar a origem do contrato e orientar o pedido judicial de suspensão do desconto e reparação cabível',
      insight_direito: 'quando o cliente não contratou o empréstimo, cabe ao banco comprovar que houve contratação válida e regular',
      autoridade: 'verificamos o histórico de consignados para identificar contratos sem autorização e orientar as medidas cabíveis',
      doc_pedir: 'extrato de empréstimos (HISCON ou contracheque) e extratos bancários do período',
      prazo_urgencia: 'agir logo após identificar o desconto ajuda a buscar a suspensão mais rápida na folha',
      condicao_clara: 'primeiro conferimos o seu extrato para identificar exatamente qual contrato está sendo descontado',
      p1: 'Qual banco aparece nesse desconto e qual o valor que está saindo por mês?',
      p2: 'Há quantos meses começou o desconto e chegou a cair algum valor na sua conta?',
      p3: 'Você já chegou a contestar no banco ou registrar boletim de ocorrência?',
      obj_especifica: 'Sem prova legítima de que você realmente contratou, o desconto pode ser contestado judicialmente junto com o pedido de devolução.'
    }),

    defTese({
      id: 'bancario_rmc',
      areaId: 'bancario',
      label: 'Ação de RMC / RCC (Cartão Consignado)',
      shortLabel: 'Ação de RMC / RCC',
      leadExample: 'Dona Maria Helena',
      keywords: 'bancario rmc rcc cartao credito consignado margem inss servidor desconto infinito',
      nicho: 'desconto de RMC ou cartão consignado',
      nicho_plural: 'aposentados e servidores com RMC',
      oferta: 'auditoria de descontos de RMC/RCC no benefício ou contracheque para verificar contratação irregular',
      dor_principal: 'pagar todo mês um desconto de cartão consignado que parece nunca diminuir o saldo devedor',
      objetivo: 'verificar se houve falha de informação na contratação para buscar revisão e encerramento do desconto',
      insight_direito: 'muita gente pediu um empréstimo consignado normal e só anos depois descobriu que o banco colocou uma reserva de cartão consignado sem prazo final claro',
      autoridade: 'analisamos extratos do Meu INSS e contracheques todos os dias para conferir se o desconto de RMC apresenta irregularidade',
      doc_pedir: 'extrato de consignados (HISCON no Meu INSS) ou contracheque recente',
      prazo_urgencia: 'cada mês com o desconto ativo mantém a cobrança rodando sem reduzir a dívida principal',
      condicao_clara: 'olhamos primeiro o seu extrato sem compromisso para confirmar se é mesmo caso de RMC irregular',
      p1: 'Você é aposentado, pensionista do INSS ou servidor público? Qual banco faz esse desconto?',
      p2: 'Há mais ou menos quanto tempo esse valor sai da sua folha todo mês?',
      p3: 'Quando você fez o pedido no banco, achava que era um empréstimo consignado com prazo fixo?',
      obj_especifica: 'Mesmo quando caiu um valor na conta, se o banco não deixou claro que era cartão consignado em vez de empréstimo comum, o contrato pode ser revisto.'
    }),

    defTese({
      id: 'bancario_busca_apreensao',
      areaId: 'bancario',
      label: 'Defesa em Busca e Apreensão de Veículo',
      shortLabel: 'Busca e Apreensão de Veículo',
      leadExample: 'Rodrigo Santana',
      keywords: 'bancario busca e apreensao veiculo carro financiamento atraso mandado oficial',
      nicho: 'defesa em busca e apreensão de veículo',
      nicho_plural: 'motoristas com risco de busca e apreensão',
      oferta: 'análise urgente de processo ou notificação de busca e apreensão de veículo financiado',
      dor_principal: 'ficar apreensivo com o risco de perder o veículo financiado por causa de parcelas em atraso',
      objetivo: 'verificar nulidades na notificação do banco, avaliar o contrato e estruturar a defesa dentro do prazo legal',
      insight_direito: 'para a busca e apreensão ser válida, o banco precisa cumprir exigências formais bem rígidas na notificação prévia, e muitos processos têm falhas',
      autoridade: 'consultamos imediatamente a situação processual e o contrato para orientar a defesa técnica com agilidade',
      doc_pedir: 'contrato do financiamento, notificação ou mandado se houver e documento do veículo',
      prazo_urgencia: 'nesse tipo de ação os prazos legais são muito curtos (5 a 15 dias), então conferir hoje faz diferença',
      condicao_clara: 'verificamos primeiro se já existe processo distribuído no seu nome para você saber exatamente onde pisa',
      p1: 'Hoje você está com parcelas em atraso, já recebeu notificação ou o veículo já foi apreendido?',
      p2: 'Qual banco financiou, quantas parcelas atrasaram e quantas já foram pagas?',
      p3: 'Você usa o veículo para trabalhar ou para a rotina da família?',
      obj_especifica: 'Atrasar parcelas não significa que o banco fez tudo certo no processo. Checar a notificação e os encargos abre caminhos reais de defesa e negociação.'
    }),

    defTese({
      id: 'bancario_negativacao_indevida',
      areaId: 'bancario',
      label: 'Negativação Indevida (SPC / Serasa)',
      shortLabel: 'Negativação Indevida',
      leadExample: 'Camila Andrade',
      keywords: 'bancario negativacao indevida nome sujo spc serasa danos morais limpar nome',
      nicho: 'negativação indevida no SPC ou Serasa',
      nicho_plural: 'consumidores negativados indevidamente',
      oferta: 'análise de restrição indevida no SPC/Serasa para pedido de exclusão do nome e avaliação de reparação',
      dor_principal: 'ter o crédito travado por uma dívida que já foi paga, cancelada ou que você nunca fez',
      objetivo: 'verificar os comprovantes da restrição indevida e orientar o pedido judicial de baixa do apontamento',
      insight_direito: 'quando não há outras restrições legítimas no CPF, a negativação por dívida paga ou inexistente pode ser questionada com pedido urgente de retirada',
      autoridade: 'checamo seus prints e comprovantes antes de tudo para orientar com transparência o que cabe no seu caso',
      doc_pedir: 'print da consulta no Serasa ou SPC e comprovante de pagamento ou cancelamento se houver',
      prazo_urgencia: 'com o print da restrição já conseguimos analisar rapidamente e orientar o próximo passo',
      condicao_clara: 'fazemos primeiro a conferência dos prints para confirmar que a restrição é realmente indevida',
      p1: 'Qual empresa ou banco colocou seu nome no SPC/Serasa e por que essa cobrança não deveria estar lá?',
      p2: 'Além desse apontamento, existe alguma outra dívida negativada no seu CPF hoje?',
      p3: 'Você já chegou a reclamar com a empresa pedindo a baixa?',
      obj_especifica: 'Na ação é possível pedir tutela de urgência para que o juiz avalie a retirada do nome enquanto o restante do processo tramita.'
    }),

    defTese({
      id: 'bancario_venda_casada',
      areaId: 'bancario',
      label: 'Venda Casada Bancária (Seguro Prestamista)',
      shortLabel: 'Venda Casada Bancária',
      leadExample: 'Paulo Sérgio',
      keywords: 'bancario venda casada seguro prestamista titulo capitalizacao tarifa embutida',
      nicho: 'venda casada de seguro prestamista ou produto bancário',
      nicho_plural: 'clientes com seguro embutido em contrato',
      oferta: 'revisão contratual para identificar seguros ou produtos embutidos sem escolha livre no empréstimo',
      dor_principal: 'descobrir que o banco incluiu seguro prestamista ou título de capitalização no seu contrato sem explicar direito',
      objetivo: 'auditar o contrato para verificar se houve venda casada e avaliar o pedido de cancelamento e restituição',
      insight_direito: 'os tribunais proíbem o banco de condicionar o empréstimo à contratação de seguro da própria instituição sem liberdade real de escolha',
      autoridade: 'analisamos cláusulas de empréstimos e financiamentos para identificar cobranças embutidas sem autorização expressa',
      doc_pedir: 'a cópia do contrato ou demonstrativo de valores do empréstimo ou financiamento',
      prazo_urgencia: 'conferir o contrato dentro do prazo legal permite avaliar o pedido de devolução desses valores',
      condicao_clara: 'olhamos o seu contrato primeiro para te dizer com clareza se houve venda casada',
      p1: 'Em qual banco você contratou o empréstimo e qual produto extra incluíram (seguro prestamista ou capitalização)?',
      p2: 'Qual foi o valor cobrado por esse item extra e em que ano você assinou?',
      p3: 'Você teve opção real de escolher não contratar esse seguro ou veio tudo junto no pacote?',
      obj_especifica: 'Mesmo estando assinado no bolo do contrato, a Justiça verifica se o cliente realmente teve liberdade de recusar ou escolher outra seguradora.'
    }),

    defTese({
      id: 'bancario_superendividamento',
      areaId: 'bancario',
      label: 'Superendividamento (Lei 14.181/21)',
      shortLabel: 'Superendividamento',
      leadExample: 'Cláudia Mendes',
      keywords: 'bancario superendividamento lei 14181 repactuacao dividas minimo existencial pf',
      nicho: 'renegociação pela Lei do Superendividamento',
      nicho_plural: 'consumidores superendividados',
      oferta: 'análise de enquadramento na Lei do Superendividamento para plano judicial de repactuação das dívidas',
      dor_principal: 'ver parcelas de bancos e cartões consumindo quase toda a renda e apertando o básico da casa',
      objetivo: 'avaliar se o seu perfil se enquadra na lei para propor um plano unificado que preserve seu sustento',
      insight_direito: 'muita gente não sabe que existe uma lei federal criada justamente para quem quer pagar de boa-fé, mas precisa reorganizar as parcelas sem faltar comida e moradia',
      autoridade: 'levantamos sua renda, despesas essenciais e contratos bancários para verificar o enquadramento legal antes de propor o plano',
      doc_pedir: 'comprovante de renda, lista das dívidas bancárias e principais contas fixas da casa',
      prazo_urgencia: 'pegar empréstimo novo para tapar outro só aumenta o problema, então analisar o cenário agora evita piorar o quadro',
      condicao_clara: 'explicamos todo o processo com transparência e sem criar mais peso no seu orçamento',
      p1: 'Hoje mais ou menos quanto da sua renda mensal está indo para parcelas de bancos e cartões?',
      p2: 'Quais tipos de dívidas mais pesam hoje na sua rotina?',
      p3: 'Esses descontos já estão comprometendo despesas básicas como alimentação, aluguel ou saúde?',
      obj_especifica: 'A Lei do Superendividamento foi feita para organizar a vida financeira do consumidor de boa-fé com mediação e plano realista de até 5 anos.'
    }),

    defTese({
      id: 'bancario_superendividamento_servidores',
      areaId: 'bancario',
      label: 'Superendividamento para Servidores Públicos',
      shortLabel: 'Superendividamento Servidores',
      leadExample: 'Prof. Marcelo Tavares',
      keywords: 'bancario superendividamento servidores publicos consignado contracheque margem',
      nicho: 'superendividamento para servidores públicos',
      nicho_plural: 'servidores públicos superendividados',
      oferta: 'avaliação de comprometimento de renda e plano de repactuação para servidores públicos pela Lei do Superendividamento',
      dor_principal: 'receber o contracheque quase zerado por consignados e empréstimos que comprometem o sustento familiar',
      objetivo: 'analisar os descontos em folha e em conta para verificar caminhos legais de preservação do mínimo existencial',
      insight_direito: 'muitos servidores acham que não podem questionar a soma de consignados e débitos em conta, mas a lei protege a parcela da renda necessária para o sustento',
      autoridade: 'avaliamos contracheques e contratos de servidores municipais, estaduais e federais com total sigilo e critério técnico',
      doc_pedir: 'os últimos 3 contracheques, lista dos contratos e principais despesas fixas da família',
      prazo_urgencia: 'interromper o ciclo de refinanciamentos cedo evita que a dívida continue consumindo seu salário por anos',
      condicao_clara: 'atendimento sigiloso e transparente sobre cada etapa da análise',
      p1: 'Você é servidor municipal, estadual ou federal e qual parte do seu salário está comprometida com empréstimos hoje?',
      p2: 'Os descontos ocorrem só no contracheque ou também estão puxando valores direto na conta corrente?',
      p3: 'Esse nível de descontos já está apertando despesas essenciais da casa?',
      obj_especifica: 'Buscar reorganização pela Lei do Superendividamento é um direito civil do consumidor e não gera penalidade funcional no seu cargo.'
    }),

    defTese({
      id: 'bancario_tarifas',
      areaId: 'bancario',
      label: 'Cobrança Indevida de Tarifas Bancárias',
      shortLabel: 'Tarifas Bancárias Indevidas',
      leadExample: 'Valdir Oliveira',
      keywords: 'bancario tarifas bancarias cesta servicos cessao cobranca indevida conta corrente',
      nicho: 'cobrança indevida de tarifas bancárias',
      nicho_plural: 'correntistas cobrados por tarifas',
      oferta: 'auditoria de extratos para identificar cestas e tarifas bancárias descontadas sem contratação clara',
      dor_principal: 'perceber descontos mensais de pacotes ou tarifas na conta que você nunca pediu para ativar',
      objetivo: 'verificar no extrato há quanto tempo ocorrem as cobranças e orientar o pedido de cancelamento e restituição',
      insight_direito: 'todo consumidor tem direito à conta de serviços essenciais gratuita, e cobranças de cestas sem consentimento claro podem ser contestadas',
      autoridade: 'revisamos extratos bancários para somar os descontos acumulados e verificar se houve falha de transparência do banco',
      doc_pedir: 'extratos bancários mostrando os descontos das tarifas',
      prazo_urgencia: 'quanto antes conferir o extrato, mais cedo você interrompe o desconto mensal e avalia o período retroativo',
      condicao_clara: 'olhamos seu extrato primeiro para confirmar se realmente existe cobrança irregular',
      p1: 'Qual é o banco e qual nome de tarifa ou cesta aparece descontado todo mês na sua conta?',
      p2: 'Há mais ou menos quanto tempo esse desconto acontece e qual o valor mensal?',
      p3: 'Você chegou a pedir esse pacote ou tentou cancelar no banco e continuaram cobrando?',
      obj_especifica: 'Um valor pequeno por mês acumulado durante anos costuma representar uma quantia relevante, além de encerrar um desconto contínuo.'
    }),

    // =========================================================================
    // 4. DIREITO PREVIDENCIÁRIO (B2C - 12 TESES PURAS)
    // =========================================================================
    defTese({
      id: 'prev_bpc_autismo_tdah',
      areaId: 'previdenciario',
      label: 'BPC / LOAS para Autismo (TEA) e TDAH',
      shortLabel: 'BPC / LOAS Autismo e TDAH',
      leadExample: 'Mariana Souza',
      keywords: 'previdenciario bpc loas autismo tea tdah crianca deficiencia inss salario minimo',
      nicho: 'BPC/LOAS para autismo ou TDAH',
      nicho_plural: 'famílias buscando BPC/LOAS',
      oferta: 'análise de elegibilidade e acompanhamento técnico para pedido de BPC/LOAS em casos de autismo ou TDAH',
      dor_principal: 'arcar com terapias e rotina de cuidados sem saber se a família se enquadra no benefício ou após uma negativa no INSS',
      objetivo: 'avaliar os laudos, o CadÚnico e o critério socioeconômico para orientar o pedido de forma correta',
      insight_direito: 'muitas famílias desistem achando que a renda passou um pouco do limite, mas na análise judicial gastos comprovados com saúde e terapias podem ser considerados',
      autoridade: 'orientamos famílias na organização de laudos, CadÚnico e documentação exigida na avaliação biopsicossocial',
      doc_pedir: 'laudo médico com CID, comprovante do CadÚnico e informações da renda da casa',
      prazo_urgencia: 'organizar os documentos certos antes do protocolo evita atrasos ou indeferimentos por falhas simples no cadastro',
      condicao_clara: 'primeiro conferimos os requisitos da família com calma para te explicar se há enquadramento',
      p1: 'O atendimento é para seu filho ou outro familiar, e vocês já têm laudo médico com diagnóstico?',
      p2: 'Quantas pessoas moram na casa e o CadÚnico já está atualizado no CRAS?',
      p3: 'Vocês já chegaram a dar entrada no INSS antes ou seria o primeiro pedido?',
      obj_especifica: 'Mesmo quando o INSS analisa só a conta seca da renda, na esfera judicial é possível demonstrar a realidade e os custos de tratamento da família.'
    }),

    defTese({
      id: 'prev_bpc_idoso',
      areaId: 'previdenciario',
      label: 'BPC / LOAS para Idoso (65+ anos)',
      shortLabel: 'BPC / LOAS Idoso',
      leadExample: 'Sr. Antônio Carlos',
      keywords: 'previdenciario bpc loas idoso 65 anos assistencial inss salario minimo',
      nicho: 'BPC/LOAS para idoso com 65 anos ou mais',
      nicho_plural: 'idosos buscando BPC/LOAS',
      oferta: 'verificação de requisitos e orientação completa para pedido de BPC/LOAS do idoso',
      dor_principal: 'chegar aos 65 anos sem aposentadoria ou ter o pedido travado pela burocracia do CadÚnico e do INSS',
      objetivo: 'verificar idade, grupo familiar e CadÚnico para encaminhar o pedido da forma correta',
      insight_direito: 'muita gente não sabe que o BPC/LOAS é um benefício assistencial e não exige que o idoso tenha contribuído ao INSS ao longo da vida',
      autoridade: 'ajudamos idosos e familiares a conferirem cada detalhe do CadÚnico e da renda antes de protocolar no INSS',
      doc_pedir: 'RG e CPF de quem mora na casa e comprovante do CadÚnico',
      prazo_urgencia: 'dar entrada com a documentação correta desde o início evita meses de espera desnecessária',
      condicao_clara: 'fazemos a verificação inicial de forma simples e explicamos tudo passo a passo pelo WhatsApp',
      p1: 'O benefício é para você mesmo ou para um familiar, e a pessoa já completou 65 anos?',
      p2: 'Quem mora na mesma casa hoje e o cadastro no CadÚnico está atualizado?',
      p3: 'Já tentaram fazer o pedido no INSS antes ou seria a primeira solicitação?',
      obj_especifica: 'Não precisa ter pago carnê do INSS para ter o BPC/LOAS analisado. Os critérios principais são a idade de 65 anos, o CadÚnico e a situação econômica.'
    }),

    defTese({
      id: 'prev_aposentadoria',
      areaId: 'previdenciario',
      label: 'Aposentadoria (Idade e Regras de Transição)',
      shortLabel: 'Aposentadoria',
      leadExample: 'José Roberto',
      keywords: 'previdenciario aposentadoria idade tempo contribuicao inss reforma transicao pontos',
      nicho: 'aposentadoria no INSS',
      nicho_plural: 'segurados próximos da aposentadoria',
      oferta: 'auditoria do CNIS e análise das regras de transição para orientar o melhor pedido de aposentadoria',
      dor_principal: 'dar entrada sozinho no aplicativo e acabar aceitando uma regra menos vantajosa ou ter o pedido negado por erro no CNIS',
      objetivo: 'conferir todo o seu tempo de contribuição e identificar qual regra legal se aplica melhor ao seu histórico',
      insight_direito: 'o simulador automático do Meu INSS costuma ignorar períodos antigos, pendências de registro e vínculos sem baixa, distorcendo o cálculo',
      autoridade: 'revisamos o extrato CNIS linha por linha junto com as carteiras de trabalho para evitar erros no requerimento',
      doc_pedir: 'extrato do CNIS no Meu INSS e fotos das carteiras de trabalho',
      prazo_urgencia: 'as regras de transição mudam ano a ano, então conferir seu histórico agora ajuda a escolher o melhor momento',
      condicao_clara: 'primeiro conferimos o seu extrato e o seu tempo para você ter total clareza antes de pedir',
      p1: 'Qual a sua idade hoje e mais ou menos quantos anos de contribuição você soma no INSS?',
      p2: 'Você já chegou a fazer algum pedido no Meu INSS ou ainda vai dar entrada?',
      p3: 'Teve algum período trabalhado que não aparece certinho no seu aplicativo do INSS?',
      obj_especifica: 'Conferir o CNIS antes evita protocolar com pendências que derrubam o valor ou atrasam muito a análise do INSS.'
    }),

    defTese({
      id: 'prev_aposentadoria_rural',
      areaId: 'previdenciario',
      label: 'Aposentadoria Rural',
      shortLabel: 'Aposentadoria Rural',
      leadExample: 'Dona Francisca',
      keywords: 'previdenciario aposentadoria rural roca campo agricultura lavrador 55 60 anos',
      nicho: 'aposentadoria rural',
      nicho_plural: 'trabalhadores rurais',
      oferta: 'organização de provas rurais e orientação para pedido de aposentadoria rural',
      dor_principal: 'trabalhar anos no campo e enfrentar dificuldade para reunir os papéis que o INSS exige',
      objetivo: 'levantar quais documentos da família servem como prova rural e avaliar se você já cumpre os requisitos',
      insight_direito: 'muita gente do campo não sabe que certidões antigas, documentos dos pais e declaração do sindicato podem servir como início de prova rural, mesmo sem carnê pago',
      autoridade: 'orientamos trabalhadores rurais na organização da documentação para evitar negativas por falta de prova',
      doc_pedir: 'RG/CPF e papéis antigos que mostrem a vida na roça (sindicato, notas, certidões)',
      prazo_urgencia: 'se já completou 55 anos (mulher) ou 60 anos (homem) com 15 anos na roça, vale conferir os papéis agora',
      condicao_clara: 'olhamos os documentos que você tem de forma simples e explicamos o que ainda precisa juntar',
      p1: 'Esse atendimento é para você ou para um familiar, e qual a idade hoje?',
      p2: 'O trabalho sempre foi na roça em família ou teve períodos de carteira assinada na cidade?',
      p3: 'Vocês já tentaram pedir no INSS antes ou querem saber quais documentos servem?',
      obj_especifica: 'Não ter papel no próprio nome não impede a avaliação. Vários documentos da família e do sindicato podem comprovar o trabalho rural.'
    }),

    defTese({
      id: 'prev_aposentadoria_esp_industria',
      areaId: 'previdenciario',
      label: 'Aposentadoria Especial (Indústria)',
      shortLabel: 'Aposentadoria Especial Indústria',
      leadExample: 'Marcos Vinícius',
      keywords: 'previdenciario aposentadoria especial industria ruido calor quimico ppp ltcat',
      nicho: 'aposentadoria especial na indústria',
      nicho_plural: 'trabalhadores industriais',
      oferta: 'auditoria de PPP e LTCAT para verificar tempo especial em ambiente industrial',
      dor_principal: 'trabalhar anos exposto a ruído, calor ou químicos e ver o INSS desconsiderar o tempo especial por erros no PPP',
      objetivo: 'revisar seus PPPs e períodos na indústria para avaliar o enquadramento em tempo especial',
      insight_direito: 'muitos PPPs emitidos pelas fábricas vêm com preenchimento incompleto ou citando EPI, o que leva o INSS a cortar anos preciosos de tempo especial',
      autoridade: 'auditamos PPPs e histórico profissional para verificar se há tempo especial aproveitável no cálculo da aposentadoria',
      doc_pedir: 'carteiras de trabalho, extrato CNIS e os PPPs das empresas onde trabalhou',
      prazo_urgencia: 'solicitar e revisar o PPP enquanto as empresas estão ativas facilita muito a comprovação do período',
      condicao_clara: 'primeiro conferimos seus documentos e PPPs para te mostrar exatamente o que pode ser aproveitado',
      p1: 'Qual a sua idade hoje e em qual setor da indústria você trabalhou exposto a ruído, calor ou químicos?',
      p2: 'Quantos anos aproximadamente você atuou nesse ambiente e você já possui os PPPs?',
      p3: 'O INSS já chegou a indeferir ou cortar algum período especial seu?',
      obj_especifica: 'Em muitos casos de ruído acima do limite legal, a menção de protetor auricular no PPP não impede o reconhecimento judicial do tempo especial.'
    }),

    defTese({
      id: 'prev_aposentadoria_esp_caminhoneiros',
      areaId: 'previdenciario',
      label: 'Aposentadoria Especial para Caminhoneiros',
      shortLabel: 'Aposentadoria Caminhoneiros',
      leadExample: 'Sérgio Rodrigues',
      keywords: 'previdenciario aposentadoria especial caminhoneiros motorista caminhao 25 anos estrada',
      nicho: 'aposentadoria especial para caminhoneiro',
      nicho_plural: 'motoristas de caminhão',
      oferta: 'análise previdenciária do tempo de estrada para motoristas de caminhão CLT ou autônomos',
      dor_principal: 'passar décadas na estrada enfrentando vibração, ruído e carga pesada sem saber como comprovar esse tempo no INSS',
      objetivo: 'verificar se o seu histórico na boleia permite reconhecer tempo especial e melhorar sua aposentadoria',
      insight_direito: 'muitos caminhoneiros autônomos acham que só quem tem carteira assinada pode buscar tempo especial, quando notas de frete, CNH e laudo técnico também podem ser analisados',
      autoridade: 'analisamos históricos de motoristas empregados e autônomos para orientar quais provas são aceitas para o tempo especial',
      doc_pedir: 'CNH, extrato CNIS, PPPs se registrado ou notas e recibos de frete se autônomo',
      prazo_urgencia: 'reunir comprovantes antigos de transportadoras fica mais trabalhoso com o passar dos anos',
      condicao_clara: 'atendimento direto pelo WhatsApp para facilitar sua rotina na estrada',
      p1: 'Qual a sua idade hoje e há quantos anos você trabalha como motorista de caminhão (CLT ou autônomo)?',
      p2: 'Você manteve as contribuições do INSS em dia durante esses anos na profissão?',
      p3: 'Já chegou a dar entrada no INSS ou quer verificar se já fechou o tempo?',
      obj_especifica: 'Tanto o motorista CLT quanto o autônomo podem passar por avaliação documental para verificar a comprovação do tempo especial.'
    }),

    defTese({
      id: 'prev_auxilio_doenca',
      areaId: 'previdenciario',
      label: 'Auxílio-Doença (Incapacidade Temporária)',
      shortLabel: 'Auxílio-Doença',
      leadExample: 'Cláudio Ferreira',
      keywords: 'previdenciario auxilio doenca incapacidade temporaria pericia inss negado afastamento',
      nicho: 'auxílio-doença no INSS',
      nicho_plural: 'segurados afastados por doença',
      oferta: 'análise de laudos médicos e da negativa do INSS para orientar recurso ou ação de benefício por incapacidade',
      dor_principal: 'estar sem condições de trabalhar por problema de saúde e receber negativa ou alta rápida na perícia do INSS',
      objetivo: 'revisar seus exames, laudos e qualidade de segurado para orientar o melhor caminho após a negativa',
      insight_direito: 'muitos pedidos são negados no INSS por falhas simples no laudo médico (falta de CID, data ou descrição da incapacidade) ou por uma perícia muito rápida',
      autoridade: 'analisamos sua documentação médica e a carta de indeferimento para orientar como estruturar o pedido com base técnica',
      doc_pedir: 'laudos e atestados recentes com CID, exames e a carta de negativa do INSS',
      prazo_urgencia: 'agir logo após a negativa ajuda a preservar sua qualidade de segurado e os prazos de recurso',
      condicao_clara: 'olhamos seus laudos com cuidado primeiro para te dizer com honestidade o que precisa ser ajustado',
      p1: 'Qual problema de saúde está te impedindo de trabalhar hoje e há quanto tempo você está afastado?',
      p2: 'Você já passou por perícia no INSS e foi negado ou ainda vai fazer o pedido?',
      p3: 'Você já tem laudo médico recente com CID indicando necessidade de afastamento?',
      obj_especifica: 'Na via judicial o caso passa por uma perícia médica mais detalhada, e ajustar os laudos antes faz muita diferença na análise.'
    }),

    defTese({
      id: 'prev_auxilio_acidente',
      areaId: 'previdenciario',
      label: 'Auxílio-Acidente (Sequela Permanente)',
      shortLabel: 'Auxílio-Acidente',
      leadExample: 'Marcos Antônio',
      keywords: 'previdenciario auxilio acidente sequela reducao capacidade indenizatorio inss',
      nicho: 'auxílio-acidente no INSS',
      nicho_plural: 'trabalhadores com sequela de acidente',
      oferta: 'avaliação de elegibilidade para o auxílio-acidente em casos de sequela permanente após acidente',
      dor_principal: 'ter ficado com limitação física após um acidente e nunca ter verificado se tem direito ao benefício indenizatório do INSS',
      objetivo: 'checar seus exames, a época do acidente e a qualidade de segurado para verificar se o caso se enquadra',
      insight_direito: 'muita gente que sofreu acidente (no trabalho ou fora dele) não sabe que a lei prevê análise de um benefício mensal pago mesmo continuando a trabalhar de carteira assinada',
      autoridade: 'analisamos exames médicos e histórico no INSS para verificar se a sequela e a data do acidente preenchem os requisitos legais',
      doc_pedir: 'exames e laudos da lesão, prontuário do acidente e carteira de trabalho',
      prazo_urgencia: 'mesmo que o acidente tenha ocorrido há anos, conferir sua elegibilidade agora evita deixar meses de direito sem análise',
      condicao_clara: 'primeiro checamos seus documentos médicos e seu histórico no INSS antes de qualquer encaminhamento',
      p1: 'Quando aconteceu o acidente (no trabalho ou fora dele) e qual sequela ou limitação ficou?',
      p2: 'Na época do acidente você trabalhava de carteira assinada ou contribuía ao INSS?',
      p3: 'Você já chegou a pedir avaliação desse benefício no INSS depois que recebeu alta?',
      obj_especifica: 'O auxílio-acidente tem natureza indenizatória e não exige que você pare de trabalhar. O primeiro passo é checar os exames e a data do acidente.'
    }),

    defTese({
      id: 'prev_salario_maternidade',
      areaId: 'previdenciario',
      label: 'Salário-Maternidade',
      shortLabel: 'Salário-Maternidade',
      leadExample: 'Juliana Oliveira',
      keywords: 'previdenciario salario maternidade auxilio bebe gestante mae desempregada mei inss',
      nicho: 'salário-maternidade pelo INSS',
      nicho_plural: 'mães seguradas do INSS',
      oferta: 'verificação de qualidade de segurada e orientação para pedido de salário-maternidade no INSS',
      dor_principal: 'estar cuidando do bebê sem saber se tem direito ao benefício por estar desempregada ou como MEI',
      objetivo: 'conferir seu extrato do INSS para verificar se o parto ou adoção se enquadra nos requisitos legais',
      insight_direito: 'muitas mães que saíram do emprego antes de engravidar acham que perderam tudo, mas podem ainda estar cobertas pelo período de graça no INSS',
      autoridade: 'conferimos o extrato CNIS e as datas de contribuição para confirmar com segurança se existe elegibilidade',
      doc_pedir: 'certidão de nascimento do bebê, carteira de trabalho e extrato CNIS',
      prazo_urgencia: 'é possível verificar o pedido até 5 anos após o parto, então checar agora já esclarece se você tem valor a solicitar',
      condicao_clara: 'fazemos a conferência inicial pelo WhatsApp de forma simples e transparente',
      p1: 'Seu bebê já nasceu ou você está gestante? Se já nasceu, qual a data de nascimento?',
      p2: 'Antes do parto você trabalhava registrada, pagava MEI ou tinha saído do emprego recentemente?',
      p3: 'Você já tentou pedir pelo Meu INSS ou ainda vai conferir se tem direito?',
      obj_especifica: 'Quem trabalhou registrada costuma manter proteção no INSS por meses após a saída. Uma olhada rápida no CNIS já responde se o caso se enquadra.'
    }),

    defTese({
      id: 'prev_salario_maternidade_pescadoras',
      areaId: 'previdenciario',
      label: 'Salário-Maternidade para Pescadoras Artesanais',
      shortLabel: 'Salário-Maternidade Pescadoras',
      leadExample: 'Raimunda Nonata',
      keywords: 'previdenciario salario maternidade pescadora artesanal pesca rgp colonia inss',
      nicho: 'salário-maternidade para pescadora artesanal',
      nicho_plural: 'pescadoras artesanais',
      oferta: 'análise documental e orientação para pedido de salário-maternidade de pescadora artesanal',
      dor_principal: 'enfrentar exigências burocráticas no INSS sobre o registro da pesca ou ter o pedido negado',
      objetivo: 'conferir seus comprovantes da pesca artesanal e verificar os requisitos para o pedido no INSS',
      insight_direito: 'como segurada especial, a pescadora artesanal tem regras próprias que dispensam o pagamento de carnê mensal quando a atividade é comprovada',
      autoridade: 'orientamos mães pescadoras na organização das provas da atividade pesqueira para o requerimento correto',
      doc_pedir: 'RG/CPF, certidão de nascimento do bebê e comprovantes da pesca ou colônia',
      prazo_urgencia: 'se o bebê nasceu nos últimos 5 anos e você ainda não solicitou, vale conferir seus documentos agora',
      condicao_clara: 'olhamos tudo pelo WhatsApp com linguagem simples e sem burocracia',
      p1: 'Seu bebê já nasceu ou você está gestante agora?',
      p2: 'Você tem carteira de pescadora artesanal (RGP) ou cadastro em colônia de pescadores?',
      p3: 'Já chegou a dar entrada no INSS antes ou seria o primeiro pedido?',
      obj_especifica: 'Mesmo se o registro na colônia estiver desatualizado, podemos verificar outros documentos que comprovam a atividade pesqueira.'
    }),

    defTese({
      id: 'prev_planejamento',
      areaId: 'previdenciario',
      label: 'Planejamento Previdenciário',
      shortLabel: 'Planejamento Previdenciário',
      leadExample: 'Ricardo Nogueira',
      keywords: 'previdenciario planejamento simulacao aposentadoria cnis contribuicao valor',
      nicho: 'planejamento previdenciário',
      nicho_plural: 'segurados planejando a aposentadoria',
      oferta: 'estudo técnico de planejamento previdenciário com auditoria do CNIS e projeção de cenários',
      dor_principal: 'pagar INSS sem cálculo e correr o risco de contribuir a mais sem retorno ou se aposentar na regra errada',
      objetivo: 'mapear seu histórico contributivo, corrigir falhas no CNIS e simular os melhores cenários de contribuição',
      insight_direito: 'muita gente descobre tarde demais que pagou anos acima do necessário ou deixou lacunas fáceis de corrigir no CNIS que mudam todo o cálculo',
      autoridade: 'elaboramos estudos previdenciários personalizados com base matemática para apoiar decisões de longo prazo',
      doc_pedir: 'extrato CNIS completo do Meu INSS e carteiras de trabalho',
      prazo_urgencia: 'cada mês contribuindo no código ou valor errado pode representar dinheiro desperdiçado no INSS',
      condicao_clara: 'explicamos exatamente o que entra no estudo técnico antes de você contratar',
      p1: 'Qual a sua idade hoje e como você contribui atualmente (CLT, autônomo, empresário ou servidor)?',
      p2: 'Em quantos anos você pretende se aposentar e qual é sua maior dúvida hoje?',
      p3: 'Você já conferiu o seu extrato CNIS para ver se existem períodos em aberto ou sem valor?',
      obj_especifica: 'Planejar alguns anos antes é justamente o momento em que ainda dá tempo de corrigir pendências e ajustar o valor das contribuições.'
    }),

    defTese({
      id: 'prev_revisao_vida_toda',
      areaId: 'previdenciario',
      label: 'Revisão de Benefício / Vida Toda',
      shortLabel: 'Revisão de Benefício',
      leadExample: 'Sr. Paulo Henrique',
      keywords: 'previdenciario revisao vida toda calculo beneficio aposentadoria 1994 erro inss',
      nicho: 'auditoria e revisão de benefício do INSS',
      nicho_plural: 'aposentados buscando revisão do benefício',
      oferta: 'auditoria da carta de concessão e cálculo prévio para verificar eventuais erros de cálculo do INSS',
      dor_principal: 'sentir que o valor da aposentadoria veio abaixo do esperado após anos de contribuição',
      objetivo: 'auditar a carta de concessão para verificar se existe erro de fato, período esquecido ou revisão cabível',
      insight_direito: 'além das teses mais conhecidas, muitos benefícios têm erros simples de cálculo ou vínculos antigos que ficaram de fora da conta do INSS',
      autoridade: 'realizamos auditoria matemática prévia na carta de concessão para indicar com total transparência se há alguma revisão viável',
      doc_pedir: 'carta de concessão, extrato CNIS e comprovantes de salários antigos',
      prazo_urgencia: 'a lei prevê prazo de 10 anos a partir do primeiro pagamento do benefício para revisar o cálculo',
      condicao_clara: 'nunca sugerimos ação sem antes conferir nos cálculos se existe fundamento real e seguro',
      p1: 'Em qual ano você começou a receber a sua aposentadoria no INSS?',
      p2: 'Você desconfia de algum período ou salário antigo que não entrou na conta do benefício?',
      p3: 'Você consegue baixar a carta de concessão no Meu INSS para fazermos a conferência?',
      obj_especifica: 'Diante das decisões recentes sobre a Revisão da Vida Toda, nossa auditoria verifica também erros de cálculo e períodos omitidos pelo INSS.'
    }),

    // =========================================================================
    // 5. DIREITO IMOBILIÁRIO (B2C - 4 TESES PURAS)
    // =========================================================================
    defTese({
      id: 'imob_distrato',
      areaId: 'imobiliario',
      label: 'Distrato Imobiliário',
      shortLabel: 'Distrato Imobiliário',
      leadExample: 'Felipe Augusto',
      keywords: 'imobiliario distrato rescisao contrato imovel construtora devolucao valores loteamento',
      nicho: 'distrato imobiliário',
      nicho_plural: 'compradores em distrato imobiliário',
      oferta: 'revisão contratual e orientação jurídica em distrato de imóvel com construtora ou loteadora',
      dor_principal: 'precisar cancelar a compra do imóvel e receber uma proposta da construtora retendo quase tudo o que foi pago',
      objetivo: 'analisar o contrato, checar cláusulas abusivas e orientar a rescisão com maior proteção financeira',
      insight_direito: 'muitos compradores assinam o termo pronto da construtora sem saber que cláusulas de perda total ou retenção excessiva podem ser questionadas',
      autoridade: 'revisamos contratos imobiliários e quadros-resumo para calcular o percentual legal antes de você assinar qualquer acordo',
      doc_pedir: 'contrato de compra e venda e extrato das parcelas já pagas',
      prazo_urgencia: 'revisar o contrato antes de assinar o termo da construtora evita abrir mão de valores importantes',
      condicao_clara: 'primeiro analisamos seu contrato para você saber exatamente qual cenário a lei prevê',
      p1: 'Qual é a construtora ou loteadora e em que ano o contrato foi assinado?',
      p2: 'Aproximadamente quanto você já pagou até agora no imóvel?',
      p3: 'A construtora já apresentou alguma proposta de devolução para você?',
      obj_especifica: 'O que está escrito na minuta da construtora nem sempre prevalece quando contraria a lei. Por isso vale revisar antes de assinar.'
    }),

    defTese({
      id: 'imob_atraso_obra',
      areaId: 'imobiliario',
      label: 'Atraso na Entrega de Obra',
      shortLabel: 'Atraso de Obra',
      leadExample: 'Daniela Ferreira',
      keywords: 'imobiliario atraso entrega obra construtora chaves aluguel indenizacao',
      nicho: 'atraso na entrega de obra',
      nicho_plural: 'compradores com obra atrasada',
      oferta: 'análise contratual sobre atraso na entrega das chaves além do prazo de tolerância',
      dor_principal: 'cumprir com os pagamentos em dia e enfrentar meses de atraso na entrega das chaves pagando aluguel ou taxa de obra',
      objetivo: 'verificar se o prazo de tolerância já foi ultrapassado e orientar sobre indenização ou rescisão',
      insight_direito: 'passado o prazo de tolerância previsto em contrato, o comprador pode avaliar tanto compensação pelos aluguéis do período quanto a revisão de encargos',
      autoridade: 'conferimos datas contratuais, prazo de tolerância e cobranças de evolução de obra para orientar as medidas cabíveis',
      doc_pedir: 'contrato de compra e venda, quadro-resumo com data de entrega e extratos pagos',
      prazo_urgencia: 'assim que o prazo de tolerância de 180 dias vence, já vale documentar os prejuízos e analisar o contrato',
      condicao_clara: 'conferimos o contrato e os prazos primeiro para te mostrar com clareza quais opções existem',
      p1: 'Qual era a data prevista de entrega das chaves no contrato e há quantos meses está atrasada?',
      p2: 'Sua intenção hoje é ficar com o imóvel ou cancelar a compra por causa do atraso?',
      p3: 'Você está arcando com aluguel ou cobrança de taxa de obra durante esse atraso?',
      obj_especifica: 'Mesmo com a cláusula de 180 dias de tolerância, quando esse limite é ultrapassado o atraso pode gerar responsabilidade da construtora.'
    }),

    defTese({
      id: 'imob_usucapiao',
      areaId: 'imobiliario',
      label: 'Usucapião de Imóvel',
      shortLabel: 'Usucapião',
      leadExample: 'Sr. Geraldo Magela',
      keywords: 'imobiliario usucapiao escritura matricula posse imovel urbano rural cartorio',
      nicho: 'usucapião de imóvel',
      nicho_plural: 'possuidores buscando regularizar imóvel',
      oferta: 'análise documental e orientação para processo de usucapião em cartório ou judicial',
      dor_principal: 'morar ou cuidar de um imóvel há anos sem escritura definitiva, travando venda, financiamento ou herança',
      objetivo: 'verificar qual modalidade de usucapião (5, 10 ou 15 anos) se aplica e se cabe a via em cartório',
      insight_direito: 'muita gente evita regularizar achando que demora uma década na Justiça, sem saber que vários casos podem tramitar direto em cartório',
      autoridade: 'fazemos o levantamento da posse e dos documentos para indicar o caminho mais seguro entre cartório e Justiça',
      doc_pedir: 'contas antigas de água, luz ou IPTU e eventuais contratos ou recibos de compra',
      prazo_urgencia: 'regularizar o imóvel agora protege o patrimônio da família e evita desvalorização na hora da venda',
      condicao_clara: 'mapeamos os requisitos, etapas e custos com transparência antes de iniciar o procedimento',
      p1: 'O imóvel é urbano ou rural e há quantos anos você ou sua família tem a posse dele?',
      p2: 'A posse é totalmente pacífica ou existe alguma discussão com antigos proprietários?',
      p3: 'Você guarda contas antigas de água, luz, IPTU ou contrato de gaveta?',
      obj_especifica: 'Com a documentação bem estruturada e sem disputa, a usucapião extrajudicial em cartório costuma ser muito mais ágil.'
    }),

    defTese({
      id: 'imob_regularizacao',
      areaId: 'imobiliario',
      label: 'Regularização de Imóveis',
      shortLabel: 'Regularização de Imóveis',
      leadExample: 'Patrícia Campos',
      keywords: 'imobiliario regularizacao imoveis escritura averbacao matricula cartorio contrato gaveta',
      nicho: 'regularização de imóvel',
      nicho_plural: 'proprietários de imóveis irregulares',
      oferta: 'diagnóstico documental e regularização jurídica de imóveis junto a cartório e prefeitura',
      dor_principal: 'ter um imóvel só com contrato de gaveta ou pendência na matrícula que impede venda financiada',
      objetivo: 'identificar exatamente o que falta na matrícula e conduzir a regularização com segurança',
      insight_direito: 'um imóvel irregular costuma perder valor de mercado e trava qualquer comprador que dependa de financiamento bancário',
      autoridade: 'analisamos toda a cadeia de documentos do imóvel para escolher o procedimento correto sem retrabalho no cartório',
      doc_pedir: 'contrato de compra e venda, matrícula atual se tiver e carnê de IPTU',
      prazo_urgencia: 'resolver a documentação antes de precisar vender ou fazer inventário evita atrasos e custos maiores',
      condicao_clara: 'primeiro fazemos a análise documental para te apresentar o caminho exato e os custos envolvidos',
      p1: 'Qual é a pendência hoje: contrato de gaveta, falta de escritura, construção sem averbação ou problema na matrícula?',
      p2: 'Em qual cidade fica o imóvel e ele é urbano ou rural?',
      p3: 'Você quer regularizar para vender em breve ou para dar segurança definitiva ao patrimônio?',
      obj_especifica: 'Analisar a matrícula e os contratos antes evita gastar dinheiro em etapas erradas no cartório ou na prefeitura.'
    }),

    // =========================================================================
    // 6. DIREITO À SAÚDE (B2C - 3 TESES PURAS)
    // =========================================================================
    defTese({
      id: 'saude_medicamento_alto_custo',
      areaId: 'saude',
      label: 'Negativa de Medicamento de Alto Custo',
      shortLabel: 'Medicamento de Alto Custo',
      leadExample: 'Renata Vasconcelos',
      keywords: 'saude negativa medicamento alto custo plano de saude sus liminar receita',
      nicho: 'negativa de medicamento de alto custo',
      nicho_plural: 'pacientes com negativa de medicamento',
      oferta: 'análise urgente de relatório médico e negativa para avaliar pedido judicial de fornecimento de medicamento',
      dor_principal: 'ter um medicamento prescrito pelo médico negado pelo plano de saúde ou pelo SUS em um momento delicado',
      objetivo: 'revisar a prescrição, o relatório médico e a negativa para avaliar pedido de tutela de urgência',
      insight_direito: 'mesmo quando o plano alega que o remédio está fora do rol da ANS, um relatório médico bem fundamentado permite avaliar o pedido judicial com urgência',
      autoridade: 'revisamos prescrições e negativas com agilidade para orientar exatamente o que o relatório médico precisa conter',
      doc_pedir: 'receita médica, relatório detalhado do médico, negativa ou protocolo e carteirinha',
      prazo_urgencia: 'em casos de saúde cada dia sem o tratamento pesa, então conferir o relatório hoje agiliza o encaminhamento',
      condicao_clara: 'avaliamos os documentos médicos com prioridade e transparência sobre todas as etapas',
      p1: 'Qual é o medicamento prescrito e a negativa veio de um plano de saúde ou do SUS?',
      p2: 'Você já está com a receita e um relatório do médico explicando a necessidade e urgência?',
      p3: 'Já conseguiu a negativa por escrito ou o número de protocolo?',
      obj_especifica: 'A justificativa de estar fora do rol não encerra a discussão. A avaliação jurídica olha a prescrição médica e a necessidade clínica.'
    }),

    defTese({
      id: 'saude_reparadora_bariatrica',
      areaId: 'saude',
      label: 'Negativa de Cirurgia Reparadora Pós-Bariátrica',
      shortLabel: 'Cirurgia Reparadora Pós-Bariátrica',
      leadExample: 'Vanessa Cristina',
      keywords: 'saude negativa cirurgia reparadora bariatrica excesso pele plano de saude estetica',
      nicho: 'negativa de cirurgia reparadora pós-bariátrica',
      nicho_plural: 'pacientes pós-bariátricos',
      oferta: 'análise de laudo médico e negativa do plano de saúde para cirurgias reparadoras pós-bariátrica',
      dor_principal: 'sofrer com excesso de pele e assaduras após a bariátrica e ouvir do convênio que a cirurgia seria apenas estética',
      objetivo: 'avaliar o relatório médico e a negativa para orientar o pedido de cobertura pelo plano de saúde',
      insight_direito: 'os tribunais diferenciam cirurgia estética de cirurgia reparadora pós-bariátrica, reconhecendo-a como continuidade do tratamento da obesidade quando há indicação médica',
      autoridade: 'verificamos se o laudo cirúrgico descreve adequadamente as complicações físicas para fortalecer a análise do caso',
      doc_pedir: 'laudo do médico detalhando complicações físicas, pedido cirúrgico e negativa do plano',
      prazo_urgencia: 'com o pedido médico e a negativa em mãos já conseguimos fazer a análise completa sem demora',
      condicao_clara: 'revisamos seu laudo primeiro para orientar com transparência o que falta ou se já está pronto',
      p1: 'Há quanto tempo você fez a bariátrica e quais cirurgias reparadoras o médico indicou?',
      p2: 'Qual é o seu plano de saúde e você já recebeu a negativa por escrito?',
      p3: 'Esse excesso de pele causa assaduras, dermatites ou dores no dia a dia?',
      obj_especifica: 'A alegação de caráter estético é o argumento padrão dos planos, mas com laudo médico detalhado o entendimento judicial costuma ser favorável à análise de cobertura.'
    }),

    defTese({
      id: 'saude_negativa_cirurgia',
      areaId: 'saude',
      label: 'Negativa de Cirurgia ou Exame pelo Plano',
      shortLabel: 'Negativa de Cirurgia ou Exame',
      leadExample: 'André Luiz',
      keywords: 'saude negativa cirurgia exame procedimento home care terapia plano de saude liminar',
      nicho: 'negativa de cirurgia ou exame pelo plano de saúde',
      nicho_plural: 'pacientes com procedimento negado',
      oferta: 'análise prioritária de negativa de cirurgia, exame ou tratamento prescrito pelo médico',
      dor_principal: 'pagar o plano de saúde em dia e ter uma cirurgia ou exame importante negado justamente quando mais precisa',
      objetivo: 'verificar o motivo da recusa e o relatório médico para avaliar pedido judicial de urgência',
      insight_direito: 'muitas negativas por carência, rol da ANS ou material cirúrgico contrariam o entendimento consolidado da Justiça quando há indicação médica clara',
      autoridade: 'avaliamos rapidamente o relatório médico e a justificativa do convênio para orientar as medidas urgentes cabíveis',
      doc_pedir: 'pedido e relatório médico, negativa do convênio e carteirinha do plano',
      prazo_urgencia: 'quando existe indicação de urgência clínica, analisar o relatório hoje permite agir sem atrasar o tratamento',
      condicao_clara: 'fazemos a análise inicial com agilidade e clareza total sobre os próximos passos',
      p1: 'Qual cirurgia, exame ou tratamento o plano de saúde negou?',
      p2: 'Qual é o convênio e qual justificativa eles deram para a recusa?',
      p3: 'Você já tem o relatório do médico descrevendo a necessidade e a urgência?',
      obj_especifica: 'Com relatório médico bem fundamentado e negativa registrada, é possível avaliar um pedido urgente para análise rápida do juiz.'
    }),

    // =========================================================================
    // 7. DIREITO DE TRÂNSITO (B2C - 4 TESES PURAS)
    // =========================================================================
    defTese({
      id: 'transito_lei_seca',
      areaId: 'transito',
      label: 'Defesa da Lei Seca (Bafômetro)',
      shortLabel: 'Defesa da Lei Seca',
      leadExample: 'Gustavo Henrique',
      keywords: 'transito lei seca bafometro recusa blitz multa 2934 suspensao cnh',
      nicho: 'defesa em autuação da Lei Seca',
      nicho_plural: 'motoristas autuados na Lei Seca',
      oferta: 'auditoria técnica do auto de infração e defesa administrativa ou judicial na Lei Seca',
      dor_principal: 'enfrentar multa gravíssima de quase R$ 3 mil e o risco de suspensão da CNH por 12 meses',
      objetivo: 'auditar falhas formais no auto de infração e conduzir a defesa dentro do prazo legal',
      insight_direito: 'mesmo nos casos de recusa ao bafômetro, o agente precisa cumprir diversas exigências formais no preenchimento do auto que muitas vezes apresentam falhas',
      autoridade: 'analisamos cada campo da autuação e da notificação para identificar vícios reais de defesa em vez de usar modelos prontos',
      doc_pedir: 'foto frente e verso do auto de infração ou notificação e foto da CNH',
      prazo_urgencia: 'o prazo da notificação de trânsito é curto, e recorrer dentro da data preserva suas fases de defesa',
      condicao_clara: 'primeiro olhamos a foto da autuação para te mostrar com sinceridade quais falhas técnicas existem',
      p1: 'Na blitz houve recusa ao bafômetro ou você fez o teste? Em qual data ocorreu?',
      p2: 'Você já recebeu a notificação em casa ou está com a via entregue na blitz?',
      p3: 'Você depende da CNH para trabalhar ou sua habilitação ainda é provisória?',
      obj_especifica: 'Recusar o bafômetro não tira o direito de defesa técnica. Erros formais no auto e no processo administrativo podem ser questionados dentro da lei.'
    }),

    defTese({
      id: 'transito_suspensao_cassacao',
      areaId: 'transito',
      label: 'Suspensão ou Cassação de CNH',
      shortLabel: 'Suspensão ou Cassação de CNH',
      leadExample: 'Marcelo Dias',
      keywords: 'transito suspensao cassacao cnh pontos detran recurso carteira motorista',
      nicho: 'defesa contra suspensão ou cassação da CNH',
      nicho_plural: 'motoristas com CNH em processo no DETRAN',
      oferta: 'análise do processo administrativo no DETRAN e defesa técnica contra suspensão ou cassação da CNH',
      dor_principal: 'correr o risco de ficar meses sem dirigir ou ter a CNH cassada por 2 anos',
      objetivo: 'verificar vícios no processo administrativo e exercer todas as etapas de defesa dentro do prazo',
      insight_direito: 'enquanto os recursos administrativos tramitam dentro do prazo no DETRAN, o motorista mantém o direito de dirigir normalmente até a decisão final',
      autoridade: 'revisamos o extrato de pontuação e as notificações do DETRAN para identificar prescrições e falhas de procedimento',
      doc_pedir: 'foto da notificação do DETRAN, CNH e extrato de pontuação',
      prazo_urgencia: 'respeitar a data limite na notificação evita a aplicação direta da penalidade sem defesa',
      condicao_clara: 'conferimos sua notificação primeiro para explicar exatamente em qual fase o processo está',
      p1: 'A notificação do DETRAN é de suspensão ou de cassação da sua CNH?',
      p2: 'Qual a data limite de defesa que aparece na carta ou no aplicativo?',
      p3: 'Você utiliza a CNH para trabalhar no dia a dia?',
      obj_especifica: 'Apresentar defesa técnica no prazo mantém o efeito suspensivo administrativo e permite auditar falhas nas notificações.'
    }),

    defTese({
      id: 'transito_anulacao_multas',
      areaId: 'transito',
      label: 'Anulação de Multas de Trânsito',
      shortLabel: 'Anulação de Multas',
      leadExample: 'Eduardo Martins',
      keywords: 'transito anulacao multas recurso jari cetran defesa previa sinalizacao',
      nicho: 'recurso e anulação de multa de trânsito',
      nicho_plural: 'motoristas com multas irregulares',
      oferta: 'auditoria técnica de notificação de multa e elaboração de defesa prévia e recursos',
      dor_principal: 'receber multa cara e pontuação indevida por erro de dados, falta de sinalização ou carro já vendido',
      objetivo: 'conferir os requisitos formais da autuação e estruturar a defesa técnica cabível',
      insight_direito: 'prazos de expedição fora do limite legal, erros de placa ou local e falhas de sinalização são motivos técnicos frequentes que passam despercebidos',
      autoridade: 'analisamos a notificação ponto a ponto para verificar se existem vícios formais reais antes de recorrer',
      doc_pedir: 'foto da notificação da multa, CNH, documento do carro e eventuais fotos do local',
      prazo_urgencia: 'recorrer já na fase de defesa prévia aproveita todas as instâncias disponíveis',
      condicao_clara: 'olhamos sua notificação primeiro para te dizer com honestidade se existe brecha técnica',
      p1: 'Qual foi a multa aplicada e qual irregularidade você identificou na autuação?',
      p2: 'Qual é a data limite que aparece na notificação?',
      p3: 'Esses pontos colocam sua CNH definitiva ou provisória em risco?',
      obj_especifica: 'Em vez de recurso genérico da internet, auditamos prazos de expedição, preenchimento do auto e provas do local.'
    }),

    defTese({
      id: 'transito_indicacao_condutor',
      areaId: 'transito',
      label: 'Ação de Indicação de Condutor (Fora do Prazo)',
      shortLabel: 'Indicação de Condutor',
      leadExample: 'Henrique Rocha',
      keywords: 'transito indicacao condutor transferir pontos fora do prazo ppd provisoria',
      nicho: 'ação de indicação de condutor fora do prazo',
      nicho_plural: 'proprietários que perderam o prazo de indicação',
      oferta: 'análise para ação judicial de indicação de real condutor após o encerramento do prazo no DETRAN',
      dor_principal: 'levar pontos de uma infração cometida por outra pessoa no seu veículo e ameaçar sua CNH ou PPD',
      objetivo: 'avaliar a documentação dos dois motoristas para pedir judicialmente a transferência da pontuação',
      insight_direito: 'mesmo quando o DETRAN não aceita mais a indicação após o prazo, a Justiça admite analisar a transferência quando o real motorista assume a infração',
      autoridade: 'conferimos a multa e os documentos do proprietário e do condutor para orientar a medida judicial cabível',
      doc_pedir: 'notificação da multa e CNH do proprietário e do real motorista',
      prazo_urgencia: 'agir rápido é essencial principalmente para quem está na carteira provisória (PPD) ou perto do limite de pontos',
      condicao_clara: 'verificamos a multa e a situação da carteira antes de iniciar qualquer protocolo',
      p1: 'Quem dirigia o veículo no dia da multa aceita assinar declarando que era o condutor?',
      p2: 'Sua CNH hoje é provisória (PPD) ou definitiva?',
      p3: 'Qual foi a multa e o prazo administrativo no DETRAN já venceu?',
      obj_especifica: 'Quando o real motorista assina assumindo a infração e há coerência nos fatos, a via judicial costuma ser o caminho adequado após o prazo do DETRAN.'
    }),

    // =========================================================================
    // 8. DIREITO DE FAMÍLIA E SUCESSÕES (B2C - 3 TESES PURAS)
    // =========================================================================
    defTese({
      id: 'familia_divorcio',
      areaId: 'familia',
      label: 'Divórcio (Consensual ou Litigioso)',
      shortLabel: 'Divórcio',
      leadExample: 'Fernanda Ribeiro',
      keywords: 'familia divorcio separacao consensual cartorio litigioso partilha bens',
      nicho: 'divórcio',
      nicho_plural: 'pessoas em processo de divórcio',
      oferta: 'orientação sigilosa e condução jurídica de divórcio em cartório ou judicial',
      dor_principal: 'prolongar o desgaste emocional de uma separação sem segurança sobre filhos ou patrimônio',
      objetivo: 'estruturar o divórcio de forma segura, discreta e o mais ágil possível conforme o seu cenário',
      insight_direito: 'muita gente adia a decisão achando que precisa da autorização do outro cônjuge, quando a lei permite decretar o divórcio mesmo sem acordo',
      autoridade: 'conduzimos divórcios em cartório e na Justiça com total sigilo e foco na proteção de filhos e bens',
      doc_pedir: 'certidão de casamento, documentos pessoais e lista básica de bens se houver',
      prazo_urgencia: 'se orientar antes de sair de casa ou combinar partilhas de boca evita prejuízos patrimoniais',
      condicao_clara: 'nossa conversa é 100% sigilosa e explicamos prazos e custos com clareza desde o início',
      p1: 'Hoje existe diálogo para um divórcio amigável ou a situação precisará seguir pela via judicial?',
      p2: 'Há filhos menores ou bens a partilhar envolvidos no casamento?',
      p3: 'Qual é a sua maior preocupação neste momento: agilidade, guarda ou patrimônio?',
      obj_especifica: 'Pela lei atual ninguém é obrigado a permanecer casado. Mesmo sem assinatura da outra parte, é possível pedir o divórcio judicial.'
    }),

    defTese({
      id: 'familia_alimentos',
      areaId: 'familia',
      label: 'Ação de Alimentos (Pensão Alimentícia)',
      shortLabel: 'Pensão Alimentícia',
      leadExample: 'Aline Costa',
      keywords: 'familia acao alimentos pensao alimenticia filhos revisao cobranca atrasada',
      nicho: 'ação de pensão alimentícia',
      nicho_plural: 'famílias em questão de pensão alimentícia',
      oferta: 'orientação e ação judicial para fixação, revisão ou cobrança de pensão alimentícia',
      dor_principal: 'arcar sozinho com as despesas dos filhos ou enfrentar atrasos recorrentes sem acordo formal',
      objetivo: 'formalizar a pensão na Justiça (com pedido de alimentos provisórios) ou cobrar valores atrasados',
      insight_direito: 'acordos feitos só de boca não podem ser executados na Justiça quando há atraso, por isso formalizar a pensão traz segurança real para os filhos',
      autoridade: 'estruturamos pedidos de fixação, revisão e cobrança de alimentos equilibrando as despesas dos filhos e a capacidade do responsável',
      doc_pedir: 'certidão de nascimento dos filhos, resumo das despesas mensais e dados do outro responsável',
      prazo_urgencia: 'quanto antes formalizar o pedido, mais cedo o juiz pode analisar a fixação de alimentos provisórios',
      condicao_clara: 'atendimento reservado com orientação transparente sobre documentos e prazos',
      p1: 'Você precisa fixar a pensão pela primeira vez, cobrar atrasados ou revisar um valor já definido?',
      p2: 'Quantos filhos estão envolvidos e o outro responsável trabalha registrado ou é autônomo?',
      p3: 'Hoje existe algum valor sendo pago informalmente ou não há ajuda?',
      obj_especifica: 'Mesmo quando o outro responsável diz estar sem registro formal, o dever de sustento existe e a Justiça avalia a realidade financeira.'
    }),

    defTese({
      id: 'familia_inventario',
      areaId: 'familia',
      label: 'Inventário (Cartório ou Judicial)',
      shortLabel: 'Inventário',
      leadExample: 'Sérgio Almeida',
      keywords: 'familia inventario heranca partilha falecimento cartorio extrajudicial itcmd 60 dias',
      nicho: 'inventário e partilha de bens',
      nicho_plural: 'famílias em processo de inventário',
      oferta: 'orientação e condução de inventário em cartório ou judicial com organização patrimonial',
      dor_principal: 'ficar com imóveis e valores bloqueados após um falecimento e correr risco de multa por atraso no imposto',
      objetivo: 'identificar se o inventário pode ser feito em cartório e organizar a partilha com tranquilidade',
      insight_direito: 'muita família não sabe que o prazo legal para abrir o inventário sem multa no imposto é de 60 dias do falecimento, e que havendo consenso pode ser feito em cartório',
      autoridade: 'organizamos a documentação e o planejamento do inventário para dar agilidade e evitar multas desnecessárias',
      doc_pedir: 'certidão de óbito, documentos dos herdeiros e lista dos bens deixados',
      prazo_urgencia: 'observar o prazo de 60 dias a partir do falecimento ajuda a evitar acréscimo de multa sobre o ITCMD',
      condicao_clara: 'explicamos custos, impostos e prazos com total transparência antes de dar início',
      p1: 'Quando ocorreu o falecimento e quais bens principais precisam entrar no inventário?',
      p2: 'Todos os herdeiros são maiores de idade e estão de acordo com a partilha?',
      p3: 'Existe alguma urgência, como vender um imóvel ou liberar valores em conta?',
      obj_especifica: 'Quando a família não dispõe de caixa imediato para as despesas, em vários casos é possível avaliar pedido de alvará usando recursos do próprio espólio.'
    }),

    // =========================================================================
    // 9. DIREITO TRIBUTÁRIO PF (B2C - 1 TESE PURA)
    // =========================================================================
    defTese({
      id: 'trib_isencao_ir_doenca_grave',
      areaId: 'tributario',
      label: 'Isenção de IR por Doença Grave',
      shortLabel: 'Isenção de IR por Doença Grave',
      leadExample: 'Sr. Antônio José',
      keywords: 'tributario isencao imposto de renda ir doenca grave cancer cardiopatia aposentado restituicao',
      nicho: 'isenção de Imposto de Renda por doença grave',
      nicho_plural: 'aposentados com doença grave',
      oferta: 'análise de elegibilidade para isenção de Imposto de Renda sobre aposentadoria ou pensão e restituição retroativa',
      dor_principal: 'ter custos elevados com saúde enquanto o Imposto de Renda continua sendo descontado todo mês na aposentadoria',
      objetivo: 'verificar se o diagnóstico se enquadra na lista legal para pedir isenção e eventual restituição dos últimos 5 anos',
      insight_direito: 'muitos aposentados que trataram câncer ou cardiopatia grave acham que por estarem sem sintomas hoje perderam o direito, mas a jurisprudência dispensa sintomas atuais',
      autoridade: 'analisamos seus laudos médicos, contracheques e declarações para verificar o enquadramento na isenção prevista em lei',
      doc_pedir: 'laudos médicos com a data do diagnóstico, contracheques e declarações de IR recentes',
      prazo_urgencia: 'como a restituição observa os últimos 5 anos, conferir o enquadramento agora evita perder meses anteriores',
      condicao_clara: 'primeiro checamos seu diagnóstico e seus descontos com transparência antes de qualquer medida',
      p1: 'Você ou o familiar recebe aposentadoria, pensão ou reforma com desconto de Imposto de Renda?',
      p2: 'Qual foi a doença diagnosticada e em que ano ocorreu o diagnóstico?',
      p3: 'Vocês já têm laudos ou exames que registram a data inicial do diagnóstico?',
      obj_especifica: 'A dispensa de sintomas atuais já é entendimento consolidado para várias doenças previstas na lei. Vale muito fazer a checagem dos laudos.'
    }),

    // =========================================================================
    // 10. DIREITO DO CONSUMIDOR (B2C - 3 TESES PURAS)
    // =========================================================================
    defTese({
      id: 'consumidor_aereo',
      areaId: 'consumidor',
      label: 'Direito do Passageiro Aéreo (Voo / Bagagem)',
      shortLabel: 'Direito do Passageiro Aéreo',
      leadExample: 'Camila Ferreira',
      keywords: 'consumidor direito aereo passageiro voo cancelado atraso overbooking bagagem extraviada',
      nicho: 'problemas em voo ou bagagem',
      nicho_plural: 'passageiros lesados por companhias aéreas',
      oferta: 'análise de viabilidade para reparação por atraso de voo, cancelamento, overbooking ou bagagem extraviada',
      dor_principal: 'ficar horas sem assistência no aeroporto, perder compromissos ou sofrer extravio de bagagem',
      objetivo: 'avaliar os comprovantes da viagem para verificar se cabe pedido de reembolso e reparação pelo transtorno',
      insight_direito: 'muita gente aceita apenas um voucher ou remarcação sem saber que atrasos longos, cancelamentos ou extravio sem assistência podem ser analisados individualmente por passageiro',
      autoridade: 'avaliamos o bilhete, os avisos da companhia e os gastos extras para informar de forma rápida se o caso tem base',
      doc_pedir: 'cartão de embarque, prints do aviso de atraso ou cancelamento e recibos de gastos',
      prazo_urgencia: 'reunir os prints e recibos logo após a viagem facilita muito a análise completa do ocorrido',
      condicao_clara: 'tudo pode ser avaliado de forma 100% digital pelo WhatsApp',
      p1: 'O que aconteceu no seu voo (cancelamento, atraso acima de 4 horas, overbooking ou bagagem) e qual a companhia?',
      p2: 'Em qual data foi a viagem e mais alguém viajou com você na mesma reserva?',
      p3: 'Você teve gastos extras ou perdeu algum compromisso importante por causa disso?',
      obj_especifica: 'A análise considera o transtorno individual de cada passageiro da reserva, e o acompanhamento costuma ser totalmente digital.'
    }),

    defTese({
      id: 'consumidor_rede_social',
      areaId: 'consumidor',
      label: 'Recuperação de Conta de Rede Social',
      shortLabel: 'Recuperação de Rede Social',
      leadExample: 'Beatriz Alves',
      keywords: 'consumidor recuperacao conta rede social instagram facebook whatsapp bloqueada hackeada',
      nicho: 'recuperação de conta de rede social',
      nicho_plural: 'usuários com conta bloqueada ou invadida',
      oferta: 'análise urgente de bloqueio indevido ou invasão de conta de rede social para pedido judicial de restabelecimento',
      dor_principal: 'perder o acesso à conta pessoal ou de trabalho no Instagram, Facebook ou WhatsApp sem resposta do suporte',
      objetivo: 'revisar os prints e protocolos de suporte para avaliar pedido urgente de recuperação de acesso',
      insight_direito: 'quando o suporte automático trava ou nega sem explicação, a via judicial permite solicitar a análise de urgência para restabelecimento da conta',
      autoridade: 'avaliamos os registros do bloqueio ou invasão e o uso profissional da conta para estruturar o pedido com rapidez',
      doc_pedir: 'prints do bloqueio ou invasão, nome de usuário e protocolos enviados ao suporte',
      prazo_urgencia: 'agir rápido reduz o risco de exclusão definitiva do perfil ou de golpes aplicados em seus seguidores',
      condicao_clara: 'olhamos os prints e o histórico primeiro para te orientar sobre a viabilidade do pedido urgente',
      p1: 'Qual rede social foi afetada (Instagram, Facebook ou WhatsApp) e a conta foi suspensa ou invadida?',
      p2: 'Em qual data você perdeu o acesso e você usa essa conta para trabalhar ou vender?',
      p3: 'Você já abriu chamados no suporte da plataforma e guardou os prints?',
      obj_especifica: 'Guardar os prints das tentativas no suporte é um passo importante, pois mostra que a plataforma não resolveu administrativamente.'
    }),

    defTese({
      id: 'consumidor_produto_entrega',
      areaId: 'consumidor',
      label: 'Falha na Entrega ou Produto com Defeito',
      shortLabel: 'Falha na Entrega ou Defeito',
      leadExample: 'Leonardo Souza',
      keywords: 'consumidor cdc falha entrega produto defeito vicio compra online reembolso',
      nicho: 'falha na entrega ou produto com defeito',
      nicho_plural: 'consumidores lesados em compras',
      oferta: 'análise pelo Código de Defesa do Consumidor para exigir entrega, restituição do valor pago e eventual reparação',
      dor_principal: 'pagar por um produto que não chega ou apresenta defeito sem solução no atendimento da loja',
      objetivo: 'avaliar seus comprovantes e protocolos para orientar o pedido de reembolso e reparação pelo transtorno',
      insight_direito: 'pelo Código de Defesa do Consumidor, quando o prazo de entrega não é cumprido ou o defeito passa de 30 dias sem conserto, o cliente pode escolher a devolução corrigida do valor',
      autoridade: 'analisamos notas fiscais, prazos descumpridos e protocolos do SAC para indicar a medida mais rápida',
      doc_pedir: 'nota fiscal ou comprovante de pagamento, prints do pedido e protocolos do SAC',
      prazo_urgencia: 'manter os protocolos salvos e conferir o prazo de 30 dias já permite avaliar o próximo passo',
      condicao_clara: 'fazemos a checagem inicial dos comprovantes com total transparência',
      p1: 'Qual empresa vendeu o produto e o problema foi atraso sem entrega ou defeito sem conserto?',
      p2: 'Qual o valor pago e em qual data foi feita a compra?',
      p3: 'Você já tem protocolos de reclamação mostrando que a empresa não resolveu?',
      obj_especifica: 'Quando o atendimento da loja ignora o consumidor mesmo após vários protocolos, a via judicial costuma trazer uma resposta efetiva.'
    }),

    // =========================================================================
    // 11. ADMINISTRATIVO E CRIMINAL (B2C - 2 TESES PURAS)
    // =========================================================================
    defTese({
      id: 'admin_concurseiro',
      areaId: 'admin_criminal',
      label: 'Direitos do Concurseiro',
      shortLabel: 'Direitos do Concurseiro',
      leadExample: 'Gabriel Siqueira',
      keywords: 'administrativo direitos concurseiro concurso publico taf psicotecnico exame medico eliminacao',
      nicho: 'defesa de direitos em concurso público',
      nicho_plural: 'candidatos em concurso público',
      oferta: 'análise técnica de edital e eliminação em concurso público para avaliar recurso ou medida judicial urgente',
      dor_principal: 'estudar por anos e enfrentar uma eliminação que parece injusta no TAF, exame médico, psicotécnico ou edital',
      objetivo: 'verificar se houve ilegalidade ou desproporcionalidade da banca para avaliar medida urgente dentro do prazo',
      insight_direito: 'a Justiça não substitui a banca no mérito comum, mas analisa ilegalidades, falta de motivação, critérios fora do edital e exigências desproporcionais',
      autoridade: 'cruzamos o edital com o boletim da sua eliminação rapidamente para verificar se existe ilegalidade questionável',
      doc_pedir: 'edital do concurso, resultado da eliminação e recurso administrativo se houver',
      prazo_urgencia: 'em concurso público os prazos entre fases são curtíssimos, então analisar o edital hoje é decisivo',
      condicao_clara: 'fazemos a leitura técnica do edital e do motivo da eliminação antes de recomendar qualquer medida',
      p1: 'Qual é o concurso e em qual etapa ocorreu a eliminação (prova, TAF, exame médico, psicotécnico ou heteroidentificação)?',
      p2: 'Em que data saiu o resultado e quando acontece a próxima etapa?',
      p3: 'Você já chegou a apresentar recurso administrativo contra a banca?',
      obj_especifica: 'O ponto-chave é identificar erro formal, desproporção ou violação ao próprio edital. Uma leitura técnica rápida já mostra se há base.'
    }),

    defTese({
      id: 'criminal',
      areaId: 'admin_criminal',
      label: 'Defesa Criminal e Progressão de Regime',
      shortLabel: 'Defesa Criminal',
      leadExample: 'Carlos Henrique',
      keywords: 'criminal flagrante delegacia custodia habeas corpus defesa progressao de regime',
      nicho: 'defesa criminal ou progressão de regime',
      nicho_plural: 'assistidos em processos criminais',
      oferta: 'atendimento criminal sigiloso para delegacia, audiência de custódia, defesa técnica ou progressão de regime',
      dor_principal: 'lidar com prisão, intimação ou demora na análise da progressão de regime sem acompanhamento dedicado',
      objetivo: 'avaliar imediatamente a situação processual e estruturar a defesa técnica com agilidade e sigilo',
      insight_direito: 'na execução penal, muitos pedidos de progressão de regime ou remição ficam parados simplesmente por falta de acompanhamento ativo do cálculo da pena',
      autoridade: 'realizamos levantamento imediato do processo ou da ocorrência com máxima discrição para orientar a família com clareza',
      doc_pedir: 'nome completo da pessoa, cidade ou delegacia e número do processo se já existir',
      prazo_urgencia: 'na área criminal cada hora faz diferença, principalmente em custódia, flagrante ou prazo de defesa',
      condicao_clara: 'atendimento 100% sigiloso com transparência imediata sobre a análise e os próximos passos',
      p1: 'É uma urgência agora (delegacia ou flagrante), intimação em andamento ou pedido de progressão de regime?',
      p2: 'Em qual cidade aconteceu e você já tem o número do processo?',
      p3: 'Já houve depoimento prestado ou existe alguma audiência agendada?',
      obj_especifica: 'Um acompanhamento criminal dedicado permite revisar os autos de perto, conferir cálculos de pena e agir com agilidade nos pedidos cabíveis.'
    })
  ];

  const NICHES_DB = {};
  NICHES_LIST.forEach(n => { NICHES_DB[n.id] = n; });

  // =========================================================================
  // TEMPLATES PERSUASIVOS, HUMANOS E ETICOS (2 A 3 LINHAS, ZERO PROMESSAS)
  // =========================================================================
  function lowerFirst(str) {
    const s = String(str || '').trim();
    if (!s) return s;
    if (/^(INSS|FGTS|CNH|BPC|LOAS|RMC|RCC|Pix|MEI|CLT|PJ|CNPJ|CPF|IR|DETRAN|SUS|TAF|EPI|PPP)\b/.test(s)) return s;
    return s.charAt(0).toLowerCase() + s.slice(1);
  }

  function buildB2BTemplates(niche) {
    const c = niche.context;
    const p1Low = lowerFirst(c.p1);
    return [
      {
        id: 'sc-primeiro-contato',
        title: 'Primeiro Contato (Lead Novo)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Dia 0 | Entrada',
        baseBody: `#saudação, #primeiroNome! Tudo bem? Aqui é {seu_nome}, {do_negocio} {sua_empresa}.
Vi seu interesse em {nicho} e queria entender um detalhe rápido: ${p1Low}`
      },
      {
        id: 'sc-gerar-conexao',
        title: 'Gerar Conexão',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Dia 0 | Conexão',
        baseBody: `Obrigado pelo retorno, #primeiroNome! Um ponto curioso que vemos muito é que {insight_direito}.
${c.p2}`
      },
      {
        id: 'sc-abordagem-consultiva',
        title: 'Aprofundamento do Cenário',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Qualificação 1/4',
        baseBody: `Faz total sentido, #primeiroNome. Aqui {no_negocio} {sua_empresa} preferimos olhar o cenário real antes de sugerir qualquer caminho.
${c.p3}`
      },
      {
        id: 'sc-qualificacao',
        title: 'Qualificação dos Dados',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Qualificação 2/4',
        baseBody: `Perfeito, #primeiroNome! Para avaliarmos com critério como avançar em direção a {objetivo}, você tem fácil {doc_pedir}?
Com isso em mãos já chegamos na conversa com uma leitura bem mais precisa.`
      },
      {
        id: 'sc-oferta-convite',
        title: 'Convite para Reunião',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Qualificação 3/4',
        baseBody: `#primeiroNome, pelo que você trouxe, vale muito uma conversa objetiva de 20 minutos para avaliarmos os caminhos disponíveis. Aqui {no_negocio} {sua_empresa}, {autoridade}.
Fica melhor na sua agenda amanhã às 10h ou às 15h?`
      },
      {
        id: 'sc-autoridade-compromisso',
        title: 'Confirmação do Horário',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Qualificação 4/4',
        baseBody: `Combinado, #primeiroNome! Seu horário com {meu_negocio} {sua_empresa} está reservado.
Se conseguir adiantar {doc_pedir}, nossa análise fica ainda mais objetiva. Qualquer imprevisto, só avisar antes.`
      },
      // Follow-up Sem Resposta (D1 a D7)
      {
        id: 'sc-fu-d1',
        title: 'Follow-up Dia 1 (Contato Imediato)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 1',
        baseBody: `#saudação, #primeiroNome! Aqui é {seu_nome}, {do_negocio} {sua_empresa}.
Sei que a rotina nessa #periodo-dia é corrida, mas se puder responder em duas linhas sobre {nicho}, já consigo te dizer se vale avançarmos.`
      },
      {
        id: 'sc-fu-d2',
        title: 'Follow-up Dia 2 (Ponto de Clareza)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 2',
        baseBody: `#saudação, #primeiroNome! Lembrei da sua mensagem porque {insight_direito}.
Quer que eu te explique em 2 minutos como funciona nossa avaliação inicial de {nicho}?`
      },
      {
        id: 'sc-fu-d3',
        title: 'Follow-up Dia 3 (Chamada para Decisão)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 3',
        baseBody: `#primeiroNome, lembrando que {prazo_urgencia}.
Olhar para essa frente de {nicho} ainda está nas suas prioridades agora ou ficou para um próximo momento?`
      },
      {
        id: 'sc-fu-d5',
        title: 'Follow-up Dia 5 (Pré-encerramento)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 5',
        baseBody: `#saudação, #primeiroNome! Para não tomar seu tempo, me responde só com o número: 1 ainda quer avaliar, 2 está alinhando com sócio ou 3 deixou para depois?
Assim eu já organizo certinho por aqui.`
      },
      {
        id: 'sc-fu-d7',
        title: 'Follow-up Dia 7 (Encerramento)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 7',
        baseBody: `#primeiroNome, vou pausar meu acompanhamento por aqui para não encher seu WhatsApp.
Nosso contato {do_negocio} {sua_empresa} fica salvo para quando você decidir revisar {nicho}. Sucesso na operação!`
      },
      // Reunião Marcada / Anti No-Show / Remarcação
      {
        id: 'sc-noshow',
        title: 'Lembrete Anti No-Show',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Dia da Call | Lembrete',
        baseBody: `#saudação, #primeiroNome! Tudo certo?
Passando para confirmar nossa reunião de hoje sobre {nicho} com {meu_negocio} {sua_empresa}. Tudo mantido no horário combinado?`
      },
      {
        id: 'sc-rem-d1',
        title: 'Remarcação Dia 1 (Contato)',
        category: 'sdr',
        channel: 'Ligação',
        stageTag: 'Remarcação | Dia 1',
        baseBody: `#saudação, #primeiroNome! Aqui é {seu_nome}, {do_negocio} {sua_empresa}. Fiquei te aguardando no horário combinado e imaginei que surgiu algum imprevisto.
Está tudo bem por aí? Quer já remarcar para amanhã?`
      },
      {
        id: 'sc-rem-d2',
        title: 'Remarcação Dia 2 (Recado em Vídeo)',
        category: 'sdr',
        channel: 'Vídeo',
        stageTag: 'Remarcação | Dia 2',
        baseBody: `#saudação, #primeiroNome! Aqui é {seu_nome}, {do_negocio} {sua_empresa}.
Deixamos sua análise preliminar de {nicho} separada aqui. Fica melhor remarcarmos amanhã de manhã ou à tarde?`
      },
      {
        id: 'sc-rem-d3',
        title: 'Remarcação Dia 3 (Áudio Rápido)',
        category: 'sdr',
        channel: 'Áudio Wpp',
        stageTag: 'Remarcação | Dia 3',
        baseBody: `#saudação, #primeiroNome! Lembrei da nossa conversa pendente porque {insight_direito}.
Vamos encaixar 15 minutinhos ainda esta semana para você ter clareza do cenário?`
      },
      {
        id: 'sc-rem-d5',
        title: 'Remarcação Dia 5 (Pré-encerramento)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Remarcação | Dia 5',
        baseBody: `#primeiroNome, ainda faz sentido mantermos uma janela reservada na agenda {do_negocio} {sua_empresa} essa semana para falarmos de {nicho}, ou prefere retomar em outro momento?`
      },
      {
        id: 'sc-rem-d7',
        title: 'Remarcação Dia 7 (Encerramento)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Remarcação | Dia 7',
        baseBody: `#primeiroNome, estou liberando o espaço reservado na agenda para manter tudo organizado.
Quando quiser retomar sua análise de {nicho}, é só me chamar por aqui!`
      },
      // Follow de Fechamento (D0 a D8)
      {
        id: 'sc-ff-d0',
        title: 'Fechamento Dia 0 (Envio da Proposta)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Fechamento | Dia 0',
        baseBody: `#primeiroNome, foi excelente nossa conversa hoje!
Segue a proposta {do_negocio} {sua_empresa} para {oferta}. Qualquer dúvida olhando com calma, pode me chamar direto aqui.`
      },
      {
        id: 'sc-ff-d1',
        title: 'Fechamento Dia 1 (Quebra de Silêncio)',
        category: 'sdr',
        channel: 'Áudio Wpp',
        stageTag: 'Fechamento | Dia 1',
        baseBody: `#saudação, #primeiroNome! Aqui é {seu_nome}, {do_negocio} {sua_empresa}.
Passando só para saber o que achou da proposta de {nicho} e se ficou alguma dúvida no escopo ou nas condições.`
      },
      {
        id: 'sc-ff-d2',
        title: 'Fechamento Dia 2 (Reforço Técnico)',
        category: 'sdr',
        channel: 'Documento / PDF',
        stageTag: 'Fechamento | Dia 2',
        baseBody: `#primeiroNome, reforçando o principal ponto da nossa conversa: {prazo_urgencia}.
Assim que formalizarmos a contratação, nossa equipe já inicia a etapa de análise de {doc_pedir}.`
      },
      {
        id: 'sc-ff-d4',
        title: 'Fechamento Dia 4 (Alinhamento Direto)',
        category: 'sdr',
        channel: 'Vídeo',
        stageTag: 'Fechamento | Dia 4',
        baseBody: `#primeiroNome, sendo bem transparente contigo: o que hoje está segurando a decisão, alguma dúvida técnica ou o formato comercial?
Me fala aberto que alinhamos juntos.`
      },
      {
        id: 'sc-ff-d6',
        title: 'Fechamento Dia 6 (Pré-encerramento)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Fechamento | Dia 6',
        baseBody: `#saudação, #primeiroNome! Estou fechando a programação da semana {no_negocio} {sua_empresa} e deixei sua proposta separada.
Conseguimos concluir até amanhã ou você decidiu aguardar mais um pouco?`
      },
      {
        id: 'sc-ff-d8',
        title: 'Fechamento Dia 8 (Encerramento)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Fechamento | Dia 8',
        baseBody: `#primeiroNome, vou encerrar essa proposta em aberto por enquanto para respeitar o seu tempo.
Agradeço pela confiança na conversa com {meu_negocio} {sua_empresa}. Quando decidir avançar em {nicho}, é só chamar!`
      },
      {
        id: 'sc-follow-infinito',
        title: 'Follow Infinito (Reativação)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Reativação Mensal',
        baseBody: `#saudação, #primeiroNome! Aqui é {seu_nome}, {do_negocio} {sua_empresa}.
Lembrei da nossa conversa sobre {nicho} porque {prazo_urgencia}. Como ficou esse ponto por aí hoje?`
      },
      // Roteiros de Atendimento / Call (B2B)
      {
        id: 'sc-at-pre',
        title: 'Abertura da Reunião',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Abertura',
        baseBody: `#saudação, #primeiroNome! Prazer falar contigo, sou {seu_nome}, {do_negocio} {sua_empresa}.
Preparei nossa conversa sobre {nicho} para ser bem objetiva e te entregar clareza real sobre os próximos passos.`
      },
      {
        id: 'sc-at-quebragelo',
        title: 'Alinhamento Inicial',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Alinhamento',
        baseBody: `#primeiroNome, primeiro vou fazer algumas perguntas rápidas para entender sua realidade em {nicho}.
Se eu ver que realmente existe viabilidade e faz sentido atuar com {meu_negocio} {sua_empresa}, te apresento o plano completo no final. Combinado?`
      },
      {
        id: 'sc-at-spin',
        title: 'Perguntas de Situação',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Situação',
        baseBody: `${c.p1}
${c.p2} Você já tem organizados {doc_pedir}?`
      },
      {
        id: 'sc-at-spin-prob',
        title: 'Perguntas de Problema',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Problema',
        baseBody: `${c.p3}
Você já tentou resolver essa frente de {nicho} antes e o que travou na ocasião?`
      },
      {
        id: 'sc-at-implicacao',
        title: 'Impacto e Urgência',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Impacto',
        baseBody: `Lembrando que {prazo_urgencia}.
Se essa situação de {dor_principal} continuar igual nos próximos meses, qual o peso disso para a sua operação?`
      },
      {
        id: 'sc-at-recap',
        title: 'Resumo do Cenário',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Resumo',
        baseBody: `#primeiroNome, pelo que você relatou, hoje você enfrenta {dor_principal} e busca {objetivo}.
Posso te mostrar agora como {meu_negocio} {sua_empresa} conduz essa análise passo a passo?`
      },
      {
        id: 'sc-at-apresentacao',
        title: 'Apresentação da Atuação',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Solução',
        baseBody: `Aqui {no_negocio} {sua_empresa} atuamos com {oferta}, começando sempre pela análise detalhada de {doc_pedir}.
Como {autoridade}, você acompanha cada etapa com total transparência. Ficou claro como conduzimos?`
      },
      {
        id: 'sc-at-objecoes',
        title: 'Quebra de Objeção Principal',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Objeções',
        baseBody: `Entendo perfeitamente, #primeiroNome. ${c.obj_especifica}
Além disso, {condicao_clara}. Qual dúvida ainda falta esclarecer para você decidir tranquilo?`
      },
      {
        id: 'sc-fechamento',
        title: 'Fechamento da Proposta',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Fechamento',
        baseBody: `#primeiroNome, diante do que alinhamos para buscar {objetivo}, {condicao_clara}.
Posso encaminhar a proposta e o contrato agora no seu WhatsApp (#numero) para iniciarmos ainda esta semana?`
      }
    ];
  }

  function buildB2CTemplates(niche) {
    const c = niche.context;
    const p1Low = lowerFirst(c.p1);
    return [
      {
        id: 'sc-primeiro-contato',
        title: 'Primeiro Contato (Lead Novo)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Dia 0 | Entrada',
        baseBody: `#saudação, #primeiroNome! Tudo bem? Aqui é {seu_nome}, {do_negocio} {sua_empresa}.
Vi seu contato sobre {nicho}. Para eu já verificar se o seu caso se enquadra, me conta: ${p1Low}`
      },
      {
        id: 'sc-gerar-conexao',
        title: 'Gerar Conexão e Clareza',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Dia 0 | Conexão',
        baseBody: `Entendi, #primeiroNome! Fico feliz que tenha perguntado, porque {insight_direito}.
${c.p2}`
      },
      {
        id: 'sc-abordagem-consultiva',
        title: 'Aprofundamento do Caso',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Qualificação 1/4',
        baseBody: `Obrigado por explicar, #primeiroNome! Aqui {no_negocio} {sua_empresa} olhamos cada detalhe com calma para você não deixar nenhum direito passar despercebido.
${c.p3}`
      },
      {
        id: 'sc-qualificacao',
        title: 'Checagem de Documentos',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Qualificação 2/4',
        baseBody: `Perfeito, #primeiroNome! Pelo que você trouxe, vale muito fazer a checagem completa do seu caso.
Você consegue separar {doc_pedir}? Se faltar algum, a gente orienta certinho como conseguir.`
      },
      {
        id: 'sc-oferta-convite',
        title: 'Convite para Conversa na Voz',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Qualificação 3/4',
        baseBody: `#primeiroNome, aqui {no_negocio} {sua_empresa} {autoridade}. Em 10 minutos de conversa conseguimos analisar seus detalhes e te explicar exatamente o que cabe na lei.
Fica mais fácil falarmos por ligação ou vídeo hoje nessa #periodo-dia ou amanhã às 10h?`
      },
      {
        id: 'sc-autoridade-compromisso',
        title: 'Confirmação do Atendimento',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Qualificação 4/4',
        baseBody: `Combinado, #primeiroNome! Seu horário com {meu_negocio} {sua_empresa} está reservado.
Se puder já deixar à mão {doc_pedir}, nossa conversa fica ainda mais rápida e clara. Qualquer imprevisto, só avisar aqui.`
      },
      // Follow-up Sem Resposta (D1 a D7)
      {
        id: 'sc-fu-d1',
        title: 'Follow-up Dia 1 (Facilidade)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 1',
        baseBody: `#saudação, #primeiroNome! Aqui é {seu_nome}, {do_negocio} {sua_empresa}.
Sei que o dia é corrido, então se ficar mais fácil pode mandar um áudio de 20 segundos contando seu caso de {nicho} que eu já verifico para você.`
      },
      {
        id: 'sc-fu-d2',
        title: 'Follow-up Dia 2 (Direito que Passa Despercebido)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 2',
        baseBody: `#saudação, #primeiroNome! Passando rapidinho porque {insight_direito}.
Quer que eu verifique com você em 5 minutinhos se o seu caso de {nicho} preenche os requisitos?`
      },
      {
        id: 'sc-fu-d3',
        title: 'Follow-up Dia 3 (Alerta de Prazo)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 3',
        baseBody: `#primeiroNome, um detalhe importante: {prazo_urgencia}.
Ainda faz sentido para você tirar essa dúvida sobre {nicho} essa semana?`
      },
      {
        id: 'sc-fu-d5',
        title: 'Follow-up Dia 5 (Quebra de Barreira)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 5',
        baseBody: `#saudação, #primeiroNome! Só para deixar bem tranquilo: {condicao_clara}.
Me responde só 1 se ainda quer verificar seu caso, 2 se está separando documentos ou 3 se deixou para depois.`
      },
      {
        id: 'sc-fu-d7',
        title: 'Follow-up Dia 7 (Encerramento)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 7',
        baseBody: `#primeiroNome, vou encerrar meu acompanhamento por aqui para não incomodar no seu WhatsApp.
Quando quiser verificar seus direitos sobre {nicho}, é só mandar um oi para {o_negocio} {sua_empresa}. Tudo de bom!`
      },
      // Atendimento Agendado / Anti No-Show / Remarcação
      {
        id: 'sc-noshow',
        title: 'Lembrete Anti No-Show',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Dia da Call | Lembrete',
        baseBody: `#saudação, #primeiroNome! Tudo certinho?
Passando só para confirmar nossa conversa de hoje sobre {nicho} com {meu_negocio} {sua_empresa}. Tudo mantido no horário combinado?`
      },
      {
        id: 'sc-rem-d1',
        title: 'Remarcação Dia 1 (Acolhimento)',
        category: 'sdr',
        channel: 'Ligação',
        stageTag: 'Remarcação | Dia 1',
        baseBody: `#saudação, #primeiroNome! Aqui é {seu_nome}, {do_negocio} {sua_empresa}. Tentei falar contigo no horário combinado e imaginei que surgiu algum imprevisto.
Está tudo bem por aí? Vamos remarcar para um horário mais tranquilo?`
      },
      {
        id: 'sc-rem-d2',
        title: 'Remarcação Dia 2 (Recado em Vídeo)',
        category: 'sdr',
        channel: 'Vídeo',
        stageTag: 'Remarcação | Dia 2',
        baseBody: `#saudação, #primeiroNome! Aqui é {seu_nome}, {do_negocio} {sua_empresa}.
Nossa equipe já tinha deixado separada a análise do seu caso de {nicho}. Prefere remarcar amanhã de manhã ou à tarde?`
      },
      {
        id: 'sc-rem-d3',
        title: 'Remarcação Dia 3 (Áudio de Clareza)',
        category: 'sdr',
        channel: 'Áudio Wpp',
        stageTag: 'Remarcação | Dia 3',
        baseBody: `#saudação, #primeiroNome! Lembrei do seu caso hoje porque {insight_direito}.
Não deixa a dúvida passar não, vamos encaixar 10 minutinhos de conversa ainda essa semana?`
      },
      {
        id: 'sc-rem-d5',
        title: 'Remarcação Dia 5 (Pré-encerramento)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Remarcação | Dia 5',
        baseBody: `#primeiroNome, ainda quer que eu segure um horário na agenda {do_negocio} {sua_empresa} essa semana para analisar seu caso de {nicho}, ou prefere deixar para outro momento?`
      },
      {
        id: 'sc-rem-d7',
        title: 'Remarcação Dia 7 (Encerramento)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Remarcação | Dia 7',
        baseBody: `#primeiroNome, vou liberar o horário reservado na agenda para atender outras pessoas que aguardam orientação.
Quando quiser retomar seu atendimento sobre {nicho}, é só mandar um oi aqui!`
      },
      // Follow de Fechamento (D0 a D8)
      {
        id: 'sc-ff-d0',
        title: 'Fechamento Dia 0 (Envio do Contrato)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Fechamento | Dia 0',
        baseBody: `#primeiroNome, foi muito bom falar com você hoje!
Segue a documentação digital {do_negocio} {sua_empresa} para darmos início ao trabalho em {nicho} direto pelo celular. Qualquer dúvida lendo com calma, me chama aqui.`
      },
      {
        id: 'sc-ff-d1',
        title: 'Fechamento Dia 1 (Quebra de Silêncio)',
        category: 'sdr',
        channel: 'Áudio Wpp',
        stageTag: 'Fechamento | Dia 1',
        baseBody: `#saudação, #primeiroNome! Aqui é {seu_nome}, {do_negocio} {sua_empresa}.
Conseguiu abrir certinho os documentos no celular ou ficou alguma dúvida sobre {doc_pedir} ou sobre os próximos passos?`
      },
      {
        id: 'sc-ff-d2',
        title: 'Fechamento Dia 2 (Orientação e Segurança)',
        category: 'sdr',
        channel: 'Documento / PDF',
        stageTag: 'Fechamento | Dia 2',
        baseBody: `#primeiroNome, reforçando que aqui {no_negocio} {sua_empresa} {autoridade}.
Assim que assinar e enviar {doc_pedir}, nossa equipe já inicia a organização técnica do seu caso de {nicho}.`
      },
      {
        id: 'sc-ff-d4',
        title: 'Fechamento Dia 4 (Tira-Dúvidas)',
        category: 'sdr',
        channel: 'Vídeo',
        stageTag: 'Fechamento | Dia 4',
        baseBody: `#primeiroNome, o que hoje está te travando para iniciarmos seu caso de {nicho}: faltou algum documento ou ficou alguma dúvida nas condições?
Me fala aberto que a gente resolve juntos.`
      },
      {
        id: 'sc-ff-d6',
        title: 'Fechamento Dia 6 (Lembrete de Prazo)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Fechamento | Dia 6',
        baseBody: `#saudação, #primeiroNome! Lembrando que {prazo_urgencia}.
Conseguimos finalizar sua assinatura até amanhã para iniciarmos os trabalhos, ou você prefere aguardar mais um pouco?`
      },
      {
        id: 'sc-ff-d8',
        title: 'Fechamento Dia 8 (Encerramento)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Fechamento | Dia 8',
        baseBody: `#primeiroNome, vou encerrar esse atendimento em aberto por enquanto para respeitar o seu tempo.
Quando decidir dar andamento em {nicho}, {meu_negocio} {sua_empresa} continua de portas abertas para te orientar.`
      },
      {
        id: 'sc-follow-infinito',
        title: 'Follow Infinito (Reativação)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Reativação Mensal',
        baseBody: `#saudação, #primeiroNome! Aqui é {seu_nome}, {do_negocio} {sua_empresa}.
Lembrei da sua dúvida sobre {nicho}. Você conseguiu resolver aquela situação ou ainda quer avaliar seus direitos?`
      },
      // Roteiros de Atendimento / Ligação (B2C)
      {
        id: 'sc-at-pre',
        title: 'Abertura da Ligação',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Abertura',
        baseBody: `#saudação, #primeiroNome! Tudo bem? Aqui é {seu_nome}, {do_negocio} {sua_empresa}.
Que bom conseguir falar com você por voz sobre {nicho}, assim te explico tudo de forma simples e direta.`
      },
      {
        id: 'sc-at-quebragelo',
        title: 'Alinhamento Inicial',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Alinhamento',
        baseBody: `#primeiroNome, primeiro vou fazer algumas perguntas rápidas para verificar se sua situação em {nicho} preenche os requisitos da lei.
Se houver viabilidade real, eu te explico exatamente como funciona cada etapa no final. Combinado?`
      },
      {
        id: 'sc-at-spin',
        title: 'Perguntas de Situação',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Situação',
        baseBody: `${c.p1}
${c.p2} Você já tem fáceis {doc_pedir}?`
      },
      {
        id: 'sc-at-spin-prob',
        title: 'Perguntas de Problema',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Problema',
        baseBody: `${c.p3}
Você já tentou resolver essa questão de {nicho} antes e o que te falaram?`
      },
      {
        id: 'sc-at-implicacao',
        title: 'Impacto e Prazo',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Impacto',
        baseBody: `Um ponto importante é que {prazo_urgencia}.
Se essa situação de {dor_principal} continuar sem solução, o quanto isso pesa na sua rotina hoje?`
      },
      {
        id: 'sc-at-recap',
        title: 'Resumo e Validação',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Resumo',
        baseBody: `#primeiroNome, pelo que você explicou, hoje você enfrenta {dor_principal} e precisa {objetivo}.
Posso te mostrar agora como {meu_negocio} {sua_empresa} conduz essa análise passo a passo?`
      },
      {
        id: 'sc-at-apresentacao',
        title: 'Explicação do Trabalho',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Solução',
        baseBody: `Aqui {no_negocio} {sua_empresa} cuidamos de {oferta} de forma 100% digital, começando pela conferência de {doc_pedir}.
Como {autoridade}, {condicao_clara}.`
      },
      {
        id: 'sc-at-objecoes',
        title: 'Quebra de Objeção Principal',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Objeções',
        baseBody: `Entendo perfeitamente, #primeiroNome. ${c.obj_especifica}
Além disso, {condicao_clara}. Ficou alguma dúvida que eu possa esclarecer agora?`
      },
      {
        id: 'sc-fechamento',
        title: 'Fechamento Digital',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Fechamento',
        baseBody: `#primeiroNome, como falamos, {prazo_urgencia} e {condicao_clara}.
Posso mandar o contrato digital agora no seu WhatsApp (#numero) para você ler com calma, assinar pelo celular e já iniciarmos a análise?`
      }
    ];
  }

  // =========================================================================
  // MOTOR DE GRAMÁTICA DINÂMICA (EMPRESA/ESCRITÓRIO + LEAD + #SAUDAÇÃO)
  // =========================================================================
  function sanitizeNoEmDash(str) {
    return String(str || '')
      .replace(/\s*[—–]\s*/g, ', ')
      .replace(/,{2,}/g, ',')
      .replace(/  +/g, ' ');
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
      '{meu_negocio}': isEmpresa ? 'nossa empresa' : 'nosso escritório',
      '{o_negocio}': isEmpresa ? 'a empresa' : 'o escritório',
      '{pelo_negocio}': isEmpresa ? 'pela empresa' : 'pelo escritório'
    };
  }

  function renderNicheTemplate(template, ctx) {
    let out = FS.renderBusinessContext ? FS.renderBusinessContext(template, ctx) : String(template || '');
    const c = ctx || {};
    const bizMap = resolveBusinessTypeMap(c.businessType || 'escritorio');
    const extra = Object.assign({}, bizMap, {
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
