/* ==========================================================================
   FluxoVendas Studio | Banco de 62 Teses Puras (B2B e B2C)
   Regras aplicadas:
   - Linguagem natural e humana de WhatsApp/conversa real
   - Zero travessões em todo o banco
   - Scripts curtos e objetivos (2 a 3 linhas)
   - Zero metadados ou instruções internas nos textos
   - Uma única tese por script
   - Suporte dinâmico: Empresa/Escritório e Nome do Lead (liga/desliga)
   - Tags oficiais preservadas: #nome #primeiroNome #numero #periodo-dia #saudação #mencionar-todos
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

  // Compatibilidade com IDs antigos salvos no localStorage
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

  // Helper compacto para definir cada tese pura com campos padronizados
  function defTese(cfg) {
    return {
      id: cfg.id,
      areaId: cfg.areaId,
      group: AREA_LABELS[cfg.areaId] || cfg.areaId,
      label: cfg.label,
      isB2B: Boolean(cfg.isB2B),
      commType: cfg.isB2B ? 'B2B' : 'B2C',
      defaultBusinessType: cfg.defaultBusinessType || (cfg.id === 'marketing_juridico' ? 'empresa' : 'escritorio'),
      leadExample: cfg.leadExample || (cfg.isB2B ? 'Carlos Eduardo' : 'Maria Aparecida'),
      keywords: (cfg.keywords || '') + ' ' + cfg.label + ' ' + (AREA_LABELS[cfg.areaId] || ''),
      context: {
        nicho: cfg.nicho,
        nicho_plural: cfg.nicho_plural || (cfg.nicho + 's'),
        oferta: cfg.oferta,
        dor_principal: cfg.dor_principal,
        objetivo: cfg.objetivo,
        prova_social: cfg.prova_social,
        doc_pedir: cfg.doc_pedir,
        prazo_urgencia: cfg.prazo_urgencia,
        condicao_clara: cfg.condicao_clara,
        p1: cfg.p1,
        p2: cfg.p2,
        p3: cfg.p3,
        obj_especifica: cfg.obj_especifica,
        tom: cfg.isB2B ? 'executivo' : 'amigavel'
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
      isB2B: true,
      defaultBusinessType: 'empresa',
      leadExample: 'Dr. Marcos Silva',
      keywords: 'agencia marketing juridico advocacia leads trafego oab captacao clientes b2b',
      nicho: 'captação de clientes para advocacia',
      nicho_plural: 'escritórios de advocacia',
      oferta: 'estruturação de marketing jurídico dentro das normas da OAB e processo comercial previsível',
      dor_principal: 'depender só de indicações e ter o faturamento oscilando todo mês',
      objetivo: 'fechar contratos qualificados toda semana com previsibilidade',
      prova_social: 'ajudamos escritórios parceiros a triplicarem reuniões qualificadas em 60 dias',
      doc_pedir: 'seu site ou Instagram e a principal área que você quer escalar',
      prazo_urgencia: 'cada mês sem processo comercial previsível deixa clientes qualificados irem para a concorrência',
      condicao_clara: 'desenhamos um plano compatível com o momento do seu negócio e focado em retorno rápido',
      p1: 'Hoje a entrada de clientes no seu escritório depende mais de indicação ou vocês já anunciam no digital?',
      p2: 'O atendimento inicial dos leads fica com você mesmo ou já tem equipe comercial?',
      p3: 'Qual área jurídica você mais quer escalar nos próximos meses?',
      obj_especifica: 'Antes o tráfego falhava porque faltava alinhar anúncio, qualificação e script comercial. Aqui estruturamos a ponta inteira.'
    }),

    defTese({
      id: 'bancario_revisional_pj',
      areaId: 'empresarial_b2b',
      label: 'Revisional de Dívidas Bancárias (Empresas)',
      isB2B: true,
      leadExample: 'Carlos Eduardo',
      keywords: 'revisional dividas bancarias empresas pj capital de giro juros ccb b2b',
      nicho: 'revisão de dívidas bancárias empresariais',
      nicho_plural: 'empresas com contratos bancários',
      oferta: 'auditoria pericial e revisão de contratos bancários empresariais com juros excessivos',
      dor_principal: 'ver parcelas de capital de giro e financiamentos sufocando o caixa da empresa',
      objetivo: 'recalcular a dívida, derrubar cláusulas abusivas e devolver fôlego ao fluxo de caixa',
      prova_social: 'reduzimos saldos devedores de contratos PJ e renegociamos passivos em condições sustentáveis',
      doc_pedir: 'os contratos bancários (CCBs) e o extrato das parcelas pagas',
      prazo_urgencia: 'cada parcela paga com juros abusivos drena o caixa e aumenta o risco de execução',
      condicao_clara: 'fazemos primeiro a auditoria técnica para você enxergar a economia real antes de decidir',
      p1: 'Com quais bancos estão hoje os contratos mais pesados da empresa?',
      p2: 'Qual o valor aproximado desse passivo e as parcelas ainda estão em dia ou em atraso?',
      p3: 'O quanto essas parcelas estão apertando o capital de giro da operação hoje?',
      obj_especifica: 'A revisão não busca brigar com o banco sem critério, mas usar o cálculo pericial para negociar e proteger o caixa da empresa.'
    }),

    defTese({
      id: 'tributario_execucao_fiscal',
      areaId: 'empresarial_b2b',
      label: 'Defesa em Execução Fiscal (Empresas)',
      isB2B: true,
      leadExample: 'Roberto Mendes',
      keywords: 'execucao fiscal divida ativa cda penhora sisbajud bloqueio tributario empresas b2b',
      nicho: 'defesa em execução fiscal empresarial',
      nicho_plural: 'empresas em execução fiscal',
      oferta: 'defesa técnica em execução fiscal para contestar nulidades e proteger o caixa e os sócios',
      dor_principal: 'correr risco de bloqueio bancário, penhora de bens ou leilão por dívida ativa',
      objetivo: 'contestar cobranças irregulares ou prescritas e blindar o patrimônio da empresa',
      prova_social: 'desconstituímos cobranças fiscais com vícios formais e evitamos bloqueios de contas de empresas',
      doc_pedir: 'o CNPJ e o número do processo ou da Certidão de Dívida Ativa',
      prazo_urgencia: 'após a citação fiscal o prazo corre rápido para evitar bloqueio online nas contas',
      condicao_clara: 'avaliamos o processo primeiro para identificar prescrições e nulidades antes de montar a estratégia',
      p1: 'A empresa já recebeu citação judicial ou ainda está na fase de inscrição em dívida ativa?',
      p2: 'A cobrança é federal, estadual ou municipal, e qual o valor aproximado?',
      p3: 'Já houve algum bloqueio em conta ou risco de atingir bens dos sócios?',
      obj_especifica: 'Mesmo com contador acompanhando, muitas empresas parcelam dívidas prescritas ou nulas por falta de defesa jurídica na execução.'
    }),

    defTese({
      id: 'empresarial_registro_marca',
      areaId: 'empresarial_b2b',
      label: 'Registro de Marca no INPI',
      isB2B: true,
      leadExample: 'Thiago Almeida',
      keywords: 'registro de marca inpi nome logotipo propriedade industrial patente b2b',
      nicho: 'registro de marca no INPI',
      nicho_plural: 'empresas que precisam proteger a marca',
      oferta: 'busca de anterioridade e registro completo da marca no INPI em todo o Brasil',
      dor_principal: 'construir uma marca forte sem registro e correr o risco de outro empresário registrá-la antes',
      objetivo: 'garantir o uso exclusivo da marca por 10 anos renováveis e valorizar o negócio',
      prova_social: 'protegemos nomes e logotipos no INPI evitando cópias e notificações de concorrentes',
      doc_pedir: 'o nome da marca, o ramo de atuação e o CNPJ ou CPF do titular',
      prazo_urgencia: 'no INPI a prioridade é de quem protocola primeiro, então esperar deixa a marca exposta',
      condicao_clara: 'fazemos a busca de viabilidade primeiro e apresentamos um valor fechado com acompanhamento completo',
      p1: 'Qual é o nome da marca que você quer proteger e há quanto tempo ela já é usada?',
      p2: 'Em qual segmento sua empresa atua hoje e você já fez alguma consulta no INPI?',
      p3: 'Você pretende registrar apenas o nome ou o nome junto com o logotipo?',
      obj_especifica: 'Ter CNPJ, domínio ou Instagram não garante a propriedade da marca. Apenas o registro no INPI dá exclusividade legal.'
    }),

    // =========================================================================
    // 2. DIREITO TRABALHISTA (B2C - 14 TESES PURAS)
    // =========================================================================
    defTese({
      id: 'trab_vinculo_geral',
      areaId: 'trabalhista',
      label: 'Reconhecimento de Vínculo Empregatício',
      leadExample: 'Lucas Pereira',
      keywords: 'trabalhista vinculo empregaticio sem carteira assinada pj registro clt',
      nicho: 'reconhecimento de vínculo empregatício',
      nicho_plural: 'trabalhadores sem carteira assinada',
      oferta: 'ação de reconhecimento de vínculo para receber FGTS, férias, décimo terceiro e aviso prévio',
      dor_principal: 'trabalhar cumprindo horário e ordens sem carteira assinada e ficar sem seus direitos',
      objetivo: 'reconhecer o vínculo na Justiça do Trabalho e receber todas as verbas atrasadas',
      prova_social: 'ajudamos trabalhadores sem registro a recuperarem FGTS, férias e décimo terceiro',
      doc_pedir: 'prints de conversas no WhatsApp, comprovantes de pagamento e escalas',
      prazo_urgencia: 'quem já saiu da empresa tem até 2 anos para cobrar, e cada mês que passa reduz o retroativo',
      condicao_clara: 'analisamos seu caso sem custo e trabalhamos no êxito, recebendo só no final se você ganhar',
      p1: 'Você ainda está trabalhando nessa empresa ou já saiu?',
      p2: 'Há quanto tempo você trabalhou sem carteira assinada e qual era a sua função?',
      p3: 'Você cumpria horário fixo e recebia ordens diretas do chefe?',
      obj_especifica: 'Mesmo sem contrato no papel, prints de WhatsApp, Pix de pagamento e testemunhas já provam o vínculo na Justiça.'
    }),

    defTese({
      id: 'trab_vinculo_garcons',
      areaId: 'trabalhista',
      label: 'Reconhecimento de Vínculo para Garçons',
      leadExample: 'Diego Nascimento',
      keywords: 'trabalhista vinculo garcom garcons bar restaurante freelancer diarista',
      nicho: 'reconhecimento de vínculo para garçom',
      nicho_plural: 'garçons sem registro',
      oferta: 'ação trabalhista para garçons que trabalham fixo sem carteira assinada receberem seus direitos',
      dor_principal: 'trabalhar toda semana em bar ou restaurante como freelancer fixo sem FGTS, férias nem décimo terceiro',
      objetivo: 'registrar o período trabalhado e receber todas as verbas e adicionais atrasados',
      prova_social: 'recuperamos FGTS, férias e décimo terceiro para garçons que trabalhavam sem registro',
      doc_pedir: 'prints de escalas no WhatsApp, comprovantes de Pix das diárias e fotos no trabalho',
      prazo_urgencia: 'o prazo após sair do restaurante é de 2 anos e cada mês parado faz perder valores antigos',
      condicao_clara: 'você não paga nada na entrada, pois atuamos no modelo de êxito',
      p1: 'Você ainda trabalha nesse bar ou restaurante ou já saiu?',
      p2: 'Quantos dias por semana você fazia lá e há quanto tempo?',
      p3: 'O gerente definia sua escala fixa e você precisava avisar caso não pudesse ir?',
      obj_especifica: 'Chamar de freelancer não tira o direito. Se você ia toda semana com escala e ordens fixas, a Justiça reconhece o vínculo.'
    }),

    defTese({
      id: 'trab_vinculo_motoboys',
      areaId: 'trabalhista',
      label: 'Reconhecimento de Vínculo para Motoboys',
      leadExample: 'Bruno Henrique',
      keywords: 'trabalhista vinculo motoboy entregador moto delivery restaurante farmacia',
      nicho: 'reconhecimento de vínculo para motoboy',
      nicho_plural: 'motoboys sem registro',
      oferta: 'ação trabalhista para motoboys fixos sem carteira receberem vínculo, FGTS e verbas atrasadas',
      dor_principal: 'trabalhar fixo para um estabelecimento de moto sem registro, sem FGTS e sem amparo',
      objetivo: 'reconhecer o vínculo de emprego e receber todos os direitos trabalhistas devidos',
      prova_social: 'conquistamos reconhecimento de vínculo e verbas atrasadas para motoboys fixos de entregas',
      doc_pedir: 'prints de escalas, comprovantes de pagamento das diárias e conversas com a loja',
      prazo_urgencia: 'depois que sai da empresa o prazo é de 2 anos e cada mês que passa reduz o retroativo',
      condicao_clara: 'não cobramos entrada para analisar nem para dar andamento no seu caso',
      p1: 'Você fazia entregas fixas para qual tipo de estabelecimento e ainda está lá?',
      p2: 'Há quanto tempo trabalhou lá e quantos dias por semana cumpria escala?',
      p3: 'Você recebia valor fixo por diária ou semana direto da empresa?',
      obj_especifica: 'Usar a própria moto não impede o vínculo. O que vale é trabalhar de forma fixa cumprindo horário e ordens da loja.'
    }),

    defTese({
      id: 'trab_horas_extras',
      areaId: 'trabalhista',
      label: 'Horas Extras e Banco de Horas Não Pagos',
      leadExample: 'Rafael Oliveira',
      keywords: 'trabalhista horas extras banco de horas intervalo almoco ponto britanico',
      nicho: 'cobrança de horas extras não pagas',
      nicho_plural: 'trabalhadores com horas extras em aberto',
      oferta: 'cálculo e cobrança judicial de horas extras, intervalo suprimido e reflexos no FGTS e férias',
      dor_principal: 'trabalhar além do horário todo dia ou sem intervalo completo e não receber o valor correto no holerite',
      objetivo: 'receber todas as horas extras dos últimos 5 anos com os reflexos em férias, décimo terceiro e FGTS',
      prova_social: 'recuperamos valores expressivos de horas extras e intervalos não pagos para trabalhadores',
      doc_pedir: 'holerites, espelhos de ponto, prints de mensagens fora do horário e carteira de trabalho',
      prazo_urgencia: 'a cada mês que passa, um mês de horas extras lá de trás prescreve e não pode mais ser cobrado',
      condicao_clara: 'fazemos o levantamento inicial sem custo e trabalhamos no êxito',
      p1: 'Qual era seu horário real de entrada, almoço e saída na empresa?',
      p2: 'Você ainda está trabalhando lá ou já saiu? Há quanto tempo fazia essas horas extras?',
      p3: 'A empresa batia ponto certinho ou pedia para continuar trabalhando fora do ponto?',
      obj_especifica: 'Mesmo quando a empresa não libera a folha de ponto, mensagens fora do horário e testemunhas comprovam a jornada real.'
    }),

    defTese({
      id: 'trab_rescisao_indireta',
      areaId: 'trabalhista',
      label: 'Rescisão Indireta (Falta Grave da Empresa)',
      leadExample: 'Camila Santos',
      keywords: 'trabalhista rescisao indireta justa causa empregador fgts atrasado salario atrasado',
      nicho: 'rescisão indireta do contrato de trabalho',
      nicho_plural: 'trabalhadores buscando rescisão indireta',
      oferta: 'pedido de rescisão indireta para sair da empresa recebendo todos os direitos de demissão sem justa causa',
      dor_principal: 'querer sair de um emprego onde a empresa atrasa salário ou não deposita FGTS, mas ter medo de pedir demissão e perder tudo',
      objetivo: 'encerrar o contrato pela Justiça recebendo FGTS com multa de 40%, aviso prévio e seguro-desemprego',
      prova_social: 'garantimos rescisões indiretas para trabalhadores saírem sem perder FGTS nem seguro-desemprego',
      doc_pedir: 'extrato do FGTS, holerites, carteira de trabalho e provas das falhas da empresa',
      prazo_urgencia: 'nunca peça demissão antes de analisar a rescisão indireta, porque o pedido de demissão faz perder a multa de 40% e o seguro',
      condicao_clara: 'avaliamos suas provas antes de qualquer passo e trabalhamos com total sigilo',
      p1: 'O que a empresa está deixando de cumprir hoje com você, como FGTS, salário atrasado ou outra irregularidade?',
      p2: 'Há quanto tempo você trabalha lá e ainda está ativo na empresa?',
      p3: 'Você já chegou a puxar o extrato do seu FGTS pelo aplicativo da Caixa?',
      obj_especifica: 'Você não precisa pedir demissão e abrir mão do que é seu. Quando a empresa descumpre a lei, a Justiça garante sua saída com todos os direitos.'
    }),

    defTese({
      id: 'trab_verbas_rescisorias',
      areaId: 'trabalhista',
      label: 'Verbas Rescisórias e FGTS Não Depositado',
      leadExample: 'Marcelo Gomes',
      keywords: 'trabalhista verbas rescisorias acerto demissao fgts multa 40 atraso pagamento',
      nicho: 'cobrança de verbas rescisórias e FGTS',
      nicho_plural: 'trabalhadores sem receber acerto rescisório',
      oferta: 'ação rápida para cobrar acerto rescisório, FGTS atrasado e multas por atraso no pagamento',
      dor_principal: 'ser demitido e a empresa atrasar o acerto, parcelar sem acordo ou deixar meses de FGTS sem depositar',
      objetivo: 'receber integralmente o acerto rescisório, o FGTS com multa de 40% e a multa por atraso',
      prova_social: 'cobramos acertos rescisórios e depósitos de FGTS em atraso com todas as multas previstas em lei',
      doc_pedir: 'termo de rescisão, carteira de trabalho, extrato do FGTS e últimos holerites',
      prazo_urgencia: 'a empresa tem apenas 10 dias após o fim do contrato para pagar o acerto, e o prazo judicial é de 2 anos',
      condicao_clara: 'conferimos o seu cálculo rescisório sem custo e atuamos no êxito',
      p1: 'Em qual data você saiu da empresa e qual foi o motivo da demissão?',
      p2: 'A empresa deixou de pagar o acerto inteiro, pagou valor menor ou não depositou seu FGTS?',
      p3: 'Você chegou a assinar o termo de rescisão ou ainda não recebeu nada?',
      obj_especifica: 'Mesmo tendo assinado o papel da rescisão, se o valor não caiu na conta ou o FGTS estava faltando, você pode cobrar a diferença e a multa.'
    }),

    defTese({
      id: 'trab_acidente_trabalho',
      areaId: 'trabalhista',
      label: 'Acidente de Trabalho',
      leadExample: 'Anderson Silva',
      keywords: 'trabalhista acidente de trabalho cat estabilidade indenizacao sequela lesao',
      nicho: 'acidente de trabalho',
      nicho_plural: 'vítimas de acidente de trabalho',
      oferta: 'ação por acidente de trabalho para garantir CAT, estabilidade, benefícios e indenização',
      dor_principal: 'se machucar trabalhando para a empresa e ficar sem suporte, sem CAT ou com medo de demissão',
      objetivo: 'garantir estabilidade, cobertura médica e indenização justa pelos danos sofridos',
      prova_social: 'garantimos indenizações e estabilidade para trabalhadores que sofreram acidentes em serviço',
      doc_pedir: 'atestados, exames, prontuário médico, CAT se houver e carteira de trabalho',
      prazo_urgencia: 'reunir os documentos médicos logo após o acidente fortalece muito a comprovação do direito',
      condicao_clara: 'atendimento sigiloso e no êxito, sem cobrança de entrada',
      p1: 'Quando aconteceu o acidente no trabalho e qual lesão você sofreu?',
      p2: 'A empresa chegou a emitir a CAT e você precisou se afastar pelo INSS?',
      p3: 'Você ficou com alguma limitação ou teve gastos com remédios e tratamento?',
      obj_especifica: 'Mesmo se a empresa se recusou a abrir a CAT, conseguimos comprovar o acidente com prontuários, exames e testemunhas.'
    }),

    defTese({
      id: 'trab_doenca_ocupacional',
      areaId: 'trabalhista',
      label: 'Doença Ocupacional (LER, Coluna, Burnout)',
      leadExample: 'Sandra Regina',
      keywords: 'trabalhista doenca ocupacional ler dort coluna hernia burnout depressao trabalho',
      nicho: 'doença ocupacional',
      nicho_plural: 'trabalhadores com doença ocupacional',
      oferta: 'reconhecimento de doença ocupacional para garantir estabilidade, benefício e indenização',
      dor_principal: 'desenvolver problema de coluna, tendinite ou esgotamento por causa do trabalho e ser descartado sem amparo',
      objetivo: 'comprovar a relação da doença com o trabalho e garantir indenização e estabilidade',
      prova_social: 'reconhecemos doenças ocupacionais na Justiça garantindo indenizações e estabilidade',
      doc_pedir: 'laudos médicos com CID, exames recentes, receitas e carteira de trabalho',
      prazo_urgencia: 'manter os exames atualizados e agir dentro do prazo de 2 anos da saída é essencial para a perícia',
      condicao_clara: 'analisamos seus laudos sem custo e atuamos no modelo de êxito',
      p1: 'Qual problema de saúde você desenvolveu e qual era a sua atividade diária na empresa?',
      p2: 'Você ainda está trabalhando, afastado pelo INSS ou já saiu da empresa?',
      p3: 'Você já tem exames e laudos médicos apontando esse diagnóstico?',
      obj_especifica: 'Mesmo que a doença tenha outras causas, se o trabalho agravou o problema, a empresa continua responsável na Justiça.'
    }),

    defTese({
      id: 'trab_insalubridade',
      areaId: 'trabalhista',
      label: 'Adicional de Insalubridade',
      leadExample: 'Fabiano Costa',
      keywords: 'trabalhista adicional de insalubridade nr15 ruido calor quimico hospitalar limpeza epi',
      nicho: 'adicional de insalubridade',
      nicho_plural: 'trabalhadores em ambiente insalubre',
      oferta: 'cobrança do adicional de insalubridade dos últimos 5 anos com todos os reflexos',
      dor_principal: 'trabalhar exposto a ruído, calor, produtos químicos ou agentes biológicos sem receber o adicional devido',
      objetivo: 'resgatar o retroativo dos últimos 5 anos da insalubridade com reflexos em férias, décimo terceiro e FGTS',
      prova_social: 'conquistamos condenações de insalubridade com pagamento de 5 anos de retroativo corrigido',
      doc_pedir: 'carteira de trabalho, holerites e informações da sua função no local',
      prazo_urgencia: 'cada mês que você espera para cobrar faz um mês do passado prescrever e sumir',
      condicao_clara: 'você não paga nada na entrada, trabalhamos no êxito puro e só recebemos se você ganhar',
      p1: 'Qual é ou era a sua função na empresa e a quais agentes nocivos você ficava exposto?',
      p2: 'Quanto tempo você trabalhou nessas condições sem receber insalubridade no holerite?',
      p3: 'A empresa fornecia EPIs com troca regular ou era insuficiente para eliminar o risco?',
      obj_especifica: 'Entregar EPI não elimina automaticamente o adicional. Se o equipamento não zera o risco ou não tinha troca correta, a empresa continua devendo.'
    }),

    defTese({
      id: 'trab_periculosidade',
      areaId: 'trabalhista',
      label: 'Adicional de Periculosidade (30%)',
      leadExample: 'Wellington Souza',
      keywords: 'trabalhista adicional de periculosidade 30 eletricidade inflamaveis moto vigilancia seguranca',
      nicho: 'adicional de periculosidade de 30%',
      nicho_plural: 'trabalhadores em atividade perigosa',
      oferta: 'ação para cobrar o adicional de periculosidade de 30% sobre o salário base dos últimos 5 anos',
      dor_principal: 'colocar a vida em risco com eletricidade, inflamáveis, moto ou vigilância sem receber os 30% por lei',
      objetivo: 'receber os 30% de periculosidade retroativos dos últimos 5 anos com reflexos completos',
      prova_social: 'garantimos o pagamento dos 30% de periculosidade retroativos para trabalhadores de área de risco',
      doc_pedir: 'carteira de trabalho, holerites e detalhes da atividade exercida',
      prazo_urgencia: 'cada mês sem cobrar faz um mês do retroativo de 5 anos prescrever na Justiça do Trabalho',
      condicao_clara: 'atuamos no êxito puro, sem custo inicial para analisar ou dar entrada',
      p1: 'Qual era a sua função e qual risco de vida você enfrentava no trabalho (moto, eletricidade, inflamáveis ou segurança)?',
      p2: 'Você ainda está na empresa ou já saiu? Há quanto tempo exercia essa atividade?',
      p3: 'No seu holerite nunca veio o adicional de 30% de periculosidade?',
      obj_especifica: 'Na periculosidade não depende de tempo integral no risco. A exposição habitual, mesmo que por parte do dia, já garante os 30%.'
    }),

    defTese({
      id: 'trab_assedio_moral',
      areaId: 'trabalhista',
      label: 'Assédio Moral no Trabalho',
      leadExample: 'Patrícia Moura',
      keywords: 'trabalhista assedio moral humilhacao perseguicao chefia danos morais',
      nicho: 'assédio moral no trabalho',
      nicho_plural: 'trabalhadores vítimas de assédio moral',
      oferta: 'ação trabalhista sigilosa de indenização por assédio moral e reparação de danos',
      dor_principal: 'sofrer humilhações, cobranças abusivas ou perseguição constante da chefia que afetam sua saúde emocional',
      objetivo: 'responsabilizar a empresa e buscar indenização justa pelos danos sofridos com total sigilo',
      prova_social: 'garantimos indenizações por danos morais para trabalhadores que sofreram perseguição e humilhações',
      doc_pedir: 'prints de mensagens, áudios, e-mails, atestados médicos se houver e nomes de testemunhas',
      prazo_urgencia: 'guardar as provas agora e respeitar o prazo de 2 anos após a saída é fundamental',
      condicao_clara: 'conversa 100% sigilosa e atuação no modelo de êxito',
      p1: 'O que vem acontecendo no seu ambiente de trabalho e há quanto tempo isso ocorre?',
      p2: 'Você ainda está trabalhando lá ou já saiu da empresa?',
      p3: 'Você tem prints, áudios ou colegas que presenciaram essas situações?',
      obj_especifica: 'Tudo é conduzido com total discrição, e mensagens em grupos, e-mails e testemunhas de colegas têm grande peso na Justiça.'
    }),

    defTese({
      id: 'trab_estabilidade_gestante',
      areaId: 'trabalhista',
      label: 'Estabilidade da Gestante (Demissão Grávida)',
      leadExample: 'Amanda Ribeiro',
      keywords: 'trabalhista estabilidade gestante gravida demitida demissao gravidez indenizacao',
      nicho: 'estabilidade da gestante',
      nicho_plural: 'gestantes demitidas sem justa causa',
      oferta: 'ação para reintegração ou indenização de todos os salários da gestação até 5 meses após o parto',
      dor_principal: 'ser demitida grávida e ficar sem salário justamente no momento em que mais precisa de segurança',
      objetivo: 'receber todos os salários, férias, décimo terceiro e FGTS desde a demissão até 5 meses após o parto',
      prova_social: 'garantimos indenizações completas de estabilidade para mães demitidas durante a gestação',
      doc_pedir: 'exame de gravidez ou ultrassom com a data provável da concepção e termo de rescisão',
      prazo_urgencia: 'quanto antes analisarmos o exame e a data da demissão, mais rápido garantimos seus direitos',
      condicao_clara: 'análise inicial gratuita e atuação no êxito, sem você precisar pagar entrada',
      p1: 'Em qual data você foi demitida e de quantas semanas você estava ou descobriu a gravidez?',
      p2: 'A empresa sabia da gravidez na hora da demissão ou você só descobriu depois?',
      p3: 'Você estava em contrato efetivo, experiência ou aviso prévio?',
      obj_especifica: 'Mesmo se você nem sabia que estava grávida no dia da demissão, ou se estava na experiência, a Justiça garante a estabilidade.'
    }),

    defTese({
      id: 'trab_desvio_funcao',
      areaId: 'trabalhista',
      label: 'Desvio e Acúmulo de Função',
      leadExample: 'Renato Lima',
      keywords: 'trabalhista desvio de funcao acumulo diferenca salarial cargo salario',
      nicho: 'desvio ou acúmulo de função',
      nicho_plural: 'trabalhadores em desvio de função',
      oferta: 'ação trabalhista para cobrar diferenças salariais por exercer função superior ou acumular cargos sem aumento',
      dor_principal: 'ser contratado para um cargo, fazer trabalho de outro mais pesado ou de dois funcionários e receber o mesmo salário',
      objetivo: 'receber o acréscimo salarial devido de todo o período com reflexos em férias, décimo terceiro e FGTS',
      prova_social: 'recuperamos diferenças salariais de anos para trabalhadores que acumularam cargos sem remuneração',
      doc_pedir: 'carteira de trabalho, holerites, prints de tarefas cobradas e testemunhas',
      prazo_urgencia: 'o direito retroage aos últimos 5 anos, então cada mês de espera reduz o valor a receber',
      condicao_clara: 'fazemos a avaliação inicial sem custo e trabalhamos no êxito',
      p1: 'Para qual cargo você foi registrado e quais atividades extras a empresa passou a cobrar de você?',
      p2: 'Há quanto tempo você faz essas funções extras e ainda está trabalhando lá?',
      p3: 'Outros colegas que faziam essa mesma função recebiam um salário maior que o seu?',
      obj_especifica: 'Provar o acúmulo é simples quando temos conversas cobrando as tarefas extras e colegas que confirmam sua rotina diária.'
    }),

    defTese({
      id: 'trab_reversao_justa_causa',
      areaId: 'trabalhista',
      label: 'Reversão de Demissão por Justa Causa',
      leadExample: 'Fábio Teixeira',
      keywords: 'trabalhista reversao justa causa demissao indevida fgts seguro desemprego',
      nicho: 'reversão de justa causa',
      nicho_plural: 'trabalhadores demitidos por justa causa indevida',
      oferta: 'ação para anular justa causa abusiva e liberar FGTS, multa de 40%, aviso prévio e seguro-desemprego',
      dor_principal: 'ser mandado embora por justa causa sem motivo real e sair de mãos vazias sem sacar o FGTS',
      objetivo: 'converter a demissão para sem justa causa e receber todas as verbas rescisórias retidas',
      prova_social: 'revertemos demissões por justa causa sem provas liberando FGTS e seguro-desemprego dos clientes',
      doc_pedir: 'carta de demissão por justa causa, carteira de trabalho, advertências se houver e prints',
      prazo_urgencia: 'o prazo judicial é de 2 anos da saída, mas agir rápido facilita muito reunir provas e testemunhas',
      condicao_clara: 'analisamos o motivo alegado pela empresa sem custo e atuamos no êxito',
      p1: 'Qual motivo a empresa colocou para aplicar a justa causa e em que data aconteceu?',
      p2: 'Você já tinha recebido advertências ou suspensões antes disso ou foi direto para a justa causa?',
      p3: 'Quanto tempo você tinha de empresa e quanto aproximadamente ficou travado no seu FGTS?',
      obj_especifica: 'A justa causa é a punição mais grave da CLT e exige prova firme da empresa. Quando há exagero ou falta de prova, a Justiça anula.'
    }),

    // =========================================================================
    // 3. DIREITO BANCÁRIO (B2C - 12 TESES PURAS)
    // =========================================================================
    defTese({
      id: 'bancario_juros_abusivos',
      areaId: 'bancario',
      label: 'Revisão de Juros Abusivos (Empréstimo Pessoal / CREFISA)',
      leadExample: 'Sra. Terezinha Lima',
      keywords: 'bancario revisional juros abusivos emprestimo pessoal crefisa financeira banco',
      nicho: 'revisão de juros abusivos em empréstimo pessoal',
      nicho_plural: 'clientes com empréstimo pessoal abusivo',
      oferta: 'ação revisional para limitar os juros à média do Banco Central e devolver o que foi pago a mais',
      dor_principal: 'pegar um empréstimo pessoal e ver a dívida multiplicar por três ou quatro vezes por juros abusivos',
      objetivo: 'reduzir a taxa para a média de mercado do Banco Central e recuperar os valores cobrados em excesso',
      prova_social: 'derrubamos juros abusivos da CREFISA e outras financeiras reduzindo drasticamente as parcelas',
      doc_pedir: 'o contrato do empréstimo ou extratos bancários mostrando os descontos das parcelas',
      prazo_urgencia: 'cada parcela debitada com taxa abusiva tira dinheiro que faz falta no seu orçamento mensal',
      condicao_clara: 'conferimos a taxa do seu contrato sem compromisso antes de qualquer decisão',
      p1: 'Qual é o banco ou financeira do seu empréstimo e mais ou menos quanto você pegou?',
      p2: 'Qual o valor da parcela que estão cobrando e em quantas vezes ficou?',
      p3: 'Esse valor está sendo descontado direto na sua conta todo mês?',
      obj_especifica: 'Mesmo sem a cópia do contrato em papel, pelo extrato da sua conta conseguimos calcular o abuso e pedir o contrato na Justiça.'
    }),

    defTese({
      id: 'bancario_revisional_veiculo',
      areaId: 'bancario',
      label: 'Revisão de Financiamento de Veículo',
      leadExample: 'Leandro Batista',
      keywords: 'bancario revisional financiamento veiculo carro moto juros abusivos parcelas',
      nicho: 'revisão de financiamento de veículo',
      nicho_plural: 'motoristas com financiamento de veículo abusivo',
      oferta: 'análise pericial e revisão de financiamento de veículo para reduzir parcelas e excluir tarifas irregulares',
      dor_principal: 'pagar parcelas altíssimas de financiamento de carro ou moto e sentir que vai pagar dois veículos pelo preço de um',
      objetivo: 'identificar juros e tarifas abusivas no contrato para reduzir a dívida e negociar quitação justa',
      prova_social: 'revisamos financiamentos de veículos gerando grandes descontos na quitação e redução das parcelas',
      doc_pedir: 'o contrato do financiamento ou carnê com valor financiado, número de parcelas e valor mensal',
      prazo_urgencia: 'quanto antes revisarmos o contrato, menor o prejuízo acumulado ao longo do financiamento',
      condicao_clara: 'fazemos o cálculo prévio da taxa de juros para você ver se vale a pena antes de entrar com a ação',
      p1: 'Qual é o banco do financiamento, qual o valor financiado e quanto você paga por mês?',
      p2: 'Quantas parcelas são no total e quantas você já pagou até hoje?',
      p3: 'As parcelas estão em dia ou alguma já ficou em atraso?',
      obj_especifica: 'Só recomendamos entrar com a ação quando o cálculo mostra diferença real acima da taxa do Banco Central ou tarifas ilegais.'
    }),

    defTese({
      id: 'bancario_revisional_cartao',
      areaId: 'bancario',
      label: 'Revisão de Juros de Cartão de Crédito',
      leadExample: 'Juliana Costa',
      keywords: 'bancario revisional juros cartao de credito rotativo fatura bola de neve',
      nicho: 'revisão de juros de cartão de crédito',
      nicho_plural: 'consumidores presos no rotativo do cartão',
      oferta: 'revisão judicial de dívida de cartão de crédito para conter juros abusivos e recalcular o saldo real',
      dor_principal: 'parcelar a fatura ou cair no rotativo e ver uma dívida pequena virar uma bola de neve impagável',
      objetivo: 'limitar os encargos abusivos, recalcular o valor justo e viabilizar um pagamento que caiba no bolso',
      prova_social: 'ajudamos clientes a reduzirem dívidas de cartão de crédito que haviam multiplicado no rotativo',
      doc_pedir: 'as últimas faturas do cartão e o contrato ou proposta de parcelamento do banco',
      prazo_urgencia: 'os juros do rotativo crescem todo mês, então agir cedo trava o aumento descontrolado da dívida',
      condicao_clara: 'analisamos suas faturas primeiro para mostrar o tamanho real do abuso antes de decidir',
      p1: 'Qual é o banco do cartão e qual era o valor aproximado da dívida antes dos juros dispararem?',
      p2: 'Quanto o banco está cobrando hoje e há quanto tempo você está pagando mínimo ou parcelamento?',
      p3: 'Você já tentou negociar direto com o banco e eles só ofereceram parcelas impossíveis?',
      obj_especifica: 'A lei hoje já impõe limites para o crescimento de dívidas de cartão e permite revisar cobranças desproporcionais.'
    }),

    defTese({
      id: 'bancario_golpe_pix',
      areaId: 'bancario',
      label: 'Fraude e Golpe do Pix',
      leadExample: 'Eduardo Nogueira',
      keywords: 'bancario fraude golpe do pix invasao conta transferencia indevida med estorno',
      nicho: 'recuperação de valores em golpe ou fraude do Pix',
      nicho_plural: 'vítimas de fraude ou golpe do Pix',
      oferta: 'ação contra o banco por falha de segurança em golpe ou fraude do Pix para buscar reembolso e indenização',
      dor_principal: 'sofrer fraude, invasão de conta ou golpe do Pix e o banco se recusar a devolver o dinheiro mesmo com falha de segurança',
      objetivo: 'responsabilizar a instituição financeira pela falha nos mecanismos de proteção e recuperar o prejuízo',
      prova_social: 'conseguimos condenações de bancos para ressarcir clientes vítimas de fraudes bancárias e golpes no Pix',
      doc_pedir: 'boletim de ocorrência, comprovantes do Pix, prints da conversa e protocolo no banco (MED)',
      prazo_urgencia: 'registrar o boletim de ocorrência e acionar o MED no banco o mais rápido possível é fundamental',
      condicao_clara: 'avaliamos os detalhes do golpe primeiro para verificar com honestidade a responsabilidade do banco',
      p1: 'Como aconteceu o golpe ou a fraude no Pix e qual foi o valor transferido?',
      p2: 'Qual banco você usa e você já fez boletim de ocorrência e contestação (MED) no aplicativo?',
      p3: 'A movimentação saiu totalmente do seu padrão normal de conta ou houve invasão do celular?',
      obj_especifica: 'Os bancos respondem quando falham em bloquear operações fora do perfil ou quando permitem abertura de conta laranja sem segurança.'
    }),

    defTese({
      id: 'bancario_consignado_nao_reconhecido',
      areaId: 'bancario',
      label: 'Empréstimo Consignado Não Reconhecido (Fraude)',
      leadExample: 'Sr. José Carlos',
      keywords: 'bancario emprestimo consignado nao reconhecido fraude inss desconto indevido',
      nicho: 'empréstimo consignado não reconhecido',
      nicho_plural: 'vítimas de empréstimo consignado fraudulento',
      oferta: 'ação urgente para cancelar empréstimo consignado que você não contratou, devolver em dobro e indenizar',
      dor_principal: 'descobrir um desconto de empréstimo no benefício do INSS ou salário que você nunca pediu nem assinou',
      objetivo: 'suspender o desconto rapidamente, cancelar o contrato fraudulento e receber devolução em dobro com indenização',
      prova_social: 'cancelamos empréstimos consignados fraudulentos com devolução em dobro e danos morais para segurados',
      doc_pedir: 'extrato de empréstimos (HISCON ou contracheque), extratos bancários e RG/CPF',
      prazo_urgencia: 'quanto mais rápido entrarmos com o pedido, mais cedo conseguimos suspender o desconto na folha',
      condicao_clara: 'conferimos o seu extrato sem custo para confirmar o contrato irregular antes de protocolar',
      p1: 'Qual banco está descontando esse empréstimo e qual o valor mensal que aparece no extrato?',
      p2: 'Há quantos meses começou esse desconto e chegou a cair algum dinheiro na sua conta?',
      p3: 'Você já chegou a reclamar com o banco ou registrar boletim de ocorrência?',
      obj_especifica: 'É obrigação do banco provar que você realmente assinou o contrato. Sem prova válida, o empréstimo é cancelado e gera indenização.'
    }),

    defTese({
      id: 'bancario_rmc',
      areaId: 'bancario',
      label: 'Ação de RMC / RCC (Cartão Consignado)',
      leadExample: 'Dona Maria Helena',
      keywords: 'bancario rmc rcc cartao credito consignado margem inss servidor desconto infinito',
      nicho: 'ação de RMC (cartão de crédito consignado)',
      nicho_plural: 'aposentados e servidores com desconto de RMC',
      oferta: 'cancelamento do desconto interminável de RMC/RCC, devolução em dobro e indenização',
      dor_principal: 'ter um desconto de cartão consignado todo mês no benefício ou holerite sem a dívida nunca acabar',
      objetivo: 'encerrar o desconto abusivo na folha e recuperar em dobro o que foi cobrado indevidamente',
      prova_social: 'cancelamos descontos de RMC contra grandes bancos e recuperamos valores em dobro para aposentados e servidores',
      doc_pedir: 'extrato de consignados (HISCON no Meu INSS) ou contracheque e RG/CPF',
      prazo_urgencia: 'cada mês com a RMC ativa significa mais dinheiro saindo do benefício sem quitar o saldo',
      condicao_clara: 'fazemos primeiro a análise gratuita do seu extrato para confirmar o abuso',
      p1: 'Você é aposentado, pensionista do INSS ou servidor público? Qual banco aparece no desconto de RMC?',
      p2: 'Há mais ou menos quanto tempo esse valor está sendo descontado todo mês?',
      p3: 'Você pediu um empréstimo consignado normal e só depois percebeu que colocaram um cartão?',
      obj_especifica: 'Mesmo tendo recebido o dinheiro na conta, se o banco te vendeu cartão consignado escondido achando que era empréstimo comum, a Justiça revisa e devolve o excesso.'
    }),

    defTese({
      id: 'bancario_busca_apreensao',
      areaId: 'bancario',
      label: 'Defesa em Busca e Apreensão de Veículo',
      leadExample: 'Rodrigo Santana',
      keywords: 'bancario busca e apreensao veiculo carro financiamento atraso mandado oficial',
      nicho: 'defesa em busca e apreensão de veículo',
      nicho_plural: 'motoristas com risco de busca e apreensão',
      oferta: 'defesa urgente contra busca e apreensão de veículo para contestar nulidades e proteger o bem',
      dor_principal: 'correr risco de perder o carro ou a moto para o banco por parcelas em atraso',
      objetivo: 'anular irregularidades do banco, impedir ou reverter a apreensão e negociar em condições justas',
      prova_social: 'defendemos motoristas anulando buscas e apreensões irregulares e recuperando veículos apreendidos',
      doc_pedir: 'contrato do financiamento, notificação ou mandado se houver e documento do veículo',
      prazo_urgencia: 'o prazo judicial nesse caso é muito curto (5 a 15 dias), então agir hoje faz toda diferença',
      condicao_clara: 'consultamos imediatamente se já existe processo no seu nome e explicamos tudo com clareza',
      p1: 'Hoje você está com parcelas em atraso, já recebeu notificação ou o veículo já foi apreendido?',
      p2: 'Qual é o banco financiador, quantas parcelas atrasaram e quantas você já pagou?',
      p3: 'Você usa o veículo para trabalhar ou para a rotina da sua família?',
      obj_especifica: 'Os bancos cometem erros frequentes na notificação prévia e nos juros, o que permite contestar a apreensão e abrir espaço para acordo justo.'
    }),

    defTese({
      id: 'bancario_negativacao_indevida',
      areaId: 'bancario',
      label: 'Negativação Indevida (SPC / Serasa)',
      leadExample: 'Camila Andrade',
      keywords: 'bancario negativacao indevida nome sujo spc serasa danos morais limpar nome',
      nicho: 'negativação indevida no SPC ou Serasa',
      nicho_plural: 'consumidores negativados indevidamente',
      oferta: 'ação com pedido de liminar para limpar o nome rapidamente e buscar indenização por danos morais',
      dor_principal: 'ter o nome sujo por uma dívida já paga, cancelada ou que nunca existiu, travando seu crédito',
      objetivo: 'retirar o nome do SPC/Serasa com rapidez e receber a indenização justa pelo transtorno',
      prova_social: 'conseguimos liminares rápidas para limpar nomes e indenizações contra bancos e empresas',
      doc_pedir: 'print da consulta no Serasa ou SPC, comprovante de pagamento se houver e RG/CPF',
      prazo_urgencia: 'com o print da restrição em mãos, já conseguimos analisar e pedir a liminar rapidamente',
      condicao_clara: 'analisamos seus prints sem custo e verificamos se há direito à indenização',
      p1: 'Qual banco ou empresa colocou seu nome no SPC/Serasa e por que essa cobrança é indevida?',
      p2: 'Além dessa cobrança, existe alguma outra restrição verdadeira no seu CPF hoje?',
      p3: 'Você já tentou resolver direto com a empresa e eles não tiraram o seu nome?',
      obj_especifica: 'Pedimos uma liminar de urgência justamente para o juiz ordenar a retirada do seu nome rapidamente enquanto a indenização tramita.'
    }),

    defTese({
      id: 'bancario_venda_casada',
      areaId: 'bancario',
      label: 'Venda Casada Bancária (Seguro Prestamista)',
      leadExample: 'Paulo Sérgio',
      keywords: 'bancario venda casada seguro prestamista titulo capitalizacao tarifa embutida',
      nicho: 'venda casada bancária (seguro prestamista)',
      nicho_plural: 'clientes cobrados por seguro ou venda casada',
      oferta: 'ação para cancelar seguros e produtos embutidos sem autorização no empréstimo e receber em dobro',
      dor_principal: 'fazer um empréstimo ou financiamento e o banco embutir seguro prestamista ou título sem sua escolha livre',
      objetivo: 'cancelar a cobrança ilegal e recuperar em dobro o valor pago junto com indenização',
      prova_social: 'recuperamos em dobro valores de seguros prestamistas e vendas casadas embutidos em contratos bancários',
      doc_pedir: 'o contrato do empréstimo ou financiamento mostrando o seguro ou produto embutido',
      prazo_urgencia: 'rever o contrato dentro do prazo legal permite recuperar em dobro o que foi cobrado indevidamente',
      condicao_clara: 'analisamos o seu contrato sem custo para confirmar se houve venda casada',
      p1: 'Em qual banco você fechou o empréstimo ou financiamento e qual produto embutiram (seguro, capitalização)?',
      p2: 'Qual o valor cobrado por esse seguro ou serviço e quando você assinou o contrato?',
      p3: 'O gerente disse que era obrigatório contratar isso para liberar o crédito?',
      obj_especifica: 'O STJ já proíbe bancos de obrigarem o cliente a contratar seguro da própria instituição. Se não houve escolha livre, cabe devolução.'
    }),

    defTese({
      id: 'bancario_superendividamento',
      areaId: 'bancario',
      label: 'Superendividamento (Lei 14.181/21)',
      leadExample: 'Cláudia Mendes',
      keywords: 'bancario superendividamento lei 14181 repactuacao dividas minimo existencial pf',
      nicho: 'ação de superendividamento',
      nicho_plural: 'consumidores superendividados',
      oferta: 'repactuação global das dívidas pela Lei do Superendividamento em plano único que preserva seu sustento',
      dor_principal: 'acumular parcelas de bancos e cartões que consomem toda a renda e não deixam dinheiro para o básico da casa',
      objetivo: 'reunir os credores na Justiça em um plano de pagamento de até 5 anos que respeite sua renda',
      prova_social: 'ajudamos famílias superendividadas a reorganizarem todas as dívidas preservando o sustento básico',
      doc_pedir: 'comprovante de renda, lista das dívidas bancárias e comprovantes das despesas essenciais da casa',
      prazo_urgencia: 'pegar novos empréstimos para pagar dívidas antigas só piora a bola de neve, então agir logo traz alívio',
      condicao_clara: 'estruturamos o atendimento com clareza e sem criar mais um peso no seu orçamento',
      p1: 'Hoje aproximadamente quanto da sua renda mensal está comprometida com parcelas de bancos e cartões?',
      p2: 'Quais tipos de dívidas mais pesam hoje (empréstimos pessoais, cartões, cheque especial)?',
      p3: 'Esses descontos já estão afetando contas essenciais como alimentação, moradia ou saúde?',
      obj_especifica: 'A Lei do Superendividamento existe justamente para proteger quem quer pagar de boa-fé, mas precisa preservar o sustento da família.'
    }),

    defTese({
      id: 'bancario_superendividamento_servidores',
      areaId: 'bancario',
      label: 'Superendividamento para Servidores Públicos',
      leadExample: 'Prof. Marcelo Tavares',
      keywords: 'bancario superendividamento servidores publicos consignado contracheque margem',
      nicho: 'superendividamento para servidores públicos',
      nicho_plural: 'servidores públicos superendividados',
      oferta: 'repactuação judicial de dívidas e limitação de descontos no contracheque pela Lei do Superendividamento',
      dor_principal: 'ver o contracheque quase zerado por consignados e empréstimos que comprometem o sustento da família',
      objetivo: 'limitar os descontos sufocantes e criar um plano judicial justo de pagamento preservando o mínimo existencial',
      prova_social: 'ajudamos servidores municipais, estaduais e federais a recuperarem fôlego no contracheque dentro da lei',
      doc_pedir: 'os últimos 3 contracheques, lista dos bancos e despesas básicas da família',
      prazo_urgencia: 'parar de renovar consignados e agir logo interrompe o sangramento mensal no seu salário',
      condicao_clara: 'conversa 100% sigilosa e proposta transparente adequada à sua realidade atual',
      p1: 'Você é servidor municipal, estadual ou federal e quanto do contracheque está indo para empréstimos hoje?',
      p2: 'Os descontos acontecem só na folha ou também estão levando o dinheiro direto da conta corrente?',
      p3: 'Esse comprometimento já está apertando despesas essenciais da sua casa?',
      obj_especifica: 'Usar a Lei do Superendividamento é um direito federal do consumidor e não traz nenhum prejuízo funcional ao seu cargo público.'
    }),

    defTese({
      id: 'bancario_tarifas',
      areaId: 'bancario',
      label: 'Cobrança Indevida de Tarifas Bancárias',
      leadExample: 'Valdir Oliveira',
      keywords: 'bancario tarifas bancarias cesta servicos cessao cobranca indevida conta corrente',
      nicho: 'cobrança indevida de tarifas bancárias',
      nicho_plural: 'correntistas cobrados por tarifas indevidas',
      oferta: 'cancelamento de tarifas e cestas cobradas sem autorização com devolução em dobro dos valores pagos',
      dor_principal: 'sofrer descontos mensais de pacotes ou tarifas bancárias que você nunca autorizou',
      objetivo: 'encerrar os descontos indevidos na conta e receber de volta em dobro o que foi cobrado',
      prova_social: 'cancelamos tarifas bancárias abusivas e recuperamos valores em dobro para correntistas',
      doc_pedir: 'extratos bancários mostrando os descontos das tarifas e RG/CPF',
      prazo_urgencia: 'quanto antes revisarmos o extrato, mais rápido travamos o desconto mensal e pedimos a restituição',
      condicao_clara: 'olhamos o seu extrato sem custo para confirmar se a cobrança é irregular',
      p1: 'Qual é o banco e qual tarifa ou cesta de serviços aparece descontada todo mês na sua conta?',
      p2: 'Há mais ou menos quanto tempo esses descontos acontecem e qual o valor mensal?',
      p3: 'Você chegou a autorizar esse pacote ou tentou cancelar e continuaram cobrando?',
      obj_especifica: 'Somando vários anos de cobrança em dobro e corrigidos, o valor costuma surpreender, além de acabar com o desconto todo mês.'
    }),

    // =========================================================================
    // 4. DIREITO PREVIDENCIÁRIO (B2C - 12 TESES PURAS)
    // =========================================================================
    defTese({
      id: 'prev_bpc_autismo_tdah',
      areaId: 'previdenciario',
      label: 'BPC / LOAS para Autismo (TEA) e TDAH',
      leadExample: 'Mariana Souza',
      keywords: 'previdenciario bpc loas autismo tea tdah crianca deficiencia inss salario minimo',
      nicho: 'BPC/LOAS para autismo ou TDAH',
      nicho_plural: 'famílias buscando BPC/LOAS para TEA ou TDAH',
      oferta: 'encaminhamento completo do BPC/LOAS de um salário mínimo mensal para pessoas com autismo ou TDAH',
      dor_principal: 'arcar sozinho com terapias e cuidados sem o benefício ou ter o pedido negado pelo INSS',
      objetivo: 'garantir um salário mínimo por mês no INSS para apoiar o tratamento e a família',
      prova_social: 'ajudamos dezenas de famílias de crianças com autismo e TDAH a conquistarem o BPC/LOAS',
      doc_pedir: 'laudo médico com CID, comprovante do CadÚnico e documentos da família',
      prazo_urgencia: 'quanto antes protocolar corretamente, mais cedo começa a valer a data do benefício',
      condicao_clara: 'fazemos a análise inicial gratuita e explicamos tudo com calma antes de qualquer passo',
      p1: 'O benefício é para seu filho ou outro familiar, e vocês já têm o laudo médico com o diagnóstico?',
      p2: 'Vocês já têm inscrição atualizada no CadÚnico e quantas pessoas moram na casa?',
      p3: 'Já chegaram a pedir no INSS antes ou seria o primeiro pedido?',
      obj_especifica: 'Mesmo quando a renda passa um pouco da conta seca do INSS, na Justiça dá para descontar gastos com saúde, terapias e remédios.'
    }),

    defTese({
      id: 'prev_bpc_idoso',
      areaId: 'previdenciario',
      label: 'BPC / LOAS para Idoso (65+ anos)',
      leadExample: 'Sr. Antônio Carlos',
      keywords: 'previdenciario bpc loas idoso 65 anos assistencial inss salario minimo',
      nicho: 'BPC/LOAS para idoso acima de 65 anos',
      nicho_plural: 'idosos buscando BPC/LOAS',
      oferta: 'assessoria para conquistar o BPC/LOAS de um salário mínimo mensal sem precisar ter contribuído ao INSS',
      dor_principal: 'chegar aos 65 anos sem renda própria ou enfrentar negativa burocrática no INSS',
      objetivo: 'garantir um salário mínimo todo mês com segurança para o idoso',
      prova_social: 'ajudamos idosos a destravarem o BPC/LOAS no INSS e na Justiça mesmo após negativas',
      doc_pedir: 'RG e CPF de quem mora na casa e o comprovante do CadÚnico',
      prazo_urgencia: 'cada mês sem dar entrada corretamente é um salário mínimo que o idoso deixa de receber',
      condicao_clara: 'atendimento simples, sem burocracia e com análise inicial gratuita',
      p1: 'O benefício é para você mesmo ou para um familiar, e a pessoa já tem 65 anos ou mais?',
      p2: 'Quantas pessoas moram na casa e o cadastro no CadÚnico já está atualizado?',
      p3: 'Vocês já chegaram a tentar pedir no INSS ou ainda vão fazer o primeiro pedido?',
      obj_especifica: 'Para o BPC/LOAS Idoso não precisa nunca ter contribuído para o INSS. Basta ter 65 anos ou mais e preencher o critério de renda.'
    }),

    defTese({
      id: 'prev_aposentadoria',
      areaId: 'previdenciario',
      label: 'Aposentadoria (Idade e Regras de Transição)',
      leadExample: 'José Roberto',
      keywords: 'previdenciario aposentadoria idade tempo contribuicao inss reforma transicao pontos',
      nicho: 'aposentadoria no INSS',
      nicho_plural: 'segurados próximos da aposentadoria',
      oferta: 'análise das regras de aposentadoria e encaminhamento seguro para conquistar o melhor valor',
      dor_principal: 'dar entrada sozinho no INSS e ter o pedido negado ou receber um valor menor do que teria direito',
      objetivo: 'garantir a aposentadoria na regra mais vantajosa e sem erros no cálculo',
      prova_social: 'ajudamos segurados a encontrarem tempo esquecido no CNIS e conquistarem aposentadorias melhores',
      doc_pedir: 'extrato do CNIS no Meu INSS, carteiras de trabalho e RG/CPF',
      prazo_urgencia: 'as regras de transição mudam todo ano, então conferir seu tempo agora evita perder dinheiro',
      condicao_clara: 'primeiro conferimos seu histórico no INSS para mostrar exatamente qual o melhor caminho',
      p1: 'Qual a sua idade hoje e aproximadamente quantos anos de contribuição ao INSS você soma?',
      p2: 'Você já chegou a fazer algum pedido no Meu INSS ou ainda vai dar entrada?',
      p3: 'Teve algum período sem registro ou de trabalho especial que não aparece direito no sistema?',
      obj_especifica: 'O simulador do Meu INSS costuma ignorar períodos antigos e pendências, fazendo muita gente receber menos para o resto da vida.'
    }),

    defTese({
      id: 'prev_aposentadoria_rural',
      areaId: 'previdenciario',
      label: 'Aposentadoria Rural',
      leadExample: 'Dona Francisca',
      keywords: 'previdenciario aposentadoria rural roca campo agricultura lavrador 55 60 anos',
      nicho: 'aposentadoria rural',
      nicho_plural: 'trabalhadores rurais',
      oferta: 'organização das provas rurais e pedido completo de aposentadoria rural (55 anos mulher e 60 homem)',
      dor_principal: 'trabalhar a vida toda na roça e ter o benefício negado pelo INSS por falta de organização dos documentos',
      objetivo: 'garantir a aposentadoria rural 5 anos mais cedo, mesmo sem ter pago carnê em economia familiar',
      prova_social: 'conquistamos aposentadorias rurais para trabalhadores do campo que tinham tido o pedido negado',
      doc_pedir: 'RG/CPF e documentos que mostrem o tempo na roça (notas de produtor, sindicato, certidões antigas)',
      prazo_urgencia: 'quem já completou a idade e 15 anos de atividade rural já pode dar entrada para não perder meses',
      condicao_clara: 'avaliamos os documentos rurais sem custo e explicamos tudo de forma simples',
      p1: 'Esse pedido é para você ou para um familiar, e qual a idade hoje?',
      p2: 'O trabalho sempre foi na roça em família ou também teve carteira assinada na cidade?',
      p3: 'Vocês já tentaram pedir no INSS antes ou ainda precisam ver quais papéis servem?',
      obj_especifica: 'Mesmo com poucos papéis no seu nome, certidões antigas, documento dos pais e declaração do sindicato ajudam muito a provar o tempo rural.'
    }),

    defTese({
      id: 'prev_aposentadoria_esp_industria',
      areaId: 'previdenciario',
      label: 'Aposentadoria Especial (Indústria)',
      leadExample: 'Marcos Vinícius',
      keywords: 'previdenciario aposentadoria especial industria ruido calor quimico ppp ltcat',
      nicho: 'aposentadoria especial na indústria',
      nicho_plural: 'trabalhadores industriais',
      oferta: 'revisão de PPP/LTCAT e encaminhamento de aposentadoria especial para trabalhadores expostos a agentes nocivos',
      dor_principal: 'trabalhar décadas com ruído, calor ou químicos e o INSS recusar o tempo especial por erros no PPP',
      objetivo: 'reconhecer todo o tempo especial para se aposentar mais cedo e com valor melhor',
      prova_social: 'reconhecemos tempo especial de trabalhadores da indústria mesmo quando o INSS havia negado',
      doc_pedir: 'carteiras de trabalho, extrato CNIS e os PPPs das empresas',
      prazo_urgencia: 'conferir e corrigir o PPP enquanto a empresa está ativa evita dor de cabeça lá na frente',
      condicao_clara: 'fazemos primeiro a análise técnica do seu PPP e do seu tempo no INSS',
      p1: 'Qual a sua idade hoje e em qual função na indústria você trabalhou exposto a ruído, calor ou químicos?',
      p2: 'Ao todo, quantos anos você trabalhou nesse ambiente e já tem os PPPs das empresas?',
      p3: 'O INSS já chegou a negar algum período especial seu?',
      obj_especifica: 'No caso de ruído acima do limite legal, o STF já decidiu que o uso de protetor auricular não retira o direito à aposentadoria especial.'
    }),

    defTese({
      id: 'prev_aposentadoria_esp_caminhoneiros',
      areaId: 'previdenciario',
      label: 'Aposentadoria Especial para Caminhoneiros',
      leadExample: 'Sérgio Rodrigues',
      keywords: 'previdenciario aposentadoria especial caminhoneiros motorista caminhao 25 anos estrada',
      nicho: 'aposentadoria especial para caminhoneiro',
      nicho_plural: 'motoristas de caminhão',
      oferta: 'reconhecimento dos 25 anos de estrada para aposentadoria especial de caminhoneiro CLT ou autônomo',
      dor_principal: 'rodar décadas na estrada enfrentando vibração e carga pesada e o INSS não reconhecer o tempo especial',
      objetivo: 'comprovar o tempo especial de caminhoneiro e garantir a aposentadoria mais cedo',
      prova_social: 'ajudamos caminhoneiros registrados e autônomos a comprovarem o tempo especial no INSS',
      doc_pedir: 'CNH, extrato CNIS, PPPs se registrado ou notas e recibos de frete se autônomo',
      prazo_urgencia: 'reunir documentos antigos de transportadoras fica mais difícil com o tempo',
      condicao_clara: 'resolvemos tudo pelo WhatsApp para facilitar sua rotina na estrada',
      p1: 'Qual a sua idade hoje e há quantos anos você dirige caminhão (CLT ou autônomo)?',
      p2: 'Você mantinha as contribuições do INSS em dia durante esses anos na estrada?',
      p3: 'Já chegou a pedir a aposentadoria no INSS e eles cortaram o tempo especial?',
      obj_especifica: 'Mesmo caminhoneiro autônomo consegue comprovar a atividade especial usando CNH, notas de frete, recibos e laudo técnico.'
    }),

    defTese({
      id: 'prev_auxilio_doenca',
      areaId: 'previdenciario',
      label: 'Auxílio-Doença (Incapacidade Temporária)',
      leadExample: 'Cláudio Ferreira',
      keywords: 'previdenciario auxilio doenca incapacidade temporaria pericia inss negado afastamento',
      nicho: 'auxílio-doença no INSS',
      nicho_plural: 'segurados afastados por doença',
      oferta: 'recurso e ação para conceder ou restabelecer o auxílio-doença após negativa ou alta indevida do INSS',
      dor_principal: 'estar sem condições de trabalhar por problema de saúde e ver o INSS negar ou cortar o benefício na perícia',
      objetivo: 'garantir a volta do benefício com perícia judicial justa e receber os valores atrasados',
      prova_social: 'revertemos perícias injustas do INSS garantindo o benefício e os atrasados para segurados afastados',
      doc_pedir: 'laudos e atestados recentes com CID, exames e a carta de negativa do INSS',
      prazo_urgencia: 'agir logo após a negativa evita perder a qualidade de segurado e garante os atrasados',
      condicao_clara: 'análise inicial gratuita dos seus laudos e condições pensadas para quem está afastado',
      p1: 'Qual problema de saúde está te impedindo de trabalhar hoje e há quanto tempo você está afastado?',
      p2: 'Você já passou por perícia no INSS e foi negado ou ainda vai fazer o primeiro pedido?',
      p3: 'Você já está com laudo médico recente indicando o CID e o tempo de afastamento?',
      obj_especifica: 'Na Justiça você passa por um médico perito imparcial nomeado pelo juiz, que analisa seus exames com calma e pode liberar os atrasados.'
    }),

    defTese({
      id: 'prev_auxilio_acidente',
      areaId: 'previdenciario',
      label: 'Auxílio-Acidente (Sequela Permanente)',
      leadExample: 'Marcos Antônio',
      keywords: 'previdenciario auxilio acidente sequela reducao capacidade indenizatorio inss',
      nicho: 'auxílio-acidente no INSS',
      nicho_plural: 'trabalhadores com sequela de acidente',
      oferta: 'pedido judicial de auxílio-acidente mensal pago mesmo continuando a trabalhar até a aposentadoria',
      dor_principal: 'ter sofrido um acidente com sequela permanente que reduz sua capacidade e não receber a indenização mensal do INSS',
      objetivo: 'conquistar o benefício mensal vitalício até a aposentadoria junto com os atrasados dos últimos 5 anos',
      prova_social: 'garantimos auxílio-acidente mensal e atrasados para trabalhadores que ficaram com sequela após acidente',
      doc_pedir: 'exames, laudos médicos da lesão, prontuário do acidente e carteira de trabalho',
      prazo_urgencia: 'mesmo que o acidente tenha sido há anos, cada mês sem pedir deixa dinheiro de retroativo para trás',
      condicao_clara: 'avaliamos seus exames sem custo e explicamos tudo com transparência',
      p1: 'Quando aconteceu o acidente (no trabalho ou fora dele) e qual sequela ficou?',
      p2: 'Na época do acidente você estava trabalhando de carteira assinada ou contribuindo ao INSS?',
      p3: 'Você sabia que pode receber o auxílio-acidente todo mês mesmo trabalhando normalmente hoje?',
      obj_especifica: 'O auxílio-acidente não impede você de trabalhar de carteira assinada. Ele soma ao seu salário todo mês como indenização pela sequela.'
    }),

    defTese({
      id: 'prev_salario_maternidade',
      areaId: 'previdenciario',
      label: 'Salário-Maternidade',
      leadExample: 'Juliana Oliveira',
      keywords: 'previdenciario salario maternidade auxilio bebe gestante mae desempregada mei inss',
      nicho: 'salário-maternidade pelo INSS',
      nicho_plural: 'mães seguradas do INSS',
      oferta: 'verificação de direito e pedido do salário-maternidade de 120 dias pelo INSS',
      dor_principal: 'estar cuidando do bebê sem receber o salário-maternidade ou ter tido o pedido negado pelo INSS',
      objetivo: 'receber os 4 meses de salário-maternidade no INSS de forma rápida e sem complicação',
      prova_social: 'ajudamos mães desempregadas, MEIs e trabalhadoras a receberem o salário-maternidade pelo INSS',
      doc_pedir: 'certidão de nascimento do bebê, carteira de trabalho e extrato CNIS',
      prazo_urgencia: 'dá para pedir até 5 anos após o parto, mas conferir hoje já adianta o valor na sua conta',
      condicao_clara: 'verificamos seu direito sem custo direto pelo WhatsApp',
      p1: 'Seu bebê já nasceu ou você está gestante? Se já nasceu, qual a data de nascimento?',
      p2: 'Antes do parto você trabalhava registrada, pagava MEI ou tinha saído do emprego recentemente?',
      p3: 'Você já chegou a fazer o pedido no Meu INSS ou ainda não tentou?',
      obj_especifica: 'Mesmo quem saiu do emprego antes de engravidar pode ter direito pelo período de graça do INSS. Vale muito a pena conferirmos seu extrato.'
    }),

    defTese({
      id: 'prev_salario_maternidade_pescadoras',
      areaId: 'previdenciario',
      label: 'Salário-Maternidade para Pescadoras Artesanais',
      leadExample: 'Raimunda Nonata',
      keywords: 'previdenciario salario maternidade pescadora artesanal pesca rgp colonia inss',
      nicho: 'salário-maternidade para pescadora artesanal',
      nicho_plural: 'pescadoras artesanais',
      oferta: 'encaminhamento completo do salário-maternidade de 120 dias para pescadoras artesanais',
      dor_principal: 'ter o salário-maternidade negado pelo INSS por burocracia no registro da pesca',
      objetivo: 'receber os 120 dias de benefício para cuidar do bebê com mais tranquilidade',
      prova_social: 'garantimos o salário-maternidade para pescadoras artesanais mesmo após negativas do INSS',
      doc_pedir: 'RG/CPF, certidão de nascimento do bebê e comprovantes da pesca ou colônia',
      prazo_urgencia: 'se o bebê nasceu nos últimos 5 anos e você não recebeu, ainda dá tempo de buscar esse valor',
      condicao_clara: 'fazemos a análise sem custo e resolvemos tudo pelo WhatsApp',
      p1: 'Seu bebê já nasceu ou você está gestante agora?',
      p2: 'Você tem registro de pescadora artesanal (RGP) ou ligação com colônia de pescadores?',
      p3: 'Já chegou a pedir no INSS antes ou seria a primeira vez?',
      obj_especifica: 'Mesmo se o registro na colônia estiver incompleto, existem outras provas da pesca artesanal aceitas pelo INSS e pela Justiça.'
    }),

    defTese({
      id: 'prev_planejamento',
      areaId: 'previdenciario',
      label: 'Planejamento Previdenciário',
      leadExample: 'Ricardo Nogueira',
      keywords: 'previdenciario planejamento simulacao aposentadoria cnis contribuicao valor',
      nicho: 'planejamento previdenciário',
      nicho_plural: 'segurados planejando a aposentadoria',
      oferta: 'estudo completo de planejamento previdenciário com auditoria do CNIS e simulações de cenários',
      dor_principal: 'pagar INSS sem cálculo e descobrir tarde demais que jogou dinheiro fora ou vai receber menos',
      objetivo: 'descobrir a data certa e a contribuição ideal para conquistar a maior aposentadoria possível',
      prova_social: 'clientes aumentaram o valor da futura aposentadoria e economizaram em contribuições desnecessárias',
      doc_pedir: 'extrato CNIS completo do Meu INSS e carteiras de trabalho',
      prazo_urgencia: 'cada mês contribuindo sem estratégia pode significar dinheiro perdido no INSS',
      condicao_clara: 'explicamos exatamente o que entra no estudo e o valor fechado antes de iniciar',
      p1: 'Qual a sua idade hoje e como você contribui para o INSS (CLT, autônomo, empresário ou servidor)?',
      p2: 'Em quantos anos você pretende se aposentar e qual sua principal dúvida hoje?',
      p3: 'Você já chegou a conferir o seu extrato CNIS para ver se há períodos faltando?',
      obj_especifica: 'O melhor momento para planejar é justamente alguns anos antes, quando ainda dá tempo de corrigir falhas e ajustar as contribuições.'
    }),

    defTese({
      id: 'prev_revisao_vida_toda',
      areaId: 'previdenciario',
      label: 'Revisão de Benefício / Vida Toda',
      leadExample: 'Sr. Paulo Henrique',
      keywords: 'previdenciario revisao vida toda calculo beneficio aposentadoria 1994 erro inss',
      nicho: 'revisão de benefício do INSS',
      nicho_plural: 'aposentados buscando revisão do benefício',
      oferta: 'auditoria da carta de concessão e cálculo prévio para verificar direito a revisão do benefício',
      dor_principal: 'ter contribuído com bons salários ao longo da vida e receber uma aposentadoria abaixo do esperado',
      objetivo: 'verificar com cálculo exato se existe erro do INSS ou tese válida para aumentar o benefício',
      prova_social: 'realizamos auditorias previdenciárias rigorosas que identificam erros reais de cálculo no benefício',
      doc_pedir: 'carta de concessão, extrato CNIS e comprovantes de salários antigos',
      prazo_urgencia: 'existe o prazo legal de 10 anos desde o primeiro pagamento do benefício para pedir revisão',
      condicao_clara: 'só recomendamos avançar se o cálculo matemático confirmar vantagem real e segurança jurídica',
      p1: 'Em qual ano você começou a receber a sua aposentadoria no INSS?',
      p2: 'Você teve salários mais altos antes de julho de 1994 ou desconfia de algum período que ficou fora?',
      p3: 'Você consegue acessar a sua carta de concessão no Meu INSS para conferirmos?',
      obj_especifica: 'Como houve decisões recentes no STF sobre a Vida Toda, fazemos uma auditoria completa na carta de concessão para checar também erros de cálculo do INSS.'
    }),

    // =========================================================================
    // 5. DIREITO IMOBILIÁRIO (B2C - 4 TESES PURAS)
    // =========================================================================
    defTese({
      id: 'imob_distrato',
      areaId: 'imobiliario',
      label: 'Distrato Imobiliário',
      leadExample: 'Felipe Augusto',
      keywords: 'imobiliario distrato rescisao contrato imovel construtora devolucao valores loteamento',
      nicho: 'distrato imobiliário',
      nicho_plural: 'compradores em distrato imobiliário',
      oferta: 'assessoria e ação de distrato imobiliário para recuperar os valores pagos e anular retenções abusivas',
      dor_principal: 'precisar cancelar a compra do imóvel e a construtora querer ficar com quase tudo o que você pagou',
      objetivo: 'rescindir o contrato com segurança e receber de volta o maior percentual possível corrigido',
      prova_social: 'recuperamos valores retidos indevidamente por construtoras e loteadoras em distratos',
      doc_pedir: 'contrato de compra e venda e extrato das parcelas já pagas',
      prazo_urgencia: 'não assine o termo de distrato pronto da construtora antes de revisar, para não abrir mão do seu dinheiro',
      condicao_clara: 'analisamos o seu contrato e calculamos o valor a recuperar antes de você decidir',
      p1: 'Qual é a construtora ou loteadora e em qual ano você assinou o contrato?',
      p2: 'Aproximadamente quanto você já pagou até agora no imóvel?',
      p3: 'A construtora já te mandou alguma proposta de devolução com desconto muito alto?',
      obj_especifica: 'Cláusulas de perda total são abusivas pela Justiça. Revisar o contrato antes evita aceitar uma devolução muito menor do que a devida.'
    }),

    defTese({
      id: 'imob_atraso_obra',
      areaId: 'imobiliario',
      label: 'Atraso na Entrega de Obra',
      leadExample: 'Daniela Ferreira',
      keywords: 'imobiliario atraso entrega obra construtora chaves aluguel indenizacao',
      nicho: 'atraso na entrega de obra',
      nicho_plural: 'compradores prejudicados por atraso de obra',
      oferta: 'ação por atraso de obra para cobrar indenização, aluguéis do período e congelamento de saldo',
      dor_principal: 'pagar em dia pelo imóvel na planta e ver a construtora atrasar meses além do prazo de entrega',
      objetivo: 'receber compensação financeira pelo atraso ou cancelar o contrato com devolução integral',
      prova_social: 'garantimos indenizações e reembolso de aluguéis para compradores prejudicados por atrasos de obra',
      doc_pedir: 'contrato de compra e venda, quadro-resumo com a data prevista e extratos pagos',
      prazo_urgencia: 'assim que passa o prazo de tolerância de 180 dias, seus direitos de cobrança já estão valendo',
      condicao_clara: 'conferimos a data de entrega e a tolerância do seu contrato sem compromisso',
      p1: 'Qual era a data prevista de entrega das chaves no contrato e há quantos meses está atrasada?',
      p2: 'Você pretende ficar com o imóvel e cobrar a indenização ou prefere cancelar a compra?',
      p3: 'Você está pagando aluguel ou taxa de evolução de obra por causa desse atraso?',
      obj_especifica: 'Passado o prazo de tolerância de 180 dias, o atraso gera responsabilidade da construtora por lucros cessantes e danos.'
    }),

    defTese({
      id: 'imob_usucapiao',
      areaId: 'imobiliario',
      label: 'Usucapião de Imóvel',
      leadExample: 'Sr. Geraldo Magela',
      keywords: 'imobiliario usucapiao escritura matricula posse imovel urbano rural cartorio',
      nicho: 'usucapião de imóvel',
      nicho_plural: 'possuidores buscando escritura por usucapião',
      oferta: 'processo de usucapião em cartório ou judicial para colocar a escritura definitiva no seu nome',
      dor_principal: 'morar ou cuidar de um imóvel há anos sem escritura, sem segurança e sem poder financiar ou vender bem',
      objetivo: 'conquistar a matrícula definitiva do imóvel no seu nome e valorizar o patrimônio',
      prova_social: 'regularizamos imóveis urbanos e rurais por usucapião em cartório e na Justiça',
      doc_pedir: 'contas antigas de água, luz ou IPTU e contratos ou recibos de posse',
      prazo_urgencia: 'imóvel sem escritura desvaloriza na venda e fica vulnerável a disputas ou dívidas antigas',
      condicao_clara: 'mapeamos a modalidade mais rápida (5, 10 ou 15 anos) e todos os custos antes de começar',
      p1: 'O imóvel é urbano ou rural e há quantos anos você ou sua família está na posse dele?',
      p2: 'A posse é totalmente pacífica ou existe alguma briga com antigos donos ou herdeiros?',
      p3: 'Você guarda contas antigas de água, luz, IPTU ou contrato de gaveta?',
      obj_especifica: 'Hoje, quando a documentação está organizada e não há disputa, muitos casos podem ser feitos direto em cartório, muito mais rápido.'
    }),

    defTese({
      id: 'imob_regularizacao',
      areaId: 'imobiliario',
      label: 'Regularização de Imóveis',
      leadExample: 'Patrícia Campos',
      keywords: 'imobiliario regularizacao imoveis escritura averbacao matricula cartorio contrato gaveta',
      nicho: 'regularização de imóvel',
      nicho_plural: 'proprietários de imóveis irregulares',
      oferta: 'regularização documental completa do imóvel no cartório e na prefeitura para dar segurança e valorização',
      dor_principal: 'ter um imóvel com contrato de gaveta ou pendência de cartório que trava venda e financiamento',
      objetivo: 'colocar a escritura e a matrícula em dia para valorizar o imóvel e proteger sua família',
      prova_social: 'regularizamos escrituras e matrículas destravando vendas financiadas com segurança jurídica',
      doc_pedir: 'contrato de compra e venda, matrícula se tiver e carnê de IPTU',
      prazo_urgencia: 'deixar a documentação parada trava negócios e costuma encarecer a regularização depois',
      condicao_clara: 'fazemos primeiro o diagnóstico documental para mostrar o caminho mais simples e econômico',
      p1: 'Qual é a situação do imóvel hoje: só tem contrato de gaveta, falta averbar construção ou há pendência na matrícula?',
      p2: 'Em qual cidade fica o imóvel e ele é urbano ou rural?',
      p3: 'Você quer regularizar para vender agora ou para garantir a segurança da família?',
      obj_especifica: 'O advogado imobiliário analisa toda a cadeia de documentos para evitar que você gaste duas vezes no caminho errado no cartório.'
    }),

    // =========================================================================
    // 6. DIREITO À SAÚDE (B2C - 3 TESES PURAS)
    // =========================================================================
    defTese({
      id: 'saude_medicamento_alto_custo',
      areaId: 'saude',
      label: 'Negativa de Medicamento de Alto Custo',
      leadExample: 'Renata Vasconcelos',
      keywords: 'saude negativa medicamento alto custo plano de saude sus liminar receita',
      nicho: 'negativa de medicamento de alto custo',
      nicho_plural: 'pacientes com negativa de medicamento',
      oferta: 'pedido de liminar de urgência para obrigar o plano de saúde ou o SUS a fornecer o medicamento prescrito',
      dor_principal: 'ter um remédio essencial negado pelo plano ou pelo SUS mesmo com prescrição médica',
      objetivo: 'conseguir a liberação rápida do medicamento por liminar judicial',
      prova_social: 'obtivemos liminares rápidas garantindo medicamentos de alto custo contra planos de saúde e o SUS',
      doc_pedir: 'receita médica, relatório detalhado do médico, negativa ou protocolo e carteirinha',
      prazo_urgencia: 'em saúde cada dia conta, então com o laudo médico já conseguimos protocolar a liminar com prioridade',
      condicao_clara: 'analisamos o seu relatório médico com prioridade e explicamos tudo com transparência',
      p1: 'Qual é o medicamento prescrito e a negativa veio de um plano de saúde ou do SUS?',
      p2: 'Você já tem a receita e o relatório do médico explicando a urgência do tratamento?',
      p3: 'Já conseguiu a negativa por escrito ou número de protocolo?',
      obj_especifica: 'Os tribunais entendem que quem define o tratamento adequado é o médico que acompanha o paciente, mesmo fora do rol da ANS.'
    }),

    defTese({
      id: 'saude_reparadora_bariatrica',
      areaId: 'saude',
      label: 'Negativa de Cirurgia Reparadora Pós-Bariátrica',
      leadExample: 'Vanessa Cristina',
      keywords: 'saude negativa cirurgia reparadora bariatrica excesso pele plano de saude estetica',
      nicho: 'cirurgia reparadora pós-bariátrica',
      nicho_plural: 'pacientes pós-bariátricos',
      oferta: 'ação com liminar para obrigar o plano de saúde a cobrir as cirurgias reparadoras pós-bariátrica',
      dor_principal: 'sofrer com excesso de pele e assaduras após a bariátrica e o plano negar alegando ser estética',
      objetivo: 'conseguir a autorização judicial para realizar as cirurgias reparadoras pelo plano de saúde',
      prova_social: 'conquistamos decisões obrigando planos de saúde a custearem cirurgias reparadoras pós-bariátrica',
      doc_pedir: 'laudo do médico detalhando o excesso de pele e complicações, pedido cirúrgico e negativa do plano',
      prazo_urgencia: 'com o pedido médico e a negativa em mãos, já podemos buscar a autorização judicial rapidamente',
      condicao_clara: 'revisamos o seu laudo médico primeiro para confirmar todos os pontos necessários da ação',
      p1: 'Há quanto tempo você fez a bariátrica e quais cirurgias reparadoras o médico indicou?',
      p2: 'Qual é o seu plano de saúde e você já recebeu a negativa por escrito?',
      p3: 'Esse excesso de pele causa assaduras, dermatites ou dores no dia a dia?',
      obj_especifica: 'O STJ já firmou que cirurgia reparadora pós-bariátrica não é estética, mas parte obrigatória do tratamento da obesidade.'
    }),

    defTese({
      id: 'saude_negativa_cirurgia',
      areaId: 'saude',
      label: 'Negativa de Cirurgia ou Exame pelo Plano',
      leadExample: 'André Luiz',
      keywords: 'saude negativa cirurgia exame procedimento home care terapia plano de saude liminar',
      nicho: 'negativa de cirurgia ou exame pelo plano de saúde',
      nicho_plural: 'pacientes com cirurgia ou exame negado',
      oferta: 'pedido de liminar urgente para liberar cirurgia, exame ou tratamento negado pelo convênio',
      dor_principal: 'pagar o plano de saúde em dia e ter uma cirurgia ou exame importante negado na hora que mais precisa',
      objetivo: 'obter decisão judicial rápida obrigando o convênio a autorizar e custear o procedimento',
      prova_social: 'conseguimos liminares urgentes liberando cirurgias e exames negados pelos principais planos',
      doc_pedir: 'pedido e relatório médico, negativa do convênio e carteirinha do plano',
      prazo_urgencia: 'quando há urgência clínica, o pedido de liminar é analisado em caráter prioritário pela Justiça',
      condicao_clara: 'avaliamos o pedido médico rapidamente para orientar o melhor caminho com clareza',
      p1: 'Qual cirurgia, exame ou tratamento o plano de saúde negou?',
      p2: 'Qual é o convênio e qual justificativa eles deram para negar?',
      p3: 'Você já tem o pedido do médico indicando a necessidade e a urgência?',
      obj_especifica: 'Com indicação médica fundamentada, negativas abusivas por carência indevida ou rol da ANS costumam ser revertidas rapidamente por liminar.'
    }),

    // =========================================================================
    // 7. DIREITO DE TRÂNSITO (B2C - 4 TESES PURAS)
    // =========================================================================
    defTese({
      id: 'transito_lei_seca',
      areaId: 'transito',
      label: 'Defesa da Lei Seca (Bafômetro)',
      leadExample: 'Gustavo Henrique',
      keywords: 'transito lei seca bafometro recusa blitz multa 2934 suspensao cnh',
      nicho: 'defesa da multa da Lei Seca',
      nicho_plural: 'motoristas autuados na Lei Seca',
      oferta: 'defesa técnica administrativa e judicial contra multa da Lei Seca para proteger sua CNH',
      dor_principal: 'enfrentar multa gravíssima de quase R$ 3 mil e suspensão da CNH por 12 meses',
      objetivo: 'identificar falhas formais no auto de infração e manter o seu direito de dirigir',
      prova_social: 'anulamos autuações da Lei Seca com erros formais preservando a CNH de motoristas',
      doc_pedir: 'foto do auto de infração ou notificação da blitz e foto da CNH',
      prazo_urgencia: 'o prazo de defesa na notificação é curto e perder essa data dificulta muito o recurso',
      condicao_clara: 'olhamos primeiro a foto da sua autuação para apontar as falhas técnicas reais',
      p1: 'Na blitz houve recusa ao bafômetro ou você fez o teste? Em qual data aconteceu?',
      p2: 'Você já recebeu a notificação em casa ou só tem o papel da blitz?',
      p3: 'Você depende da CNH todo dia para trabalhar ou ela é provisória?',
      obj_especifica: 'Mesmo na recusa ao bafômetro, o agente precisa cumprir várias exigências formais que frequentemente apresentam erros anuláveis.'
    }),

    defTese({
      id: 'transito_suspensao_cassacao',
      areaId: 'transito',
      label: 'Suspensão ou Cassação de CNH',
      leadExample: 'Marcelo Dias',
      keywords: 'transito suspensao cassacao cnh pontos detran recurso carteira motorista',
      nicho: 'defesa contra suspensão ou cassação da CNH',
      nicho_plural: 'motoristas com CNH em risco',
      oferta: 'defesa técnica no DETRAN e na Justiça contra suspensão ou cassação da CNH',
      dor_principal: 'correr risco de ficar meses proibido de dirigir ou perder a habilitação por dois anos',
      objetivo: 'anular irregularidades do processo no DETRAN e continuar dirigindo dentro da lei',
      prova_social: 'evitamos suspensões e cassações indevidas de CNH por vícios no processo administrativo',
      doc_pedir: 'foto da notificação do DETRAN, CNH e extrato de pontuação',
      prazo_urgencia: 'protocolar o recurso antes do prazo final garante que sua CNH não seja bloqueada',
      condicao_clara: 'analisamos sua notificação primeiro para explicar exatamente em que fase está o processo',
      p1: 'O processo do DETRAN é de suspensão ou de cassação da sua CNH?',
      p2: 'Qual é a data limite de defesa que aparece na notificação?',
      p3: 'Você usa o carro para trabalhar ou depende da CNH na rotina diária?',
      obj_especifica: 'Enquanto o recurso está rodando dentro do prazo no DETRAN, sua CNH permanece ativa e você continua dirigindo normalmente.'
    }),

    defTese({
      id: 'transito_anulacao_multas',
      areaId: 'transito',
      label: 'Anulação de Multas de Trânsito',
      leadExample: 'Eduardo Martins',
      keywords: 'transito anulacao multas recurso jari cetran defesa previa sinalizacao',
      nicho: 'anulação de multa de trânsito',
      nicho_plural: 'motoristas com multas irregulares',
      oferta: 'defesa prévia e recursos na JARI e CETRAN para anular multas com erros ou vícios',
      dor_principal: 'levar multa cara e pontos indevidos por erro na autuação, falta de sinalização ou carro já vendido',
      objetivo: 'cancelar a multa e os pontos na CNH por meio de defesa técnica bem fundamentada',
      prova_social: 'anulamos multas com vícios formais protegendo a pontuação e a carteira dos clientes',
      doc_pedir: 'foto da notificação da multa, CNH, documento do carro e fotos ou provas se tiver',
      prazo_urgencia: 'recorrer antes do vencimento da defesa prévia aumenta muito as chances de cancelamento',
      condicao_clara: 'analisamos a notificação primeiro para te dizer com sinceridade se há brecha técnica',
      p1: 'Qual foi a multa aplicada e qual irregularidade você percebeu?',
      p2: 'Qual a data limite de defesa que consta na notificação?',
      p3: 'Essa pontuação coloca sua CNH definitiva ou provisória em risco?',
      obj_especifica: 'Não fazemos recurso genérico da internet. Auditamos dados, prazos de expedição e sinalização para atacar erros reais.'
    }),

    defTese({
      id: 'transito_indicacao_condutor',
      areaId: 'transito',
      label: 'Ação de Indicação de Condutor (Fora do Prazo)',
      leadExample: 'Henrique Rocha',
      keywords: 'transito indicacao condutor transferir pontos fora do prazo ppd provisoria',
      nicho: 'ação de indicação de condutor',
      nicho_plural: 'proprietários que perderam o prazo de indicar o condutor',
      oferta: 'ação judicial para transferir os pontos ao real motorista mesmo após o prazo do DETRAN',
      dor_principal: 'levar pontos de uma multa que outra pessoa cometeu no seu carro e correr risco de perder a CNH ou PPD',
      objetivo: 'transferir a pontuação para quem realmente dirigia e salvar a sua habilitação',
      prova_social: 'conseguimos transferências judiciais de pontos fora do prazo salvando CNHs e carteiras provisórias',
      doc_pedir: 'notificação da multa, CNH do proprietário e do real motorista que assume a infração',
      prazo_urgencia: 'agir rápido impede que os pontos bloqueiem a emissão da sua CNH definitiva ou gerem suspensão',
      condicao_clara: 'verificamos a multa e os documentos dos dois motoristas antes de protocolar',
      p1: 'Quem estava dirigindo o veículo no dia da multa aceita assinar assumindo os pontos?',
      p2: 'Sua carteira hoje é provisória (PPD) ou definitiva?',
      p3: 'Qual foi a infração e já venceu o prazo administrativo de indicação no DETRAN?',
      obj_especifica: 'Mesmo quando o DETRAN trava após o prazo, a Justiça aceita a transferência de pontos quando o real condutor assume a infração.'
    }),

    // =========================================================================
    // 8. DIREITO DE FAMÍLIA E SUCESSÕES (B2C - 3 TESES PURAS)
    // =========================================================================
    defTese({
      id: 'familia_divorcio',
      areaId: 'familia',
      label: 'Divórcio (Consensual ou Litigioso)',
      leadExample: 'Fernanda Ribeiro',
      keywords: 'familia divorcio separacao consensual cartorio litigioso partilha bens',
      nicho: 'divórcio',
      nicho_plural: 'pessoas em processo de divórcio',
      oferta: 'condução sigilosa e ágil do divórcio em cartório ou na Justiça protegendo filhos e bens',
      dor_principal: 'prolongar o desgaste de um casamento encerrado sem segurança sobre filhos ou patrimônio',
      objetivo: 'resolver o divórcio com agilidade, sigilo e proteção dos seus direitos',
      prova_social: 'conduzimos divórcios rápidos em cartório e processos judiciais com total discrição',
      doc_pedir: 'certidão de casamento, documentos pessoais e relação básica de bens se houver',
      prazo_urgencia: 'se orientar antes de fazer acordos informais evita prejuízos patrimoniais futuros',
      condicao_clara: 'conversa 100% sigilosa e explicação clara de prazos e valores desde o início',
      p1: 'Hoje há diálogo entre vocês para um divórcio amigável ou precisará ser judicial?',
      p2: 'Existem filhos menores ou bens a partilhar envolvidos?',
      p3: 'Qual é a sua maior prioridade agora: rapidez, guarda ou partilha?',
      obj_especifica: 'Ninguém é obrigado a continuar casado. Mesmo que a outra parte não queira assinar, conseguimos decretar o divórcio na Justiça.'
    }),

    defTese({
      id: 'familia_alimentos',
      areaId: 'familia',
      label: 'Ação de Alimentos (Pensão Alimentícia)',
      leadExample: 'Aline Costa',
      keywords: 'familia acao alimentos pensao alimenticia filhos revisao cobranca atrasada',
      nicho: 'ação de pensão alimentícia',
      nicho_plural: 'famílias em questão de pensão alimentícia',
      oferta: 'ação de fixação rápida, revisão ou cobrança de pensão alimentícia',
      dor_principal: 'arcar sozinho com as despesas dos filhos ou lidar com atrasos constantes na pensão',
      objetivo: 'garantir alimentos provisórios rápidos na Justiça ou cobrar valores em atraso',
      prova_social: 'conquistamos pensões provisórias rápidas e descontos em folha para proteger filhos e famílias',
      doc_pedir: 'certidão de nascimento dos filhos, comprovantes de despesas e dados do outro responsável',
      prazo_urgencia: 'acordos só de boca não podem ser cobrados na Justiça, então formalizar logo traz segurança',
      condicao_clara: 'atendimento sigiloso e transparente sobre cada etapa',
      p1: 'Você precisa fixar a pensão pela primeira vez, cobrar parcelas atrasadas ou revisar o valor?',
      p2: 'Quantos filhos estão envolvidos e o outro responsável trabalha registrado ou é autônomo?',
      p3: 'Hoje existe algum valor sendo pago por acordo informal?',
      obj_especifica: 'Mesmo se o outro genitor estiver desempregado ou sem registro, o dever de sustento continua e a Justiça fixa um valor justo.'
    }),

    defTese({
      id: 'familia_inventario',
      areaId: 'familia',
      label: 'Inventário (Cartório ou Judicial)',
      leadExample: 'Sérgio Almeida',
      keywords: 'familia inventario heranca partilha falecimento cartorio extrajudicial itcmd 60 dias',
      nicho: 'inventário e partilha de bens',
      nicho_plural: 'famílias em processo de inventário',
      oferta: 'condução completa de inventário em cartório ou judicial com organização e economia',
      dor_principal: 'ficar com imóveis e contas bloqueados após um falecimento e correr risco de multa no imposto',
      objetivo: 'concluir a partilha dos bens com agilidade, segurança e o menor custo possível',
      prova_social: 'concluímos inventários em cartório de forma ágil protegendo o patrimônio das famílias',
      doc_pedir: 'certidão de óbito, documentos dos herdeiros e relação dos bens deixados',
      prazo_urgencia: 'a lei dá prazo de 60 dias do falecimento para abrir o inventário e evitar multa no imposto',
      condicao_clara: 'explicamos custos, impostos e prazos com total clareza antes de iniciar',
      p1: 'Quando ocorreu o falecimento e quais bens principais precisam entrar no inventário?',
      p2: 'Todos os herdeiros são maiores de idade e estão de acordo com a partilha?',
      p3: 'Existe urgência para vender algum imóvel ou liberar valores em banco?',
      obj_especifica: 'Quando a família não tem o valor em conta agora, muitas vezes dá para pedir alvará judicial usando recursos do próprio espólio.'
    }),

    // =========================================================================
    // 9. DIREITO TRIBUTÁRIO PF (B2C - 1 TESE PURA)
    // =========================================================================
    defTese({
      id: 'trib_isencao_ir_doenca_grave',
      areaId: 'tributario',
      label: 'Isenção de IR por Doença Grave',
      leadExample: 'Sr. Antônio José',
      keywords: 'tributario isencao imposto de renda ir doenca grave cancer cardiopatia aposentado restituicao',
      nicho: 'isenção de Imposto de Renda por doença grave',
      nicho_plural: 'aposentados com doença grave',
      oferta: 'pedido de isenção definitiva de Imposto de Renda na aposentadoria ou pensão com restituição dos últimos 5 anos',
      dor_principal: 'gastar com cuidados de saúde enquanto continuam descontando Imposto de Renda todo mês na aposentadoria',
      objetivo: 'parar de pagar IR no benefício e recuperar tudo o que foi descontado nos últimos 5 anos',
      prova_social: 'garantimos isenção definitiva de IR e restituições dos últimos 5 anos para aposentados e pensionistas',
      doc_pedir: 'laudos médicos com a data do diagnóstico, contracheques e declarações de IR dos últimos 5 anos',
      prazo_urgencia: 'cada mês sem pedir significa mais imposto descontado e um mês a menos na restituição de 5 anos',
      condicao_clara: 'analisamos seu diagnóstico e descontos sem custo antes de qualquer compromisso',
      p1: 'Você ou o familiar recebe aposentadoria, pensão ou reforma com desconto de Imposto de Renda?',
      p2: 'Qual foi a doença diagnosticada e em que ano ocorreu o diagnóstico?',
      p3: 'Você já tem laudos ou exames antigos que comprovam a doença?',
      obj_especifica: 'Mesmo quem já fez tratamento e hoje está curado, como em casos de câncer, mantém o direito à isenção e à restituição de 5 anos.'
    }),

    // =========================================================================
    // 10. DIREITO DO CONSUMIDOR (B2C - 3 TESES PURAS)
    // =========================================================================
    defTese({
      id: 'consumidor_aereo',
      areaId: 'consumidor',
      label: 'Direito do Passageiro Aéreo (Voo / Bagagem)',
      leadExample: 'Camila Ferreira',
      keywords: 'consumidor direito aereo passageiro voo cancelado atraso overbooking bagagem extraviada',
      nicho: 'indenização por problema em voo',
      nicho_plural: 'passageiros lesados por companhias aéreas',
      oferta: 'ação digital de indenização por atraso de voo, cancelamento, overbooking ou bagagem extraviada',
      dor_principal: 'ficar horas esperando no aeroporto, perder compromissos ou ter bagagem extraviada sem assistência',
      objetivo: 'receber reembolso dos gastos extras e indenização justa pelo transtorno sem burocracia',
      prova_social: 'garantimos indenizações para passageiros em casos de voos cancelados, atrasados e bagagem extraviada',
      doc_pedir: 'cartão de embarque, prints do aviso de atraso ou cancelamento e recibos de gastos',
      prazo_urgencia: 'guardar o bilhete e os prints agora facilita muito o protocolo rápido do processo',
      condicao_clara: 'atendimento 100% digital e transparente sobre todas as condições',
      p1: 'O que aconteceu no seu voo (cancelamento, atraso acima de 4 horas, overbooking ou bagagem) e qual a companhia?',
      p2: 'Em qual data foi a viagem e mais alguém viajou com você na mesma reserva?',
      p3: 'Você teve gastos extras ou perdeu algum compromisso importante por causa disso?',
      obj_especifica: 'Cada passageiro da reserva tem direito próprio à indenização, e todo o processo corre de forma digital sem precisar ir a audiências presenciais.'
    }),

    defTese({
      id: 'consumidor_rede_social',
      areaId: 'consumidor',
      label: 'Recuperação de Conta de Rede Social',
      leadExample: 'Beatriz Alves',
      keywords: 'consumidor recuperacao conta rede social instagram facebook whatsapp bloqueada hackeada',
      nicho: 'recuperação de conta de rede social',
      nicho_plural: 'usuários com conta bloqueada ou hackeada',
      oferta: 'ação com pedido de liminar rápida para recuperar conta bloqueada ou hackeada e pedir indenização',
      dor_principal: 'perder acesso à conta profissional ou pessoal do Instagram, Facebook ou WhatsApp e o suporte não responder',
      objetivo: 'restaurar o acesso à conta por liminar judicial e buscar reparação pelos prejuízos',
      prova_social: 'recuperamos contas de Instagram e redes sociais por liminar rápida com indenização',
      doc_pedir: 'prints do bloqueio ou invasão, nome de usuário e protocolos enviados ao suporte',
      prazo_urgencia: 'quanto antes entrar com a liminar, menor o risco de perder a conta definitivamente ou sofrer prejuízo com clientes',
      condicao_clara: 'verificamos os prints e o histórico da conta rapidamente para orientar o pedido de liminar',
      p1: 'Qual rede social foi afetada (Instagram, Facebook ou WhatsApp) e a conta foi suspensa ou hackeada?',
      p2: 'Em que data você perdeu o acesso e você usa a conta para trabalhar ou vender?',
      p3: 'Você já tentou o suporte da plataforma e tem os prints dos protocolos?',
      obj_especifica: 'Quando o suporte automático trava, a liminar judicial obriga a plataforma a devolver o acesso sob pena de multa diária.'
    }),

    defTese({
      id: 'consumidor_produto_entrega',
      areaId: 'consumidor',
      label: 'Falha na Entrega ou Produto com Defeito',
      leadExample: 'Leonardo Souza',
      keywords: 'consumidor cdc falha entrega produto defeito vicio compra online reembolso',
      nicho: 'falha na entrega ou produto com defeito',
      nicho_plural: 'consumidores lesados em compras',
      oferta: 'ação pelo Código de Defesa do Consumidor para exigir entrega, reembolso corrigido e indenização',
      dor_principal: 'pagar por um produto ou serviço que não chega ou vem com defeito e ficar preso no atendimento sem solução',
      objetivo: 'receber seu dinheiro de volta ou o produto certo, junto com a reparação pelo transtorno',
      prova_social: 'resolvemos casos de compras não entregues e produtos com defeito garantindo reembolso e indenização',
      doc_pedir: 'nota fiscal ou comprovante de pagamento, prints do pedido e protocolos do SAC',
      prazo_urgencia: 'passados 30 dias sem conserto ou descumprido o prazo de entrega, você já pode exigir a devolução do valor',
      condicao_clara: 'analisamos seus comprovantes sem custo para confirmar o melhor caminho pelo CDC',
      p1: 'Qual empresa vendeu o produto e o problema foi falta de entrega ou defeito sem solução?',
      p2: 'Qual o valor pago e em qual data a compra foi feita?',
      p3: 'Você já tem protocolos de reclamação onde a empresa não resolveu?',
      obj_especifica: 'Mesmo quando o SAC ou o Procon não resolvem, a ação pelo CDC obriga a empresa a reembolsar e indenizar o tempo perdido.'
    }),

    // =========================================================================
    // 11. ADMINISTRATIVO E CRIMINAL (B2C - 2 TESES PURAS)
    // =========================================================================
    defTese({
      id: 'admin_concurseiro',
      areaId: 'admin_criminal',
      label: 'Direitos do Concurseiro',
      leadExample: 'Gabriel Siqueira',
      keywords: 'administrativo direitos concurseiro concurso publico taf psicotecnico exame medico eliminacao',
      nicho: 'defesa de direitos em concurso público',
      nicho_plural: 'candidatos eliminados em concurso público',
      oferta: 'recurso técnico ou mandado de segurança com liminar para retornar ao concurso ou garantir nomeação',
      dor_principal: 'estudar anos para um concurso e ser eliminado injustamente no TAF, exame médico, psicotécnico ou edital',
      objetivo: 'garantir liminar rápida para seguir nas próximas etapas ou assegurar sua nomeação',
      prova_social: 'conquistamos liminares revertendo eliminações abusivas de bancas em concursos públicos',
      doc_pedir: 'edital do concurso, resultado da eliminação e cópia do recurso administrativo se houver',
      prazo_urgencia: 'em concurso público os prazos entre fases são curtíssimos, então analisar hoje é essencial',
      condicao_clara: 'avaliamos o edital e a eliminação primeiro para confirmar se existe ilegalidade da banca',
      p1: 'Qual é o concurso e em qual etapa ocorreu a eliminação (prova, TAF, exame médico, psicotécnico ou heteroidentificação)?',
      p2: 'Em que data saiu o resultado e quando acontece a próxima etapa?',
      p3: 'Você já chegou a protocolar recurso administrativo contra a banca?',
      obj_especifica: 'A Justiça anula eliminações quando há ilegalidade, falta de motivação, erro de edital ou critério desproporcional da banca.'
    }),

    defTese({
      id: 'criminal',
      areaId: 'admin_criminal',
      label: 'Defesa Criminal e Progressão de Regime',
      leadExample: 'Carlos Henrique',
      keywords: 'criminal flagrante delegacia custodia habeas corpus defesa progressao de regime',
      nicho: 'defesa criminal ou progressão de regime',
      nicho_plural: 'assistidos em processos criminais',
      oferta: 'atuação criminal imediata em delegacia, audiência de custódia, defesa técnica e progressão de regime',
      dor_principal: 'enfrentar prisão, intimação ou demora na progressão de regime sem defesa técnica ágil',
      objetivo: 'proteger garantias legais e buscar liberdade ou progressão de regime com máxima agilidade',
      prova_social: 'atuamos com sigilo e rapidez em audiências de custódia, habeas corpus e progressões de regime',
      doc_pedir: 'nome completo da pessoa, cidade ou delegacia e número do processo se já houver',
      prazo_urgencia: 'no criminal cada hora faz diferença, principalmente em flagrante, custódia ou prazo de defesa',
      condicao_clara: 'atendimento 100% sigiloso com transparência imediata sobre os passos e honorários',
      p1: 'É uma urgência agora (delegacia ou flagrante), intimação em andamento ou pedido de progressão de regime?',
      p2: 'Em qual cidade aconteceu e você já tem o número do processo?',
      p3: 'Já houve depoimento prestado ou existe audiência marcada?',
      obj_especifica: 'Uma defesa particular dedicada acompanha o processo de perto, despacha com urgência e agiliza pedidos de liberdade ou progressão.'
    })
  ];

  const NICHES_DB = {};
  NICHES_LIST.forEach(n => { NICHES_DB[n.id] = n; });

  // =========================================================================
  // TEMPLATES HUMANOS E DIRETOS (2 A 3 LINHAS, ZERO TRAVESSÕES, ZERO METADADOS)
  // =========================================================================
  function buildB2BTemplates(niche) {
    const ov = niche.customScripts || {};
    const c = niche.context;
    return [
      // --- FLUXOGRAMA SDR (B2B) ---
      {
        id: 'sc-primeiro-contato',
        title: 'Primeiro Contato (Lead Novo)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Dia 0 | Entrada',
        baseBody: ov['sc-primeiro-contato'] || `#saudação, #primeiroNome! Tudo bem? Aqui é {seu_nome}, {do_negocio} {sua_empresa}.
Vi seu interesse em {nicho}. ${c.p1}`
      },
      {
        id: 'sc-gerar-conexao',
        title: 'Gerar Conexão',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Dia 0 | Conexão',
        baseBody: ov['sc-gerar-conexao'] || `Obrigado pelo retorno, #primeiroNome! Sei bem o quanto {dor_principal} pesa na gestão.
${c.p2}`
      },
      {
        id: 'sc-abordagem-consultiva',
        title: 'Abordagem Consultiva',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Qualificação 1/4',
        baseBody: ov['sc-abordagem-consultiva'] || `Faz total sentido, #primeiroNome. Aqui {no_negocio} {sua_empresa} analisamos bem o cenário antes de sugerir qualquer plano.
${c.p3}`
      },
      {
        id: 'sc-qualificacao',
        title: 'Qualificação do Perfil',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Qualificação 2/4',
        baseBody: ov['sc-qualificacao'] || `Perfeito, #primeiroNome! Para montarmos uma avaliação objetiva visando {objetivo}, você consegue separar {doc_pedir}?
Se tiver fácil, já adiantamos nossa análise.`
      },
      {
        id: 'sc-oferta-convite',
        title: 'Convite para Reunião',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Qualificação 3/4',
        baseBody: ov['sc-oferta-convite'] || `#primeiroNome, seu cenário encaixa certinho com o que resolvemos aqui {no_negocio} {sua_empresa}. Inclusive, {prova_social}.
Que tal uma conversa rápida de 20 minutos por vídeo amanhã às 10h ou às 15h para te mostrar o caminho?`
      },
      {
        id: 'sc-autoridade-compromisso',
        title: 'Confirmação e Compromisso',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Qualificação 4/4',
        baseBody: `Combinado, #primeiroNome! Sua reunião com {meu_negocio} {sua_empresa} está confirmada na agenda.
Se puder adiantar {doc_pedir}, nossa conversa fica ainda mais objetiva. Qualquer imprevisto, só avisar antes.`
      },
      // Follow-up Sem Resposta (D1 a D7)
      {
        id: 'sc-fu-d1',
        title: 'Follow-up Dia 1 (Contato Imediato)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 1',
        baseBody: `#saudação, #primeiroNome! Aqui é {seu_nome}, {do_negocio} {sua_empresa}.
Sei que a rotina nessa #periodo-dia é corrida, mas quando tiver 2 minutos me chama aqui para falarmos sobre {nicho}.`
      },
      {
        id: 'sc-fu-d2',
        title: 'Follow-up Dia 2 (Resultado Real)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 2',
        baseBody: `#saudação, #primeiroNome! Lembrei do seu caso agora porque {prova_social}.
Quer que eu te explique em 1 minuto como funciona nossa avaliação de {nicho}?`
      },
      {
        id: 'sc-fu-d3',
        title: 'Follow-up Dia 3 (Chamada para Decisão)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 3',
        baseBody: `#primeiroNome, quero respeitar sua agenda sem incomodar.
Resolver a questão de {nicho} para {objetivo} ainda é prioridade para você agora ou ficou para depois?`
      },
      {
        id: 'sc-fu-d5',
        title: 'Follow-up Dia 5 (Pré Break)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 5',
        baseBody: `#saudação, #primeiroNome! Como não conseguimos falar nos últimos dias, me diz só com um número: 1 ainda quer avançar, 2 está alinhando com sócio ou 3 resolveu deixar para depois?
Assim eu já organizo nosso acompanhamento por aqui.`
      },
      {
        id: 'sc-fu-d7',
        title: 'Follow-up Dia 7 (Break Final)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 7',
        baseBody: `#primeiroNome, vou encerrar meu acompanhamento por aqui para não encher seu WhatsApp.
Nosso contato {do_negocio} {sua_empresa} fica salvo para quando você decidir avançar com {nicho}. Sucesso por aí!`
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
        title: 'Remarcação Dia 1 (Justificativa)',
        category: 'sdr',
        channel: 'Ligação',
        stageTag: 'Remarcação | Dia 1',
        baseBody: `#saudação, #primeiroNome! Aqui é {seu_nome}, {do_negocio} {sua_empresa}. Fiquei te aguardando no horário combinado e imaginei que surgiu algum imprevisto.
Está tudo bem por aí? Quer remarcar para amanhã?`
      },
      {
        id: 'sc-rem-d2',
        title: 'Remarcação Dia 2 (Recado em Vídeo)',
        category: 'sdr',
        channel: 'Vídeo',
        stageTag: 'Remarcação | Dia 2',
        baseBody: `#saudação, #primeiroNome! Aqui é {seu_nome}, {do_negocio} {sua_empresa}.
Já tínhamos separado a análise de {nicho} para resolver {dor_principal}. Fica melhor remarcarmos amanhã de manhã ou à tarde?`
      },
      {
        id: 'sc-rem-d3',
        title: 'Remarcação Dia 3 (Áudio de Nutrição)',
        category: 'sdr',
        channel: 'Áudio Wpp',
        stageTag: 'Remarcação | Dia 3',
        baseBody: `#saudação, #primeiroNome! Acabei de encerrar uma reunião bem parecida com a sua aqui {no_negocio} {sua_empresa}, onde {prova_social}.
Lembrei da nossa conversa pendente. Vamos encaixar 20 minutos ainda esta semana?`
      },
      {
        id: 'sc-rem-d5',
        title: 'Remarcação Dia 5 (Pré Break)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Remarcação | Dia 5',
        baseBody: `#primeiroNome, ainda faz sentido manter um horário reservado na agenda {do_negocio} {sua_empresa} essa semana para falarmos de {nicho}, ou prefere retomar em outro momento?`
      },
      {
        id: 'sc-rem-d7',
        title: 'Remarcação Dia 7 (Break Final)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Remarcação | Dia 7',
        baseBody: `#primeiroNome, estou liberando o espaço reservado na nossa agenda para manter tudo organizado.
Quando quiser retomar sua análise de {nicho}, é só mandar uma mensagem por aqui!`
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
Passando só para saber o que você achou da proposta de {nicho} e se ficou alguma dúvida nos detalhes ou nas condições.`
      },
      {
        id: 'sc-ff-d2',
        title: 'Fechamento Dia 2 (Case de Resultado)',
        category: 'sdr',
        channel: 'Documento / PDF',
        stageTag: 'Fechamento | Dia 2',
        baseBody: `#primeiroNome, lembrei de você porque {prova_social}.
Assim que formalizarmos a assinatura, nossa equipe já dá início imediato à sua demanda de {nicho}.`
      },
      {
        id: 'sc-ff-d4',
        title: 'Fechamento Dia 4 (Alinhamento Direto)',
        category: 'sdr',
        channel: 'Vídeo',
        stageTag: 'Fechamento | Dia 4',
        baseBody: `#primeiroNome, sendo bem transparente contigo: o que hoje está segurando a decisão, alguma dúvida técnica ou a condição comercial?
Me fala aberto que a gente ajusta juntos.`
      },
      {
        id: 'sc-ff-d6',
        title: 'Fechamento Dia 6 (Pré Break)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Fechamento | Dia 6',
        baseBody: `#saudação, #primeiroNome! Estou fechando a programação da semana {no_negocio} {sua_empresa} e deixei sua proposta separada.
Conseguimos concluir até amanhã ou você decidiu aguardar mais um pouco?`
      },
      {
        id: 'sc-ff-d8',
        title: 'Fechamento Dia 8 (Break Final)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Fechamento | Dia 8',
        baseBody: `#primeiroNome, vou encerrar essa proposta em aberto por enquanto para respeitar o seu tempo.
Agradeço pela conversa com {meu_negocio} {sua_empresa}. Quando decidir avançar em {nicho}, é só chamar aqui!`
      },
      {
        id: 'sc-follow-infinito',
        title: 'Follow Infinito (Reativação)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Reativação Mensal',
        baseBody: `#saudação, #primeiroNome! Aqui é {seu_nome}, {do_negocio} {sua_empresa}.
Lembrei da nossa conversa sobre {nicho} porque {prazo_urgencia}. Como ficou esse cenário por aí hoje?`
      },

      // --- ROTEIROS DE ATENDIMENTO / REUNIÃO (B2B) ---
      {
        id: 'sc-at-pre',
        title: 'Abertura da Reunião',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Abertura',
        baseBody: `#saudação, #primeiroNome! Prazer falar contigo, sou {seu_nome}, {do_negocio} {sua_empresa}.
Vi os detalhes iniciais sobre {nicho} e preparei nossa conversa para ser bem direta e prática para você.`
      },
      {
        id: 'sc-at-quebragelo',
        title: 'Alinhamento Inicial (Micropacto)',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Alinhamento',
        baseBody: `#primeiroNome, primeiro vou fazer algumas perguntas rápidas para entender sua realidade em {nicho}.
Se eu ver que {meu_negocio} {sua_empresa} realmente gera resultado para você, apresento o plano completo no final. Combinado?`
      },
      {
        id: 'sc-at-spin',
        title: 'Perguntas de Situação',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Situação',
        baseBody: `${c.p1}
${c.p2} Você já tem em mãos {doc_pedir}?`
      },
      {
        id: 'sc-at-spin-prob',
        title: 'Perguntas de Problema',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Problema',
        baseBody: `${c.p3}
Você já tentou resolver essa questão de {nicho} antes e o que travou na época?`
      },
      {
        id: 'sc-at-implicacao',
        title: 'Pergunta de Impacto e Urgência',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Impacto',
        baseBody: `Lembrando que {prazo_urgencia}.
Se essa situação de {dor_principal} continuar igual nos próximos meses, quanto isso custa para o seu negócio?`
      },
      {
        id: 'sc-at-recap',
        title: 'Resumo do Cenário',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Resumo',
        baseBody: `#primeiroNome, pelo que você me trouxe, hoje você enfrenta {dor_principal} e quer {objetivo}.
Posso te mostrar agora como {meu_negocio} {sua_empresa} resolve exatamente esse ponto?`
      },
      {
        id: 'sc-at-apresentacao',
        title: 'Apresentação da Solução',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Solução',
        baseBody: `Aqui {no_negocio} {sua_empresa} cuidamos de {oferta} de ponta a ponta, começando pela análise de {doc_pedir}.
Inclusive, {prova_social}. Ficou claro como funciona na prática?`
      },
      {
        id: 'sc-at-objecoes',
        title: 'Quebra de Objeção Principal',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Objeções',
        baseBody: `Entendo seu ponto, #primeiroNome. ${c.obj_especifica}
Além disso, {condicao_clara}. Qual dúvida ainda falta esclarecer para você avançar seguro?`
      },
      {
        id: 'sc-fechamento',
        title: 'Fechamento da Proposta',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Fechamento',
        baseBody: `#primeiroNome, diante de tudo que alinhamos para você alcançar {objetivo}, {condicao_clara}.
Posso enviar o contrato agora no seu WhatsApp (#numero) para iniciarmos ainda esta semana?`
      }
    ];
  }

  function buildB2CTemplates(niche) {
    const ov = niche.customScripts || {};
    const c = niche.context;
    return [
      // --- FLUXOGRAMA SDR (B2C) ---
      {
        id: 'sc-primeiro-contato',
        title: 'Primeiro Contato (Lead Novo)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Dia 0 | Entrada',
        baseBody: ov['sc-primeiro-contato'] || `#saudação, #primeiroNome! Tudo bem? Aqui é {seu_nome}, {do_negocio} {sua_empresa}.
Vi seu contato sobre {nicho}. ${c.p1}`
      },
      {
        id: 'sc-gerar-conexao',
        title: 'Gerar Conexão',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Dia 0 | Conexão',
        baseBody: ov['sc-gerar-conexao'] || `Entendi, #primeiroNome! Pode ficar tranquilo que lidamos com {nicho} todos os dias aqui {no_negocio} {sua_empresa}.
${c.p2}`
      },
      {
        id: 'sc-abordagem-consultiva',
        title: 'Escuta e Esclarecimento',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Qualificação 1/4',
        baseBody: ov['sc-abordagem-consultiva'] || `Obrigado por me explicar, #primeiroNome. Aqui a gente explica tudo de forma simples para buscar {objetivo}.
${c.p3}`
      },
      {
        id: 'sc-qualificacao',
        title: 'Qualificação dos Documentos',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Qualificação 2/4',
        baseBody: ov['sc-qualificacao'] || `Perfeito, #primeiroNome! Seu caso tem pontos bem importantes para verificarmos.
Você consegue separar {doc_pedir}? Se faltar algum, a gente te ajuda a conseguir.`
      },
      {
        id: 'sc-oferta-convite',
        title: 'Convite para Ligação ou Vídeo',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Qualificação 3/4',
        baseBody: ov['sc-oferta-convite'] || `#primeiroNome, pelo que você contou, vale muito a pena uma conversa rápida com nosso especialista. Aqui {no_negocio} {sua_empresa}, {prova_social}.
Prefere falar por ligação ou vídeo hoje nessa #periodo-dia ou amanhã às 10h?`
      },
      {
        id: 'sc-autoridade-compromisso',
        title: 'Confirmação do Atendimento',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Qualificação 4/4',
        baseBody: `Combinado, #primeiroNome! Seu horário com {meu_negocio} {sua_empresa} está reservado.
Se puder deixar separados {doc_pedir}, já agiliza sua análise. Qualquer imprevisto, só me avisar aqui.`
      },
      // Follow-up Sem Resposta (D1 a D7)
      {
        id: 'sc-fu-d1',
        title: 'Follow-up Dia 1 (Contato Imediato)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 1',
        baseBody: `#saudação, #primeiroNome! Aqui é {seu_nome}, {do_negocio} {sua_empresa}.
Sei que o dia é corrido, então se ficar mais fácil pode mandar um áudio rapidinho me contando sobre seu caso de {nicho}.`
      },
      {
        id: 'sc-fu-d2',
        title: 'Follow-up Dia 2 (Caso Parecido)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 2',
        baseBody: `#saudação, #primeiroNome! Passando rapidinho porque {prova_social}.
Você consegue falar 5 minutinhos nessa #periodo-dia para vermos o seu caso de {nicho}?`
      },
      {
        id: 'sc-fu-d3',
        title: 'Follow-up Dia 3 (Alerta de Prazo)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 3',
        baseBody: `#primeiroNome, lembrando que {prazo_urgencia}.
Resolver sua questão de {nicho} ainda é prioridade para você agora?`
      },
      {
        id: 'sc-fu-d5',
        title: 'Follow-up Dia 5 (Pré Break)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 5',
        baseBody: `#saudação, #primeiroNome! Só para tirar qualquer dúvida: {condicao_clara}.
Me responde só 1 se ainda quer ver seu caso, 2 se está juntando documentos ou 3 se deixou para depois.`
      },
      {
        id: 'sc-fu-d7',
        title: 'Follow-up Dia 7 (Break Final)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow-up | Dia 7',
        baseBody: `#primeiroNome, vou encerrar meu acompanhamento por aqui para não incomodar no seu WhatsApp.
Quando quiser correr atrás de {objetivo}, é só chamar {o_negocio} {sua_empresa} aqui. Tudo de bom!`
      },
      // Atendimento Agendado / Anti No-Show / Remarcação
      {
        id: 'sc-noshow',
        title: 'Lembrete Anti No-Show',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Dia da Call | Lembrete',
        baseBody: `#saudação, #primeiroNome! Tudo certinho?
Passando só para confirmar nosso atendimento de hoje sobre {nicho} {no_negocio} {sua_empresa}. Tudo mantido no horário combinado?`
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
Nosso especialista já tinha deixado preparada a análise do seu caso de {nicho}. Prefere remarcar amanhã de manhã ou à tarde?`
      },
      {
        id: 'sc-rem-d3',
        title: 'Remarcação Dia 3 (Áudio Rápido)',
        category: 'sdr',
        channel: 'Áudio Wpp',
        stageTag: 'Remarcação | Dia 3',
        baseBody: `#saudação, #primeiroNome! Lembrei do seu caso hoje porque {prova_social}.
Não deixa o prazo passar não, vamos encaixar 10 minutinhos de conversa ainda essa semana?`
      },
      {
        id: 'sc-rem-d5',
        title: 'Remarcação Dia 5 (Pré Break)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Remarcação | Dia 5',
        baseBody: `#primeiroNome, ainda quer que eu segure um horário na agenda {do_negocio} {sua_empresa} essa semana para ver seu caso de {nicho}, ou prefere deixar para outro momento?`
      },
      {
        id: 'sc-rem-d7',
        title: 'Remarcação Dia 7 (Break Final)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Remarcação | Dia 7',
        baseBody: `#primeiroNome, vou liberar o horário reservado na agenda para atender outras pessoas da fila.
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
Segue o contrato digital {do_negocio} {sua_empresa} para darmos andamento em {nicho} direto pelo celular. Qualquer dúvida lendo com calma, me chama aqui.`
      },
      {
        id: 'sc-ff-d1',
        title: 'Fechamento Dia 1 (Quebra de Silêncio)',
        category: 'sdr',
        channel: 'Áudio Wpp',
        stageTag: 'Fechamento | Dia 1',
        baseBody: `#saudação, #primeiroNome! Aqui é {seu_nome}, {do_negocio} {sua_empresa}.
Conseguiu abrir certinho o contrato no celular ou ficou alguma dúvida sobre {doc_pedir} ou sobre as condições?`
      },
      {
        id: 'sc-ff-d2',
        title: 'Fechamento Dia 2 (Segurança)',
        category: 'sdr',
        channel: 'Documento / PDF',
        stageTag: 'Fechamento | Dia 2',
        baseBody: `#primeiroNome, hoje saiu mais um resultado positivo aqui {no_negocio} {sua_empresa}: {prova_social}.
Assim que assinar o contrato digital e enviar {doc_pedir}, já protocolamos seu caso com prioridade.`
      },
      {
        id: 'sc-ff-d4',
        title: 'Fechamento Dia 4 (Tira-Dúvidas)',
        category: 'sdr',
        channel: 'Vídeo',
        stageTag: 'Fechamento | Dia 4',
        baseBody: `#primeiroNome, o que hoje está te travando para darmos entrada em {nicho}: faltou algum documento ou ficou alguma dúvida nas condições?
Me fala aberto que a gente resolve juntos.`
      },
      {
        id: 'sc-ff-d6',
        title: 'Fechamento Dia 6 (Lembrete de Prazo)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Fechamento | Dia 6',
        baseBody: `#saudação, #primeiroNome! Lembrando que {prazo_urgencia}.
Conseguimos finalizar sua assinatura até amanhã para iniciar os trabalhos, ou prefere aguardar mais um pouco?`
      },
      {
        id: 'sc-ff-d8',
        title: 'Fechamento Dia 8 (Break Final)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Fechamento | Dia 8',
        baseBody: `#primeiroNome, vou encerrar esse atendimento em aberto por enquanto para respeitar o seu tempo.
Quando decidir dar andamento em {nicho}, {meu_negocio} {sua_empresa} continua de portas abertas para te ajudar.`
      },
      {
        id: 'sc-follow-infinito',
        title: 'Follow Infinito (Reativação)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Reativação Mensal',
        baseBody: `#saudação, #primeiroNome! Aqui é {seu_nome}, {do_negocio} {sua_empresa}.
Lembrei do seu caso de {nicho}. Você conseguiu resolver aquela situação ou ainda precisa de ajuda com {objetivo}?`
      },

      // --- ROTEIROS DE ATENDIMENTO / LIGAÇÃO (B2C) ---
      {
        id: 'sc-at-pre',
        title: 'Abertura da Ligação',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Abertura',
        baseBody: `#saudação, #primeiroNome! Tudo bem? Aqui é {seu_nome}, {do_negocio} {sua_empresa}.
Que bom falar contigo por voz sobre {nicho}, assim consigo te explicar tudo de um jeito bem simples.`
      },
      {
        id: 'sc-at-quebragelo',
        title: 'Alinhamento Inicial',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Alinhamento',
        baseBody: `#primeiroNome, primeiro vou fazer algumas perguntas rápidas para entender certinho sua situação em {nicho}.
Se tiver direito e valer a pena entrar, eu te explico tudo passo a passo no final. Combinado?`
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
Você já tentou resolver essa questão de {nicho} antes e o que aconteceu?`
      },
      {
        id: 'sc-at-implicacao',
        title: 'Pergunta de Impacto e Prazo',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Impacto',
        baseBody: `Você sabia que {prazo_urgencia}?
Se essa situação de {dor_principal} continuar parada, o quanto isso pesa para você e sua família?`
      },
      {
        id: 'sc-at-recap',
        title: 'Resumo e Validação',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Resumo',
        baseBody: `#primeiroNome, pelo que você contou, hoje você enfrenta {dor_principal} e precisa {objetivo}.
Faz sentido eu te mostrar agora como {meu_negocio} {sua_empresa} cuida de tudo isso para você?`
      },
      {
        id: 'sc-at-apresentacao',
        title: 'Explicação do Trabalho',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Solução',
        baseBody: `Aqui {no_negocio} {sua_empresa} cuidamos de {oferta} de forma 100% digital, começando pela análise de {doc_pedir}.
Inclusive, {prova_social}, e {condicao_clara}.`
      },
      {
        id: 'sc-at-objecoes',
        title: 'Quebra de Objeção Principal',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Objeções',
        baseBody: `Entendo perfeitamente, #primeiroNome. ${c.obj_especifica}
Além disso, {condicao_clara}. Ficou alguma dúvida que eu possa te esclarecer agora?`
      },
      {
        id: 'sc-fechamento',
        title: 'Fechamento Digital',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Call | Fechamento',
        baseBody: `#primeiroNome, como falamos, {prazo_urgencia} e {condicao_clara}.
Posso enviar o contrato digital agora no seu WhatsApp (#numero) para você assinar pelo celular e já iniciarmos essa semana?`
      }
    ];
  }

  // =========================================================================
  // MOTOR DE GRAMÁTICA DINÂMICA (EMPRESA/ESCRITÓRIO + NOME DO LEAD ON/OFF)
  // =========================================================================
  function sanitizeNoEmDash(str) {
    return String(str || '')
      .replace(/\s*[—–]\s*/g, ', ')
      .replace(/,{2,}/g, ',')
      .replace(/  +/g, ' ');
  }

  function applyLeadNameToggle(text, includeLeadName) {
    let out = String(text || '');
    if (includeLeadName !== false) return out;

    // 1. Padrões de início de linha/frase com nome do lead: "#primeiroNome, texto..." -> "Texto..."
    out = out.replace(/(^|\n)\s*(?:#primeiroNome|#nome)\s*,\s*([a-záéíóúâêôãõçA-ZÁÉÍÓÚÂÊÔÃÕÇ])/g, (_, prefix, ch) => {
      return prefix + ch.toUpperCase();
    });

    // 2. Vocativos após saudação ou expressão com vírgula: "#saudação, #primeiroNome!" -> "#saudação!"
    out = out.replace(/,\s*(?:#primeiroNome|#nome)\s*([!?.:,])/g, '$1');

    // 3. Vocativos diretos sem vírgula antes: "#saudação #primeiroNome!" -> "#saudação!"
    out = out.replace(/\s+(?:#primeiroNome|#nome)\s*([!?.:,])/g, '$1');

    // 4. Vocativo entre vírgulas no meio da frase: "ponto, #primeiroNome, vamos" -> "ponto, vamos"
    out = out.replace(/,\s*(?:#primeiroNome|#nome)\s*,/g, ',');

    // 5. Nome solto restante
    out = out.replace(/(?:#primeiroNome|#nome)/g, '');

    // 6. Limpeza rigorosa de pontuação e espaços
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
      '{prazo_urgencia}': c.prazo_urgencia || 'agir dentro do prazo protege seus direitos',
      '{condicao_clara}': c.condicao_clara || 'explicamos tudo com transparência antes de qualquer passo',
      '{diagnostico_nome}': c.diagnostico_nome || 'análise do seu caso'
    });
    Object.keys(extra).forEach(k => {
      out = out.split(k).join(extra[k]);
    });
    out = sanitizeNoEmDash(out);
    out = applyLeadNameToggle(out, c.includeLeadName !== false);
    return out;
  }

  function getNiche(id) {
    const resolvedId = LEGACY_ALIASES[id] || id;
    return NICHES_DB[resolvedId] || NICHES_DB.marketing_juridico;
  }

  function buildScriptsForNiche(nicheId, ctxOverride) {
    const niche = getNiche(nicheId);
    const ctx = Object.assign({}, niche.context, ctxOverride || {}, {
      nicho: niche.context.nicho,
      nicho_plural: niche.context.nicho_plural,
      nicheId: niche.id,
      isB2B: Boolean(niche.isB2B),
      commType: niche.commType,
      businessType: (ctxOverride && ctxOverride.businessType) || niche.defaultBusinessType || 'escritorio',
      includeLeadName: (ctxOverride && typeof ctxOverride.includeLeadName === 'boolean') ? ctxOverride.includeLeadName : true
    });

    const templates = niche.isB2B ? buildB2BTemplates(niche) : buildB2CTemplates(niche);

    return templates.map(t => {
      const fullCtx = Object.assign({}, ctx, {
        doc_pedir: niche.context.doc_pedir,
        prazo_urgencia: niche.context.prazo_urgencia,
        condicao_clara: niche.context.condicao_clara
      });
      return {
        id: t.id,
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

  function buildSingleScriptForNiche(scriptId, nicheId, ctxOverride) {
    const all = buildScriptsForNiche(nicheId, ctxOverride);
    return all.find(sc => sc.id === scriptId) || all[0];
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
    buildSingleScriptForNiche,
    renderNicheTemplate,
    applyLeadNameToggle,
    sanitizeNoEmDash
  };
})(window.FluxoStudio);
