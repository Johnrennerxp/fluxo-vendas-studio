/* ==========================================================================
   FluxoVendas Studio — Banco Completo de Nichos e Teses (B2B & B2C)
   42 Nichos/Teses analisados do acervo oficial + Agência de Marketing Jurídico
   Motor Duplo de Comunicação: B2B (Executivo/Decisor) e B2C (Humano/Direito PF)
   Tags oficiais preservadas: #nome #primeiroNome #numero #periodo-dia #saudação #mencionar-todos
   ========================================================================== */
window.FluxoStudio = window.FluxoStudio || {};

(function (FS) {
  const GROUP_ORDER = [
    '🏢 Agências & Advocacia Empresarial (B2B)',
    '⚖️ Previdenciário — INSS & Benefícios (B2C)',
    '👷 Trabalhista — Reclamante (B2C)',
    '🏦 Bancário & Financeiro PF (B2C)',
    '🏠 Imobiliário (B2C)',
    '🏥 Saúde & Planos (B2C)',
    '🚗 Trânsito & CNH (B2C)',
    '👨‍👩‍👧 Família & Sucessões (B2C)',
    '🧾 Tributário PF, Consumidor & Outros (B2C)'
  ];

  // Compatibilidade com IDs antigos salvos no localStorage
  const LEGACY_ALIASES = {
    previdenciario: 'prev_aposentadoria',
    trabalhista: 'trab_vinculo_geral',
    aereo: 'consumidor_geral',
    bancario: 'bancario_rmc',
    familia: 'familia_divorcio',
    saude: 'saude_medicamento_alto_custo',
    imobiliario: 'imob_distrato',
    tributario: 'tributario_execucao_fiscal',
    transito: 'transito_lei_seca'
  };

  const NICHES_DB = {
    // =========================================================================
    // 1. AGÊNCIAS & ADVOCACIA EMPRESARIAL (B2B — 4 NICHOS)
    // =========================================================================
    marketing_juridico: {
      id: 'marketing_juridico',
      group: '🏢 Agências & Advocacia Empresarial (B2B)',
      label: 'Agência de Marketing Jurídico',
      emoji: '🚀',
      isB2B: true,
      commType: 'B2B',
      status: 'Validada',
      leadExample: 'Dr. Marcos Silva',
      commGuidance: 'Comunicação B2B para advogados/sócios: consultiva, OAB-compliant, foco em previsibilidade de contratos, custo por lead, funil SDR e retorno sobre investimento.',
      context: {
        nicho: 'escritório de advocacia',
        nicho_plural: 'escritórios de advocacia',
        oferta: 'estruturação de marketing jurídico (OAB-compliant) e processo comercial previsível',
        dor_principal: 'depender apenas de indicações e ter o faturamento do escritório oscilando sem previsibilidade',
        objetivo: 'fechar contratos qualificados toda semana com previsibilidade e escala nas teses certas',
        prova_social: 'ajudamos escritórios parceiros a saírem da dependência de indicação e triplicarem reuniões qualificadas em 60 dias com teses validadas',
        doc_pedir: 'link do site/Instagram, principais teses trabalhadas e meta mensal de novos contratos',
        diagnostico_nome: 'diagnóstico executivo de aquisição e comercial jurídico',
        prazo_urgencia: 'cada mês sem estrutura previsível é carteira de clientes qualificados indo para escritórios concorrentes que já anunciam',
        modelo_honorarios: 'investimento planejado de acordo com o momento do escritório, desenhado para se pagar já nos primeiros contratos fechados',
        pergunta_situacao_1: 'Me explica hoje quanto tempo você advoga e como funciona a estrutura comercial do teu escritório?',
        pergunta_situacao_2: 'Quais teses são hoje o carro-chefe aí (previdenciário, trabalhista, bancário, família, tributário...)?',
        pergunta_dor: 'Hoje a entrada de novos clientes depende mais de indicação ou vocês já rodam tráfego pago com cadência comercial?',
        objecao_especifica: '4️⃣ "Já contratei agência antes e só veio lead curioso / desqualificado":\n"Faz total sentido seu pé atrás, #primeiroNome. Na maioria das vezes a agência antiga só jogava anúncio genérico sem alinhar tese validada, qualificação SDR e script de fechamento. Aqui na {sua_empresa} nós estruturamos da segmentação da tese até o roteiro da equipe comercial."',
        tom: 'consultivo'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}! 👋

Vi que você atua na advocacia e demonstrou interesse em estruturar {oferta}.

Antes de te mandar qualquer apresentação genérica, me conta rapidinho: quais teses são o carro-chefe aí do teu escritório hoje e qual o maior gargalo para conseguir {objetivo}?`,
        'sc-qualificacao': `Perfeito, #primeiroNome! Para montarmos um plano realista para {objetivo}, me diz só 2 pontos rápidos:

1) Hoje o atendimento dos leads e o fechamento ficam centralizados em você ou você já conta com SDR / equipe comercial?
2) Vocês já investem em anúncios (Meta/Google) hoje ou ainda dependem principalmente de indicações?`,
        'sc-oferta-convite': `#primeiroNome, pelo cenário que você trouxe, encaixa exatamente com o que estruturamos aqui na {sua_empresa}. Inclusive, {prova_social}.

Em vez de te mandar um textão no WhatsApp, o ideal é fazermos um {diagnostico_nome} de 25 minutos por vídeo para te mostrar o mapa completo (teses validadas + tráfego + cadência SDR + scripts de fechamento) adaptado ao teu escritório.

Fica melhor pra você amanhã às 10h ou às 15h?`
      }
    },

    bancario_revisional_pj: {
      id: 'bancario_revisional_pj',
      group: '🏢 Agências & Advocacia Empresarial (B2B)',
      label: 'Revisional de Dívidas Bancárias (Empresas / PJ)',
      emoji: '🏢',
      isB2B: true,
      commType: 'B2B',
      status: 'Validada',
      leadExample: 'Carlos Eduardo',
      commGuidance: 'Comunicação B2B para empresários/diretores financeiros: linguagem executiva, foco em fluxo de caixa, redução de juros/capitalização abusiva, fôlego financeiro e proteção do CNPJ.',
      context: {
        nicho: 'revisional de dívidas bancárias empresariais',
        nicho_plural: 'empresas com passivo bancário',
        oferta: 'auditoria pericial e ação revisional de contratos bancários empresariais (capital de giro, financiamentos e crédito PJ)',
        dor_principal: 'ver juros abusivos, capitalização irregular e parcelas bancárias sufocando o fluxo de caixa e a margem de lucro da empresa',
        objetivo: 'revisar cláusulas abusivas, recalcular o saldo devedor real, suspender cobranças indevidas e devolver fôlego ao caixa da empresa',
        prova_social: 'auditamos contratos de capital de giro e financiamentos PJ com reduções expressivas de saldo devedor e renegociações em condições sustentáveis para o caixa',
        doc_pedir: 'contratos bancários/CCBs (capital de giro, Pronampe, financiamentos), extratos de parcelas pagas e CNPJ da empresa',
        diagnostico_nome: 'diagnóstico técnico-financeiro do passivo bancário da empresa',
        prazo_urgencia: 'cada mês pagando parcelas com encargos abusivos drena capital de giro e aumenta o risco de execução, protesto ou bloqueio de contas da empresa',
        modelo_honorarios: 'proposta transparente estruturada após auditoria prévia do contrato, para que a economia gerada no passivo supere com folga o investimento jurídico',
        pergunta_situacao_1: 'Com quais bancos a empresa possui hoje os contratos de capital de giro, empréstimos ou financiamentos mais pesados?',
        pergunta_situacao_2: 'Qual o volume aproximado do passivo bancário atual e os contratos ainda estão em dia ou já houve atraso/renegociação?',
        pergunta_dor: 'O quanto essas parcelas bancárias estão comprimindo hoje o fluxo de caixa e a capacidade operacional da empresa?',
        objecao_especifica: '4️⃣ "Tenho receio de perder crédito ou ficar travado com o banco":\n"Essa preocupação é muito legítima, #primeiroNome. Justamente por isso nossa atuação não é brigar por impulso: fazemos primeiro o cálculo pericial para identificar abusos reais e usar a via judicial ou negocial estratégica para proteger o caixa e o patrimônio dos sócios sem expor a operação."',
        tom: 'executivo'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação, #primeiroNome. Aqui é {seu_nome}, da {sua_empresa}.

Recebi o seu contato sobre {nicho}. Atuamos junto a empresários e diretores financeiros na revisão de contratos bancários com juros excessivos e cláusulas abusivas.

Para direcionarmos uma análise objetiva para a sua operação: com quais bancos estão os contratos hoje e qual o perfil da dívida (capital de giro, financiamento ou refinanciamento)?`,
        'sc-qualificacao': `Perfeito, #primeiroNome. Para nossa equipe técnica e pericial avaliar a real margem de redução e buscar {objetivo}, consegue me confirmar 2 pontos?

1) Qual o valor aproximado do passivo bancário envolvido e as parcelas estão em dia ou em atraso?
2) Vocês já têm fácil os contratos/CCBs e extratos ({doc_pedir}) para a auditoria preliminar?`
      }
    },

    tributario_execucao_fiscal: {
      id: 'tributario_execucao_fiscal',
      group: '🏢 Agências & Advocacia Empresarial (B2B)',
      label: 'Execução Fiscal & Defesa Tributária (Empresas)',
      emoji: '📊',
      isB2B: true,
      commType: 'B2B',
      status: 'Em validação',
      leadExample: 'Roberto Mendes',
      commGuidance: 'Comunicação B2B de urgência estratégica para empresários/sócios: executiva e segura, foco em bloqueio de contas (SISBAJUD), penhora/leilão de bens, nulidades na CDA e embargos.',
      context: {
        nicho: 'defesa em execução fiscal e dívida ativa',
        nicho_plural: 'empresas em execução fiscal',
        oferta: 'defesa técnica tributária (embargos, exceção de pré-executividade e revisão de dívida ativa) para blindar o caixa e o patrimônio da empresa',
        dor_principal: 'sofrer cobrança judicial da Fazenda Pública com risco real de bloqueio bancário (SISBAJUD), penhora de bens, leilão e redirecionamento aos sócios',
        objetivo: 'contestar ilegalidades ou prescrições na dívida ativa, evitar bloqueios e leilões e estruturar a defesa tributária mais segura para o negócio',
        prova_social: 'reduzimos passivos inscritos em dívida ativa, desconstituímos cobranças com vícios formais e protegemos o patrimônio operacional de empresas e sócios',
        doc_pedir: 'CNPJ, número do processo de execução fiscal / CDA (Certidão de Dívida Ativa) e regime tributário atual',
        diagnostico_nome: 'diagnóstico executivo da execução fiscal e risco patrimonial',
        prazo_urgencia: 'após a citação na execução fiscal, o prazo processual corre rápido para evitar bloqueio online de contas bancárias e penhora de bens da empresa',
        modelo_honorarios: 'planejamento honorário transparente e compatível com a complexidade da defesa e o patrimônio protegido',
        pergunta_situacao_1: 'A empresa já recebeu citação judicial da execução fiscal ou ainda está na fase de inscrição em dívida ativa / notificação da Fazenda?',
        pergunta_situacao_2: 'Qual o tributo e o valor aproximado cobrado (Federal/PGFN, Estadual/ICMS ou Municipal/ISS) e qual o regime da empresa hoje?',
        pergunta_dor: 'Já houve algum bloqueio em conta bancária, restrição de veículo/imóvel ou risco de redirecionamento para o CPF dos sócios?',
        objecao_especifica: '4️⃣ "Meu contador já está olhando parcelamento na Receita/Fazenda":\n"O contador é fundamental na rotina fiscal, #primeiroNome, mas na execução fiscal existe um processo judicial correndo com prazos de defesa técnica (embargos, prescrição, nulidade da CDA e proteção dos bens dos sócios). Muitas empresas parcelam dívidas que já estavam prescritas ou com juros ilegais por falta de auditoria jurídica antes."',
        tom: 'executivo'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação, #primeiroNome. Aqui é {seu_nome}, da {sua_empresa}.

Recebi sua solicitação sobre {nicho}. Em casos de dívida ativa e execução fiscal, a agilidade na análise técnica faz toda a diferença para evitar bloqueio de contas e penhora de bens.

A empresa já recebeu citação judicial de execução fiscal ou está em fase de notificação/inscrição em dívida ativa?`,
        'sc-qualificacao': `Entendi o cenário, #primeiroNome. Para nossa equipe tributária mapear nulidades, prescrição e a estratégia para {objetivo}, me confirma 2 pontos:

1) A cobrança é federal (PGFN/Receita), estadual ou municipal, e qual o valor aproximado envolvido?
2) Você tem em mãos o número do processo ou a CDA ({doc_pedir}) para fazermos o levantamento antes da nossa reunião?`
      }
    },

    empresarial_registro_marca: {
      id: 'empresarial_registro_marca',
      group: '🏢 Agências & Advocacia Empresarial (B2B)',
      label: 'Registro de Marca no INPI (Empresarial)',
      emoji: '™️',
      isB2B: true,
      commType: 'B2B',
      status: 'Não validada',
      leadExample: 'Thiago Almeida',
      commGuidance: 'Comunicação B2B para donos de negócios e criadores de marca: consultiva e patrimonial, foco em exclusividade nacional por 10 anos, risco de perder o nome/fachada/Instagram e valorização do negócio.',
      context: {
        nicho: 'registro de marca no INPI',
        nicho_plural: 'empresas e marcas',
        oferta: 'busca de anterioridade, protocolo técnico no INPI e proteção jurídica completa da marca em todo o território nacional',
        dor_principal: 'investir anos construindo nome, logotipo e reputação sem registro no INPI e correr o risco de um concorrente registrar antes e proibir o uso da marca',
        objetivo: 'garantir a propriedade exclusiva da marca no INPI por 10 anos renováveis, valorizar o ativo da empresa e blindar contra cópias e concorrência desleal',
        prova_social: 'realizamos buscas técnicas de anterioridade e conduzimos processos de registro no INPI protegendo nomes e logotipos de empresas contra cópias e notificações',
        doc_pedir: 'nome da marca, logotipo (se houver), ramo de atuação/produtos e CNPJ (ou CPF)',
        diagnostico_nome: 'consulta de viabilidade e busca de anterioridade no INPI',
        prazo_urgencia: 'no Brasil vale a regra de quem protocola primeiro no INPI — adiar o registro deixa o nome da sua empresa vulnerável a concorrentes ou notificações extrajudiciais',
        modelo_honorarios: 'investimento claro e previsível com acompanhamento completo do protocolo até a concessão do certificado no INPI',
        pergunta_situacao_1: 'Qual é o nome da marca que você quer proteger e há quanto tempo ela já está sendo usada no mercado?',
        pergunta_situacao_2: 'Em qual segmento/ramo sua empresa atua e você já chegou a fazer alguma busca de anterioridade no INPI?',
        pergunta_dor: 'Você já imaginou o prejuízo se outra empresa registrar esse nome antes e exigir a troca de fachada, domínio, embalagens e redes sociais?',
        objecao_especifica: '4️⃣ "Mas eu já tenho CNPJ / domínio .com.br / Instagram registrado":\n"Esse é o erro mais comum entre empresários, #primeiroNome! O CNPJ na Junta Comercial e o domínio não dão propriedade sobre a marca. Apenas o certificado do INPI garante exclusividade nacional e impede que terceiros registrem o seu nome e te obriguem a parar de usar."',
        tom: 'consultivo'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}!

Vi seu interesse em proteger a marca da sua empresa através do {nicho}. Como no Brasil o direito é de quem protocola primeiro, o primeiro passo é checar a disponibilidade real nas classes certas do INPI.

Qual é o nome da sua marca e em qual segmento de mercado você atua hoje?`,
        'sc-qualificacao': `Excelente, #primeiroNome! Para realizarmos a {diagnostico_nome} e garantir {objetivo}, me confirma só 2 detalhes:

1) A marca tem logotipo definido ou você quer registrar apenas o nome (nominativa) ou nome + logo (mista)?
2) O registro será feito no CNPJ (MEI/ME/EPP/LTDA) ou no CPF? ({doc_pedir})`
      }
    },

    // =========================================================================
    // 2. PREVIDENCIÁRIO — INSS & BENEFÍCIOS (B2C — 11 TESES)
    // =========================================================================
    prev_bpc_autismo_tdah: {
      id: 'prev_bpc_autismo_tdah',
      group: '⚖️ Previdenciário — INSS & Benefícios (B2C)',
      label: 'BPC / LOAS — Autismo (TEA) e TDAH',
      emoji: '🧩',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Mariana Souza',
      commGuidance: 'Comunicação B2C sensível e acolhedora para mães/pais/responsáveis: linguagem simples, foco no amparo financeiro mensal (1 salário mínimo) para terapias e cuidados, sem medo de custos iniciais.',
      context: {
        nicho: 'BPC/LOAS para Autismo (TEA) ou TDAH',
        nicho_plural: 'famílias buscando BPC/LOAS (TEA/TDAH)',
        oferta: 'orientação completa e acompanhamento para conseguir o BPC/LOAS (1 salário mínimo mensal) para pessoas com Autismo (TEA) ou TDAH',
        dor_principal: 'arcar sozinho(a) com terapias, medicamentos e cuidados sem o apoio do benefício assistencial ou ter o pedido negado injustamente pelo INSS',
        objetivo: 'garantir o benefício mensal de 1 salário mínimo no INSS (mesmo sem nunca ter contribuído) para dar mais dignidade e suporte ao tratamento',
        prova_social: 'já ajudamos dezenas de famílias de crianças e adultos com TEA e TDAH a conquistarem o BPC/LOAS, inclusive após negativas injustas no INSS',
        doc_pedir: 'laudo médico com CID (TEA/TDAH), relatórios de terapias/escola, RG/CPF da família e comprovante do CadÚnico',
        diagnostico_nome: 'análise gratuita dos requisitos do BPC/LOAS',
        prazo_urgencia: 'quanto antes o pedido correto for protocolado, mais cedo começa a contar a data de direito ao benefício e aos atrasados',
        modelo_honorarios: 'análise inicial transparente e sem surpresas — explicamos tudo com calma antes de qualquer passo, pensado para a realidade da família',
        pergunta_situacao_1: 'Esse benefício é para o seu filho(a) ou outro familiar? Qual a idade e já possui laudo médico com o diagnóstico (TEA ou TDAH)?',
        pergunta_situacao_2: 'Vocês já têm inscrição atualizada no CadÚnico (CRAS) e quantas pessoas moram na mesma casa hoje?',
        pergunta_dor: 'Você já chegou a dar entrada no INSS e recebeu uma negativa, ou seria o primeiro pedido?',
        objecao_especifica: '4️⃣ "Me disseram que a renda da minha família passa um pouco de 1/4 do salário mínimo":\n"Muitas famílias desistem por causa disso, #primeiroNome, mas na Justiça é possível descontar gastos comprovados com saúde, terapias, fraldas e medicamentos — e o juiz analisa a realidade da família, não só a conta seca do INSS. Por isso fazemos a análise completa do seu caso!"',
        tom: 'amigavel'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da equipe de atendimento da {sua_empresa}! 👋

Vi que você procurou informações sobre o {nicho} (benefício de 1 salário mínimo mensal pelo INSS).

Pode ficar tranquilo(a), vou te explicar tudo de forma bem simples. Me conta rapidinho: o benefício seria para seu filho(a) ou outro familiar, e vocês já têm o laudo médico em mãos?`,
        'sc-qualificacao': `Obrigado por compartilhar, #primeiroNome! Sei o quanto a rotina de cuidados e terapias exige dedicação.

Para nossa equipe verificar direitinho se a família já preenche os requisitos do BPC/LOAS, me confirma só 2 coisas:
1) Vocês já estão inscritos no CadÚnico (no CRAS) e quantas pessoas moram na casa?
2) Já chegou a fazer algum pedido no Meu INSS antes ou seria a primeira vez?`
      }
    },

    prev_bpc_idoso: {
      id: 'prev_bpc_idoso',
      group: '⚖️ Previdenciário — INSS & Benefícios (B2C)',
      label: 'BPC / LOAS — Idoso (65+ anos)',
      emoji: '👴',
      isB2B: false,
      commType: 'B2C',
      status: 'Não validada',
      leadExample: 'Sr. Antônio Carlos',
      commGuidance: 'Comunicação B2C muito simples, respeitosa e paciente (muitas vezes falada com o idoso ou filho/neto): frases curtas, áudio claro, foco em garantir 1 salário mínimo mensal sem precisar de contribuição ao INSS.',
      context: {
        nicho: 'BPC/LOAS para Idoso (65 anos ou mais)',
        nicho_plural: 'idosos buscando BPC/LOAS',
        oferta: 'assessoria jurídica para conquistar o BPC/LOAS do Idoso (1 salário mínimo mensal sem precisar ter contribuído ao INSS)',
        dor_principal: 'chegar aos 65 anos sem renda própria para remédios e despesas básicas ou enfrentar negativa burocrática do INSS por erro no CadÚnico',
        objetivo: 'garantir 1 salário mínimo todo mês com segurança para dar tranquilidade e independência ao idoso',
        prova_social: 'ajudamos idosos em todo o país a destravarem o BPC/LOAS no INSS e na Justiça, mesmo quando o pedido inicial foi negado por cálculo de renda',
        doc_pedir: 'RG e CPF do idoso e de quem mora na casa, comprovante atualizado do CadÚnico e comprovantes de renda/gastos com remédios',
        diagnostico_nome: 'verificação gratuita de direito ao BPC/LOAS Idoso',
        prazo_urgencia: 'cada mês sem protocolar o pedido corretamente é um salário mínimo mensal que o idoso deixa de receber',
        modelo_honorarios: 'atendimento humano e transparente, sem burocracia e explicado com clareza antes de qualquer assinatura',
        pergunta_situacao_1: 'O benefício é para você mesmo(a) ou para um familiar (pai, mãe, avô/avó)? A pessoa já completou 65 anos de idade?',
        pergunta_situacao_2: 'Quem mora na mesma casa hoje e já existe cadastro atualizado no CadÚnico (CRAS)?',
        pergunta_dor: 'Vocês já tentaram pedir no INSS antes e foi negado, ou ainda vão fazer o primeiro pedido?',
        objecao_especifica: '4️⃣ "O idoso nunca pagou INSS, tem direito mesmo?":\n"Sim, #primeiroNome! O BPC/LOAS é um benefício assistencial previsto em lei justamente para quem tem 65 anos ou mais e não tem renda suficiente — não precisa ter contribuído nenhum mês para o INSS."',
        tom: 'amigavel'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}! 👋

Vi seu contato sobre o {nicho}, que garante 1 salário mínimo por mês mesmo para quem nunca pagou INSS.

Me conta rapidinho: esse atendimento é para você ou para algum familiar, e a pessoa já tem 65 anos ou mais?`
      }
    },

    prev_aposentadoria: {
      id: 'prev_aposentadoria',
      group: '⚖️ Previdenciário — INSS & Benefícios (B2C)',
      label: 'Aposentadoria Geral (Idade & Regras de Transição)',
      emoji: '⚖️',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'José Roberto',
      commGuidance: 'Comunicação B2C consultiva e segura: foco em não perder dinheiro na regra errada após a Reforma da Previdência (EC 103/2019), verificar CNIS e garantir o maior benefício possível.',
      context: {
        nicho: 'aposentadoria no INSS',
        nicho_plural: 'segurados próximos da aposentadoria',
        oferta: 'análise completa de aposentadoria (idade, pontos, idade progressiva e pedágios 50%/100%) e encaminhamento seguro no INSS',
        dor_principal: 'dar entrada sozinho no Meu INSS e acabar tendo o pedido negado ou receber um valor muito menor do que teria direito pela regra certa',
        objetivo: 'conquistar a aposentadoria na melhor regra de transição da Reforma da Previdência e com o maior valor possível',
        prova_social: 'ajudamos centenas de trabalhadores a descobrirem tempo de contribuição esquecido no CNIS e conquistarem aposentadorias com valores mais altos e sem erros',
        doc_pedir: 'RG/CPF, extrato do CNIS (Meu INSS), Carteiras de Trabalho (CTPS) e carnês pagos',
        diagnostico_nome: 'análise completa do seu tempo e regras de aposentadoria',
        prazo_urgencia: 'as regras de transição da Reforma mudam todo ano (pontos e idade mínima sobem) — deixar para depois pode atrasar ou reduzir o valor da sua aposentadoria',
        modelo_honorarios: 'começamos sempre com uma análise clara do seu histórico no INSS para você saber exatamente quanto tempo tem e qual o melhor caminho antes de decidir',
        pergunta_situacao_1: 'Qual a sua idade hoje e aproximadamente quantos anos de carteira assinada ou contribuição ao INSS você já soma?',
        pergunta_situacao_2: 'Você chegou a trabalhar em algum período rural, insalubre/perigoso ou sem registro que não aparece direito no INSS?',
        pergunta_dor: 'Você já chegou a fazer algum pedido ou simulação no Meu INSS que foi negado ou deu um valor abaixo do que você esperava?',
        objecao_especifica: '4️⃣ "Eu mesmo posso pedir pelo aplicativo Meu INSS":\n"Pode sim, #primeiroNome, mas o simulador do Meu INSS erra muito: ele costuma ignorar períodos antigos, tempo especial/rural e vínculos com indicador pendente — o que faz muita gente ter o pedido negado ou aceitar um valor menor para o resto da vida. A análise técnica garante que nenhum mês ou real fique para trás."',
        tom: 'amigavel'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da equipe da {sua_empresa}! 👋

Vi seu interesse em orientação sobre {nicho}. Depois da Reforma da Previdência existem várias regras de transição (idade, pontos, pedágio), e escolher o caminho certo faz toda a diferença no valor do benefício.

Me conta rapidinho: qual a sua idade hoje e há mais ou menos quantos anos você contribui com o INSS?`
      }
    },

    prev_aposentadoria_rural: {
      id: 'prev_aposentadoria_rural',
      group: '⚖️ Previdenciário — INSS & Benefícios (B2C)',
      label: 'Aposentadoria Rural (Homem 60a / Mulher 55a)',
      emoji: '🌾',
      isB2B: false,
      commType: 'B2C',
      status: 'Não validada',
      leadExample: 'Dona Francisca',
      commGuidance: 'Comunicação B2C muito simples, acolhedora e respeitosa: foco na redução de 5 anos na idade (55 mulher / 60 homem), sem precisar ter pago carnê para quem trabalhou na roça em economia familiar.',
      context: {
        nicho: 'aposentadoria rural',
        nicho_plural: 'trabalhadores rurais',
        oferta: 'organização de provas rurais e encaminhamento completo da aposentadoria rural (55 anos mulher / 60 anos homem)',
        dor_principal: 'ter trabalhado uma vida inteira na roça e ter o pedido negado pelo INSS por falta de organização dos documentos rurais',
        objetivo: 'garantir a aposentadoria rural 5 anos mais cedo (mesmo sem contribuições diretas em economia familiar) com segurança',
        prova_social: 'conseguimos aposentadorias rurais para trabalhadores e famílias do campo que tiveram o pedido travado ou negado pelo INSS',
        doc_pedir: 'RG/CPF, documentos que provem a atividade na roça (notas de produtor, contrato de arrendamento, declaração de sindicato rural, ITR/CCIR, certidões antigas) e CNIS',
        diagnostico_nome: 'avaliação gratuita dos seus documentos rurais',
        prazo_urgencia: 'quem já atingiu 55 anos (mulher) ou 60 anos (homem) com 15 anos de lida rural já pode dar entrada — cada mês parado é um benefício que deixa de entrar',
        modelo_honorarios: 'atendimento simples, próximo e explicado com total clareza — sem complicação para quem é do campo',
        pergunta_situacao_1: 'Qual a sua idade hoje (ou do familiar) e há quantos anos trabalha ou trabalhou na roça/atividade rural?',
        pergunta_situacao_2: 'O trabalho sempre foi em regime de economia familiar (roça própria/arrendada/meia) ou também teve períodos de carteira assinada na cidade?',
        pergunta_dor: 'Vocês já tentaram pedir no INSS antes ou ainda têm dúvida de quais papéis servem para provar o tempo na roça?',
        objecao_especifica: '4️⃣ "Eu não tenho quase nenhum papel da roça no meu nome":\n"Fica tranquilo(a), #primeiroNome! Muita gente não sabe, mas certidão de casamento, nascimento dos filhos, histórico escolar, documento de terra dos pais ou declaração do sindicato servem como início de prova material. Na análise a gente ajuda você a levantar tudo o que vale!"',
        tom: 'amigavel'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}! 👋

Vi que você procurou ajuda sobre {nicho} (55 anos para mulher e 60 anos para homem, com 15 anos de atividade no campo).

Me conta rapidinho: esse pedido é para você ou para um familiar, e qual a idade hoje?`
      }
    },

    prev_aposentadoria_esp_industria: {
      id: 'prev_aposentadoria_esp_industria',
      group: '⚖️ Previdenciário — INSS & Benefícios (B2C)',
      label: 'Aposentadoria Especial — Indústria (Agentes Nocivos)',
      emoji: '🏭',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Marcos Vinícius',
      commGuidance: 'Comunicação B2C direta e técnica na medida certa: foco em quem trabalhou exposto a ruído, calor, químicos ou poeira na indústria — valorizar o direito ao tempo reduzido (25 anos) e conversão do tempo especial com PPP/LTCAT.',
      context: {
        nicho: 'aposentadoria especial na indústria',
        nicho_plural: 'trabalhadores industriais',
        oferta: 'revisão de PPP/LTCAT e encaminhamento de aposentadoria especial (ou conversão de tempo insalubre) para trabalhadores da indústria',
        dor_principal: 'trabalhar décadas exposto a ruído intenso, calor ou produtos químicos e ver o INSS recusar o tempo especial por erros no PPP da empresa',
        objetivo: 'reconhecer cada ano trabalhado em ambiente nocivo (25 anos ou conversão) para se aposentar mais cedo e com valor melhor',
        prova_social: 'reconhecemos tempo especial de metalúrgicos, operadores industriais e técnicos mesmo quando o INSS havia negado por conta de EPI no PPP',
        doc_pedir: 'RG/CPF, Carteiras de Trabalho, CNIS e os PPPs (Perfil Profissiográfico Previdenciário) ou LTCAT das empresas',
        diagnostico_nome: 'auditoria técnica do seu tempo especial e PPPs',
        prazo_urgencia: 'quanto mais o tempo passa, mais difícil fica conseguir PPP corrigido se a fábrica fechar ou mudar de razão social',
        modelo_honorarios: 'análise inicial técnica para conferir se os seus PPPs e períodos realmente fecham o direito antes de qualquer decisão',
        pergunta_situacao_1: 'Qual a sua idade hoje, em qual setor/função da indústria você trabalha(ou) e a quais agentes ficava exposto (ruído, calor, químicos, óleo/graxa)?',
        pergunta_situacao_2: 'Ao todo, quantos anos você já trabalhou nesse tipo de ambiente e você já tem os PPPs emitidos pelas empresas?',
        pergunta_dor: 'Você já chegou a pedir a aposentadoria especial no INSS e eles desconsideraram o tempo insalubre por causa de EPI ou falta de documento?',
        objecao_especifica: '4️⃣ "A empresa disse que fornecia protetor auricular/EPI, então não dá direito":\n"O INSS usa muito essa desculpa, #primeiroNome, mas o STF já decidiu que no caso de ruído acima do limite legal, o EPI não retira o direito à aposentadoria especial! Por isso é essencial analisar o seu PPP tecnicamente."',
        tom: 'consultivo'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}! 👋

Vi seu contato sobre {nicho} para quem trabalhou exposto a ruído, calor ou produtos químicos.

Me conta rapidinho: qual é (ou era) a sua função na indústria e há mais ou menos quantos anos você trabalha exposto a esses agentes?`
      }
    },

    prev_aposentadoria_esp_caminhoneiros: {
      id: 'prev_aposentadoria_esp_caminhoneiros',
      group: '⚖️ Previdenciário — INSS & Benefícios (B2C)',
      label: 'Aposentadoria Especial — Caminhoneiros',
      emoji: '🚛',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Sérgio Rodrigues',
      commGuidance: 'Comunicação B2C prática, respeitosa e direta (caminhoneiro muitas vezes está na estrada — prefira áudios curtos e ligação rápida): foco nos 25 anos de estrada, CLT ou autônomo, sem enrolação.',
      context: {
        nicho: 'aposentadoria especial para caminhoneiros',
        nicho_plural: 'motoristas de caminhão',
        oferta: 'reconhecimento dos 25 anos de estrada (CLT ou autônomo) para aposentadoria especial de caminhoneiro',
        dor_principal: 'rodar décadas na estrada enfrentando vibração, ruído e carga pesada/perigosa e o INSS não reconhecer o tempo especial de caminhoneiro',
        objetivo: 'comprovar o tempo especial na boleia (CLT ou autônomo) e garantir a aposentadoria mais cedo e com o valor justo',
        prova_social: 'ajudamos motoristas de caminhão empregados e autônomos a comprovarem os 25 anos de atividade especial e destravarem a aposentadoria no INSS',
        doc_pedir: 'RG/CPF, CNH (categorias C/D/E), CNIS, PPP/LTCAT (se CLT) ou notas fiscais/contratos de frete/recibos e carnês INSS (se autônomo)',
        diagnostico_nome: 'análise rápida do seu tempo de estrada no INSS',
        prazo_urgencia: 'reunir provas de tempo na estrada (PPPs de transportadoras antigas ou notas de frete) fica mais difícil com o tempo — além de cada mês adiado atrasar seu benefício',
        modelo_honorarios: 'atendimento direto e transparente pensado para quem vive na estrada — tudo pode ser resolvido 100% pelo WhatsApp',
        pergunta_situacao_1: 'Qual a sua idade hoje e há quantos anos você dirige caminhão (como registrado em transportadora ou como autônomo)?',
        pergunta_situacao_2: 'Você transportava carga geral, carga perigosa/inflamável ou caminhão pesado/carreta, e mantinha as contribuições do INSS em dia?',
        pergunta_dor: 'Você já chegou a pedir a aposentadoria no INSS e teve o tempo de caminhoneiro cortado ou negado?',
        objecao_especifica: '4️⃣ "Eu sou caminhoneiro autônomo e não tenho PPP":\n"Muita gente acha que autônomo não consegue, #primeiroNome, mas é possível comprovar a atividade especial com contratos de frete, notas fiscais, recibos, CNH e laudo técnico (LTCAT) feito por engenheiro do trabalho. Nós orientamos esse passo a passo completo!"',
        tom: 'direto'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo certo na estrada? Aqui é {seu_nome}, da {sua_empresa}! 🚛

Vi seu contato sobre {nicho} (25 anos na profissão). Sei que o seu tempo é corrido, então vou ser bem direto:

Hoje qual é a sua idade e há quantos anos você trabalha como motorista de caminhão (CLT ou autônomo)?`
      }
    },

    prev_auxilio_doenca: {
      id: 'prev_auxilio_doenca',
      group: '⚖️ Previdenciário — INSS & Benefícios (B2C)',
      label: 'Auxílio-Doença (Incapacidade) & Auxílio-Acidente',
      emoji: '🩺',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Cláudio Ferreira',
      commGuidance: 'Comunicação B2C extremamente acolhedora e urgente: o lead está doente ou com sequela, sem trabalhar e sem renda (muitas vezes após perícia injusta do INSS). Foco em laudos/CID, destravar benefício e receber retroativos.',
      context: {
        nicho: 'auxílio-doença ou auxílio-acidente no INSS',
        nicho_plural: 'segurados afastados por doença ou acidente',
        oferta: 'recurso e ação judicial para conceder ou restabelecer auxílio-doença (incapacidade temporária), aposentadoria por invalidez ou auxílio-acidente',
        dor_principal: 'estar sem condições de trabalhar por doença ou acidente e ver o INSS negar ou cortar o benefício na perícia, ficando sem renda para o sustento',
        objetivo: 'garantir a concessão ou volta do benefício do INSS com perícia judicial justa e recebimento dos valores atrasados',
        prova_social: 'revertemos dezenas de perícias injustas do INSS, garantindo auxílio-doença, auxílio-acidente e atrasados para trabalhadores afastados',
        doc_pedir: 'RG/CPF, laudos e atestados médicos recentes com CID, exames, CNIS e carta de indeferimento/alta do INSS (se já passou por perícia)',
        diagnostico_nome: 'análise urgente dos seus laudos e da situação no INSS',
        prazo_urgencia: 'ficar meses sem recorrer ou sem manter a qualidade de segurado pode fazer você perder atrasados e até o direito ao benefício',
        modelo_honorarios: 'sabemos que quem está afastado está com o orçamento apertado — por isso trabalhamos com transparência total e condições pensadas para essa fase',
        pergunta_situacao_1: 'Qual problema de saúde ou acidente está te impedindo de trabalhar hoje e há quanto tempo você está afastado(a)?',
        pergunta_situacao_2: 'Você já passou por perícia no INSS e o benefício foi negado/cortado, ou ainda vai fazer o primeiro pedido?',
        pergunta_dor: 'Você tem laudo médico recente indicando o CID e a necessidade de afastamento (ou sequela permanente)?',
        objecao_especifica: '4️⃣ "O perito do INSS olhou por 2 minutos e disse que estou apto":\n"Infelizmente isso acontece todos os dias no INSS, #primeiroNome! Na Justiça, você passa por um médico perito imparcial nomeado pelo juiz — que analisa seus exames e laudos com calma — e ainda podemos cobrar os valores desde a data em que o INSS cortou indevidamente."',
        tom: 'amigavel'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}.

Vi que você entrou em contato buscando ajuda com {nicho}. Sei o quanto é difícil estar enfrentando um problema de saúde e ainda ter que lidar com a burocracia do INSS.

Me conta rapidinho: qual é o problema de saúde/acidente hoje e o INSS já chegou a negar ou cortar o seu benefício na perícia?`
      }
    },

    prev_salario_maternidade: {
      id: 'prev_salario_maternidade',
      group: '⚖️ Previdenciário — INSS & Benefícios (B2C)',
      label: 'Salário-Maternidade (Geral / Desempregada / MEI)',
      emoji: '🤱',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Juliana Oliveira',
      commGuidance: 'Comunicação B2C carinhosa, leve e rápida: mães recém-paridas ou gestantes têm pouco tempo e precisam de clareza (120 dias de benefício, inclusive para quem está desempregada no período de graça ou MEI).',
      context: {
        nicho: 'salário-maternidade pelo INSS',
        nicho_plural: 'mães seguradas do INSS',
        oferta: 'verificação de direito e pedido completo de salário-maternidade (120 dias de benefício por parto, adoção ou guarda)',
        dor_principal: 'estar cuidando do bebê sem saber que tem direito ao salário-maternidade (mesmo desempregada ou MEI) ou ter o pedido negado pelo INSS',
        objetivo: 'receber integralmente os 120 dias de salário-maternidade no INSS (ou valores retroativos se o bebê já nasceu há até 5 anos)',
        prova_social: 'ajudamos dezenas de mães (desempregadas, MEIs e autônomas) a receberem o salário-maternidade no INSS de forma rápida e sem dor de cabeça',
        doc_pedir: 'RG/CPF, certidão de nascimento do bebê (ou termo de adoção/guarda), Carteira de Trabalho e extrato CNIS',
        diagnostico_nome: 'consulta gratuita de direito ao salário-maternidade',
        prazo_urgencia: 'o salário-maternidade pode ser pedido até 5 anos após o parto, mas quanto antes verificarmos seu CNIS, mais rápido o valor cai na sua conta',
        modelo_honorarios: 'sem custo para verificar o seu direito — explicamos tudo com total transparência pelo WhatsApp mesmo',
        pergunta_situacao_1: 'Parabéns pelo bebê! Ele(a) já nasceu (ou está previsto para quando)? Se já nasceu, qual a data de nascimento?',
        pergunta_situacao_2: 'Antes do parto você trabalhava de carteira assinada, pagava MEI/autônoma ou estava desempregada após ter trabalhado registrada?',
        pergunta_dor: 'Você já chegou a dar entrada no Meu INSS e foi negado, ou ainda não fez o pedido?',
        objecao_especifica: '4️⃣ "Eu saí do emprego antes de engravidar, será que tenho direito mesmo?":\n"Muitas mães acham que perderam o direito, #primeiroNome, mas quem trabalhou registrada mantém o chamado período de graça no INSS (de 12 a 36 meses!). Por isso vale muito a pena checarmos o seu extrato CNIS agora."',
        tom: 'amigavel'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}! 😊

Vi que você procurou informações sobre o {nicho} (benefício de 120 dias pelo INSS).

Me conta rapidinho: o seu bebê já nasceu ou você está gestante? E você trabalhava registrada, como MEI/autônoma ou estava desempregada recentemente?`
      }
    },

    prev_salario_maternidade_pescadoras: {
      id: 'prev_salario_maternidade_pescadoras',
      group: '⚖️ Previdenciário — INSS & Benefícios (B2C)',
      label: 'Salário-Maternidade — Pescadoras Artesanais',
      emoji: '🎣',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Raimunda Nonata',
      commGuidance: 'Comunicação B2C muito simples, acolhedora e regionalmente respeitosa: explicar sem juridiquês que a pescadora artesanal é segurada especial (120 dias de benefício sem carência de contribuições, bastando comprovar a pesca nos 12 meses anteriores).',
      context: {
        nicho: 'salário-maternidade para pescadora artesanal',
        nicho_plural: 'pescadoras artesanais',
        oferta: 'encaminhamento completo do salário-maternidade (120 dias) para pescadoras artesanais como seguradas especiais do INSS',
        dor_principal: 'ter o salário-maternidade negado pelo INSS por burocracia no registro de pescadora ou não saber que tem direito mesmo sem pagar carnê',
        objetivo: 'receber os 4 meses (120 dias) de salário-maternidade no INSS para cuidar do bebê com tranquilidade',
        prova_social: 'garantimos o salário-maternidade para dezenas de pescadoras artesanais que tiveram dificuldade com a papelada ou negativa do INSS',
        doc_pedir: 'RG/CPF, certidão de nascimento do bebê e comprovantes da pesca artesanal (RGP, declaração da colônia de pescadores ou autodeclaração)',
        diagnostico_nome: 'análise gratuita dos seus documentos da pesca para o salário-maternidade',
        prazo_urgencia: 'se o seu bebê nasceu nos últimos 5 anos e você não recebeu, ainda dá tempo de buscar esse valor no INSS',
        modelo_honorarios: 'atendimento simples pelo WhatsApp, sem você precisar sair de casa, com tudo explicado antes de qualquer passo',
        pergunta_situacao_1: 'Seu bebê já nasceu ou você está grávida agora? Se já nasceu, qual a idade dele(a)?',
        pergunta_situacao_2: 'Você tem carteirinha/registro de pescadora (RGP) ou ligação com colônia de pescadores nos 12 meses antes do parto?',
        pergunta_dor: 'Você já chegou a tentar pedir no INSS antes e foi negado, ou seria a primeira vez?',
        objecao_especifica: '4️⃣ "Meu registro na colônia/RGP está atrasado ou incompleto":\n"Fica tranquila, #primeiroNome! Mesmo quando o RGP está em processo ou faltando algum papel, existem outras formas de comprovar a pesca artesanal junto ao INSS e na Justiça. Vamos olhar o que você tem hoje!"',
        tom: 'amigavel'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}! 😊

Vi seu contato sobre o {nicho} (benefício de 120 dias para mães pescadoras).

Me conta rapidinho: seu bebê já nasceu ou você está gestante? Você tem registro na colônia de pescadores ou RGP?`
      }
    },

    prev_planejamento: {
      id: 'prev_planejamento',
      group: '⚖️ Previdenciário — INSS & Benefícios (B2C)',
      label: 'Planejamento Previdenciário (Simulação & CNIS)',
      emoji: '🗓️',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Dr. Ricardo Nogueira',
      commGuidance: 'Comunicação B2C consultiva e de alto valor (público geralmente autônomo, empresário PF, servidor ou profissional liberal de renda média/alta): foco em matemática previdenciária, evitar jogar dinheiro fora pagando INSS errado e maximizar o benefício futuro.',
      context: {
        nicho: 'planejamento previdenciário completo',
        nicho_plural: 'segurados planejando a aposentadoria',
        oferta: 'estudo técnico e simulações de planejamento previdenciário (auditoria de CNIS, correção de lacunas e cálculo do melhor cenário de aposentadoria)',
        dor_principal: 'pagar INSS sem estratégia (no valor ou código errado) e descobrir tarde demais que vai receber bem menos do que poderia ou ter que trabalhar anos a mais',
        objetivo: 'descobrir a data exata, a melhor regra e o valor ideal de contribuição para conquistar a maior aposentadoria possível com segurança matemática',
        prova_social: 'através do planejamento previdenciário, clientes aumentaram significativamente o valor vitalício da aposentadoria e economizaram milhares de reais em contribuições desnecessárias',
        doc_pedir: 'RG/CPF, extrato CNIS completo (Meu INSS), Carteiras de Trabalho, carnês pagos e PPPs (se houver atividade especial)',
        diagnostico_nome: 'reunião de avaliação para o seu planejamento previdenciário',
        prazo_urgencia: 'cada mês contribuindo sem cálculo pode significar dinheiro jogado fora no INSS ou perder uma regra de transição mais vantajosa',
        modelo_honorarios: 'investimento único e transparente em um estudo personalizado que se paga rapidamente com a economia de contribuições ou aumento do benefício vitalício',
        pergunta_situacao_1: 'Qual a sua idade hoje e como você contribui atualmente para o INSS (CLT, autônomo/empresário, MEI ou servidor)?',
        pergunta_situacao_2: 'Em quantos anos você imagina se aposentar e qual é sua principal dúvida hoje: valor do benefício, tempo faltante ou quanto deve contribuir?',
        pergunta_dor: 'Você já chegou a puxar o seu CNIS no Meu INSS para ver se existem períodos faltando ou contribuições abaixo do mínimo?',
        objecao_especifica: '4️⃣ "Ainda faltam alguns anos pra eu me aposentar, não é cedo demais?":\n"Pelo contrário, #primeiroNome! O melhor momento para planejar é exatamente de 2 a 10 anos antes, porque ainda dá tempo de corrigir falhas no CNIS, ajustar o valor das contribuições e aproveitar a regra de transição que rende mais dinheiro no futuro."',
        tom: 'consultivo'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}!

Vi seu interesse em {nicho}. Hoje, com as regras da Reforma, quem contribui sem cálculo corre o risco de pagar a mais à toa ou se aposentar com valor reduzido.

Pra eu te direcionar direitinho: qual a sua idade hoje e você contribui como CLT, autônomo/empresário ou servidor público?`
      }
    },

    prev_revisao_vida_toda: {
      id: 'prev_revisao_vida_toda',
      group: '⚖️ Previdenciário — INSS & Benefícios (B2C)',
      label: 'Revisão da Vida Toda & Revisões de Benefício',
      emoji: '📈',
      isB2B: false,
      commType: 'B2C',
      status: 'Não validada',
      leadExample: 'Sr. Paulo Henrique',
      commGuidance: 'Comunicação B2C transparente, técnica e ética: verificar se o aposentado recebeu há menos de 10 anos, teve salários altos antes de julho/1994 e SEMPRE destacar cálculo prévio e análise jurídica atualizada (inclusive outras revisões de fato/erro do INSS).',
      context: {
        nicho: 'revisão de benefício do INSS (Vida Toda / cálculo)',
        nicho_plural: 'aposentados buscando revisão do benefício',
        oferta: 'auditoria previdenciária e cálculo de revisão de aposentadoria para verificar se há erro no cálculo do INSS ou tese revisional aplicável',
        dor_principal: 'ter contribuído com salários altos antes de julho de 1994 ou durante a vida toda e receber uma aposentadoria muito abaixo do esperado',
        objetivo: 'verificar com cálculo matemático exato se existe direito a revisão de fato ou de direito para aumentar o valor mensal e recuperar diferenças',
        prova_social: 'realizamos auditorias previdenciárias rigorosas que evitam ações sem chance e identificam erros reais de cálculo no benefício dos aposentados',
        doc_pedir: 'RG/CPF, carta de concessão do benefício, CNIS completo e comprovantes de salários/carteiras anteriores a julho de 1994',
        diagnostico_nome: 'cálculo prévio e análise de viabilidade revisional',
        prazo_urgencia: 'existe o prazo legal de decadência de 10 anos a contar do primeiro pagamento do benefício — após 10 anos, o direito de revisar pode prescrever',
        modelo_honorarios: 'nunca prometemos ganho antes do cálculo — primeiro fazemos a análise documental e matemática para só avançar se realmente for vantajoso pra você',
        pergunta_situacao_1: 'Em qual ano você começou a receber a sua aposentadoria do INSS (para checarmos o prazo de 10 anos)?',
        pergunta_situacao_2: 'Antes de julho de 1994 você teve salários mais altos do que depois, ou desconfia de algum período que o INSS deixou de fora na conta?',
        pergunta_dor: 'Você ainda tem a carta de concessão ou acesso ao aplicativo Meu INSS para nossa equipe conferir o cálculo?',
        objecao_especifica: '4️⃣ "Ouvi falar que a Revisão da Vida Toda mudou no STF":\n"Excelente pergunta, #primeiroNome — e faço questão de ser 100% transparente contigo! Houve sim decisões recentes no STF restringindo a Revisão da Vida Toda, mas justamente por isso nossa equipe não olha só uma tese: fazemos a auditoria completa da sua carta de concessão para checar também erros de cálculo, tempo especial ou contribuições ignoradas pelo INSS."',
        tom: 'consultivo'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}.

Vi seu contato sobre {nicho}. Antes de qualquer coisa, sempre trabalhamos com cálculo real e transparência total sobre o cenário jurídico atual.

Me conta rapidinho: em que ano você começou a receber sua aposentadoria e você teve contribuições altas antes de julho de 1994?`
      }
    },

    // =========================================================================
    // 3. TRABALHISTA — RECLAMANTE (B2C — 6 TESES)
    // =========================================================================
    trab_vinculo_geral: {
      id: 'trab_vinculo_geral',
      group: '👷 Trabalhista — Reclamante (B2C)',
      label: 'Reconhecimento de Vínculo (Geral — Sem Carteira / PJ)',
      emoji: '👷',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Lucas Pereira',
      commGuidance: 'Comunicação B2C acolhedora, sigilosa e focada nos 4 requisitos da CLT (subordinação, pessoalidade, salário e rotina fixa) + inversão de risco (êxito). Perguntas abertas conforme Manual 4juris.',
      context: {
        nicho: 'reconhecimento de vínculo empregatício (sem carteira assinada)',
        nicho_plural: 'trabalhadores sem registro em carteira',
        oferta: 'cálculo trabalhista e ação de reconhecimento de vínculo CLT para receber FGTS, 13º, férias, aviso prévio e direitos retroativos',
        dor_principal: 'trabalhar cumprindo horário e ordens como funcionário fixo, mas sem carteira assinada, perdendo FGTS, férias, 13º, INSS e seguro-desemprego',
        objetivo: 'reconhecer o vínculo na Justiça do Trabalho e receber integralmente todas as verbas que a empresa deixou de pagar',
        prova_social: 'recuperamos FGTS, 13º, férias, seguro-desemprego e indenizações para centenas de trabalhadores que atuaram sem registro ou como falso PJ',
        doc_pedir: 'prints de conversas/ordens no WhatsApp, comprovantes de pagamento/Pix, escalas de horário, fotos no local e nomes de colegas/testemunhas',
        diagnostico_nome: 'avaliação trabalhista gratuita e sigilosa do seu caso',
        prazo_urgencia: 'na Justiça do Trabalho existe prazo de até 2 anos após a saída da empresa — e cada mês que passa pode fazer você perder um mês de direitos dos últimos 5 anos',
        modelo_honorarios: 'você não precisa pagar nada para dar entrada: analisamos seu caso e atuamos no modelo de êxito (só pagamos os honorários sobre o que você receber)',
        pergunta_situacao_1: 'Você ainda está trabalhando nessa empresa hoje ou já saiu? Se saiu, há mais ou menos quanto tempo foi?',
        pergunta_situacao_2: 'Há quanto tempo você trabalha (ou trabalhou) sem carteira assinada e qual era a sua função e salário aproximado?',
        pergunta_dor: 'Durante esse período você cumpria horários/ordens fixas e ficou sem receber férias, 13º salário e FGTS?',
        objecao_especifica: '4️⃣ "Mas eu não tenho contrato assinado, era tudo combinado de boca":\n"Na Justiça do Trabalho o que vale é a realidade do dia a dia, #primeiroNome! Prints de WhatsApp recebendo ordens/escala, comprovantes de Pix do pagamento, fotos no local e testemunhas já provam o vínculo perfeitamente."',
        tom: 'consultivo'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}! 👋

Recebi seu contato sobre {nicho}. Tudo o que conversarmos aqui é 100% sigiloso.

Pra eu entender o seu cenário nessa #periodo-dia: você ainda está trabalhando na empresa ou já saiu? E qual era a sua função lá?`,
        'sc-qualificacao': `Entendi perfeitamente, #primeiroNome! Quando há horário, ordens e pagamento fixo, a lei garante todos os direitos da CLT (FGTS, férias, 13º e seguro-desemprego).

Pra nossa equipe estimar o que ficou para trás, me responde só 2 detalhes:
1) Há quanto tempo você ficou (ou está) sem registro e qual era a sua média de salário?
2) Você consegue reunir provas simples como {doc_pedir}?`
      }
    },

    trab_vinculo_garcons: {
      id: 'trab_vinculo_garcons',
      group: '👷 Trabalhista — Reclamante (B2C)',
      label: 'Reconhecimento de Vínculo — Garçons & Restaurantes',
      emoji: '🍽️',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Diego Nascimento',
      commGuidance: 'Comunicação B2C informal na medida certa, empática e direta para trabalhadores de bares/restaurantes/eventos: foco em "freela fixo" sem CLT, viradas de madrugada, falta de FGTS/férias/13º e adicional noturno.',
      context: {
        nicho: 'reconhecimento de vínculo para garçom',
        nicho_plural: 'garçons e trabalhadores de bares/restaurantes',
        oferta: 'ação trabalhista para reconhecer vínculo de garçom/atendente sem carteira assinada e cobrar FGTS, 13º, férias, horas extras e adicional noturno',
        dor_principal: 'trabalhar toda semana em bar ou restaurante como "freelancer fixo", virando noite e feriados sem carteira assinada, sem FGTS, sem férias e sem 13º',
        objetivo: 'receber todas as verbas trabalhistas atrasadas, registro do período na carteira e seus direitos completos na Justiça',
        prova_social: 'ajudamos dezenas de garçons e atendentes de bares e restaurantes a receberem FGTS, férias, 13º e horas extras que os estabelecimentos negavam pagar',
        doc_pedir: 'prints de escalas/grupos de WhatsApp do restaurante, comprovantes de Pix das diárias/semanas, fotos de uniforme e colegas que trabalharam juntos',
        diagnostico_nome: 'cálculo trabalhista gratuito do seu período como garçom',
        prazo_urgencia: 'quem já saiu tem até 2 anos para cobrar, e a cada mês que passa a prescrição de 5 anos apaga direitos lá de trás',
        modelo_honorarios: 'atendimento sigiloso e no êxito — você não desembolsa nada na entrada para cobrar o que suou para ganhar',
        pergunta_situacao_1: 'Você ainda está trabalhando nesse bar/restaurante ou já saiu? Quantos dias por semana você costumava fazer lá?',
        pergunta_situacao_2: 'Há quanto tempo você trabalha (ou trabalhou) lá sem registro e quanto tirava em média por diária/semana (incluindo gorjetas/10%)?',
        pergunta_dor: 'Você cumpria escala fixa definida pelo gerente e ficava sem receber férias, 13º, FGTS e adicional noturno?',
        objecao_especifica: '4️⃣ "O dono dizia que eu era freelancer / diarista":\n"Esse é o argumento mais usado por bares e restaurantes, #primeiroNome! Mas se você ia toda semana (3 ou mais dias fixos), recebia ordens do gerente e não podia mandar outra pessoa no seu lugar, a Justiça reconhece vínculo de emprego e manda pagar tudo!"',
        tom: 'amigavel'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}! 👋

Vi que você procurou orientação sobre {nicho}. Conversa 100% sigilosa por aqui!

Me conta rapidinho: você ainda está trabalhando no bar/restaurante ou já saiu? E quantos dias por semana você costumava trabalhar lá sem carteira assinada?`
      }
    },

    trab_vinculo_motoboys: {
      id: 'trab_vinculo_motoboys',
      group: '👷 Trabalhista — Reclamante (B2C)',
      label: 'Reconhecimento de Vínculo — Motoboys & Entregadores',
      emoji: '🏍️',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Bruno Henrique',
      commGuidance: 'Comunicação B2C ágil, direta e respeitosa (motoboy lê rápido entre corridas — mensagens curtas e áudios objetivos): foco em entregador fixo de loja/restaurante/farmácia sem CLT, periculosidade de 30% da moto, FGTS e amparo em caso de acidente.',
      context: {
        nicho: 'reconhecimento de vínculo para motoboy',
        nicho_plural: 'motoboys e entregadores fixos',
        oferta: 'ação trabalhista para motoboys sem registro em loja/restaurante/distribuidora (vínculo CLT + FGTS + 13º + férias + periculosidade 30%)',
        dor_principal: 'colocar a vida em risco todo dia no trânsito trabalhando fixo para um estabelecimento, sem carteira assinada, sem adicional de periculosidade (30%) e sem amparo',
        objetivo: 'reconhecer o vínculo CLT e receber FGTS, férias, 13º, adicional de periculosidade e todas as verbas atrasadas',
        prova_social: 'recuperamos valores altos de vínculo, FGTS e adicional de periculosidade (30%) para motoboys que trabalhavam fixos sem registro',
        doc_pedir: 'prints de escalas/pedidos no WhatsApp, comprovantes de Pix das diárias/entregas, fotos da bag/uniforme e testemunhas',
        diagnostico_nome: 'avaliação rápida e gratuita dos seus direitos como motoboy',
        prazo_urgencia: 'se você já saiu, o prazo é de 2 anos — e cada mês que passa faz sumir um mês do seu retroativo de 5 anos (incluindo periculosidade de 30%)',
        modelo_honorarios: 'você não paga nada para entrar — trabalhamos no êxito junto com você',
        pergunta_situacao_1: 'Você fazia entregas fixas para algum restaurante, farmácia, distribuidora ou transportadora específica (fora só aplicativo)? Ainda está lá ou já saiu?',
        pergunta_situacao_2: 'Há quanto tempo você trabalha(ou) lá, quantos dias por semana e qual era o valor médio da sua diária/ganho mensal?',
        pergunta_dor: 'Além de trabalhar sem carteira assinada, você também não recebia o adicional de periculosidade de 30% por trabalhar de moto?',
        objecao_especifica: '4️⃣ "Eu usava minha própria moto e recebia por entrega/diária":\n"Usar a própria moto não tira o seu direito, #primeiroNome — na verdade pode até gerar direito a reembolso de despesas/desgaste! O que define o vínculo é trabalhar de forma fixa, cumprindo horário e ordens da loja."',
        tom: 'direto'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo certo? Aqui é {seu_nome}, da {sua_empresa}! 🏍️

Vi seu contato sobre {nicho}. Conversa 100% sigilosa e direta:

Você trabalhava (ou trabalha) fixo para algum restaurante, farmácia ou empresa sem carteira assinada? Há quanto tempo?`
      }
    },

    trab_insalubridade_periculosidade: {
      id: 'trab_insalubridade_periculosidade',
      group: '👷 Trabalhista — Reclamante (B2C)',
      label: 'Adicional de Insalubridade & Periculosidade',
      emoji: '☢️',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Fabiano Costa',
      commGuidance: 'Comunicação B2C de alta conversão (baseada na Tese Oficial Insalubridade & Periculosidade): apertar a ferida do desgaste físico/risco de vida, retroativo de 5 anos, prescrição mensal, risco zero (êxito puro) e quebra de objeção do EPI/medo de ficar queimado.',
      context: {
        nicho: 'adicional de insalubridade ou periculosidade',
        nicho_plural: 'trabalhadores expostos a risco à saúde ou vida',
        oferta: 'ação trabalhista para cobrar o adicional de insalubridade (10%, 20% ou 40% — NR-15) ou periculosidade (30%) dos últimos 5 anos com reflexos',
        dor_principal: 'colocar a saúde ou a própria vida em risco todo dia no trabalho enquanto a empresa economiza deixando de pagar o adicional devido por lei',
        objetivo: 'resgatar todo o retroativo acumulado dos últimos 5 anos (com reflexos em férias, 13º e FGTS) no modelo de risco zero (êxito puro)',
        prova_social: 'conquistamos condenações com pagamento de retroativos de 5 anos de insalubridade e periculosidade, com juros e correção, para trabalhadores de diversas funções',
        doc_pedir: 'Carteira de Trabalho (digital ou física), holerites e fotos/informações do ambiente e função exercida',
        diagnostico_nome: 'cálculo gratuito do retroativo da sua insalubridade/periculosidade',
        prazo_urgencia: 'na Justiça do Trabalho, cada mês que você demora para cobrar a empresa, você perde um mês de direitos do passado que prescrevem (somem)',
        modelo_honorarios: 'trabalhamos no contrato de êxito puro: você não paga absolutamente nada agora — só recebe a nossa porcentagem combinada depois que você ganhar e o dinheiro cair na sua conta',
        pergunta_situacao_1: 'Qual é (ou era) a sua profissão/função na empresa e a quais riscos você ficava exposto (ruído, calor, produtos químicos, lixo/hospitalar, eletricidade, inflamáveis ou moto)?',
        pergunta_situacao_2: 'Você ainda está trabalhando nessa empresa ou já saiu? E quanto tempo trabalhou exposto a essas condições sem receber o adicional no holerite?',
        pergunta_dor: 'Durante o tempo em que trabalhou lá, você sentia desgaste físico, cansaço extremo, dor ou medo constante de acidente enquanto a empresa não pagava o adicional?',
        objecao_especifica: '4️⃣ "Mas a empresa dava EPI (bota, luva, máscara, protetor)...":\n"Que bom que eles davam, #primeiroNome — isso prova que eles sabiam perfeitamente que o ambiente era arriscado! Mas a lei exige muito mais que entregar EPI: eles trocavam no prazo certo e tinham laudo provando que o risco sumiu 100%? Na maioria das vezes o EPI não elimina o risco e a empresa continua devendo o adicional. Quem decide isso é o perito do juiz!"\n\n5️⃣ "Tenho medo de ficar queimado no mercado":\n"Hoje os processos são digitais e empresas de fora não ficam caçando isso. O que queima um profissional é ser desonesto, nunca exigir o salário que a lei manda pagar. Você prefere abrir mão de milhares de reais que são seus por medo de um patrão que te pagou errado?"',
        tom: 'direto'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome! Tudo bem? Sou {seu_nome}, da {sua_empresa}.

Vi que você entrou em contato para avaliar seus direitos sobre Insalubridade ou Periculosidade (risco à saúde ou de vida). Para eu te direcionar corretamente:

Qual era (ou é) a sua profissão/função na empresa e a qual tipo de risco você ficava exposto(a)?`,
        'sc-fu-d1': `#saudação #primeiroNome! Passando para te lembrar que quem trabalhou exposto a riscos tem direito a um adicional em dinheiro (insalubridade ou periculosidade) que acumula pelos últimos 5 anos de serviço.

É um valor alto que muitas empresas costumam "esconder" para economizar. Vamos dar uma olhada nos seus papéis hoje na {sua_empresa} para calcular o quanto ficou para trás?`,
        'sc-fu-d2': `#saudação #primeiroNome! Veja só: a Justiça tem dado ganho de causa para trabalhadores que colocaram a saúde ou a vida em risco sem receber o adicional correto — obrigando a empresa a pagar tudo o que devia dos últimos 5 anos com juros e correção.

A lei protege quem coloca a integridade em jogo. O seu caso pode ter direito ao mesmo resgate financeiro. Consegue falar 5 minutinhos por ligação nessa #periodo-dia?`,
        'sc-fu-d3': `#primeiroNome, uma pergunta bem séria: durante o tempo em que você trabalhou lá, você sentia desgaste físico, cansaço, dor de cabeça, falta de ar ou medo constante de sofrer um acidente?

Esses adicionais existem justamente para compensar esse desgaste que você levava para casa. Deixar isso para lá é dar dinheiro de presente para o patrão. Podemos conversar agora?`,
        'sc-fu-d5': `#saudação #primeiroNome! Quero deixar duas coisas bem claras pra você:
1️⃣ Aqui na {sua_empresa} você não paga absolutamente nada para analisar e entrar com a ação — trabalhamos no êxito puro (risco zero: se você não receber, nós também não recebemos).
2️⃣ Na Justiça do Trabalho, cada mês que você espera, você perde um mês de direitos do passado que prescrevem (somem).

Minha equipe tem uma vaga na pauta de análises de hoje. Vamos fechar os detalhes para não deixar seu dinheiro sumir?`,
        'sc-fu-d7': `#primeiroNome, como não tive seu retorno, entendo que por enquanto você preferiu não resgatar esse valor da sua insalubridade/periculosidade.

Estou encerrando seu atendimento ativo aqui na {sua_empresa} para priorizar quem quer correr atrás dos seus direitos. Se mudar de ideia e decidir buscar o que é seu por suor, meu contato continua salvo aqui. Sucesso!`
      }
    },

    trab_acidente_trabalho: {
      id: 'trab_acidente_trabalho',
      group: '👷 Trabalhista — Reclamante (B2C)',
      label: 'Acidente de Trabalho (Indenização, CAT & Estabilidade)',
      emoji: '🩹',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Anderson Silva',
      commGuidance: 'Comunicação B2C humana, protetiva e firme: o trabalhador se machucou a serviço da empresa (ou no trajeto) e teme demissão ou ficar sem renda. Foco em CAT, estabilidade de 12 meses, benefícios do INSS e indenização (moral, material, estética).',
      context: {
        nicho: 'acidente de trabalho',
        nicho_plural: 'vítimas de acidente de trabalho',
        oferta: 'defesa completa em acidente de trabalho (emissão de CAT, estabilidade de 12 meses, auxílio acidentário/auxílio-acidente e indenizações por danos morais, materiais e estéticos)',
        dor_principal: 'sofrer uma lesão trabalhando para a empresa, ficar com sequela ou gastos médicos e a empresa omitir a CAT ou tentar demitir sem indenizar',
        objetivo: 'garantir todos os direitos previdenciários e trabalhistas: estabilidade, benefícios do INSS e indenização justa pelos danos sofridos',
        prova_social: 'garantimos indenizações por danos morais/materiais, pensão por redução de capacidade e benefícios acidentários para trabalhadores que sofreram acidentes no serviço',
        doc_pedir: 'atestados e laudos médicos, exames, prontuários hospitalares, CAT (se a empresa emitiu), B.O. (se houve) e CTPS',
        diagnostico_nome: 'análise gratuita e sigilosa do seu acidente de trabalho',
        prazo_urgencia: 'registrar provas médicas e a CAT logo após o acidente (e respeitar o prazo trabalhista de 2 anos após demissão) é decisivo para comprovar o nexo causal',
        modelo_honorarios: 'atendimento sigiloso e no êxito — você não precisa tirar dinheiro do bolso agora em um momento tão delicado',
        pergunta_situacao_1: 'Sinto muito pelo que aconteceu. Como foi o acidente no trabalho, quando ocorreu e qual lesão você sofreu?',
        pergunta_situacao_2: 'A empresa chegou a emitir a CAT (Comunicação de Acidente de Trabalho) e você precisou se afastar pelo INSS?',
        pergunta_dor: 'Você ficou com alguma sequela/limitação física, teve gastos com remédios ou foi demitido(a) após voltar do afastamento?',
        objecao_especifica: '4️⃣ "A empresa se recusou a abrir a CAT / disse que a culpa foi minha":\n"A empresa quase sempre tenta se esquivar, #primeiroNome! Mas a CAT pode ser aberta até mesmo pelo sindicato, médico ou pelo próprio trabalhador, e a falta de treinamento/segurança pesa contra a empresa na Justiça. Não aceite essa pressão sem orientação."',
        tom: 'amigavel'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}.

Recebi seu contato sobre {nicho}. Primeiro, espero que você esteja se recuperando bem — tudo o que conversarmos aqui é 100% sigiloso.

Me conta rapidinho: quando aconteceu o acidente, o que houve e se a empresa chegou a emitir a CAT?`
      }
    },

    trab_doenca_ocupacional: {
      id: 'trab_doenca_ocupacional',
      group: '👷 Trabalhista — Reclamante (B2C)',
      label: 'Doença Ocupacional (Coluna, LER/DORT, Burnout)',
      emoji: '🏥',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Sandra Regina',
      commGuidance: 'Comunicação B2C empática e esclarecedora: o trabalhador adoeceu por esforço repetitivo, peso, ruído ou pressão psicológica (Burnout) e muitas vezes nem sabe que tem os mesmos direitos de um acidente de trabalho.',
      context: {
        nicho: 'doença ocupacional (adquirida ou agravada no trabalho)',
        nicho_plural: 'trabalhadores com doença ocupacional',
        oferta: 'ação de reconhecimento de doença ocupacional (nexo causal/concausal), CAT, estabilidade, benefício acidentário e indenização/pensão',
        dor_principal: 'desenvolver hérnia de disco, tendinite/LER/DORT, perda auditiva ou Burnout por causa das condições de trabalho e ser descartado(a) pela empresa sem amparo',
        objetivo: 'comprovar na perícia judicial a ligação da doença com o trabalho e garantir indenização, pensão por redução de capacidade e direitos no INSS',
        prova_social: 'reconhecemos doenças ocupacionais (coluna, ombro, LER/DORT e saúde mental) garantindo indenizações expressivas e estabilidade para trabalhadores',
        doc_pedir: 'laudos médicos com CID, exames (ressonância, ultrassom, audiometria), receitas, histórico de atestados, CAT (se houver) e CTPS',
        diagnostico_nome: 'análise gratuita e sigilosa do seu caso de doença ocupacional',
        prazo_urgencia: 'reunir os exames atuais e agir dentro do prazo trabalhista (até 2 anos da saída) é fundamental para a perícia médica comprovar o nexo com o trabalho',
        modelo_honorarios: 'atuação transparente no modelo de êxito — sem cobrança de entrada para você buscar sua reparação',
        pergunta_situacao_1: 'Qual doença ou lesão você desenvolveu (coluna, ombro/LER, audição, psicológica/Burnout) e qual era a sua atividade diária na empresa?',
        pergunta_situacao_2: 'Você ainda está trabalhando, está afastado(a) pelo INSS ou já foi demitido(a) da empresa?',
        pergunta_dor: 'Você já tem exames e laudos médicos apontando essa condição, e a empresa já te ofereceu algum suporte ou abriu CAT?',
        objecao_especifica: '4️⃣ "O médico disse que minha doença também pode ter fator genético/idade":\n"Mesmo quando o trabalho não foi a única causa, se o esforço repetitivo, peso ou estresse agravaram o problema (o que chamamos de concausa), a empresa continua responsável na Justiça do Trabalho! Por isso a análise dos seus exames é tão importante."',
        tom: 'amigavel'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}.

Vi seu contato sobre {nicho}. Muita gente não sabe, mas quando o trabalho causa ou agrava uma doença (como coluna, LER/DORT ou Burnout), a lei garante os mesmos direitos de um acidente de trabalho.

Me conta rapidinho: qual problema de saúde você desenvolveu e qual era sua função na empresa?`
      }
    },

    // =========================================================================
    // 4. BANCÁRIO & FINANCEIRO PF (B2C — 6 TESES)
    // =========================================================================
    bancario_rmc: {
      id: 'bancario_rmc',
      group: '🏦 Bancário & Financeiro PF (B2C)',
      label: 'Ação de RMC / RCC (Cartão Consignado & Margem)',
      emoji: '💳',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Dona Maria Helena',
      commGuidance: 'Comunicação B2C acolhedora e didática para aposentados, pensionistas e servidores: explicar sem juridiquês a "dívida infinita" da Reserva de Margem Consignável (RMC/RCC), cancelamento do desconto e devolução em dobro.',
      context: {
        nicho: 'ação de RMC / cartão consignado no benefício ou contracheque',
        nicho_plural: 'aposentados e servidores com desconto de RMC',
        oferta: 'cancelamento do desconto abusivo de RMC/RCC, revisão de margem consignável (limite legal de 30% + 5%), devolução em dobro e indenização',
        dor_principal: 'ter um desconto "infinito" de cartão consignado (RMC/RCC) todo mês no benefício do INSS ou contracheque sem nunca diminuir a dívida',
        objetivo: 'encerrar esse desconto abusivo na folha, recuperar em dobro o que foi descontado indevidamente e buscar indenização por danos morais',
        prova_social: 'cancelamos descontos intermináveis de RMC/RCC contra grandes bancos e recuperamos valores em dobro para centenas de aposentados e servidores',
        doc_pedir: 'RG/CPF, extrato de empréstimos consignados (HISCON no Meu INSS) ou contracheque/holerite e extratos bancários',
        diagnostico_nome: 'análise gratuita do seu extrato de consignados (HISCON/contracheque)',
        prazo_urgencia: 'cada mês que passa com o desconto de RMC ativo é mais dinheiro saindo da sua aposentadoria ou salário sem quitar o valor principal',
        modelo_honorarios: 'fazemos primeiro a análise gratuita do seu extrato para confirmar se realmente existe abuso de RMC antes de qualquer compromisso',
        pergunta_situacao_1: 'Você é aposentado(a)/pensionista do INSS ou servidor público? Aparece no seu extrato um desconto chamado RMC, RCC ou "Cartão Consignado"?',
        pergunta_situacao_2: 'Há mais ou menos quanto tempo esse valor está sendo descontado todo mês e qual o banco que faz a cobrança?',
        pergunta_dor: 'Você pediu um empréstimo consignado normal e só depois percebeu que colocaram um cartão que nunca termina de pagar?',
        objecao_especifica: '4️⃣ "Mas eu cheguei a receber um valor na conta / saquei no banco":\n"Mesmo quando você recebeu o dinheiro, #primeiroNome, se o banco te vendeu um cartão consignado (RMC) escondido achando que era empréstimo normal, a Justiça manda transformar em empréstimo comum com juros normais e devolver tudo o que você pagou a mais!"',
        tom: 'amigavel'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}! 👋

Vi que você entrou em contato sobre {nicho} (aquele desconto de cartão consignado que não acaba nunca no benefício ou holerite).

Pra eu te ajudar rapidinho: você é aposentado(a)/pensionista do INSS ou servidor público? E já identificou qual banco está fazendo esse desconto?`
      }
    },

    bancario_superendividamento_servidores: {
      id: 'bancario_superendividamento_servidores',
      group: '🏦 Bancário & Financeiro PF (B2C)',
      label: 'Superendividamento — Servidores Públicos',
      emoji: '🏛️',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Prof. Marcelo Tavares',
      commGuidance: 'Comunicação B2C consultiva, respeitosa e sem julgamento (servidores sentem vergonha das dívidas): foco na Lei do Superendividamento (proteção do mínimo existencial, plano único de até 5 anos e fôlego no contracheque).',
      context: {
        nicho: 'Lei do Superendividamento para servidores públicos',
        nicho_plural: 'servidores públicos superendividados',
        oferta: 'ação de repactuação global de dívidas pela Lei do Superendividamento para limitar descontos e preservar o sustento da família',
        dor_principal: 'receber o contracheque praticamente zerado por causa da bola de neve de consignados e empréstimos bancários, comprometendo o sustento básico da casa',
        objetivo: 'reunir todos os credores em um plano judicial justo de pagamento (até 5 anos), reduzir descontos sufocantes e recuperar sua paz financeira',
        prova_social: 'ajudamos servidores públicos municipais, estaduais e federais a limitarem descontos abusivos no contracheque e reorganizarem suas dívidas pela Lei do Superendividamento',
        doc_pedir: 'RG/CPF, últimos 3 contracheques/holerites, lista dos bancos/empréstimos e comprovantes das despesas essenciais da família',
        diagnostico_nome: 'análise sigilosa do seu contracheque e enquadramento na Lei do Superendividamento',
        prazo_urgencia: 'continuar fazendo novos refinanciamentos para tapar buraco só aumenta a dívida — agir logo trava o sangramento no seu salário',
        modelo_honorarios: 'sabemos exatamente o aperto no seu orçamento hoje — por isso nossa proposta é estruturada para caber na sua realidade e não criar mais uma dívida',
        pergunta_situacao_1: 'Você é servidor público municipal, estadual ou federal? Hoje aproximadamente qual porcentagem do seu salário está indo para consignados e bancos?',
        pergunta_situacao_2: 'Os descontos hoje são apenas direto na folha (consignado) ou também estão comendo o salário na conta corrente/cartões?',
        pergunta_dor: 'Esse nível de descontos já está comprometendo despesas básicas da casa como alimentação, aluguel, escola ou saúde?',
        objecao_especifica: '4️⃣ "Tenho medo de sujar meu nome ou isso me prejudicar no órgão público":\n"Fica tranquilo(a), #primeiroNome! A Lei do Superendividamento (Lei 14.181/21) é um direito federal criado justamente para proteger o consumidor de boa-fé que quer pagar, mas precisa preservar o sustento da família — e não traz nenhum prejuízo ao seu cargo público."',
        tom: 'consultivo'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}.

Vi seu contato sobre {nicho}. Tudo o que conversarmos aqui é 100% sigiloso e sem nenhum julgamento — nossa missão é devolver fôlego ao seu salário dentro da lei.

Hoje você é servidor municipal, estadual ou federal, e mais ou menos quanto do seu contracheque está comprometido com empréstimos?`
      }
    },

    bancario_busca_apreensao: {
      id: 'bancario_busca_apreensao',
      group: '🏦 Bancário & Financeiro PF (B2C)',
      label: 'Defesa em Busca e Apreensão de Veículo',
      emoji: '🚘',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Rodrigo Santana',
      commGuidance: 'Comunicação B2C de URGÊNCIA IMEDIATA e firmeza tranquilizadora: o cliente está em pânico de perder o carro/moto (muitas vezes instrumento de trabalho). Foco no prazo crítico do Decreto-Lei 911/69 (5 dias/15 dias), nulidades da notificação e defesa imediata.',
      context: {
        nicho: 'defesa em busca e apreensão de veículo',
        nicho_plural: 'motoristas com risco de busca e apreensão',
        oferta: 'defesa jurídica urgente contra busca e apreensão de veículo (análise de nulidades, revisão de juros abusivos e negociação segura com o banco)',
        dor_principal: 'viver com medo de o oficial de justiça levar o veículo a qualquer momento (ou já ter tido o carro apreendido) por causa de parcelas em atraso',
        objetivo: 'contestar irregularidades do banco, impedir ou reverter a apreensão do veículo e negociar a quitação/parcelas em valor justo',
        prova_social: 'defendemos motoristas em todo o país, anulando buscas e apreensões irregulares por falha de notificação ou juros abusivos e recuperando veículos apreendidos',
        doc_pedir: 'contrato do financiamento, notificação do banco/cartório ou mandado judicial, CRLV do veículo e comprovantes de parcelas pagas',
        diagnostico_nome: 'análise urgente do seu processo/contrato de financiamento',
        prazo_urgencia: 'no Decreto-Lei 911/69 os prazos são curtíssimos (5 dias após apreensão para purgar/reagir e 15 dias para contestação) — cada hora conta para proteger seu veículo',
        modelo_honorarios: 'atendimento prioritário e condições claras — primeiro verificamos imediatamente se já existe processo aberto no seu nome',
        pergunta_situacao_1: 'Qual a situação exata hoje: você está com parcelas em atraso recebendo cobranças, já recebeu notificação de cartório/banco ou o oficial já apreendeu o veículo?',
        pergunta_situacao_2: 'Qual é o banco financiador, quantas parcelas estão em atraso e quantas você já pagou do total?',
        pergunta_dor: 'Você utiliza esse veículo no dia a dia para trabalhar ou para a rotina da sua família?',
        objecao_especifica: '4️⃣ "Se eu atrasar e não tiver o valor total à vista, eu perco o carro de certeza?":\n"Não necessariamente, #primeiroNome! Os bancos cometem muitos erros formais na notificação prévia e cobram juros/tarifas abusivas que podem anular a busca e apreensão ou abrir espaço real para um acordo com grande desconto. Mas precisamos agir antes que o prazo vença!"',
        tom: 'direto'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome! Aqui é {seu_nome}, da {sua_empresa} — atendimento prioritário em {nicho}.

Como esses casos têm prazo curto na Justiça, vou ser bem objetivo para te ajudar rápido: hoje você está com parcelas em atraso, já recebeu notificação/processo ou o veículo já foi apreendido?`,
        'sc-qualificacao': `Entendi, #primeiroNome! Fica calmo(a) que vamos checar a situação legal agora mesmo para buscar {objetivo}.

Me confirma só 2 pontos rápidos:
1) Qual é o banco, quantas parcelas estão atrasadas e quantas você já pagou no total?
2) Você tem fácil o contrato/notificação ({doc_pedir}) para nossa equipe consultar o processo agora?`
      }
    },

    bancario_revisional_crefisa: {
      id: 'bancario_revisional_crefisa',
      group: '🏦 Bancário & Financeiro PF (B2C)',
      label: 'Revisional PF — Foco CREFISA & Juros Abusivos',
      emoji: '🏦',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Sra. Terezinha Lima',
      commGuidance: 'Comunicação B2C muito clara e acolhedora (especialmente para aposentados, servidores e negativados que pegaram empréstimo pessoal na CREFISA/financeiras com juros acima de 900% ao ano): foco em limitar juros à taxa do BACEN e devolver o excesso.',
      context: {
        nicho: 'revisional de juros abusivos (CREFISA / financeiras / cartão / veículo)',
        nicho_plural: 'consumidores pagando juros abusivos',
        oferta: 'ação revisional de empréstimo pessoal (foco CREFISA e financeiras) para derrubar juros abusivos, recalcular a dívida e suspender cobranças indevidas',
        dor_principal: 'pegar um empréstimo pequeno na hora do aperto (como na CREFISA) e acabar pagando 3x, 4x ou até 10x o valor pego em juros estratosféricos',
        objetivo: 'limitar os juros à taxa média de mercado do Banco Central, reduzir drasticamente a dívida e buscar a devolução do que já foi pago a mais',
        prova_social: 'revisamos contratos com taxas abusivas da CREFISA e outras financeiras, derrubando juros exorbitantes e devolvendo valores pagos indevidamente',
        doc_pedir: 'RG/CPF, contrato do empréstimo (ou extratos bancários mostrando os débitos em conta/parcelas pagas) e comprovante de renda',
        diagnostico_nome: 'cálculo revisional gratuito dos juros do seu contrato',
        prazo_urgencia: 'a cada parcela debitada direto na sua conta com juros abusivos, mais dinheiro do seu benefício ou salário vai embora',
        modelo_honorarios: 'começamos conferindo a taxa de juros do seu contrato sem compromisso, e explicamos todas as condições com total transparência',
        pergunta_situacao_1: 'Seu empréstimo é na CREFISA ou em outra financeira/banco (empréstimo pessoal, financiamento de veículo ou cartão)?',
        pergunta_situacao_2: 'Mais ou menos quanto você pegou emprestado, qual o valor da parcela e quantas parcelas colocaram pra você pagar?',
        pergunta_dor: 'Essas parcelas estão sendo descontadas direto da sua conta bancária no dia em que o pagamento cai?',
        objecao_especifica: '4️⃣ "Eu não tenho a cópia do contrato em papel da CREFISA":\n"Não tem problema nenhum, #primeiroNome! Quase ninguém recebe a cópia física. Pelo extrato da sua conta mostrando os descontos ou pedindo a segunda via (e até dentro do próprio processo judicial), nossa equipe consegue calcular o abuso certinho!"',
        tom: 'amigavel'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}! 👋

Vi seu contato sobre {nicho}. Muitos clientes chegam aqui pagando juros 3 a 5 vezes maiores do que o permitido pela média do Banco Central.

Me conta rapidinho: o contrato é com a CREFISA ou outro banco/financeira? E qual valor mais ou menos você pegou e quanto estão cobrando de parcela?`
      }
    },

    bancario_tarifas: {
      id: 'bancario_tarifas',
      group: '🏦 Bancário & Financeiro PF (B2C)',
      label: 'Cessão / Cobrança Indevida de Tarifas Bancárias',
      emoji: '🧾',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Valdir Oliveira',
      commGuidance: 'Comunicação B2C objetiva e educativa: o consumidor paga cestas de serviços, seguros ou tarifas cedidas sem consentimento por anos sem perceber. Foco em transparência, cancelamento imediato e restituição em dobro.',
      context: {
        nicho: 'cobrança indevida / cessão de tarifas bancárias',
        nicho_plural: 'correntistas cobrados por tarifas indevidas',
        oferta: 'ação contra cobrança abusiva ou cessão irregular de tarifas bancárias para cancelar descontos e pedir devolução em dobro + indenização',
        dor_principal: 'sofrer descontos mensais de tarifas, cestas de serviços ou cobranças cedidas a terceiros sem autorização prévia e sem transparência',
        objetivo: 'cessar definitivamente as tarifas indevidas e receber de volta em dobro tudo o que foi descontado sem seu consentimento',
        prova_social: 'cancelamos tarifas bancárias abusivas e recuperamos valores em dobro para correntistas que tiveram descontos sem contratação clara',
        doc_pedir: 'RG/CPF, extratos bancários mostrando os descontos mensais das tarifas e protocolos de atendimento (se tentou cancelar no banco)',
        diagnostico_nome: 'auditoria gratuita das tarifas no seu extrato bancário',
        prazo_urgencia: 'as cobranças se repetem todo mês e só podem ser recuperadas dentro do prazo prescricional — quanto antes revisar o extrato, maior a restituição',
        modelo_honorarios: 'análise inicial do extrato sem custo para confirmar se a cobrança viola o Código de Defesa do Consumidor',
        pergunta_situacao_1: 'Qual é o banco e qual tipo de tarifa, cesta de serviços ou cobrança cedida está aparecendo descontada todo mês na sua conta?',
        pergunta_situacao_2: 'Há mais ou menos quanto tempo esses descontos acontecem e qual o valor mensal aproximado?',
        pergunta_dor: 'Você chegou a autorizar essas tarifas ou a mudança da cobrança, ou tentou cancelar no banco e eles continuaram descontando?',
        objecao_especifica: '4️⃣ "O valor mensal parece pequeno, vale a pena mexer com isso?":\n"Quando somamos os últimos 3 a 5 anos em dobro, com correção e possível indenização pelo abuso, #primeiroNome, o valor surpreende — além de cortar um ralo mensal definitivo na sua conta!"',
        tom: 'consultivo'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}! 👋

Vi que você entrou em contato sobre {nicho}. Os bancos são obrigados por lei a ter seu consentimento claro antes de cobrar ou transferir tarifas.

Me diz rapidinho: qual é o banco e qual tarifa ou desconto indevido você percebeu na sua conta?`
      }
    },

    bancario_negativacao_indevida: {
      id: 'bancario_negativacao_indevida',
      group: '🏦 Bancário & Financeiro PF (B2C)',
      label: 'Negativação Indevida (Nome Sujo SPC / Serasa)',
      emoji: '🚫',
      isB2B: false,
      commType: 'B2C',
      status: 'Não validada',
      leadExample: 'Camila Andrade',
      commGuidance: 'Comunicação B2C ágil e resolutiva: o cliente está revoltado porque teve crédito negado por dívida que já pagou, desconhece ou é fraude. Foco em liminar rápida para limpar o nome + indenização por danos morais.',
      context: {
        nicho: 'negativação indevida no SPC/Serasa',
        nicho_plural: 'consumidores negativados indevidamente',
        oferta: 'ação rápida com pedido de liminar para limpar o nome no SPC/Serasa, cancelar a dívida inexistente e buscar indenização por danos morais',
        dor_principal: 'ter o nome sujo injustamente por uma dívida já paga, cancelada ou que nunca existiu, travando crédito, financiamento e gerando constrangimento',
        objetivo: 'retirar o apontamento indevido do SPC/Serasa rapidamente e receber a indenização justa pelos danos morais sofridos',
        prova_social: 'conseguimos liminares rápidas para limpar nomes negativados indevidamente e indenizações contra bancos, operadoras e empresas',
        doc_pedir: 'RG/CPF, print da consulta no Serasa/SPC mostrando a restrição, comprovante de pagamento/cancelamento (se houver) e protocolos',
        diagnostico_nome: 'análise expressa da sua negativação no SPC/Serasa',
        prazo_urgencia: 'cada dia com o nome restrito prejudica seu score e suas compras — com a documentação certa, o pedido de liminar é protocolado rapidamente',
        modelo_honorarios: 'análise inicial gratuita dos prints — explicamos claramente se cabe indenização (inclusive verificando se há outras restrições anteriores)',
        pergunta_situacao_1: 'Qual empresa ou banco colocou seu nome no SPC/Serasa e por que essa cobrança é indevida (dívida já paga, serviço cancelado ou fraude/desconhecida)?',
        pergunta_situacao_2: 'Além dessa cobrança indevida, existe alguma outra dívida legítima negativada no seu CPF hoje?',
        pergunta_dor: 'Você já chegou a reclamar com a empresa pedindo para tirarem seu nome e eles ignoraram ou se recusaram?',
        objecao_especifica: '4️⃣ "Quanto tempo demora pra limpar meu nome?":\n"Nós entramos com pedido de liminar (tutela de urgência), #primeiroNome, justamente para o juiz ordenar a retirada do seu nome rapidamente enquanto o processo da indenização segue correndo."',
        tom: 'direto'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome! Aqui é {seu_nome}, da {sua_empresa} 👋

Vi seu contato sobre {nicho}. Me conta rapidinho: qual empresa colocou seu nome no SPC/Serasa e o que aconteceu (conta já paga, serviço cancelado ou dívida que você não reconhece)?`
      }
    },

    // =========================================================================
    // 5. DIREITO IMOBILIÁRIO (B2C — 3 TESES)
    // =========================================================================
    imob_distrato: {
      id: 'imob_distrato',
      group: '🏠 Imobiliário (B2C)',
      label: 'Distrato Imobiliário & Atraso de Obra',
      emoji: '🏗️',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Felipe Augusto',
      commGuidance: 'Comunicação B2C consultiva e protetiva (imóvel é o maior patrimônio do cliente): foco em impedir retenção abusiva pela construtora, recuperar valores corrigidos (até 100% em caso de atraso de obra) e anular cláusulas ilegais.',
      context: {
        nicho: 'distrato imobiliário ou atraso de obra',
        nicho_plural: 'compradores de imóveis na planta',
        oferta: 'assessoria e ação de distrato imobiliário ou atraso de obra para devolver valores pagos corrigidos e anular retenções abusivas da construtora',
        dor_principal: 'precisar cancelar a compra do imóvel ou sofrer atraso na entrega das chaves e a construtora querer reter quase todo o dinheiro que você suou para pagar',
        objetivo: 'rescindir o contrato com segurança, anular cláusulas de perda total e recuperar o maior percentual possível (ou 100% + indenização se a culpa for da construtora)',
        prova_social: 'recuperamos valores retidos indevidamente por construtoras e loteadoras e garantimos indenizações por atraso de obra para dezenas de compradores',
        doc_pedir: 'contrato de compra e venda (e quadro-resumo), extratos/boletos das parcelas pagas e e-mails/conversas com a construtora',
        diagnostico_nome: 'análise técnica do seu contrato com a construtora',
        prazo_urgencia: 'nunca assine o termo de distrato pronto da construtora antes de um advogado revisar — assinar errado pode fazer você abrir mão de dezenas de milhares de reais',
        modelo_honorarios: 'primeiro analisamos seu contrato e calculamos exatamente quanto você tem direito a receber de volta antes de qualquer decisão',
        pergunta_situacao_1: 'Seu caso hoje é desistência da compra (distrato) por dificuldade financeira/mudança de planos, ou a construtora atrasou a entrega da obra?',
        pergunta_situacao_2: 'Qual é a construtora/loteadora, em que ano você assinou o contrato e aproximadamente quanto já pagou até agora?',
        pergunta_dor: 'A construtora já chegou a te apresentar alguma proposta de devolução com desconto absurdo ou multa de perda total?',
        objecao_especifica: '4️⃣ "No contrato que eu assinei diz que se eu desistir perco quase tudo":\n"As construtoras colocam essas cláusulas de propósito para assustar o comprador, #primeiroNome! Mas o Código de Defesa do Consumidor e os tribunais anulam cláusulas de perda total ou retenção abusiva. Por isso é essencial revisar o contrato antes de aceitar qualquer acordo."',
        tom: 'consultivo'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}! 🏠

Vi seu contato sobre {nicho}. Uma dica importante logo de início: não assine nenhum termo de distrato da construtora antes de revisar as cláusulas!

Me conta rapidinho: você quer cancelar a compra (distrato) ou está enfrentando atraso na entrega das chaves? E mais ou menos quanto já pagou?`
      }
    },

    imob_usucapiao: {
      id: 'imob_usucapiao',
      group: '🏠 Imobiliário (B2C)',
      label: 'Usucapião (Urbana, Rural, Extraordinária)',
      emoji: '🏡',
      isB2B: false,
      commType: 'B2C',
      status: 'Em validação',
      leadExample: 'Sr. Geraldo Magela',
      commGuidance: 'Comunicação B2C consultiva e tranquilizadora: o cliente mora/produz no imóvel há anos sem escritura e tem medo de perder o patrimônio ou não conseguir vender/deixar para os filhos. Foco em Usucapião Extrajudicial (cartório) ou Judicial e segurança definitiva.',
      context: {
        nicho: 'usucapião de imóvel',
        nicho_plural: 'possuidores buscando escritura por usucapião',
        oferta: 'processo de usucapião (extrajudicial em cartório ou judicial) para conquistar a escritura e matrícula definitiva do seu imóvel',
        dor_principal: 'morar ou cuidar de um imóvel há anos sem escritura no nome, sem segurança jurídica, sem poder financiar ou vender pelo valor real',
        objetivo: 'regularizar definitivamente a propriedade do imóvel no seu nome, valorizando o patrimônio e protegendo sua família',
        prova_social: 'conduzimos processos de usucapião urbana e rural (em cartório e judiciais), entregando a matrícula definitiva para famílias que esperavam há décadas',
        doc_pedir: 'contas antigas de água/luz/IPTU, contrato de gaveta/recibos de compra, comprovantes de melhorias e dados de vizinhos/testemunhas',
        diagnostico_nome: 'análise documental para enquadramento da sua usucapião',
        prazo_urgencia: 'imóvel sem escritura corre risco em disputas de herança, dívidas do antigo dono e perde até 30% do valor na hora da venda',
        modelo_honorarios: 'explicamos todas as etapas e custos (cartório/processo/honorários) de forma clara e planejada antes de iniciar',
        pergunta_situacao_1: 'O imóvel é urbano (casa/terreno) ou rural, e há quantos anos você (ou sua família) está na posse mansa e pacífica dele?',
        pergunta_situacao_2: 'Você possui algum contrato de gaveta/recibo antigo ou mora lá por herança/posse direta? O imóvel tem até 250 m² (urbano) ou 50 hectares (rural)?',
        pergunta_dor: 'Existe alguma disputa ou oposição de antigos donos/herdeiros hoje, ou a posse é 100% tranquila?',
        objecao_especifica: '4️⃣ "Eu ouvi dizer que usucapião demora 10 anos na Justiça":\n"Antigamente demorava muito mesmo, #primeiroNome! Mas hoje, quando a documentação está bem montada e não há briga, muitas vezes conseguimos fazer a Usucapião Extrajudicial direto em cartório — que é muito mais rápida e segura."',
        tom: 'consultivo'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}! 🏡

Vi seu interesse em regularizar seu imóvel através de {nicho}. Hoje existem modalidades de 5, 10 e 15 anos — inclusive com possibilidade de fazer direto em cartório.

Me conta rapidinho: o imóvel é urbano ou rural, e há mais ou menos quantos anos você tem a posse dele?`
      }
    },

    imob_regularizacao: {
      id: 'imob_regularizacao',
      group: '🏠 Imobiliário (B2C)',
      label: 'Regularização de Imóveis (Escritura & Matrícula)',
      emoji: '📜',
      isB2B: false,
      commType: 'B2C',
      status: 'Em validação',
      leadExample: 'Patrícia Campos',
      commGuidance: 'Comunicação B2C consultiva e patrimonial: foco em destravar venda/financiamento, valorizar o imóvel em até 30%+, atualizar matrícula no cartório e trazer segurança jurídica completa.',
      context: {
        nicho: 'regularização de imóvel',
        nicho_plural: 'proprietários de imóveis irregulares',
        oferta: 'regularização completa de imóveis (verificação documental, escritura, averbação de construção, matrícula no cartório e adequação urbanística/ambiental)',
        dor_principal: 'ter um imóvel irregular (contrato de gaveta, construção não averbada ou matrícula desatualizada) que trava vendas, impede financiamento e desvaloriza o bem',
        objetivo: 'colocar toda a documentação do imóvel em dia no Cartório e na Prefeitura para garantir segurança jurídica e valorização imediata',
        prova_social: 'regularizamos imóveis urbanos e rurais destravando escrituras, averbações e vendas financiadas com total segurança jurídica',
        doc_pedir: 'contrato de compra e venda, certidão de matrícula (se houver), carnê de IPTU/ITR e planta/alvará (se construído)',
        diagnostico_nome: 'diagnóstico documental do seu imóvel',
        prazo_urgencia: 'deixar a documentação parada trava qualquer oportunidade de venda financiada e pode gerar multas ou complicações futuras em inventário',
        modelo_honorarios: 'primeiro fazemos o diagnóstico documental para mapear exatamente qual o caminho mais rápido e econômico para o seu imóvel',
        pergunta_situacao_1: 'Qual é hoje a pendência principal do imóvel: só tem contrato de gaveta, falta averbar a construção, tem pendência de inventário ou problema na matrícula?',
        pergunta_situacao_2: 'O imóvel é urbano ou rural e em qual cidade/estado está localizado?',
        pergunta_dor: 'Você está precisando regularizar para vender/financiar agora ou para garantir a segurança do patrimônio da família?',
        objecao_especifica: '4️⃣ "Um despachante não resolve isso sozinho?":\n"Para burocracias simples sim, #primeiroNome, mas quando envolve cadeia de contratos, cartório de registro, prefeitura, inventário ou riscos de nulidade, o advogado imobiliário evita que você gaste dinheiro duas vezes no caminho errado e garante segurança jurídica definitiva."',
        tom: 'consultivo'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}! 📜

Vi seu interesse em {nicho}. Imóvel regularizado valoriza muito mais e traz paz para vender, financiar ou proteger sua família.

Me conta rapidinho qual é a situação da documentação do imóvel hoje (contrato de gaveta, falta escritura, averbação ou pendência no cartório)?`
      }
    },

    // =========================================================================
    // 6. DIREITO À SAÚDE (B2C — 2 TESES)
    // =========================================================================
    saude_medicamento_alto_custo: {
      id: 'saude_medicamento_alto_custo',
      group: '🏥 Saúde & Planos (B2C)',
      label: 'Negativa de Medicamento de Alto Custo (Plano / SUS)',
      emoji: '💊',
      isB2B: false,
      commType: 'B2C',
      status: 'Em validação',
      leadExample: 'Renata Vasconcelos',
      commGuidance: 'Comunicação B2C de MÁXIMA EMPATIA E URGÊNCIA: paciente ou familiar aflito com doença grave sem acesso ao remédio essencial. Sem burocracia, acolhimento imediato, foco em liminar rápida (24h a 48h) contra plano de saúde ou SUS.',
      context: {
        nicho: 'negativa de medicamento de alto custo (Plano de Saúde ou SUS)',
        nicho_plural: 'pacientes com negativa de medicamento',
        oferta: 'ação judicial com pedido de liminar de urgência para obrigar o plano de saúde ou o SUS a fornecer o medicamento prescrito pelo médico',
        dor_principal: 'ter um medicamento essencial de alto custo negado pelo plano de saúde ou pelo SUS mesmo com prescrição médica, colocando o tratamento e a vida em risco',
        objetivo: 'conseguir a liberação rápida do medicamento por meio de liminar judicial (muitas vezes analisada em 24h a 48h)',
        prova_social: 'obtivemos liminares de urgência obrigando planos de saúde e o poder público (SUS) a fornecerem medicamentos de alto custo rapidamente',
        doc_pedir: 'receita/prescrição médica atualizada, relatório médico detalhando a doença e urgência, negativa por escrito/protocolo e carteirinha do plano (ou cartão SUS)',
        diagnostico_nome: 'análise urgente de liminar para o seu medicamento',
        prazo_urgencia: 'em casos de saúde cada dia sem a medicação prejudica o tratamento — com o laudo médico em mãos podemos protocolar o pedido de liminar com prioridade',
        modelo_honorarios: 'atendimento humanizado e transparente — explicamos tudo com calma e clareza para focar no que mais importa: a sua saúde',
        pergunta_situacao_1: 'Qual é o nome do medicamento prescrito e a negativa veio de um plano de saúde (qual?) ou do SUS?',
        pergunta_situacao_2: 'Você já está com a receita e um relatório do médico explicando a doença e a urgência desse medicamento?',
        pergunta_dor: 'Você já tem a negativa por escrito (ou número de protocolo) do convênio/SUS, e o tratamento está parado esperando essa liberação?',
        objecao_especifica: '4️⃣ "O plano disse que o remédio está fora do rol da ANS / é de uso domiciliar":\n"Essa é a justificativa padrão dos planos, #primeiroNome, mas os tribunais já têm entendimento firme de que quem define o tratamento adequado é o médico que acompanha o paciente — não a operadora. Com um bom relatório médico, a chance de liminar é muito forte!"',
        tom: 'amigavel'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome! Aqui é {seu_nome}, da {sua_empresa} — atendimento prioritário em Direito à Saúde.

Vi que você está enfrentando uma {nicho}. Como saúde não pode esperar, me conta rapidinho: qual é o medicamento prescrito e a negativa foi pelo plano de saúde ou pelo SUS?`,
        'sc-qualificacao': `Entendi, #primeiroNome! Quando há prescrição e relatório médico fundamentado, a Justiça costuma analisar a liminar em caráter de urgência para garantir {objetivo}.

Você já tem em mãos agora:
1) A receita e o relatório detalhado do médico?
2) A negativa por escrito ou número de protocolo? ({doc_pedir})`
      }
    },

    saude_reparadora_bariatrica: {
      id: 'saude_reparadora_bariatrica',
      group: '🏥 Saúde & Planos (B2C)',
      label: 'Negativa de Cirurgia Reparadora Pós-Bariátrica',
      emoji: '🏥',
      isB2B: false,
      commType: 'B2C',
      status: 'Em validação',
      leadExample: 'Vanessa Cristina',
      commGuidance: 'Comunicação B2C acolhedora, empoderadora e técnica: paciente pós-bariátrica sofre com excesso de pele, assaduras, dermatites, dor nas costas e autoestima — e o plano nega dizendo que é "estética". Destacar que a Justiça reconhece como parte obrigatória do tratamento da obesidade.',
      context: {
        nicho: 'negativa de cirurgia reparadora pós-bariátrica',
        nicho_plural: 'pacientes pós-bariátricos',
        oferta: 'ação com pedido de liminar para obrigar o plano de saúde a custear integralmente as cirurgias reparadoras pós-bariátrica',
        dor_principal: 'sofrer com excesso de pele, assaduras, dermatites, dores e impacto psicológico após a bariátrica e ver o plano negar a cirurgia alegando ser "estética"',
        objetivo: 'obter autorização judicial para realizar as cirurgias reparadoras pelo plano de saúde, concluindo o tratamento da obesidade com saúde e dignidade',
        prova_social: 'conquistamos decisões judiciais obrigando os principais planos de saúde a custearem cirurgias reparadoras pós-bariátrica (abdômen, mamas, braços e coxas)',
        doc_pedir: 'laudo do médico/cirurgião detalhando a perda de peso e complicações físicas/emocionais, pedido cirúrgico, negativa do plano e carteirinha',
        diagnostico_nome: 'análise gratuita do seu laudo para cirurgia reparadora',
        prazo_urgencia: 'se você já tem a indicação cirúrgica e a negativa do plano, não precisa continuar sofrendo com desconforto físico esperando o convênio mudar de ideia sozinho',
        modelo_honorarios: 'explicamos todas as etapas e condições de forma transparente antes de qualquer protocolo',
        pergunta_situacao_1: 'Há quanto tempo você fez a bariátrica e quais cirurgias reparadoras o seu médico indicou (abdômen, mamas, braços, coxas)?',
        pergunta_situacao_2: 'Qual é o seu plano de saúde e você já recebeu a negativa por escrito ou ainda vai dar entrada no pedido?',
        pergunta_dor: 'Esse excesso de pele hoje está te causando assaduras, dermatites, dores na coluna ou impacto emocional no dia a dia?',
        objecao_especifica: '4️⃣ "O plano de saúde falou que cirurgia plástica é estética e não tem cobertura":\n"O STJ já pacificou esse assunto, #primeiroNome! Cirurgia reparadora após bariátrica NÃO é estética — é continuidade obrigatória do tratamento global da obesidade mórbida, e o plano de saúde é obrigado a cobrir."',
        tom: 'amigavel'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}! 👋

Vi seu contato sobre {nicho}. A Justiça já reconhece que a reparadora pós-bariátrica NÃO é estética, e sim parte essencial da sua saúde física e emocional!

Me conta rapidinho: qual é o seu plano de saúde e você já tem a indicação médica e a negativa do convênio?`
      }
    },

    // =========================================================================
    // 7. DIREITO DE TRÂNSITO (B2C — 3 TESES)
    // =========================================================================
    transito_lei_seca: {
      id: 'transito_lei_seca',
      group: '🚗 Trânsito & CNH (B2C)',
      label: 'Lei Seca (Bafômetro / Recusa)',
      emoji: '🚨',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Gustavo Henrique',
      commGuidance: 'Comunicação B2C direta, sem julgamentos e focada em prazo: o motorista levou multa de ~R$ 2.934,70 e ameaça de 12 meses sem dirigir (muitos trabalham com carro). Foco em erros formais da blitz/auto de infração e preservar o direito de dirigir.',
      context: {
        nicho: 'defesa de multa da Lei Seca (bafômetro ou recusa)',
        nicho_plural: 'motoristas autuados na Lei Seca',
        oferta: 'defesa técnica administrativa e judicial contra autuação da Lei Seca (teste ou recusa ao bafômetro) para anular erros formais e proteger sua CNH',
        dor_principal: 'enfrentar multa gravíssima de quase R$ 3 mil e suspensão da CNH por 12 meses, correndo o risco de ficar sem poder dirigir para trabalhar ou levar a família',
        objetivo: 'auditar falhas no auto de infração da blitz, apresentar defesa técnica dentro do prazo e manter sua CNH ativa dentro da lei',
        prova_social: 'anulamos autuações da Lei Seca por erros de preenchimento, aferição do etilômetro e vícios processuais, preservando a CNH de centenas de motoristas',
        doc_pedir: 'foto frente e verso do auto de infração/notificação da blitz, CNH e CRLV',
        diagnostico_nome: 'análise técnica do seu auto de infração da Lei Seca',
        prazo_urgencia: 'o prazo de defesa na notificação de trânsito é curto — perder a data de recurso reduz muito suas chances de defesa',
        modelo_honorarios: 'primeiro analisamos a foto da sua notificação para identificar brechas técnicas reais e te passar uma proposta clara',
        pergunta_situacao_1: 'Na blitz da Lei Seca houve recusa ao bafômetro ou você fez o teste? Quando foi a data da autuação?',
        pergunta_situacao_2: 'Você já recebeu a notificação em casa ou está apenas com a via entregue pelo agente na blitz? Qual a data limite de defesa?',
        pergunta_dor: 'Você depende da sua CNH no dia a dia para trabalhar ou é CNH provisória (PPD)?',
        objecao_especifica: '4️⃣ "Eu recusei o bafômetro, tem mesmo como recorrer?":\n"Tem sim, #primeiroNome! Na recusa ao bafômetro o agente é obrigado a seguir uma série de exigências formais no auto de infração e no processo administrativo — e na prática a maioria das autuações tem falhas técnicas que permitem defesa e manutenção do direito de dirigir durante o recurso."',
        tom: 'direto'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome! Aqui é {seu_nome}, da {sua_empresa} 🚗

Vi seu contato sobre {nicho}. Sem julgamentos e direto ao ponto — como os prazos de trânsito correm rápido:

A autuação foi por recusa ao bafômetro ou teste positivo? E você já está com a notificação/auto de infração em mãos?`
      }
    },

    transito_suspensao_cassacao: {
      id: 'transito_suspensao_cassacao',
      group: '🚗 Trânsito & CNH (B2C)',
      label: 'Suspensão & Cassação de CNH',
      emoji: '🪪',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Marcelo Dias',
      commGuidance: 'Comunicação B2C direta e resolutiva: explicar claramente a diferença entre suspensão (1 a 12 meses) e cassação (perda da CNH por 2 anos + refazer autoescola). Destacar o efeito suspensivo durante os recursos no DETRAN.',
      context: {
        nicho: 'defesa contra suspensão ou cassação da CNH',
        nicho_plural: 'motoristas com CNH em risco',
        oferta: 'defesa técnica no DETRAN (Defesa Prévia, JARI, CETRAN) e via judicial contra suspensão ou cassação da CNH',
        dor_principal: 'ficar proibido de dirigir por meses (suspensão) ou perder a habilitação por 2 anos (cassação), colocando em risco o emprego e a rotina da família',
        objetivo: 'anular irregularidades no processo administrativo do DETRAN e manter sua CNH ativa enquanto exerce o direito de defesa',
        prova_social: 'defendemos motoristas profissionais e particulares evitando suspensões e cassações indevidas de CNH por vícios no processo do DETRAN',
        doc_pedir: 'foto da notificação do DETRAN (suspensão ou cassação), CNH e extrato de pontuação',
        diagnostico_nome: 'análise técnica do seu processo de CNH no DETRAN',
        prazo_urgencia: 'respeitar a data limite da notificação do DETRAN é essencial para garantir o recurso e evitar o bloqueio automático da sua CNH',
        modelo_honorarios: 'analisamos sua notificação e pontuação primeiro para mostrar exatamente em que fase o processo está e qual o plano de defesa',
        pergunta_situacao_1: 'O processo que chegou do DETRAN é de suspensão (por pontos ou multa específica) ou de cassação da CNH?',
        pergunta_situacao_2: 'Qual a data limite de defesa que consta na carta/notificação (ou no app Carteira Digital de Trânsito)?',
        pergunta_dor: 'Você usa a CNH profissionalmente (EAR, app, caminhão, vendas) ou depende do carro todo dia?',
        objecao_especifica: '4️⃣ "Enquanto o recurso está rodando eu posso continuar dirigindo?":\n"Sim, #primeiroNome! Enquanto o processo administrativo de suspensão ou cassação estiver em fase de recurso dentro do prazo, sua CNH não pode ser bloqueada e você continua dirigindo normalmente dentro da lei."',
        tom: 'direto'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome! Aqui é {seu_nome}, da {sua_empresa} 🪪

Vi seu contato sobre {nicho}. Como o prazo do DETRAN é curto, me diz rapidinho: a notificação é de suspensão (pontos/infração) ou cassação da CNH, e qual a data limite de defesa?`
      }
    },

    transito_anulacao_multas: {
      id: 'transito_anulacao_multas',
      group: '🚗 Trânsito & CNH (B2C)',
      label: 'Anulação de Multas & Indicação de Condutor',
      emoji: '🚗',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Eduardo Martins',
      commGuidance: 'Comunicação B2C objetiva e prática: motorista autuado com erro na placa/local/data, falta de sinalização, veículo já vendido ou perda de prazo para indicar o real condutor (inclusive evitando perder PPD/CNH).',
      context: {
        nicho: 'anulação de multa de trânsito ou indicação de condutor',
        nicho_plural: 'motoristas com multas indevidas',
        oferta: 'recursos administrativos (Defesa Prévia, JARI, CETRAN) e ação judicial para anular multas irregulares ou transferir pontos ao real condutor',
        dor_principal: 'pagar multa cara e levar pontos indevidos na CNH por erro de autuação, falta de sinalização, carro já vendido ou perda do prazo de indicação de condutor',
        objetivo: 'cancelar a multa/pontuação irregular ou realizar a indicação judicial do real condutor para proteger sua CNH (inclusive provisória/PPD)',
        prova_social: 'anulamos multas com erros formais e realizamos ações de indicação de condutor fora do prazo preservando CNHs e PPDs de dezenas de motoristas',
        doc_pedir: 'foto da notificação da multa, CNH, CRLV e provas (fotos do local, recibo de venda ou dados do real condutor)',
        diagnostico_nome: 'análise técnica da notificação da multa',
        prazo_urgencia: 'atuar antes do vencimento da defesa prévia ou antes de a pontuação gerar suspensão/perda da PPD evita dores de cabeça muito maiores',
        modelo_honorarios: 'conferimos a notificação primeiro para te dizer com honestidade se existem falhas técnicas reais para anulação',
        pergunta_situacao_1: 'Qual foi a multa aplicada e qual o problema: erro nos dados/sinalização, veículo já vendido ou você precisa indicar outro motorista que estava dirigindo?',
        pergunta_situacao_2: 'Sua CNH é definitiva ou provisória (PPD)? E qual a data limite que aparece na notificação?',
        pergunta_dor: 'Essa pontuação coloca sua CNH em risco de suspensão ou de perder a carteira provisória?',
        objecao_especifica: '4️⃣ "O prazo para indicar o condutor no DETRAN já venceu, ainda tem jeito?":\n"No balcão do DETRAN realmente trava, #primeiroNome, mas na Justiça é possível entrar com Ação de Indicação de Condutor (quando quem dirigiu assume a infração) e transferir os pontos para salvar a sua CNH/PPD!"',
        tom: 'direto'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome! Aqui é {seu_nome}, da {sua_empresa} 🚗

Vi seu contato sobre {nicho}. Me conta rapidinho: qual foi a multa aplicada (ou se é caso de transferir pontos/indicação de condutor) e se sua CNH é definitiva ou provisória?`
      }
    },

    // =========================================================================
    // 8. FAMÍLIA & SUCESSÕES (B2C — 3 TESES)
    // =========================================================================
    familia_divorcio: {
      id: 'familia_divorcio',
      group: '👨‍👩‍👧 Família & Sucessões (B2C)',
      label: 'Divórcio (Consensual em Cartório ou Litigioso)',
      emoji: '⚖️',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Fernanda Ribeiro',
      commGuidance: 'Comunicação B2C acolhedora, discreta e 100% sigilosa: momento emocional delicado. Diferenciar rápido entre consensual (cartório/rápido) e litigioso (proteção dos filhos e partilha de bens), transmitindo segurança e firmeza.',
      context: {
        nicho: 'divórcio (consensual ou litigioso)',
        nicho_plural: 'pessoas em processo de divórcio',
        oferta: 'atendimento humanizado e estratégico para conduzir o divórcio (rápido em cartório quando consensual, ou com firmeza judicial na proteção de filhos e bens)',
        dor_principal: 'viver o desgaste emocional de um relacionamento encerrado sem segurança sobre a guarda dos filhos, pensão ou partilha justa dos bens',
        objetivo: 'resolver o divórcio com agilidade, sigilo total, proteção dos seus filhos e segurança do seu patrimônio',
        prova_social: 'conduzimos divórcios rápidos em cartório e ações judiciais estratégicas protegendo filhos e patrimônios com total discrição',
        doc_pedir: 'certidão de casamento, documentos pessoais, certidões de nascimento dos filhos (se houver) e relação básica dos bens',
        diagnostico_nome: 'consulta sigilosa de estratégia para o seu divórcio',
        prazo_urgencia: 'se organizar juridicamente antes de sair de casa ou fazer acordos informais evita perdas patrimoniais e desgastes desnecessários',
        modelo_honorarios: 'atendimento sigiloso e transparente — explicamos os custos e a diferença entre o caminho em cartório e o judicial já na nossa conversa',
        pergunta_situacao_1: 'Hoje há diálogo entre vocês para um divórcio consensual (amigável) ou a situação está conflituosa/sem acordo?',
        pergunta_situacao_2: 'Existem filhos menores de idade ou bens a partilhar (imóveis, veículos, empresa) envolvidos no casamento?',
        pergunta_dor: 'Qual é hoje a sua maior preocupação ou urgência nesse momento: agilizar a separação, garantir a guarda/pensão ou proteger o patrimônio?',
        objecao_especifica: '4️⃣ "O meu cônjuge não quer assinar o divórcio":\n"Fica tranquilo(a), #primeiroNome! Pela lei brasileira ninguém é obrigado a permanecer casado. Mesmo que a outra parte não queira assinar, conseguimos decretar o divórcio na Justiça (inclusive de forma liminar em muitos casos)."',
        tom: 'amigavel'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}.

Recebi sua mensagem sobre atendimento para {nicho}. Antes de tudo, saiba que nossa conversa aqui é 100% sigilosa e reservada.

Para eu te orientar da melhor forma: hoje existe possibilidade de acordo amigável entre vocês ou precisa ser conduzido judicialmente? E há filhos menores ou bens envolvidos?`
      }
    },

    familia_alimentos: {
      id: 'familia_alimentos',
      group: '👨‍👩‍👧 Família & Sucessões (B2C)',
      label: 'Ação de Alimentos (Pensão Alimentícia)',
      emoji: '👨‍👩‍👧',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Aline Costa',
      commGuidance: 'Comunicação B2C acolhedora, ágil e protetiva: o sustento dos filhos é urgente (ou a parte precisa revisar/executar pensão atrasada). Foco em alimentos provisórios rápidos e equilíbrio necessidade x possibilidade.',
      context: {
        nicho: 'ação de alimentos (pensão alimentícia)',
        nicho_plural: 'famílias em questão de pensão alimentícia',
        oferta: 'ação de fixação rápida (alimentos provisórios), revisão ou cobrança/execução de pensão alimentícia',
        dor_principal: 'arcar sozinho(a) com todas as despesas dos filhos sem receber o apoio devido ou enfrentar atrasos constantes no pagamento da pensão',
        objetivo: 'fixar rapidamente a pensão alimentícia justa na Justiça (ou cobrar atrasados) garantindo o sustento e bem-estar dos dependentes',
        prova_social: 'garantimos alimentos provisórios rápidos, descontos direto em folha e cobranças eficazes de pensões atrasadas para proteger crianças e famílias',
        doc_pedir: 'certidão de nascimento dos filhos (ou casamento), comprovantes das despesas mensais e dados/indícios de renda do outro genitor',
        diagnostico_nome: 'atendimento sigiloso para estratégia da pensão alimentícia',
        prazo_urgencia: 'acordos só "de boca" não podem ser cobrados na Justiça — quanto antes formalizar a pensão, mais cedo você tem segurança jurídica e alimentos provisórios',
        modelo_honorarios: 'atendimento humano e transparente — explicamos os passos e condições claras antes de protocolar',
        pergunta_situacao_1: 'Você está buscando fixar a pensão pela primeira vez, cobrar pensão que já está atrasada ou pedir revisão do valor atual?',
        pergunta_situacao_2: 'Quantos filhos (e quais idades) estão envolvidos? O outro responsável trabalha de carteira assinada ou como autônomo/empresário?',
        pergunta_dor: 'Hoje existe algum valor sendo pago por acordo informal ou está sem nenhuma ajuda para as despesas básicas?',
        objecao_especifica: '4️⃣ "O pai/mãe diz que está desempregado(a) ou trabalha sem registro":\n"Mesmo desempregado ou autônomo, o dever de sustento dos filhos continua existindo, #primeiroNome! A Justiça fixa um percentual sobre o salário mínimo e ainda analisa sinais exteriores de riqueza e movimentação para garantir um valor justo."',
        tom: 'amigavel'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}.

Recebi seu contato sobre {nicho}. Nossa conversa aqui é totalmente reservada.

Me conta rapidinho: você precisa fixar a pensão pela primeira vez, cobrar parcelas em atraso ou revisar um valor que já existe?`
      }
    },

    familia_inventario: {
      id: 'familia_inventario',
      group: '👨‍👩‍👧 Família & Sucessões (B2C)',
      label: 'Inventário (Cartório Extrajudicial ou Judicial)',
      emoji: '📑',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Sérgio & Família',
      commGuidance: 'Comunicação B2C respeitosa, serena e organizada: momento de luto familiar. Destacar com delicadeza o prazo de 60 dias do falecimento para evitar multa no imposto (ITCMD) e a agilidade do inventário em cartório quando há consenso.',
      context: {
        nicho: 'inventário e partilha de bens',
        nicho_plural: 'famílias em processo de inventário',
        oferta: 'condução completa de inventário extrajudicial (rápido em cartório) ou judicial com economia tributária e segurança na partilha',
        dor_principal: 'ficar com bens e contas bancárias da família bloqueados após um falecimento, correndo risco de pagar multa por atraso e desgaste entre herdeiros',
        objetivo: 'regularizar e partilhar a herança com agilidade, menor custo possível e paz entre os herdeiros',
        prova_social: 'concluímos inventários em cartório em prazos muito reduzidos e conduzimos partilhas judiciais protegendo o patrimônio das famílias',
        doc_pedir: 'certidão de óbito, documentos dos herdeiros, certidão de casamento e relação básica dos bens deixados (imóveis, veículos, contas)',
        diagnostico_nome: 'reunião de orientação e planejamento do inventário',
        prazo_urgencia: 'a lei estabelece prazo de 60 dias a partir do falecimento para abrir o inventário e evitar multa sobre o imposto (ITCMD)',
        modelo_honorarios: 'planejamos tudo com clareza de prazos, impostos e honorários — inclusive buscando alternativas para viabilizar o pagamento sem sufocar os herdeiros',
        pergunta_situacao_1: 'Meus sentimentos pela perda. Quando ocorreu o falecimento (para checarmos o prazo de 60 dias) e quais bens principais foram deixados?',
        pergunta_situacao_2: 'Todos os herdeiros são maiores de idade e estão de acordo com a partilha (o que permite fazer muito mais rápido em cartório)?',
        pergunta_dor: 'Existe alguma urgência específica agora, como vender um imóvel, liberar valores em banco ou evitar a multa do prazo?',
        objecao_especifica: '4️⃣ "Os herdeiros não têm dinheiro em conta agora para pagar tudo do inventário":\n"Isso é muito comum, #primeiroNome! Em vários casos podemos pedir autorização (alvará) para liberar valores de conta do falecido ou vender um bem específico para pagar os custos e impostos do próprio inventário."',
        tom: 'amigavel'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}.

Recebi seu contato sobre orientação para {nicho}. Antes de tudo, meus sentimentos pela perda da família.

Para eu já te indicar o caminho mais rápido e econômico (em cartório ou judicial): todos os herdeiros são maiores e estão de acordo? E há quanto tempo ocorreu o falecimento?`
      }
    },

    // =========================================================================
    // 9. TRIBUTÁRIO PF, CONSUMIDOR & OUTROS (B2C — 4 TESES)
    // =========================================================================
    trib_isencao_ir_doenca_grave: {
      id: 'trib_isencao_ir_doenca_grave',
      group: '🧾 Tributário PF, Consumidor & Outros (B2C)',
      label: 'Isenção de IR por Doença Grave (Aposentados/Pensionistas)',
      emoji: '🧾',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Sr. Antônio José',
      commGuidance: 'Comunicação B2C acolhedora, clara e de enorme alívio financeiro: aposentados/pensionistas com doenças graves (câncer, cardiopatia grave, Parkinson, etc.) não precisam pagar IR na aposentadoria e ainda podem recuperar os últimos 5 anos pagos!',
      context: {
        nicho: 'isenção de Imposto de Renda por doença grave',
        nicho_plural: 'aposentados e pensionistas com doença grave',
        oferta: 'pedido administrativo ou judicial de isenção definitiva de Imposto de Renda sobre aposentadoria/pensão/reforma + restituição dos últimos 5 anos pagos',
        dor_principal: 'enfrentar custos altos com tratamento de saúde enquanto o governo continua descontando Imposto de Renda todo mês na aposentadoria ou pensão',
        objetivo: 'zerar imediatamente o desconto de Imposto de Renda no benefício e recuperar tudo o que foi pago indevidamente nos últimos 5 anos',
        prova_social: 'garantimos a isenção definitiva de IR e restituições expressivas dos últimos 5 anos para aposentados e pensionistas portadores de doenças graves previstas em lei',
        doc_pedir: 'RG/CPF, laudos e exames médicos que comprovem a doença e a data do diagnóstico, contracheques/extrato do benefício e declarações de IR dos últimos 5 anos',
        diagnostico_nome: 'análise gratuita de direito à isenção e restituição do IR',
        prazo_urgencia: 'a cada mês que passa sem o pedido, você paga IR sem necessidade e ainda perde um mês da restituição retroativa dos últimos 5 anos',
        modelo_honorarios: 'começamos analisando o seu diagnóstico e descontos sem custo — com total clareza sobre o valor que você pode deixar de pagar e recuperar',
        pergunta_situacao_1: 'Você (ou o familiar) recebe aposentadoria, pensão ou reforma (INSS, servidor público ou militar) com desconto de Imposto de Renda?',
        pergunta_situacao_2: 'Qual é o diagnóstico médico (ex.: câncer, cardiopatia grave, Parkinson, nefropatia, visão monocular, etc.) e em que ano foi descoberto?',
        pergunta_dor: 'Você sabia que mesmo quem já está curado ou sem sintomas atuais (como em casos de câncer) continua tendo direito à isenção e à restituição dos últimos 5 anos?',
        objecao_especifica: '4️⃣ "Eu já fiz cirurgia/tratamento do câncer há anos e hoje estou bem, ainda tenho direito?":\n"Sim, #primeiroNome! A Súmula 627 do STJ garante que o aposentado com neoplasia maligna (câncer) não precisa demonstrar sintomas atuais ou recidiva da doença para ter direito à isenção do Imposto de Renda — e ainda pode pedir de volta o que pagou nos últimos 5 anos!"',
        tom: 'amigavel'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}.

Vi seu contato sobre {nicho}. Aposentados, pensionistas e reformados com doenças previstas em lei têm direito a parar de pagar IR no benefício e ainda recuperar o que pagaram nos últimos 5 anos.

Me conta rapidinho: o benefício é aposentadoria/pensão/reforma e qual foi o diagnóstico médico?`
      }
    },

    consumidor_geral: {
      id: 'consumidor_geral',
      group: '🧾 Tributário PF, Consumidor & Outros (B2C)',
      label: 'Direito do Consumidor (Aéreo, Redes Sociais, Abusos)',
      emoji: '🛒',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Camila Ferreira',
      commGuidance: 'Comunicação B2C ágil, prática e 100% digital (público 25–55 anos consciente de seus direitos no CDC): foco em resolver rápido sem burocracia — voo cancelado/atrasado, conta de rede social bloqueada/hackeada, golpe/produto não entregue ou cobrança abusiva.',
      context: {
        nicho: 'Direito do Consumidor (CDC)',
        nicho_plural: 'consumidores lesados',
        oferta: 'ação rápida pelo Código de Defesa do Consumidor para reparação de danos morais e materiais (voos, redes sociais, produtos/entregas e práticas abusivas)',
        dor_principal: 'ser lesado por grandes empresas (companhias aéreas, plataformas digitais, lojas ou operadoras) e ficar no prejuízo levando chá de cadeira no SAC',
        objetivo: 'resolver o problema de forma 100% digital, recuperar o prejuízo financeiro e receber a indenização justa pelo transtorno sofrido',
        prova_social: 'garantimos indenizações e liminares rápidas para consumidores em casos de voos cancelados/atrasados, recuperação de redes sociais, falhas na entrega e cobranças abusivas',
        doc_pedir: 'RG/CPF, comprovantes/notas fiscais/bilhetes, prints de protocolos de atendimento e provas do prejuízo ou bloqueio',
        diagnostico_nome: 'análise expressa de viabilidade do seu caso de consumidor',
        prazo_urgencia: 'guardar os prints e agir rápido — especialmente em casos de rede social bloqueada ou prejuízo contínuo — aumenta muito a chance de liminar',
        modelo_honorarios: 'processo 100% digital, prático e explicado com transparência antes de dar entrada',
        pergunta_situacao_1: 'Qual foi o problema que aconteceu e qual empresa está envolvida (companhia aérea, Instagram/rede social, loja/entrega, operadora ou serviço)?',
        pergunta_situacao_2: 'Em que data ocorreu o problema e você já tentou resolver direto com a empresa (tem protocolos ou prints)?',
        pergunta_dor: 'Qual prejuízo financeiro ou transtorno maior essa situação te causou até agora?',
        objecao_especifica: '4️⃣ "Eu já abri reclamação no Procon/Reclame Aqui e não resolveu":\n"Infelizmente muitas empresas grandes só ignoram reclamações administrativas, #primeiroNome, porque sabem que a maioria desiste. Quando chega a ação judicial pelo CDC (e liminar quando urgente), aí sim elas resolvem e pagam a reparação."',
        tom: 'direto'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome! Aqui é {seu_nome}, da {sua_empresa} 👋

Vi seu contato sobre {nicho} (problema com voo, rede social, compra/entrega ou cobrança abusiva). Nosso atendimento é 100% digital e direto ao ponto.

Me conta rapidinho: qual empresa está envolvida e o que aconteceu?`
      }
    },

    admin_concurseiro: {
      id: 'admin_concurseiro',
      group: '🧾 Tributário PF, Consumidor & Outros (B2C)',
      label: 'Direito Administrativo — Direitos do Concurseiro',
      emoji: '📚',
      isB2B: false,
      commType: 'B2C',
      status: 'Validada',
      leadExample: 'Gabriel Siqueira',
      commGuidance: 'Comunicação B2C de urgência técnica e foco no sonho da nomeação: o candidato estudou anos e foi eliminado injustamente (TAF, psicotécnico, exame médico, heteroidentificação, erro de edital ou preterição). Prazos de recurso e Mandado de Segurança são curtíssimos!',
      context: {
        nicho: 'direitos do concurseiro (concurso público)',
        nicho_plural: 'candidatos de concursos públicos',
        oferta: 'recurso administrativo técnico, Mandado de Segurança ou ação judicial com liminar para garantir permanência no certame ou nomeação',
        dor_principal: 'estudar anos para um concurso público e ser eliminado injustamente por arbitrariedade da banca (TAF, exame médico, psicotécnico, heteroidentificação ou erro de questão)',
        objetivo: 'garantir liminar rápida para retornar às próximas fases do concurso ou assegurar o direito líquido e certo à nomeação',
        prova_social: 'conquistamos liminares e reintegrações em concursos policiais, federais e estaduais revertendo eliminações abusivas de bancas examinadoras',
        doc_pedir: 'edital do concurso, publicação/boletim da eliminação, cópia do recurso administrativo (se fez) e documentos pessoais',
        diagnostico_nome: 'análise urgente do edital e da sua eliminação no concurso',
        prazo_urgencia: 'em concurso público os prazos de recurso administrativo e da próxima etapa são curtíssimos (às vezes 2 a 5 dias) e o Mandado de Segurança tem limite de 120 dias',
        modelo_honorarios: 'análise técnica imediata para confirmar se há ilegalidade real da banca antes de você investir na medida judicial',
        pergunta_situacao_1: 'Qual é o concurso/banca e em qual etapa aconteceu o problema (prova objetiva/discursiva, TAF, exame médico, psicotécnico, heteroidentificação ou nomeação)?',
        pergunta_situacao_2: 'Em que data saiu o resultado da sua eliminação e quando será a próxima fase do certame?',
        pergunta_dor: 'Você já chegou a interpor recurso administrativo contra a banca ou o prazo ainda está aberto?',
        objecao_especifica: '4️⃣ "O juiz pode mexer na decisão da banca examinadora?":\n"O Judiciário não substitui a banca no mérito puro, #primeiroNome, mas anula sim qualquer ilegalidade, falta de motivação, violação ao edital, exigência desproporcional no exame médico/TAF ou subjetividade em psicotécnico/heteroidentificação!"',
        tom: 'direto'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome! Aqui é {seu_nome}, da {sua_empresa} 📚

Vi seu contato sobre {nicho}. Como concurso público tem prazo super apertado entre etapas, vamos direto ao ponto:

Qual é o concurso/banca e em qual fase ocorreu o problema (TAF, exame médico, psicotécnico, heteroidentificação, prova ou nomeação)?`
      }
    },

    criminal: {
      id: 'criminal',
      group: '🧾 Tributário PF, Consumidor & Outros (B2C)',
      label: 'Direito Criminal (Urgência, Flagrante & Progressão)',
      emoji: '🛡️',
      isB2B: false,
      commType: 'B2C',
      status: 'Não validada',
      leadExample: 'Familiar do Assistido',
      commGuidance: 'Comunicação B2C extremamente discreta, firme e imediata (muitas vezes o contato vem de um familiar desesperado): zero rodeios, sigilo absoluto, identificar imediatamente se é flagrante/delegacia/custódia ou execução penal (progressão de regime).',
      context: {
        nicho: 'defesa criminal ou progressão de regime',
        nicho_plural: 'assistidos em processos criminais',
        oferta: 'atuação criminal imediata (delegacia, flagrante, audiência de custódia, habeas corpus, defesa técnica e progressão de regime)',
        dor_principal: 'enfrentar uma prisão, inquérito, intimação ou demora na progressão de regime sem defesa técnica ágil e especializada',
        objetivo: 'proteger garantias legais, buscar a liberdade ou progressão de regime com agilidade e construir a defesa mais segura',
        prova_social: 'atuamos com máxima agilidade e sigilo em audiências de custódia, pedidos de liberdade, habeas corpus, defesas técnicas e progressões de regime',
        doc_pedir: 'nome completo do envolvido, cidade/delegacia ou número do processo (se já existir)',
        diagnostico_nome: 'atendimento criminal sigiloso e imediato',
        prazo_urgencia: 'no Direito Criminal cada hora faz diferença — especialmente em flagrante, audiência de custódia ou prazo de resposta à acusação',
        modelo_honorarios: 'atendimento sigiloso com clareza imediata sobre os próximos passos e honorários conforme a urgência do caso',
        pergunta_situacao_1: 'É uma situação de urgência agora (delegacia / prisão em flagrante / custódia), intimação/processo em andamento ou pedido de progressão de regime?',
        pergunta_situacao_2: 'Em qual cidade/estado ocorreu e você já tem o nome completo da pessoa ou número do processo?',
        pergunta_dor: 'Já houve algum depoimento prestado na delegacia ou há audiência marcada nos próximos dias?',
        objecao_especifica: '4️⃣ "A pessoa já tem advogado dativo/Defensoria, mas o processo não anda":\n"A Defensoria faz um trabalho importante, #primeiroNome, mas tem milhares de processos por defensor. Com uma defesa criminal particular focada no caso, conseguimos acompanhar de perto, despachar com urgência e agilizar pedidos de liberdade ou progressão."',
        tom: 'direto'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome. Aqui é {seu_nome}, da {sua_empresa}. Atendimento criminal 100% sigiloso.

É uma urgência imediata (delegacia/flagrante/custódia), intimação/processo em andamento ou pedido de progressão de regime? Pode me responder aqui agora.`
      }
    }
  };

  // =========================================================================
  // MOTOR DE TEMPLATES B2B (EXECUTIVO / CONSULTIVO / DECISORES & EMPRESAS)
  // =========================================================================
  function buildB2BTemplates(niche) {
    const ov = niche.customScripts || {};
    return [
      // --- FLUXOGRAMA SDR (B2B) ---
      {
        id: 'sc-primeiro-contato',
        title: 'Primeiro Contato Automatizado (Lead Novo • B2B)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Lead Novo • B2B',
        baseBody: ov['sc-primeiro-contato'] || `#saudação, #primeiroNome! Tudo bem? Aqui é {seu_nome}, da {sua_empresa}.

Recebi seu contato sobre {oferta}.

Antes de te enviar qualquer material genérico nessa #periodo-dia, me conta de forma objetiva: qual é hoje o principal cenário ou gargalo da sua empresa em relação a {nicho}?`
      },
      {
        id: 'sc-gerar-conexao',
        title: 'Gerar Conexão (Contato Efetivo -> Sim • B2B)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Gerar Conexão • B2B',
        baseBody: ov['sc-gerar-conexao'] || `Excelente retorno, #primeiroNome!

Converso semanalmente com sócios e gestores que enfrentam exatamente isso — {dor_principal} — e sei o peso estratégico que isso tem no caixa e na previsibilidade da operação.

${niche.context.pergunta_situacao_1}`
      },
      {
        id: 'sc-abordagem-consultiva',
        title: 'Experiência de Compra — Abordagem Consultiva (B2B)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Experiência 1/4',
        baseBody: ov['sc-abordagem-consultiva'] || `#primeiroNome, faz total sentido o cenário que você trouxe.

Aqui na {sua_empresa} trabalhamos no formato consultivo — antes de sugerir qualquer contrato ou medida, mapeamos a fundo a realidade do negócio para estruturar o melhor plano rumo a {objetivo}.

${niche.context.pergunta_situacao_2}`
      },
      {
        id: 'sc-qualificacao',
        title: 'Experiência de Compra — Qualificação Perfil de Compra (B2B)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Experiência 2/4',
        baseBody: ov['sc-qualificacao'] || `Perfeito, #primeiroNome! Para prepararmos um diagnóstico técnico realmente útil para {objetivo}, consegue me confirmar 2 pontos rápidos?

1) ${niche.context.pergunta_dor}
2) Você consegue separar previamente as informações principais ({doc_pedir}) para nossa análise?`
      },
      {
        id: 'sc-oferta-convite',
        title: 'Experiência de Compra — Convite p/ Reunião Diagnóstica (B2B)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Experiência 3/4',
        baseBody: ov['sc-oferta-convite'] || `#primeiroNome, pelo que você relatou, o cenário da sua operação encaixa exatamente com o que conduzimos aqui na {sua_empresa}. Inclusive, {prova_social}.

Em vez de trocarmos mensagens soltas pelo WhatsApp, o ideal é fazermos um {diagnostico_nome} de 25 minutos por vídeo (com você e, se fizer sentido, seu sócio/financeiro) para apresentarmos o plano prático e tirar todas as dúvidas.

Fica melhor na sua agenda amanhã às 10h ou às 15h?`
      },
      {
        id: 'sc-autoridade-compromisso',
        title: 'Experiência de Compra — Autoridade & Compromisso (B2B)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Experiência 4/4',
        baseBody: `Excelente, #primeiroNome! Reunião confirmada na agenda ✅

Nossa equipe da {sua_empresa} já vai estudar o cenário antes da call (se puder adiantar {doc_pedir}, conseguimos trazer dados ainda mais assertivos na reunião).

Vou enviar o convite com o link por aqui. Caso haja qualquer imprevisto de agenda, só me sinalizar antes para remanejarmos, combinado?`
      },
      // Cadência Follow Up (D1 a D7 • B2B)
      {
        id: 'sc-fu-d1',
        title: 'Cadência Follow Up — DIA 1: Contato Imediato (B2B)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow Up • DIA 1',
        baseBody: ov['sc-fu-d1'] || `#saudação, #primeiroNome! {seu_nome}, da {sua_empresa}, por aqui.

Sei que a agenda de gestão nessa #periodo-dia costuma ser intensa. Retomando rapidamente nosso ponto sobre {oferta}: quando tiver 2 minutos, me sinaliza aqui para alinharmos como avançar para {objetivo}.`
      },
      {
        id: 'sc-fu-d2',
        title: 'Cadência Follow Up — DIA 2: Nutrição Executiva (B2B)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow Up • DIA 2',
        baseBody: ov['sc-fu-d2'] || `#saudação, #primeiroNome! Passando apenas para compartilhar um ponto prático ligado ao seu cenário.

Recentemente aqui na {sua_empresa}, {prova_social} — e o fator decisivo foi agir antes de o problema escalar ({prazo_urgencia}).

Se fizer sentido, te explico em 1 minuto como funciona nosso {diagnostico_nome}. Vamos alinhar?`
      },
      {
        id: 'sc-fu-d3',
        title: 'Cadência Follow Up — DIA 3: Chamada pra Decisão (B2B)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow Up • DIA 3',
        baseBody: ov['sc-fu-d3'] || `#primeiroNome, quero ser objetivo e respeitar sua agenda.

Estruturar {nicho} para alcançar {objetivo} ainda está nas prioridades da sua empresa neste trimestre, ou vocês decidiram postergar para outro momento?`
      },
      {
        id: 'sc-fu-d5',
        title: 'Cadência Follow Up — DIA 5: Pré Break (B2B)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow Up • DIA 5',
        baseBody: ov['sc-fu-d5'] || `#saudação, #primeiroNome. Como não conseguimos retomar nos últimos dias, normalmente é um destes 3 cenários:

1️⃣ A operação engoliu a semana, mas o tema segue prioritário
2️⃣ Está alinhando internamente com sócio/financeiro
3️⃣ Resolveu ou decidiu arquivar por enquanto

Se puder responder apenas com 1, 2 ou 3, eu já organizo nosso acompanhamento por aqui.`
      },
      {
        id: 'sc-fu-d7',
        title: 'Cadência Follow Up — DIA 7: Break Final (B2B)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow Up • DIA 7',
        baseBody: ov['sc-fu-d7'] || `#primeiroNome, tudo bem? Vou encerrar meu follow-up ativo por aqui para respeitar seu tempo e não poluir seu WhatsApp.

Fica salvo o contato da {sua_empresa}. Assim que resolverem priorizar {oferta} para {objetivo}, será um prazer retomar a conversa. Excelentes negócios por aí!`
      },
      // Reunião Marcada / Anti No-Show / Remarcação (B2B)
      {
        id: 'sc-noshow',
        title: 'Cadência Anti No-Show (Reunião Marcada • B2B)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: '1ª Missão • Anti No-Show',
        baseBody: `#saudação, #primeiroNome! Tudo certo?

Passando para confirmar nossa reunião diagnóstica de hoje sobre {nicho} com a equipe da {sua_empresa}. Nosso especialista já revisou os pontos preliminares da sua operação.

Tudo confirmado no horário agendado? ✅`
      },
      {
        id: 'sc-rem-d1',
        title: 'Fluxo de Remarcação — DIA 1: Justificativa (B2B)',
        category: 'sdr',
        channel: 'Ligação',
        stageTag: 'Remarcação • DIA 1',
        baseBody: `#saudação, #primeiroNome! Aqui é {seu_nome}, da {sua_empresa}. Ficamos online no horário combinado e imaginei que algum imprevisto operacional tenha surgido aí.

Acontece na rotina de qualquer empresa! Tudo bem por aí? Quer já realocar para amanhã?`
      },
      {
        id: 'sc-rem-d2',
        title: 'Fluxo de Remarcação — DIA 2: Reagendamento em Vídeo (B2B)',
        category: 'sdr',
        channel: 'Vídeo',
        stageTag: 'Remarcação • DIA 2',
        baseBody: `[ROTEIRO DE VÍDEO EXECUTIVO — 30 SEGUNDOS]

"#saudação, #primeiroNome, aqui é {seu_nome} da {sua_empresa}. Gravando este recado rápido porque já havíamos preparado o {diagnostico_nome} focado em resolver {dor_principal}.

Qual janela funciona melhor para remarcarmos esses 25 minutos: amanhã de manhã ou à tarde?"`
      },
      {
        id: 'sc-rem-d3',
        title: 'Fluxo de Remarcação — DIA 3: Nutrição em Áudio (B2B)',
        category: 'sdr',
        channel: 'Áudio Wpp',
        stageTag: 'Remarcação • DIA 3',
        baseBody: `[ROTEIRO DE ÁUDIO EXECUTIVO — 40 SEGUNDOS]

"#saudação, #primeiroNome, tudo bem? Acabei de sair de uma reunião com um empresário de cenário muito parecido com o seu — inclusive, {prova_social}. Lembrei na hora do nosso diagnóstico pendente. Vamos encaixar esses 20 minutos ainda esta semana?"`
      },
      {
        id: 'sc-rem-d5',
        title: 'Fluxo de Remarcação — DIA 5: Pré Break (B2B)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Remarcação • DIA 5',
        baseBody: `#primeiroNome, ainda faz sentido mantermos a reserva do {diagnostico_nome} na agenda da {sua_empresa} esta semana, ou prefere retomarmos em um próximo ciclo?`
      },
      {
        id: 'sc-rem-d7',
        title: 'Fluxo de Remarcação — DIA 7: Break Final (B2B)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Remarcação • DIA 7',
        baseBody: `#primeiroNome, estou liberando o espaço reservado na agenda do nosso time estratégico para manter o fluxo organizado. Quando decidirem avançar em {nicho}, basta me acionar por aqui. Sucesso na operação!`
      },
      // Follow de Fechamento (D0 a D8 • B2B)
      {
        id: 'sc-ff-d0',
        title: 'Follow de Fechamento — Dia 0: Reforço de Proposta (B2B)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Fechamento • Dia 0',
        baseBody: `#primeiroNome, excelente reunião hoje!

Conforme alinhamos, segue o resumo da proposta técnica da {sua_empresa} para {oferta}, estruturada para eliminar {dor_principal} e entregar {objetivo}.

Qualquer dúvida ao revisar com seu sócio ou financeiro, estou à disposição direto por aqui.`
      },
      {
        id: 'sc-ff-d1',
        title: 'Follow de Fechamento — DIA 1: Quebra de Silêncio 1.0 (B2B)',
        category: 'sdr',
        channel: 'Áudio Wpp',
        stageTag: 'Fechamento • DIA 1',
        baseBody: `[ROTEIRO DE ÁUDIO — 35 SEGUNDOS]

"#saudação, #primeiroNome, {seu_nome} da {sua_empresa} aqui. Passando apenas para saber qual foi sua leitura da proposta olhando com calma — ficou alguma dúvida técnica no escopo ou nas condições comerciais?"`
      },
      {
        id: 'sc-ff-d2',
        title: 'Follow de Fechamento — DIA 2: Prova Social / Case (B2B)',
        category: 'sdr',
        channel: 'Documento / PDF',
        stageTag: 'Fechamento • DIA 2',
        baseBody: `#primeiroNome, compartilho aqui um case bem próximo da realidade que conversamos na {sua_empresa}: {prova_social}.

Assim que formalizarmos a assinatura, já agendamos o onboarding e iniciamos a execução com prioridade.`
      },
      {
        id: 'sc-ff-d4',
        title: 'Follow de Fechamento — DIA 4: Quebra de Silêncio 2.0 (B2B)',
        category: 'sdr',
        channel: 'Vídeo',
        stageTag: 'Fechamento • DIA 4',
        baseBody: `[ROTEIRO DE VÍDEO — 35 SEGUNDOS]

"#primeiroNome, sendo 100% transparente contigo como parceiro de negócios: o que hoje está segurando o sinal verde — algum ponto de escopo, alinhamento com sócio ou formato de investimento? Me fala aberto que ajustamos juntos."`
      },
      {
        id: 'sc-ff-d6',
        title: 'Follow de Fechamento — DIA 6: Pré Break (B2B)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Fechamento • DIA 6',
        baseBody: `#saudação, #primeiroNome. Estou fechando a programação de novos projetos/onboardings desta semana na {sua_empresa} e deixei a sua proposta pré-reservada.

Conseguimos concluir até amanhã para já iniciar a execução, ou vocês decidiram segurar para o próximo mês?`
      },
      {
        id: 'sc-ff-d8',
        title: 'Follow de Fechamento — DIA 8: Break Final (B2B)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Fechamento • DIA 8',
        baseBody: `#primeiroNome, vou encerrar esta proposta em aberto por enquanto para manter nossa pauta organizada e respeitar o timing da sua empresa.

Agradeço pela confiança nas conversas com a {sua_empresa}! Quando decidirem dar o passo em {oferta}, estaremos prontos para acelerar juntos.`
      },
      {
        id: 'sc-follow-infinito',
        title: 'Follow Infinito — Reativação B2B (Mensal / Sazonal / Futuro)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow Infinito',
        baseBody: `--- [1] DISPARO MENSAL (LEADS B2B FRIOS) ---
#saudação, #primeiroNome! {seu_nome} da {sua_empresa} aqui. Levantamos uma atualização estratégica sobre {nicho} que impacta diretamente quem busca {objetivo}. Quer que eu te encaminhe o resumo executivo?

--- [2] REATIVAÇÃO SAZONAL (CONDIÇÃO / JANELA) ---
#saudação, #primeiroNome! Abrimos duas vagas na pauta deste mês da {sua_empresa} para {oferta}. Lembrei da nossa conversa anterior — faz sentido retomarmos a avaliação agora?

--- [3] RETORNO TAG "FUTURO" (TIMING) ---
#saudação, #primeiroNome! Conforme combinamos lá atrás, deixei agendado um lembrete para te chamar nessa #periodo-dia. Como evoluiu o cenário da empresa em relação a {nicho}?`
      },

      // --- ROTEIROS DE ATENDIMENTO / CALL (B2B) ---
      {
        id: 'sc-at-pre',
        title: 'Atendimento B2B — Pré-Apresentação (Checklist Executivo)',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Pré-Apresentação • B2B',
        baseBody: `CHECKLIST PRÉ-REUNIÃO B2B — {sua_empresa} (${niche.label})

1. Consultor: {seu_nome} | Frente B2B: ${niche.label}
2. Pesquisa Prévia: Checar site/CNPJ/redes do decisor (#nome — #numero) e dados enviados ({doc_pedir}).
3. Postura Peer-to-Peer: Falar de igual para igual com o sócio/diretor. Foco em caixa, risco, ROI e tempo de execução.
4. Meta da Call: Quantificar o custo da inação ({dor_principal}) e provar como {oferta} leva a {objetivo}.`
      },
      {
        id: 'sc-at-quebragelo',
        title: 'Atendimento B2B — Abertura, Rapport & Micropacto',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Quebra-Gelo • B2B',
        baseBody: `[ABERTURA EXECUTIVA]
"#saudação, #primeiroNome! Prazer falar contigo. Aqui é {seu_nome}, da {sua_empresa}. Tudo certo na operação por aí?"

[MICROPACTO ESTRATÉGICO]
"#primeiroNome, para respeitarmos bem o seu tempo: nos primeiros 10 minutos eu vou te fazer perguntas estratégicas para entender o cenário real da empresa em relação a {nicho}. Se eu identificar que a {sua_empresa} realmente gera retorno claro para vocês, eu apresento o plano completo e as condições no final. Se não for o momento, eu te aviso com transparência. Combinado?"`
      },
      {
        id: 'sc-at-spin',
        title: 'Atendimento B2B — SPIN Selling: Situação',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'SPIN • Situação',
        baseBody: `PERGUNTAS DE SITUAÇÃO B2B (${niche.label}):

1. "${niche.context.pergunta_situacao_1}"
2. "${niche.context.pergunta_situacao_2}"
3. "${niche.context.pergunta_dor}"
4. "Quais documentos ou números você já tem mapeados hoje ({doc_pedir})?"
5. ⭐ "Se olharmos 6 meses à frente, qual resultado concreto tornaria este projeto um sucesso absoluto para a empresa?"`
      },
      {
        id: 'sc-at-spin-prob',
        title: 'Atendimento B2B — SPIN Selling: Problema (Sim / Não)',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'SPIN • Problema',
        baseBody: `PERGUNTA BASE B2B (${niche.label}):
"Vocês já tentaram estruturar ou resolver essa frente de {nicho} antes com alguma assessoria interna ou parceiro externo?"

▶ SE RESPONDER "SIM":
• APROFUNDAMENTO: "Como foi conduzido naquela ocasião e onde exatamente travou?"
• FRUSTRAÇÃO: "O que faltou para entregar o resultado esperado no caixa da empresa?"
• ⭐ PERGUNTA MATADORA: "Hoje, quanto você estima que a empresa deixa na mesa ou perde por mês mantendo esse gargalo aberto?"

▶ SE RESPONDER "NÃO":
• CONSCIÊNCIA: "A maioria das empresas que cresce de forma segura já trata {nicho} de forma estruturada — justamente porque {prazo_urgencia}."
• OPORTUNIDADE: "Se conseguirmos implementar {oferta} e atingir {objetivo}, o que destrava primeiro na sua gestão?"
• ⭐ PERGUNTA MATADORA: "O que impediu vocês de priorizarem isso até hoje?"`
      },
      {
        id: 'sc-at-implicacao',
        title: 'Atendimento B2B — SPIN Selling: Implicação',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'SPIN • Implicação',
        baseBody: `PERGUNTAS DE IMPLICAÇÃO B2B (${niche.label}):

1. "Se a empresa continuar convivendo com {dor_principal} nos próximos 6 a 12 meses, qual o impacto estimado no caixa e na tranquilidade dos sócios?"
2. "Lembrando que {prazo_urgencia} — quanto custa adiar essa decisão?"
3. ⭐ "Esse cenário hoje pesa mais na margem financeira do negócio ou na sobrecarga de risco sobre você e os sócios?"`
      },
      {
        id: 'sc-at-recap',
        title: 'Atendimento B2B — Recap Inteligente (Construir o GAP)',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Recap • GAP',
        baseBody: `[CONSTRUIR O GAP EXECUTIVO: CENÁRIO ATUAL -> CENÁRIO DESEJADO]

"#primeiroNome, recapitulando os pontos-chave que você trouxe:
1. Hoje a operação enfrenta {dor_principal}.
2. Isso já gera custo oculto, perda de margem e exposição desnecessária.
3. E a meta clara de vocês é {objetivo}.

⭐ O que separa o ponto atual dessa meta é uma execução técnica estruturada e previsível — e é exatamente aí que a {sua_empresa} entra."

[MICROPACTO]
"Faz sentido eu te mostrar agora o plano de ação em 3 pilares?"`
      },
      {
        id: 'sc-at-apresentacao',
        title: 'Atendimento B2B — Apresentação do Método & Cases',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Apresentação • B2B',
        baseBody: `[AUTORIDADE + MÉTODO EM 3 PILARES DA {sua_empresa}]
"#primeiroNome, nossa atuação em {oferta} foi desenhada para entregar resultado sem sobrecarregar o tempo dos sócios:
1. Auditoria & Diagnóstico completo de {doc_pedir};
2. Plano estratégico personalizado e execução técnica especializada;
3. Acompanhamento transparente com reportes objetivos e previsibilidade."

[PROVA SOCIAL B2B]
"Inclusive, {prova_social}."

[MICROPACTO]
"Olhando para essa estrutura aplicada à realidade da sua empresa, o que fez mais sentido pra você?"`
      },
      {
        id: 'sc-at-objecoes',
        title: 'Atendimento B2B — Matriz de Quebra de Objeções',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Objeções • B2B',
        baseBody: `MATRIZ DE OBJEÇÕES B2B ({sua_empresa} — ${niche.label}):

1️⃣ "Preciso alinhar com meu sócio / diretor financeiro":
"Perfeito, #primeiroNome! Para que você leve segurança total para ele, qual ponto técnico ou financeiro você acha que ele mais vai questionar? Podemos inclusive fazer uma call rápida de 10 minutos com os dois amanhã."

2️⃣ "Preciso avaliar o orçamento / momento do caixa":
"Entendo totalmente a disciplina financeira — {modelo_honorarios}. Mas compara com o número que você mesmo levantou agora há pouco sobre {dor_principal}: o custo real não é agir agora, é manter esse vazamento de caixa nos próximos meses."

3️⃣ "Vou pensar com calma":
"Claro! Normalmente quando um gestor pede para pensar, ou ficou uma dúvida técnica no método ou nas condições comerciais. Qual dos dois pontos você quer revisitar comigo agora para ter 100% de clareza?"

${niche.context.objecao_especifica || ''}`.trim()
      },
      {
        id: 'sc-fechamento',
        title: 'Atendimento B2B — Ancoragem & Fechamento (Check Mate)',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Fechamento • B2B',
        baseBody: `[ANCORAGEM DE ROI]
"#primeiroNome, olhando para o impacto de resolver {dor_principal} e conquistar {objetivo}, {modelo_honorarios}."

[FECHAMENTO DIRETO]
"Diante do plano que alinhamos, prefere seguirmos na condição à vista ou parcelada para já emitirmos o contrato para o WhatsApp (#numero) e agendarmos o onboarding ainda esta semana?"

(Fazer silêncio estratégico e aguardar a decisão ♟️)`
      }
    ];
  }

  // =========================================================================
  // MOTOR DE TEMPLATES B2C (HUMANO / ACOLHEDOR / SEM JURIDIQUÊS / PF)
  // Baseado no Manual de Vendas 4juris + Tese Insalubridade & Periculosidade
  // =========================================================================
  function buildB2CTemplates(niche) {
    const ov = niche.customScripts || {};
    return [
      // --- FLUXOGRAMA SDR (B2C) ---
      {
        id: 'sc-primeiro-contato',
        title: 'Primeiro Contato Automatizado (Lead Novo • B2C)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Lead Novo • B2C',
        baseBody: ov['sc-primeiro-contato'] || `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da equipe de atendimento da {sua_empresa}! 👋

Vi que você entrou em contato buscando orientação sobre {nicho}. Pode ficar tranquilo(a), vou te atender de forma bem simples e sem complicação.

Me conta rapidinho o que aconteceu no seu caso hoje? (Se preferir, pode mandar um áudio!)`
      },
      {
        id: 'sc-gerar-conexao',
        title: 'Gerar Conexão & Confiança (Contato Efetivo -> Sim • B2C)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Gerar Conexão • B2C',
        baseBody: ov['sc-gerar-conexao'] || `Entendi perfeitamente, #primeiroNome! Pode ficar tranquilo(a) que você está falando com quem resolve casos assim todos os dias aqui na {sua_empresa}.

Sei o quanto desgasta passar por {dor_principal} — inclusive, {prova_social}.

${niche.context.pergunta_situacao_1}`
      },
      {
        id: 'sc-abordagem-consultiva',
        title: 'Experiência de Compra — Explicação Simples & Escuta (B2C)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Experiência 1/4',
        baseBody: ov['sc-abordagem-consultiva'] || `Obrigado por me contar, #primeiroNome!

Aqui na {sua_empresa} nós explicamos tudo em português claro, sem juridiquês: primeiro analisamos direitinho a sua situação para ter certeza do melhor caminho para {objetivo}.

${niche.context.pergunta_situacao_2}`
      },
      {
        id: 'sc-qualificacao',
        title: 'Experiência de Compra — Qualificação do Caso (B2C)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Experiência 2/4',
        baseBody: ov['sc-qualificacao'] || `Perfeito, #primeiroNome! Pelo que você me contou, existem pontos muito importantes no seu caso para buscarmos {objetivo}.

Para o nosso advogado especialista avaliar com segurança, me confirma só 2 coisas:
1) ${niche.context.pergunta_dor}
2) Você consegue separar (ou tirar foto) dos documentos básicos: {doc_pedir}? (Se faltar algum, não se preocupe — a gente orienta como conseguir!)`
      },
      {
        id: 'sc-oferta-convite',
        title: 'Experiência de Compra — Convite p/ Ligação ou Vídeo (B2C)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Experiência 3/4',
        baseBody: ov['sc-oferta-convite'] || `#primeiroNome, pelo que você relatou, vale muito a pena fazermos uma {diagnostico_nome} com o nosso especialista — aqui na {sua_empresa}, {prova_social}.

Como por texto às vezes fica confuso, o melhor é uma conversa rápida de 10 a 15 minutos onde o especialista analisa seu caso e te explica tudo passo a passo ({modelo_honorarios}).

Você prefere falar por ligação normal/WhatsApp ou videochamada? Fica melhor hoje ainda nessa #periodo-dia ou amanhã às 10h?`
      },
      {
        id: 'sc-autoridade-compromisso',
        title: 'Experiência de Compra — Confirmação & Credibilidade (B2C)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Experiência 4/4',
        baseBody: `Combinado, #primeiroNome! Seu atendimento está reservado ✅

Para sua total segurança, somos a {sua_empresa} — atendimento 100% transparente e acompanhamento digital em todo o Brasil. Se já puder ir deixando separados {doc_pedir}, ajuda o nosso especialista a adiantar o seu parecer!

Se surgir qualquer imprevisto antes do horário, só me avisar aqui para reorganizarmos, tudo bem?`
      },
      // Cadência Follow Up (D1 a D7 • B2C — com gatilho de prazo, prova social e risco zero)
      {
        id: 'sc-fu-d1',
        title: 'Cadência Follow Up — DIA 1: Contato Imediato (B2C)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow Up • DIA 1',
        baseBody: ov['sc-fu-d1'] || `#saudação #primeiroNome! Aqui é {seu_nome}, da {sua_empresa} 😊

Tentei falar contigo sobre {nicho}, mas imagino que seu dia esteja bem corrido.

Se ficar mais fácil nessa #periodo-dia, pode me responder até por áudio rapidinho que eu já te ajudo a entender seus direitos para {objetivo}!`
      },
      {
        id: 'sc-fu-d2',
        title: 'Cadência Follow Up — DIA 2: Prova Social Humana (B2C)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow Up • DIA 2',
        baseBody: ov['sc-fu-d2'] || `#saudação #primeiroNome, tudo bem? Passando rapidinho só para compartilhar algo que pode te animar!

Recentemente aqui na {sua_empresa}, {prova_social}. Muitas pessoas acham que não têm direito ou que dá muito trabalho, mas com orientação certa dá para resolver tudo pelo celular.

Quer que eu te explique em 2 minutinhos como funciona a {diagnostico_nome}?`
      },
      {
        id: 'sc-fu-d3',
        title: 'Cadência Follow Up — DIA 3: Alerta de Prazo & Cuidado (B2C)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow Up • DIA 3',
        baseBody: ov['sc-fu-d3'] || `#primeiroNome, fico preocupado(a) de ver alguém perder um direito legítimo por falta de orientação — lembrando que {prazo_urgencia}.

Resolver essa questão de {nicho} ainda é importante para você e sua família agora? Se puder falar 5 minutinhos por ligação hoje, me avisa o melhor horário!`
      },
      {
        id: 'sc-fu-d5',
        title: 'Cadência Follow Up — DIA 5: Quebra de Medo / Pré Break (B2C)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow Up • DIA 5',
        baseBody: ov['sc-fu-d5'] || `#saudação #primeiroNome! Quero deixar algo bem claro para tirar qualquer receio: {modelo_honorarios}.

Como não nos falamos nos últimos dias, me diz só com um número como está aí:
1️⃣ Estava na correria, mas quero ver meu caso
2️⃣ Ainda estou juntando documentos ({doc_pedir})
3️⃣ Resolvi deixar para depois

Só mandar 1, 2 ou 3 que eu já entendo!`
      },
      {
        id: 'sc-fu-d7',
        title: 'Cadência Follow Up — DIA 7: Encerramento Respeitoso (B2C)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow Up • DIA 7',
        baseBody: ov['sc-fu-d7'] || `#primeiroNome, tudo bem? Vou encerrar meu acompanhamento por aqui para não ficar enchendo o seu WhatsApp.

Mas fica com o contato da {sua_empresa} salvo! Quando você decidir correr atrás de {objetivo}, é só mandar um "oi" aqui que nossa equipe te acolhe na hora. Um grande abraço e tudo de bom! 🤝`
      },
      // Reunião Marcada / Anti No-Show / Remarcação (B2C)
      {
        id: 'sc-noshow',
        title: 'Lembrete & Anti No-Show (Atendimento Agendado • B2C)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: '1ª Missão • Anti No-Show',
        baseBody: `#saudação, #primeiroNome! Tudo certinho?

Passando só para lembrar do nosso atendimento de hoje sobre {nicho} aqui na {sua_empresa}. Nosso especialista já separou o seu caso com atenção! (Se for por WhatsApp e você preferir ficar sem câmera, sem problema nenhum 😉)

Tudo mantido no horário combinado? ✅`
      },
      {
        id: 'sc-rem-d1',
        title: 'Fluxo de Remarcação — DIA 1: Acolhimento (B2C)',
        category: 'sdr',
        channel: 'Ligação',
        stageTag: 'Remarcação • DIA 1',
        baseBody: `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}. Tentei falar contigo no horário que combinamos sobre {nicho} e imaginei que tenha surgido algum imprevisto.

Fica tranquilo(a), acontece! Tá tudo bem por aí? Vamos remarcar para um horário mais calmo pra você?`
      },
      {
        id: 'sc-rem-d2',
        title: 'Fluxo de Remarcação — DIA 2: Reagendamento em Vídeo (B2C)',
        category: 'sdr',
        channel: 'Vídeo',
        stageTag: 'Remarcação • DIA 2',
        baseBody: `[ROTEIRO DE VÍDEO SIMPLES E HUMANO — 30 SEGUNDOS]

"#saudação #primeiroNome! Aqui é {seu_nome} da {sua_empresa}. Gravei esse vídeo curtinho pra você ver quem está falando contigo — nosso especialista já tinha deixado pronto o parecer inicial da sua {diagnostico_nome}.

Qual horário fica melhor pra gente conversar rapidinho: amanhã de manhã ou à tarde?"`
      },
      {
        id: 'sc-rem-d3',
        title: 'Fluxo de Remarcação — DIA 3: Nutrição em Áudio (B2C)',
        category: 'sdr',
        channel: 'Áudio Wpp',
        stageTag: 'Remarcação • DIA 3',
        baseBody: `[ROTEIRO DE ÁUDIO ACOLHEDOR — 40 SEGUNDOS]

"#saudação #primeiroNome, tudo bem? Olha, lembrei muito do seu caso hoje porque acabamos de ajudar um cliente numa situação bem parecida — inclusive, {prova_social}. Não deixa passar o prazo não, vamos encaixar 10 minutinhos de ligação ainda essa semana?"`
      },
      {
        id: 'sc-rem-d5',
        title: 'Fluxo de Remarcação — DIA 5: Pré Break (B2C)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Remarcação • DIA 5',
        baseBody: `#primeiroNome, ainda quer que eu segure uma vaga na agenda do especialista da {sua_empresa} essa semana para a sua {diagnostico_nome}, ou prefere retomar em outro momento?`
      },
      {
        id: 'sc-rem-d7',
        title: 'Fluxo de Remarcação — DIA 7: Break Final (B2C)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Remarcação • DIA 7',
        baseBody: `#primeiroNome, vou liberar o horário reservado na agenda para atender outras famílias que estão na fila. Quando quiser retomar seu atendimento sobre {nicho} na {sua_empresa}, é só chamar aqui! Um abraço.`
      },
      // Follow de Fechamento (D0 a D8 • B2C)
      {
        id: 'sc-ff-d0',
        title: 'Follow de Fechamento — Dia 0: Envio do Contrato Digital (B2C)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Fechamento • Dia 0',
        baseBody: `#primeiroNome, foi muito bom conversar contigo hoje! 👏

Conforme combinamos, segue o resumo do atendimento e o contrato digital da {sua_empresa} para buscarmos {objetivo} (tudo simples, você assina direto pelo celular sem precisar sair de casa).

Qualquer dúvida lendo com calma, pode me mandar mensagem ou áudio aqui que eu te explico na hora!`
      },
      {
        id: 'sc-ff-d1',
        title: 'Follow de Fechamento — DIA 1: Quebra de Silêncio 1.0 (B2C)',
        category: 'sdr',
        channel: 'Áudio Wpp',
        stageTag: 'Fechamento • DIA 1',
        baseBody: `[ROTEIRO DE ÁUDIO — 35 SEGUNDOS]

"#saudação #primeiroNome, {seu_nome} da {sua_empresa} aqui! Passando só pra saber se conseguiu abrir certinho o contrato digital no celular ou se ficou alguma dúvida sobre os documentos ({doc_pedir}) ou sobre as condições. Pode falar comigo aberto!"`
      },
      {
        id: 'sc-ff-d2',
        title: 'Follow de Fechamento — DIA 2: Prova Social & Segurança (B2C)',
        category: 'sdr',
        channel: 'Documento / PDF',
        stageTag: 'Fechamento • DIA 2',
        baseBody: `#primeiroNome, lembrei de você porque hoje saiu mais um resultado positivo aqui na {sua_empresa}: {prova_social}.

Assim que você assinar o contrato digital e enviar os documentos ({doc_pedir}), nossa equipe já dá entrada no seu caso com prioridade!`
      },
      {
        id: 'sc-ff-d4',
        title: 'Follow de Fechamento — DIA 4: Quebra de Silêncio 2.0 (B2C)',
        category: 'sdr',
        channel: 'Vídeo',
        stageTag: 'Fechamento • DIA 4',
        baseBody: `[ROTEIRO DE VÍDEO — 35 SEGUNDOS]

"#primeiroNome, tudo bem? Sei que decidir entrar com um pedido ou ação dá um friozinho na barriga, mas quero te ajudar com total transparência: o que está te travando hoje — falta algum documento, dúvida sobre honorários ou alguma insegurança? Me conta aberto que a gente resolve juntos!"`
      },
      {
        id: 'sc-ff-d6',
        title: 'Follow de Fechamento — DIA 6: Alerta de Prazo / Pré Break (B2C)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Fechamento • DIA 6',
        baseBody: `#saudação #primeiroNome! Lembrando que {prazo_urgencia}.

Nossa equipe da {sua_empresa} ainda está com a sua análise separada para protocolar esta semana. Conseguimos finalizar sua assinatura até amanhã, ou você preferiu aguardar mais um pouco?`
      },
      {
        id: 'sc-ff-d8',
        title: 'Follow de Fechamento — DIA 8: Break Final (B2C)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Fechamento • DIA 8',
        baseBody: `#primeiroNome, vou encerrar esse atendimento em aberto por enquanto para respeitar o seu tempo e não incomodar.

Agradeço muito pela confiança em contar sua história para a {sua_empresa}! Quando decidir dar andamento em {nicho}, estaremos de portas abertas para te ajudar. Fique com Deus e tudo de bom! 🤝`
      },
      {
        id: 'sc-follow-infinito',
        title: 'Follow Infinito — Reativação B2C (Mensal / Prazo / Futuro)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow Infinito',
        baseBody: `--- [1] MENSAGEM INFORMATIVA MENSAL (LEADS FRIOS) ---
#saudação #primeiroNome, aqui é {seu_nome} da {sua_empresa}! Passando com uma orientação importante sobre {nicho} que pode ajudar quem busca {objetivo}. Quer que eu te mande um áudio curtinho explicando?

--- [2] REATIVAÇÃO DE PRAZO / DOCUMENTOS ---
#saudação #primeiroNome! Lembrei da nossa conversa sobre {nicho} aqui na {sua_empresa}. Você já conseguiu reunir {doc_pedir} ou resolveu aquela situação?

--- [3] RETORNO COMBINADO (TAG "FUTURO") ---
#saudação #primeiroNome, conforme combinamos lá atrás, deixei anotado pra te chamar nessa #periodo-dia! Como ficaram as coisas aí em relação a {nicho}?`
      },

      // --- ROTEIROS DE ATENDIMENTO / LIGAÇÃO (B2C) ---
      {
        id: 'sc-at-pre',
        title: 'Atendimento B2C — Pré-Ligação (Checklist Humano)',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Pré-Atendimento • B2C',
        baseBody: `CHECKLIST PRÉ-ATENDIMENTO B2C — {sua_empresa} (${niche.label})

1. Especialista/Atendente: {seu_nome} | Tese B2C: ${niche.label}
2. Preparo: Ler histórico do WhatsApp (#nome — #numero) e documentos enviados ({doc_pedir}).
3. Regra de Ouro B2C: Falar simples, SEM juridiquês, com empatia genuína. WhatsApp pesca, a VOZ (ligação/áudio) converte!
4. Gatilho Central: Conectar {dor_principal} -> urgência real ({prazo_urgencia}) -> segurança ({modelo_honorarios}).`
      },
      {
        id: 'sc-at-quebragelo',
        title: 'Atendimento B2C — Acolhimento, Rapport & Micropacto',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Acolhimento • B2C',
        baseBody: `[ACOLHIMENTO & RAPPORT]
"#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}. Que bom conseguir falar com você por voz — assim consigo te explicar tudo bem direitinho!"

[MICROPACTO SIMPLES]
"#primeiroNome, pra ficar bem fácil: primeiro eu vou te fazer algumas perguntinhas rápidas para entender certinho a sua situação sobre {nicho}. Se eu ver que você realmente tem direito e que vale a pena entrar, eu te explico exatamente como funciona e como a {sua_empresa} cuida de tudo. Se não tiver viabilidade, eu te falo a verdade na hora para você não perder tempo. Combinado?"`
      },
      {
        id: 'sc-at-spin',
        title: 'Atendimento B2C — SPIN: Situação (Perguntas Abertas)',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'SPIN • Situação',
        baseBody: `PERGUNTAS DE SITUAÇÃO B2C (${niche.label}) — EVITAR PERGUNTAS FECHADAS:

1. "${niche.context.pergunta_situacao_1}"
2. "${niche.context.pergunta_situacao_2}"
3. "${niche.context.pergunta_dor}"
4. "Quais papéis ou fotos você já tem fáceis hoje ({doc_pedir})?"
5. ⭐ "Se conseguirmos resolver isso e {objetivo}, o que muda hoje na sua vida e da sua família?"`
      },
      {
        id: 'sc-at-spin-prob',
        title: 'Atendimento B2C — SPIN: Problema (Sim / Não)',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'SPIN • Problema',
        baseBody: `PERGUNTA BASE B2C (${niche.label}):
"Você já chegou a tentar resolver essa situação de {nicho} sozinho(a) ou procurou ajuda antes?"

▶ SE RESPONDER "SIM":
• ESCUTA: "E o que aconteceu nessa tentativa? O que falaram pra você?"
• FRUSTRAÇÃO: "Sei exatamente como é frustrante passar por isso e ficar sem resposta..."
• ⭐ PERGUNTA DE VALOR: "Quanto você sente que já perdeu de dinheiro ou de paz por ainda estar com esse problema aberto?"

▶ SE RESPONDER "NÃO":
• CONSCIÊNCIA: "Muita gente que passa por {dor_principal} acaba adiando por achar difícil — mas {prazo_urgencia}."
• DESEJO: "O que você faria primeiro se conseguíssemos resolver isso e {objetivo}?"
• ⭐ PERGUNTA DE DESTRAVA: "O que mais te gerou dúvida ou receio de correr atrás disso até hoje?"`
      },
      {
        id: 'sc-at-implicacao',
        title: 'Atendimento B2C — SPIN: Implicação & Prazo Real',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'SPIN • Implicação',
        baseBody: `PERGUNTAS DE IMPLICAÇÃO B2C (${niche.label}):

1. "Se essa situação de {dor_principal} continuar do jeito que está nos próximos meses, como isso pesa para você e sua família?"
2. "Você sabia que {prazo_urgencia}?"
3. ⭐ "Deixar um direito que é seu para trás pesa mais no seu bolso hoje ou na sensação de injustiça no dia a dia?"`
      },
      {
        id: 'sc-at-recap',
        title: 'Atendimento B2C — Recap Empático & Encadeamento de "Sins"',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Recap • SINS',
        baseBody: `[RECAP SIMPLES + ENCADEAMENTO DE "SINS"]

"#primeiroNome, olha tudo que você me contou até aqui:
1. Hoje você está enfrentando {dor_principal}.
2. Isso já tirou sua tranquilidade e trouxe prejuízo para você/sua família.
3. E o que você precisa agora é {objetivo}.

Diante disso, você concorda que ter uma equipe especializada cuidando de tudo para você — sem você precisar enfrentar burocracia sozinho(a) — é o caminho mais seguro?"
(Aguardar o "SIM")

"E resolver isso de uma vez é uma prioridade para você agora?"
(Aguardar o "SIM")`
      },
      {
        id: 'sc-at-apresentacao',
        title: 'Atendimento B2C — Como Funciona o Nosso Trabalho',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Apresentação • B2C',
        baseBody: `[EXPLICAÇÃO CLARA SEM JURIDIQUÊS — {sua_empresa}]
"#primeiroNome, deixa eu te explicar de forma bem simples como nós cuidamos do seu caso aqui na {sua_empresa}:
1. Você nos manda as fotos dos documentos ({doc_pedir}) direto pelo WhatsApp — não precisa sair de casa;
2. Nossa equipe jurídica prepara toda a documentação, cálculos e dá entrada no seu pedido/ação de forma 100% digital;
3. Nós acompanhamos cada andamento e te mantemos atualizado(a) aqui no WhatsApp até a solução final."

[PROVA SOCIAL HUMANA]
"Inclusive, {prova_social}."

[TRANSPARÊNCIA DE HONORÁRIOS]
"E sobre custos, quero ser 100% claro contigo: {modelo_honorarios}."`
      },
      {
        id: 'sc-at-objecoes',
        title: 'Atendimento B2C — Quebra de Objeções (Manual Jurídico PF)',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Objeções • B2C',
        baseBody: `MATRIZ DE QUEBRA DE OBJEÇÕES B2C ({sua_empresa} — ${niche.label}):

1️⃣ "Tenho medo de ter que pagar caro / não tenho dinheiro agora":
"#primeiroNome, nós estamos aqui para te ajudar a resolver um problema, não para criar outra dívida pra você! {modelo_honorarios}."

2️⃣ "E se eu não ganhar nada / tenho medo de demorar":
"Nossa {diagnostico_nome} existe justamente para evitar aventuras — não prometemos resultado impossível, mas só damos entrada quando há base jurídica forte, e todo o processo hoje é 100% digital e acompanhado de perto por nossa equipe."

3️⃣ "Preciso conversar com meu marido/esposa/família" ou "De onde vocês falam?":
"Claro, decisão em família é super importante! Só me diz: qual dúvida você acha que eles vão perguntar pra eu já te responder agora? E sobre localização: atendemos 100% digital em todo o Brasil, com advogados registrados na OAB e contrato formal enviado no seu WhatsApp."

${niche.context.objecao_especifica || ''}`.trim()
      },
      {
        id: 'sc-fechamento',
        title: 'Atendimento B2C — Fechamento Digital (Check Mate)',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Fechamento • B2C',
        baseBody: `[ANCORAGEM HUMANA]
"#primeiroNome, você já passou tempo demais carregando {dor_principal}, e como falamos, {prazo_urgencia}. Agora você tem uma equipe especialista ao seu lado para lutar por {objetivo}."

[FECHAMENTO SIMPLES PELO CELULAR]
"Em uma escala de 0 a 10, o quanto você quer resolver isso logo? (Aguardar resposta)
Perfeito! Já posso gerar a procuração e o contrato digital agora e mandar aqui no seu WhatsApp (#numero) — você lê com calma, clica para assinar pelo celular e já iniciamos os trabalhos essa semana. Posso te mandar?"

(Fazer silêncio e aguardar o "sim" ♟️)`
      }
    ];
  }

  // =========================================================================
  // GERADOR DO PACOTE COMPLETO DE SCRIPTS PARA QUALQUER NICHO / TESE
  // =========================================================================
  function getNiche(id) {
    const resolvedId = LEGACY_ALIASES[id] || id;
    return NICHES_DB[resolvedId] || NICHES_DB.marketing_juridico;
  }

  function buildScriptsForNiche(nicheId, ctxOverride) {
    const niche = getNiche(nicheId);
    const ctx = Object.assign({}, niche.context, ctxOverride || {}, {
      nicho: (ctxOverride && ctxOverride.nicho_custom) ? ctxOverride.nicho_custom : niche.context.nicho,
      nicho_plural: niche.context.nicho_plural,
      nicheId: niche.id,
      isB2B: Boolean(niche.isB2B),
      commType: niche.commType || (niche.isB2B ? 'B2B' : 'B2C')
    });

    const templates = niche.isB2B ? buildB2BTemplates(niche) : buildB2CTemplates(niche);

    // Preenche body imediatamente com Atendente, Empresa e Nicho, preservando as 6 tags #...
    return templates.map(t => {
      const fullCtx = Object.assign({}, ctx, {
        doc_pedir: niche.context.doc_pedir,
        diagnostico_nome: niche.context.diagnostico_nome,
        prazo_urgencia: niche.context.prazo_urgencia,
        modelo_honorarios: niche.context.modelo_honorarios,
        objecao_especifica: niche.context.objecao_especifica || ''
      });
      return {
        id: t.id,
        title: t.title,
        category: t.category,
        channel: t.channel,
        stageTag: t.stageTag,
        nicheId: niche.id,
        commType: niche.commType,
        baseBody: t.baseBody,
        body: renderNicheTemplate(t.baseBody, fullCtx)
      };
    });
  }

  function renderNicheTemplate(template, ctx) {
    let out = FS.renderBusinessContext ? FS.renderBusinessContext(template, ctx) : String(template || '');
    const c = ctx || {};
    const extra = {
      '{doc_pedir}': c.doc_pedir || 'documentos principais',
      '{diagnostico_nome}': c.diagnostico_nome || 'análise personalizada',
      '{prazo_urgencia}': c.prazo_urgencia || 'agir dentro do prazo evita perda de direitos ou oportunidades',
      '{modelo_honorarios}': c.modelo_honorarios || 'explicamos todas as condições com total transparência antes de qualquer passo',
      '{objecao_especifica}': c.objecao_especifica || ''
    };
    Object.keys(extra).forEach(k => {
      out = out.split(k).join(extra[k]);
    });
    return out;
  }

  FS.NichesDB = {
    NICHES_DB,
    GROUP_ORDER,
    LEGACY_ALIASES,
    buildScriptsForNiche,
    renderNicheTemplate,
    listNiches() {
      return Object.values(NICHES_DB);
    },
    getNiche
  };
})(window.FluxoStudio);
