/* ==========================================================================
   FluxoVendas Studio — Banco de Dados Completo de Scripts por Nicho
   (10 Teses Jurídicas + Agência de Marketing Jurídico)
   Tags oficiais preservadas: #nome #primeiroNome #numero #periodo-dia #saudação #mencionar-todos
   ========================================================================== */
window.FluxoStudio = window.FluxoStudio || {};

(function (FS) {
  const NICHES_DB = {
    // =======================================================================
    // 1. AGÊNCIA DE MARKETING JURÍDICO (B2B para Advogados e Escritórios)
    // =======================================================================
    marketing_juridico: {
      id: 'marketing_juridico',
      group: 'Agências & B2B',
      label: 'Agência de Marketing Jurídico',
      emoji: '🚀',
      isB2B: true,
      context: {
        nicho: 'escritório de advocacia',
        nicho_plural: 'escritórios de advocacia',
        oferta: 'estruturação de marketing jurídico (OAB-compliant) e processo comercial previsível',
        dor_principal: 'depender apenas de indicações e ter faturamento oscilando sem previsibilidade',
        objetivo: 'fechar contratos qualificados toda semana com previsibilidade',
        prova_social: 'ajudamos escritórios parceiros a saírem da dependência de indicação e triplicarem reuniões qualificadas em 60 dias',
        doc_pedir: 'link do site/Instagram e principais teses trabalhadas',
        diagnostico_nome: 'diagnóstico de aquisição e comercial jurídico',
        pergunta_situacao_1: 'Me explica hoje quanto tempo advogando e como funciona a estrutura do teu escritório?',
        pergunta_situacao_2: 'Quais áreas/teses do direito você atua hoje (previdenciário, trabalhista, aéreo, bancário...)?',
        pergunta_dor: 'Hoje sua entrada de clientes depende mais de indicação ou já existe uma estrutura previsível pelo digital?',
        tom: 'consultivo'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}! 👋

Vi que você atua na advocacia e demonstrou interesse em estruturar {oferta} dentro das normas da OAB.

Antes de te mandar qualquer apresentação genérica, me diz rapidinho: hoje quais teses são o carro-chefe aí do teu escritório e qual o maior gargalo para conseguir {objetivo}?`,
        'sc-qualificacao': `Perfeito, #primeiroNome! Para montarmos um plano realista para {objetivo}, deixa eu te fazer 2 perguntas rápidas:

1) Hoje o atendimento dos leads e o fechamento ficam centralizados em você ou você já tem SDR / equipe comercial?
2) Você já roda anúncios (Google/Meta) hoje ou ainda depende principalmente de indicação?`,
        'sc-oferta-convite': `#primeiroNome, pelo cenário que você trouxe, encaixa exatamente com o que estruturamos aqui na {sua_empresa}. Inclusive, {prova_social}.

Em vez de te mandar um textão no WhatsApp, o ideal é fazermos um {diagnostico_nome} de 25 minutos por vídeo para te mostrar o funil completo (tráfego + cadência SDR + scripts de fechamento) adaptado às suas teses.

Fica melhor pra você amanhã às 10h ou às 15h?`
      }
    },

    // =======================================================================
    // 2. DIREITO PREVIDENCIÁRIO (INSS / Aposentadoria / BPC-LOAS / Auxílio)
    // =======================================================================
    previdenciario: {
      id: 'previdenciario',
      group: 'Teses Jurídicas',
      label: 'Direito Previdenciário (INSS / BPC / Aposentadoria)',
      emoji: '⚖️',
      context: {
        nicho: 'benefício previdenciário no INSS',
        nicho_plural: 'casos previdenciários',
        oferta: 'análise previdenciária completa e acompanhamento do seu benefício no INSS',
        dor_principal: 'ter o benefício negado, atrasado ou receber um valor menor do que tem direito no INSS',
        objetivo: 'garantir a concessão ou revisão do seu benefício com o melhor valor possível',
        prova_social: 'já ajudamos centenas de segurados a conquistarem aposentadorias, BPC/LOAS e auxílios que haviam sido negados pelo INSS',
        doc_pedir: 'CNIS (extrato do Meu INSS), RG/CPF e carta de indeferimento ou laudos médicos',
        diagnostico_nome: 'análise técnica do seu direito no INSS',
        pergunta_situacao_1: 'Qual é hoje a sua idade e há quantos anos aproximadamente você contribui (ou trabalhou registrado/autônomo)?',
        pergunta_situacao_2: 'O seu caso é de aposentadoria, auxílio-doença/incapacidade, BPC/LOAS ou revisão de benefício?',
        pergunta_dor: 'Você já chegou a fazer algum pedido no Meu INSS que foi negado ou está parado em análise?',
        tom: 'amigavel'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da equipe de atendimento da {sua_empresa}! 👋

Vi que você entrou em contato buscando orientação sobre {nicho} (aposentadoria, BPC/LOAS ou auxílio-doença).

Pra eu te ajudar da melhor forma nessa #periodo-dia, me conta rapidinho: qual benefício você está precisando buscar ou destravar hoje?`,
        'sc-gerar-conexao': `Entendi perfeitamente, #primeiroNome! Pode ficar tranquilo(a) que você está falando com quem lida com isso todos os dias aqui na {sua_empresa}.

Sei o quanto é desgastante enfrentar a burocracia do INSS e correr o risco de {dor_principal}.

Me conta só mais um detalhe: você já deu entrada em algum pedido no Meu INSS ou seria a primeira solicitação?`,
        'sc-qualificacao': `Ótimo, #primeiroNome! Para que nossa equipe jurídica verifique exatamente qual o melhor caminho para {objetivo}, você consegue me confirmar 2 pontos?

1) Você tem acesso ao aplicativo Meu INSS (ou carteira de trabalho / laudos médicos recentes)?
2) Caso seja benefício por incapacidade ou BPC/LOAS, já possui laudo médico atualizado com CID?`,
        'sc-oferta-convite': `#primeiroNome, pelo que você me relatou, existem fortes indícios de direito e vale muito a pena fazermos uma {diagnostico_nome} com segurança. Aqui na {sua_empresa}, {prova_social}.

Para agilizar, podemos agendar um atendimento rápido (por vídeo ou telefone) onde nossa equipe analisa seu caso e já te explica os próximos passos e documentos necessários ({doc_pedir}).

Fica melhor pra você amanhã pela manhã às 10h ou à tarde às 15h?`
      }
    },

    // =======================================================================
    // 3. DIREITO TRABALHISTA (Verbas, Rescisão Indireta, Vínculo, Horas Extras)
    // =======================================================================
    trabalhista: {
      id: 'trabalhista',
      group: 'Teses Jurídicas',
      label: 'Direito Trabalhista (Rescisão / Vínculo / Horas Extras)',
      emoji: '👷',
      context: {
        nicho: 'direitos trabalhistas',
        nicho_plural: 'ações trabalhistas',
        oferta: 'cálculo trabalhista detalhado e defesa completa dos seus direitos',
        dor_principal: 'trabalhar sem registro, não receber horas extras, FGTS ou verbas rescisórias corretas',
        objetivo: 'receber integralmente todos os valores e direitos que a empresa deixou de pagar',
        prova_social: 'recuperamos verbas rescisórias, FGTS, horas extras e indenizações para centenas de trabalhadores em todo o país',
        doc_pedir: 'Carteira de Trabalho (digital ou física), holerites, TRCT e prints de conversas/ponto',
        diagnostico_nome: 'avaliação trabalhista e cálculo preliminar dos seus direitos',
        pergunta_situacao_1: 'Você ainda está trabalhando na empresa ou já saiu? Se saiu, há quanto tempo foi?',
        pergunta_situacao_2: 'Durante o período trabalhado, você tinha carteira assinada ou trabalhou sem registro / como PJ?',
        pergunta_dor: 'O que aconteceu de mais grave: falta de pagamento na rescisão, horas extras, FGTS não depositado, assédio ou acidente de trabalho?',
        tom: 'consultivo'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}! 👋

Recebi seu contato sobre orientação em {nicho}. Tudo que conversarmos aqui é 100% sigiloso.

Me conta rapidinho o que aconteceu no seu trabalho hoje: você já saiu da empresa ou ainda está trabalhando lá?`,
        'sc-gerar-conexao': `Entendi, #primeiroNome. Infelizmente vemos muitos trabalhadores passando por isso — {dor_principal} — e acabam perdendo prazos importantes por falta de orientação segura.

Pra nossa equipe já ter uma visão clara: quanto tempo você ficou (ou está) na empresa e qual era a sua função e salário aproximado?`,
        'sc-qualificacao': `Perfeito, #primeiroNome! Para calcularmos o que realmente é devido para você alcançar {objetivo}, me responde só mais 2 detalhes:

1) Você tem carteira assinada nesse período ou trabalhou sem registro?
2) Consegue reunir provas simples como {doc_pedir}? (Se não tiver tudo agora, não tem problema, orientamos como conseguir!)`,
        'sc-oferta-convite': `#primeiroNome, pelo que você me contou, existem direitos importantes que podem ser cobrados na Justiça do Trabalho. Aqui na {sua_empresa}, {prova_social}.

Vamos agendar uma {diagnostico_nome} rápida (15 a 20 min) para te mostrar exatamente o que cabe no seu caso e tirar todas as suas dúvidas com transparência.

Prefere falar hoje ainda nessa #periodo-dia ou amanhã às 10h?`
      }
    },

    // =======================================================================
    // 4. DIREITO AÉREO / PASSAGEIRO (Voo Cancelado, Atraso, Bagagem)
    // =======================================================================
    aereo: {
      id: 'aereo',
      group: 'Teses Jurídicas',
      label: 'Direito Aéreo (Voo Cancelado / Atraso / Bagagem)',
      emoji: '✈️',
      context: {
        nicho: 'problema com voo / companhia aérea',
        nicho_plural: 'casos de direito aéreo',
        oferta: 'ação rápida de indenização por danos morais e materiais contra a companhia aérea',
        dor_principal: 'sofrer atraso superior a 4h, cancelamento, overbooking ou extravio de bagagem sem assistência',
        objetivo: 'receber a indenização justa pelo transtorno e reembolso dos prejuízos de forma 100% digital',
        prova_social: 'garantimos indenizações entre R$ 3.000 e R$ 15.000 por passageiro em casos de cancelamento, atraso e bagagem extraviada',
        doc_pedir: 'cartão de embarque/bilhete, print do aviso de atraso ou cancelamento e comprovantes de gastos extras (ou PIR da bagagem)',
        diagnostico_nome: 'análise expressa de viabilidade da sua indenização aérea',
        pergunta_situacao_1: 'Qual foi o problema que aconteceu no seu voo: cancelamento, atraso acima de 4h, overbooking ou extravio de bagagem?',
        pergunta_situacao_2: 'Qual companhia aérea operava o voo e em qual data ocorreu?',
        pergunta_dor: 'Você perdeu algum compromisso importante, diária de hotel ou ficou sem assistência (alimentação/hospedagem) no aeroporto?',
        tom: 'direto'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome! Aqui é {seu_nome}, da {sua_empresa} ✈️

Vi que você teve um {nicho}. Me conta rapidinho o que aconteceu (atraso, cancelamento, overbooking ou bagagem extraviada) e qual foi a companhia aérea?`,
        'sc-gerar-conexao': `Que transtorno, #primeiroNome! Quando acontece {dor_principal}, o Código de Defesa do Consumidor e a jurisprudência protegem o passageiro — inclusive quando você viajou acompanhado, cada passageiro pode ter direito à indenização.

Com quantas horas de atraso você chegou no destino final (ou quantos dias a bagagem ficou extraviada)?`,
        'sc-qualificacao': `Excelente, #primeiroNome! Seu caso tem características bem claras para buscar {objetivo}.

Pra gente validar a viabilidade agora mesmo, você ainda tem em mãos:
1) {doc_pedir}?
2) Mais alguém viajou com você na mesma reserva?`,
        'sc-oferta-convite': `#primeiroNome, aqui na {sua_empresa} o processo é 100% digital e sem burocracia — {prova_social}.

Me envia os prints/bilhetes aqui mesmo ou vamos fazer uma ligação rápida de 10 minutos para fecharmos a {diagnostico_nome} e protocolar ainda essa semana. Como fica melhor pra você nessa #periodo-dia?`
      }
    },

    // =======================================================================
    // 5. DIREITO BANCÁRIO & CONSUMIDOR (RMC, Juros, Fraude/Pix, Negativação)
    // =======================================================================
    bancario: {
      id: 'bancario',
      group: 'Teses Jurídicas',
      label: 'Direito Bancário (Juros / RMC / Fraude Pix / Nome Sujo)',
      emoji: '🏦',
      context: {
        nicho: 'problema bancário ou financeiro',
        nicho_plural: 'ações bancárias',
        oferta: 'revisão contratual, cancelamento de descontos indevidos e defesa contra abusos bancários',
        dor_principal: 'pagar juros abusivos, descontos de cartão RMC/RCC não contratados, golpe bancário ou negativação indevida',
        objetivo: 'suspender cobranças abusivas, recuperar valores pagos a mais e limpar seu nome com indenização',
        prova_social: 'cancelamos milhares de reais em cobranças indevidas e juros abusivos contra grandes bancos com devolução em dobro',
        doc_pedir: 'extrato bancário / histórico de consignados, contrato do banco e prints de boletins/protocolos',
        diagnostico_nome: 'auditoria jurídica do seu contrato bancário',
        pergunta_situacao_1: 'Qual é o banco envolvido e qual o problema principal: empréstimo/RMC, juros de veículo, golpe/fraude ou negativação indevida?',
        pergunta_situacao_2: 'Há quanto tempo estão ocorrendo os descontos ou cobranças e qual o valor aproximado?',
        pergunta_dor: 'Você chegou a abrir reclamação no banco/BACEN e mesmo assim eles se recusaram a resolver?',
        tom: 'consultivo'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}! 👋

Vi que você procurou ajuda sobre um {nicho} (juros abusivos, desconto indevido/RMC, golpe ou negativação).

Me conta rapidinho: qual banco está envolvido e o que exatamente aconteceu?`,
        'sc-qualificacao': `Entendi perfeitamente, #primeiroNome! Para analisarmos o abuso e buscar {objetivo}, você consegue me passar 2 informações rápidas?

1) Qual o valor aproximado da parcela, dívida ou prejuízo?
2) Você tem o contrato ou extrato ({doc_pedir}) para nossa equipe fazer o cálculo pericial?`
      }
    },

    // =======================================================================
    // 6. DIREITO DE FAMÍLIA & SUCESSÕES (Divórcio, Pensão, Guarda, Inventário)
    // =======================================================================
    familia: {
      id: 'familia',
      group: 'Teses Jurídicas',
      label: 'Direito de Família (Divórcio / Pensão / Guarda / Inventário)',
      emoji: '👨‍👩‍👧',
      context: {
        nicho: 'questão familiar ou inventário',
        nicho_plural: 'processos de família e sucessões',
        oferta: 'atendimento jurídico humanizado e estratégico para resolver sua situação familiar com segurança',
        dor_principal: 'enfrentar desgaste emocional, insegurança patrimonial ou falta de acordo em divórcio, pensão, guarda ou inventário',
        objetivo: 'resolver tudo com agilidade, proteção dos seus filhos e segurança do seu patrimônio',
        prova_social: 'conduzimos divórcios, regulamentações de guarda/pensão e inventários rápidos (judiciais e em cartório) com total discrição',
        doc_pedir: 'certidão de casamento/nascimento, relação básica de bens (se houver) e documentos pessoais',
        diagnostico_nome: 'consulta sigilosa de estratégia familiar',
        pergunta_situacao_1: 'O seu caso hoje envolve divórcio, pensão alimentícia, guarda de filhos ou inventário/partilha de bens?',
        pergunta_situacao_2: 'Hoje existe diálogo entre as partes para um acordo amigável ou a situação está conflituosa?',
        pergunta_dor: 'Qual é hoje a sua maior preocupação ou urgência nesse momento (filhos, sustento ou patrimônio)?',
        tom: 'amigavel'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}.

Recebi sua mensagem sobre atendimento em Direito de Família. Antes de tudo, saiba que nossa conversa aqui é 100% reservada e sigilosa.

Como posso te ajudar hoje: trata-se de divórcio, pensão, guarda ou inventário?`,
        'sc-qualificacao': `Obrigado por compartilhar, #primeiroNome. Sei que esse momento exige cuidado e firmeza para evitar {dor_principal}.

Para prepararmos a melhor orientação na sua {diagnostico_nome}:
1) Existem filhos menores ou bens a partilhar envolvidos?
2) Hoje há possibilidade de acordo amigável ou precisaremos agir judicialmente com urgência?`
      }
    },

    // =======================================================================
    // 7. DIREITO À SAÚDE (Planos de Saúde, Negativa de Cirurgia/Exame, TEA)
    // =======================================================================
    saude: {
      id: 'saude',
      group: 'Teses Jurídicas',
      label: 'Direito à Saúde (Negativa de Plano / Liminar / TEA)',
      emoji: '🏥',
      context: {
        nicho: 'negativa de plano de saúde ou tratamento médico',
        nicho_plural: 'ações de direito à saúde',
        oferta: 'pedido de liminar de urgência para liberar cirurgia, exame, medicamento ou terapia (TEA)',
        dor_principal: 'ter o tratamento ou cirurgia negado pelo plano de saúde mesmo pagando as mensalidades em dia',
        objetivo: 'conseguir a liberação rápida do tratamento via liminar judicial (em muitos casos em 24h a 48h)',
        prova_social: 'obtivemos dezenas de liminares urgentes obrigando planos de saúde a custearem cirurgias, home care, medicamentos de alto custo e terapias TEA',
        doc_pedir: 'laudo/pedido médico detalhado, negativa do plano (ou protocolo) e carteirinha do convênio',
        diagnostico_nome: 'análise urgente de liminar de saúde',
        pergunta_situacao_1: 'Qual tratamento, cirurgia, medicamento ou terapia o plano de saúde negou (ou está demorando para autorizar)?',
        pergunta_situacao_2: 'Qual é o plano de saúde e você já tem o relatório do médico indicando urgência?',
        pergunta_dor: 'Há risco de piora clínica caso esse tratamento continue aguardando resposta do convênio?',
        tom: 'amigavel'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome! Aqui é {seu_nome}, da {sua_empresa} — atendimento prioritário em Direito à Saúde.

Vi que você está enfrentando uma {nicho}. Como casos de saúde têm urgência, me diz rapidinho: qual procedimento/medicamento foi negado e qual é o plano de saúde?`,
        'sc-qualificacao': `Entendi, #primeiroNome! Quando há indicação médica fundamentada, a Justiça costuma conceder liminar rapidamente para garantir {objetivo}.

Você já tem em mãos:
1) O relatório/pedido médico?
2) A negativa por escrito ou número de protocolo do plano? ({doc_pedir})`
      }
    },

    // =======================================================================
    // 8. DIREITO IMOBILIÁRIO (Distrato, Atraso Obra, Usucapião, Regularização)
    // =======================================================================
    imobiliario: {
      id: 'imobiliario',
      group: 'Teses Jurídicas',
      label: 'Direito Imobiliário (Usucapião / Distrato / Atraso de Obra)',
      emoji: '🏠',
      context: {
        nicho: 'questão imobiliária',
        nicho_plural: 'casos imobiliários',
        oferta: 'regularização de imóvel, usucapião, distrato com devolução justa ou indenização por atraso de obra',
        dor_principal: 'ficar com imóvel irregular sem escritura, perder dinheiro em distrato abusivo ou sofrer atraso na entrega das chaves',
        objetivo: 'proteger e valorizar seu patrimônio imobiliário com escritura definitiva ou restituição justa',
        prova_social: 'regularizamos imóveis urbanos/rurais e recuperamos valores abusivos retidos por construtoras para dezenas de clientes',
        doc_pedir: 'contrato de compra e venda, matrícula atualizada (se tiver), IPTU ou comprovantes de posse',
        diagnostico_nome: 'análise documental do seu imóvel',
        pergunta_situacao_1: 'Seu caso envolve compra/distrato com construtora, atraso na obra, usucapião/regularização ou locação/despejo?',
        pergunta_situacao_2: 'Qual a cidade do imóvel e você já possui contrato de compra e venda ou matrícula?',
        pergunta_dor: 'Esse problema hoje está travando a venda, financiamento ou a entrega do seu imóvel?',
        tom: 'consultivo'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}! 🏠

Vi seu interesse em atendimento de Direito Imobiliário. Me conta rapidinho qual é a situação do imóvel hoje (usucapião, regularização, distrato, atraso de obra ou locação)?`
      }
    },

    // =======================================================================
    // 9. DIREITO CRIMINAL (Flagrante, Custódia, Habeas Corpus, Defesa)
    // =======================================================================
    criminal: {
      id: 'criminal',
      group: 'Teses Jurídicas',
      label: 'Direito Criminal (Urgência / Flagrante / Defesa / HC)',
      emoji: '🛡️',
      context: {
        nicho: 'defesa criminal',
        nicho_plural: 'casos criminais',
        oferta: 'atuação criminal imediata, acompanhamento em delegacia, audiência de custódia e defesa técnica especializada',
        dor_principal: 'enfrentar uma prisão, inquérito ou acusação sem defesa técnica rápida e estratégica',
        objetivo: 'garantir a liberdade, proteger garantias legais e construir a melhor estratégia de defesa',
        prova_social: 'atuamos com agilidade em audiências de custódia, pedidos de liberdade provisória, habeas corpus e defesas complexas',
        doc_pedir: 'nome completo do envolvido, delegacia/vara ou número do processo (se já houver)',
        diagnostico_nome: 'atendimento criminal sigiloso',
        pergunta_situacao_1: 'É uma situação de urgência agora (delegacia / prisão em flagrante / custódia) ou trata-se de intimação / processo em andamento?',
        pergunta_situacao_2: 'Em qual cidade/estado ocorreu e você já tem o número do boletim de ocorrência ou processo?',
        pergunta_dor: 'Já houve algum depoimento prestado ou audiência marcada?',
        tom: 'direto'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome. Aqui é {seu_nome}, da {sua_empresa}. Atendimento criminal 100% sigiloso.

É uma urgência imediata (delegacia/flagrante/custódia) ou acompanhamento de intimação/processo em andamento? Pode me responder aqui agora.`
      }
    },

    // =======================================================================
    // 10. DIREITO TRIBUTÁRIO & EMPRESARIAL (B2B)
    // =======================================================================
    tributario: {
      id: 'tributario',
      group: 'Teses Jurídicas',
      label: 'Direito Tributário & Empresarial (Recuperação / Defesa Fiscal)',
      emoji: '📊',
      isB2B: true,
      context: {
        nicho: 'empresa (tributário e empresarial)',
        nicho_plural: 'empresas',
        oferta: 'diagnóstico tributário, recuperação de créditos fiscais e blindagem jurídica empresarial',
        dor_principal: 'pagar tributos a maior sem saber ou sofrer autuações e bloqueios fiscais que sufocam o caixa',
        objetivo: 'reduzir legalmente a carga tributária, recuperar créditos pagos nos últimos 5 anos e proteger o patrimônio dos sócios',
        prova_social: 'identificamos créditos tributários relevantes e reduzimos passivos fiscais de empresas do Simples, Lucro Presumido e Lucro Real',
        doc_pedir: 'CNPJ, regime tributário atual e último balancete / extrato do Simples ou SPED',
        diagnostico_nome: 'diagnóstico tributário executivo',
        pergunta_situacao_1: 'Qual o ramo de atuação da sua empresa e qual o regime tributário atual (Simples Nacional, Lucro Presumido ou Lucro Real)?',
        pergunta_situacao_2: 'Vocês já passaram por alguma revisão de créditos tributários nos últimos 5 anos?',
        pergunta_dor: 'Hoje sua principal prioridade é recuperar impostos pagos a maior, reduzir carga mensal ou resolver algum passivo/execução fiscal?',
        tom: 'executivo'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome! Aqui é {seu_nome}, da {sua_empresa}.

Recebi seu contato sobre consultoria em Direito Tributário e Empresarial. Para direcionar corretamente nossa análise: sua empresa hoje está no Simples Nacional, Lucro Presumido ou Lucro Real?`
      }
    },

    // =======================================================================
    // 11. DIREITO DE TRÂNSITO (Multas, Lei Seca, Suspensão/Cassação CNH)
    // =======================================================================
    transito: {
      id: 'transito',
      group: 'Teses Jurídicas',
      label: 'Direito de Trânsito (Lei Seca / Suspensão / Cassação CNH)',
      emoji: '🚗',
      context: {
        nicho: 'defesa de CNH e multas de trânsito',
        nicho_plural: 'processos de trânsito',
        oferta: 'defesa técnica administrativa e judicial contra suspensão, cassação da CNH e multa da Lei Seca',
        dor_principal: 'correr o risco de perder o direito de dirigir e ficar impossibilitado de trabalhar ou se locomover',
        objetivo: 'anular irregularidades do auto de infração e manter sua CNH ativa dentro da lei',
        prova_social: 'anulamos autuações com erros formais e preservamos a CNH de centenas de motoristas em processos de Lei Seca e suspensão',
        doc_pedir: 'foto da notificação/auto de infração e da CNH',
        diagnostico_nome: 'análise técnica do auto de infração e prazos',
        pergunta_situacao_1: 'Qual foi a infração ou situação atual: Lei Seca (bafômetro/recusa), excesso de pontos, suspensão ou cassação da CNH?',
        pergunta_situacao_2: 'Qual a data limite (prazo de defesa) que aparece na notificação recebida?',
        pergunta_dor: 'Você depende da CNH diariamente para trabalhar ou exercer sua atividade profissional?',
        tom: 'direto'
      },
      customScripts: {
        'sc-primeiro-contato': `#saudação #primeiroNome! Aqui é {seu_nome}, da {sua_empresa} 🚗

Vi seu contato sobre {nicho}. Como processos de trânsito têm prazo curto, me diz rapidinho: é multa da Lei Seca, suspensão por pontos ou cassação da CNH?`
      }
    }
  };

  // =========================================================================
  // GERADOR DO PACOTE COMPLETO DE SCRIPTS PARA QUALQUER NICHO DO BANCO
  // =========================================================================
  function buildScriptsForNiche(nicheId, ctxOverride) {
    const niche = NICHES_DB[nicheId] || NICHES_DB.marketing_juridico;
    const ctx = Object.assign({}, niche.context, ctxOverride || {}, {
      nicho: (ctxOverride && ctxOverride.nicho_custom) ? ctxOverride.nicho_custom : niche.context.nicho,
      nicho_plural: niche.context.nicho_plural,
      nicheId: niche.id
    });
    const ov = niche.customScripts || {};

    const templates = [
      // --- FLUXOGRAMA SDR ---
      {
        id: 'sc-primeiro-contato',
        title: 'Primeiro Contato Automatizado (Lead Novo)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Lead Novo',
        baseBody: ov['sc-primeiro-contato'] || `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome}, da {sua_empresa}! 👋

Vi que você demonstrou interesse em {oferta}.

Antes de te passar qualquer informação genérica nessa #periodo-dia, me conta rapidinho: qual é hoje a sua situação principal em relação a {nicho}?`
      },
      {
        id: 'sc-gerar-conexao',
        title: 'Gerar Conexão (Contato Efetivo -> Sim)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Gerar Conexão',
        baseBody: ov['sc-gerar-conexao'] || `Show, #primeiroNome! Obrigado por responder tão rápido.

Eu converso todos os dias com pessoas que passam por {dor_principal} e sei exatamente o quanto isso desgasta.

${niche.context.pergunta_situacao_1}`
      },
      {
        id: 'sc-abordagem-consultiva',
        title: 'Experiência de Compra — Abordagem Consultiva',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Experiência 1/4',
        baseBody: ov['sc-abordagem-consultiva'] || `#primeiroNome, faz total sentido o que você me trouxe.

Aqui na {sua_empresa} a gente foge do atendimento raso — antes de falar de qualquer passo, gosto de entender bem o seu cenário para termos certeza do melhor caminho para {objetivo}.

${niche.context.pergunta_situacao_2}`
      },
      {
        id: 'sc-qualificacao',
        title: 'Experiência de Compra — Qualificação Perfil de Compra',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Experiência 2/4',
        baseBody: ov['sc-qualificacao'] || `Perfeito, #primeiroNome! Para avaliarmos como te ajudar a {objetivo}, me responde só 2 pontos rápidos:

1) ${niche.context.pergunta_dor}
2) Você já tem (ou consegue separar) os principais dados/documentos ({doc_pedir}) para nossa análise?`
      },
      {
        id: 'sc-oferta-convite',
        title: 'Experiência de Compra — Oferta / Convite para Atendimento',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Experiência 3/4',
        baseBody: ov['sc-oferta-convite'] || `#primeiroNome, pelo que você me relatou, seu caso encaixa exatamente com o que resolvemos aqui na {sua_empresa}. Inclusive, {prova_social}.

Em vez de deixar tudo solto por mensagem, o ideal é fazermos uma {diagnostico_nome} rápida (15 a 25 minutos) para te mostrar o caminho seguro e tirar todas as suas dúvidas.

Fica melhor pra você amanhã às 10h ou às 15h?`
      },
      {
        id: 'sc-autoridade-compromisso',
        title: 'Experiência de Compra — Autoridade & Compromisso',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Experiência 4/4',
        baseBody: `Excelente, #primeiroNome! Agendamento confirmado ✅

Nossa equipe da {sua_empresa} já vai se preparar antes do nosso horário (se puder já ir separando {doc_pedir}, ajuda bastante!).

Se surgir qualquer imprevisto antes, só me avisar aqui com antecedência para reorganizarmos a agenda, combinado?`
      },
      // Cadência Follow Up (D1 a D7)
      {
        id: 'sc-fu-d1',
        title: 'Cadência Follow Up — DIA 1: Contato Imediato',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow Up • DIA 1',
        baseBody: `#saudação #primeiroNome! Aqui é {seu_nome} da {sua_empresa} por aqui!

Tentei falar contigo sobre {oferta}, mas imagino que a rotina nessa #periodo-dia esteja corrida.

Quando tiver 2 minutinhos, me dá um "oi" aqui que te explico de forma direta como podemos avançar para {objetivo}.`
      },
      {
        id: 'sc-fu-d2',
        title: 'Cadência Follow Up — DIA 2: Nutrição Reaquecimento',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow Up • DIA 2',
        baseBody: `#saudação #primeiroNome, tudo bem? Passando sem cobrar nada, só pra compartilhar algo rápido que lembrei do seu caso.

Recentemente aqui na {sua_empresa}, {prova_social} — e o ponto decisivo foi não deixar o prazo passar.

Se quiser, te explico em 1 minuto como funciona a {diagnostico_nome}. Faz sentido pra você?`
      },
      {
        id: 'sc-fu-d3',
        title: 'Cadência Follow Up — DIA 3: Chamada pra Decisão',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow Up • DIA 3',
        baseBody: `#primeiroNome, quero ser atencioso(a) sem te incomodar 😄

Resolver a questão de {nicho} e buscar {objetivo} ainda é uma prioridade pra você agora, ou preferiu deixar para outro momento?`
      },
      {
        id: 'sc-fu-d5',
        title: 'Cadência Follow Up — DIA 5: Pré Break',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow Up • DIA 5',
        baseBody: `#saudação #primeiroNome! Como não nos falamos nos últimos dias, imagino que uma dessas 3 coisas aconteceu:

1️⃣ A correria engoliu sua semana
2️⃣ Ainda está separando documentos ou decidindo o melhor momento
3️⃣ Já resolveu essa situação de outra forma

Me responde só com o número (1, 2 ou 3) pra eu saber como te ajudar melhor!`
      },
      {
        id: 'sc-fu-d7',
        title: 'Cadência Follow Up — DIA 7: Break Final',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow Up • DIA 7',
        baseBody: `#primeiroNome, tudo bem? Vou encerrar meu acompanhamento ativo por aqui para não lotar o seu WhatsApp.

Fica com o contato da {sua_empresa} salvo — quando decidir avançar com {oferta} para {objetivo}, é só me chamar aqui. Um abraço! 🤝`
      },
      // Reunião Marcada / Anti No-Show / Remarcação
      {
        id: 'sc-noshow',
        title: 'Cadência Anti No-Show (Reunião Marcada)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: '1ª Missão • Anti No-Show',
        baseBody: `#saudação, #primeiroNome! Tudo certo?

Passando só para confirmar nosso atendimento de hoje sobre {nicho} aqui na {sua_empresa}. Já deixamos tudo preparado para nossa conversa!

Tudo mantido no nosso horário combinado? ✅`
      },
      {
        id: 'sc-rem-d1',
        title: 'Fluxo de Remarcação — DIA 1: Justificativa',
        category: 'sdr',
        channel: 'Ligação',
        stageTag: 'Remarcação • DIA 1',
        baseBody: `#saudação #primeiroNome, tudo bem? Aqui é {seu_nome} da {sua_empresa}. Fiquei te aguardando no horário combinado e imaginei que deve ter acontecido algum imprevisto.

Fica tranquilo(a), sei como a rotina é puxada! Tá tudo bem por aí?`
      },
      {
        id: 'sc-rem-d2',
        title: 'Fluxo de Remarcação — DIA 2: Reagendamento (Vídeo)',
        category: 'sdr',
        channel: 'Vídeo',
        stageTag: 'Remarcação • DIA 2',
        baseBody: `[ROTEIRO DE VÍDEO CURTO — 30 SEGUNDOS]

"#saudação #primeiroNome, aqui é {seu_nome} da {sua_empresa}! Gravando esse vídeo rapidinho porque já tinha deixado preparada a sua {diagnostico_nome} para resolver {dor_principal}.

Me avisa qual horário funciona melhor pra remarcarmos: amanhã de manhã ou à tarde?"`
      },
      {
        id: 'sc-rem-d3',
        title: 'Fluxo de Remarcação — DIA 3: Nutrição (Áudio Wpp)',
        category: 'sdr',
        channel: 'Áudio Wpp',
        stageTag: 'Remarcação • DIA 3',
        baseBody: `[ROTEIRO DE ÁUDIO — 40 SEGUNDOS]

"#saudação #primeiroNome, tudo bem? Olha, acabei de finalizar um atendimento bem parecido com o seu aqui na {sua_empresa} — inclusive, {prova_social}. Lembrei na hora do que tínhamos combinado. Vamos remarcar esses 15 minutinhos ainda essa semana?"`
      },
      {
        id: 'sc-rem-d5',
        title: 'Fluxo de Remarcação — DIA 5: Pré Break',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Remarcação • DIA 5',
        baseBody: `#primeiroNome, ainda faz sentido deixarmos seu horário reservado aqui na agenda da {sua_empresa} essa semana para a {diagnostico_nome}, ou prefere retomar em outro momento?`
      },
      {
        id: 'sc-rem-d7',
        title: 'Fluxo de Remarcação — DIA 7: Break Final',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Remarcação • DIA 7',
        baseBody: `#primeiroNome, estou liberando o horário reservado na agenda para manter tudo organizado. Quando quiser retomar seu atendimento sobre {nicho} na {sua_empresa}, é só mandar um "vamos" por aqui! Um abraço.`
      },
      // Follow de Fechamento (D0 a D8)
      {
        id: 'sc-ff-d0',
        title: 'Follow de Fechamento — Dia 0: Reforço de Proposta / Contrato',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Fechamento • Dia 0',
        baseBody: `#primeiroNome, foi excelente nossa conversa hoje! 👏

Conforme combinamos, segue o resumo da proposta/contrato de {oferta} da {sua_empresa}, desenhado para resolver {dor_principal} e buscar {objetivo}.

Qualquer dúvida que surgir ao revisar com calma, pode me chamar direto aqui!`
      },
      {
        id: 'sc-ff-d1',
        title: 'Follow de Fechamento — DIA 1: Quebra de Silêncio 1.0',
        category: 'sdr',
        channel: 'Áudio Wpp',
        stageTag: 'Fechamento • DIA 1',
        baseBody: `[ROTEIRO DE ÁUDIO — 35 SEGUNDOS]

"#saudação #primeiroNome, {seu_nome} da {sua_empresa} aqui! Passando só pra saber o que você achou olhando tudo com mais calma. Ficou alguma dúvida sobre os próximos passos ou sobre as condições?"`
      },
      {
        id: 'sc-ff-d2',
        title: 'Follow de Fechamento — DIA 2: Prova Social Nutrição',
        category: 'sdr',
        channel: 'Documento / PDF',
        stageTag: 'Fechamento • DIA 2',
        baseBody: `#primeiroNome, lembrei de você e quis compartilhar um resultado bem parecido com o seu cenário aqui na {sua_empresa}: {prova_social}.

Assim que assinarmos, já iniciamos o protocolo e acompanhamento com prioridade!`
      },
      {
        id: 'sc-ff-d4',
        title: 'Follow de Fechamento — DIA 4: Quebra de Silêncio 2.0',
        category: 'sdr',
        channel: 'Vídeo',
        stageTag: 'Fechamento • DIA 4',
        baseBody: `[ROTEIRO DE VÍDEO — 35 SEGUNDOS]

"#primeiroNome, tudo bem? Sei que decisão importante exige segurança, mas queria ser 100% transparente contigo: o que hoje está te travando para darmos entrada — alguma dúvida técnica, documentos ou condição de pagamento? Me fala aberto que a gente ajusta."`
      },
      {
        id: 'sc-ff-d6',
        title: 'Follow de Fechamento — DIA 6: Pré Break',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Fechamento • DIA 6',
        baseBody: `#saudação #primeiroNome! Estou organizando a fila de novos protocolos desta semana na {sua_empresa} e ainda deixei seu caso pré-reservado.

Conseguimos finalizar até amanhã para já iniciar os trabalhos, ou você decidiu aguardar mais um pouco?`
      },
      {
        id: 'sc-ff-d8',
        title: 'Follow de Fechamento — DIA 8: Break Final',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Fechamento • DIA 8',
        baseBody: `#primeiroNome, vou encerrar essa proposta em aberto por enquanto para respeitar seu tempo e não ser inconveniente.

Agradeço demais pela confiança na conversa com a {sua_empresa}! Assim que decidir dar andamento em {oferta}, estaremos prontos para te atender. Sucesso! 🚀`
      },
      {
        id: 'sc-follow-infinito',
        title: 'Follow Infinito (Reativação Mensal / Sazonal / Tag Futuro)',
        category: 'sdr',
        channel: 'WhatsApp',
        stageTag: 'Follow Infinito',
        baseBody: `--- [1] DISPARO MENSAL (LEADS FRIOS) ---
#saudação #primeiroNome, {seu_nome} da {sua_empresa}! Passando com uma atualização importante sobre {nicho} que pode impactar quem busca {objetivo}. Quer que eu te envie um resumo rápido?

--- [2] REATIVAÇÃO SAZONAL (CONDIÇÃO / PRAZO) ---
#saudação #primeiroNome! Abrimos uma janela especial de atendimento neste mês aqui na {sua_empresa} para {oferta}. Lembrei do nosso contato anterior — faz sentido retomarmos agora?

--- [3] RETORNO TAG "FUTURO" (TIMING) ---
#saudação #primeiroNome, conforme combinamos lá atrás, deixei um lembrete pra te chamar nessa #periodo-dia! Como ficou a sua situação sobre {nicho}?`
      },

      // --- ROTEIROS DE ATENDIMENTO / CALL (MAPA MENTAL) ---
      {
        id: 'sc-at-pre',
        title: 'Atendimento — Pré-Apresentação (Checklist Mental)',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Pré-Apresentação',
        baseBody: `CHECKLIST PRÉ-ATENDIMENTO — {sua_empresa} (${niche.label})

1. Atendente: {seu_nome} | Nicho/Tese: ${niche.label}
2. Estudo Prévio: Revisar dados do contato (#nome — #numero) e documentos enviados ({doc_pedir}).
3. Postura & Cenário: Autoridade acolhedora, escuta ativa, clareza técnica sem juridiquês excessivo.
4. Meta do atendimento: Construir o GAP real entre {dor_principal} e {objetivo}.`
      },
      {
        id: 'sc-at-quebragelo',
        title: 'Atendimento — Introdução, Quebra-Gelo & Micropacto',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Quebra-Gelo',
        baseBody: `[ABERTURA & RAPPORT]
"#saudação #primeiroNome, prazer falar contigo! Aqui é {seu_nome}, da {sua_empresa}. Tudo bem por aí?"

[TRANSIÇÃO & MICROPACTO]
"#primeiroNome, pra nossa conversa ser bem objetiva e esclarecedora: nos primeiros minutos eu vou te fazer algumas perguntas para entender a fundo o seu cenário sobre {nicho}. Se eu ver que realmente existe viabilidade e que a {sua_empresa} consegue te ajudar com segurança, eu te explico o plano completo no final. Se não fizer sentido, eu te aviso com total transparência. Combinado?"`
      },
      {
        id: 'sc-at-spin',
        title: 'Atendimento — SPIN Selling: Situação',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'SPIN • Situação',
        baseBody: `PERGUNTAS DE SITUAÇÃO (${niche.label}):

1. "${niche.context.pergunta_situacao_1}"
2. "${niche.context.pergunta_situacao_2}"
3. "${niche.context.pergunta_dor}"
4. "Quais documentos ou provas você já tem organizados hoje ({doc_pedir})?"
5. ⭐ "Qual é hoje o principal resultado que você espera resolver com isso?"`
      },
      {
        id: 'sc-at-spin-prob',
        title: 'Atendimento — SPIN Selling: Problema (Sim / Não)',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'SPIN • Problema',
        baseBody: `PERGUNTA BASE (${niche.label}):
"Você já chegou a tentar resolver essa questão de {nicho} antes ou procurou algum profissional/canal nesse sentido?"

▶ SE RESPONDER "SIM":
• APROFUNDAMENTO: "E como foi essa tentativa anterior? O que acabou acontecendo?"
• FRUSTRAÇÃO: "Por que você sente que não resolveu como deveria?"
• IMPACTO REAL: "Isso gerou prejuízo financeiro ou travou seus planos?"
• ⭐ PERGUNTA MATADORA: "Hoje, quanto você estima que está deixando de ganhar ou perdendo por ainda estar com esse problema aberto?"

▶ SE RESPONDER "NÃO":
• CONSCIÊNCIA: "Muita gente que passa por {dor_principal} acaba esperando demais e perde prazos ou direitos importantes..."
• OPORTUNIDADE: "Se conseguirmos resolver isso e {objetivo}, o que muda hoje na sua tranquilidade e na sua rotina?"
• ⭐ PERGUNTA MATADORA: "O que te impediu de dar entrada nisso até hoje?"`
      },
      {
        id: 'sc-at-implicacao',
        title: 'Atendimento — SPIN Selling: Implicação',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'SPIN • Implicação',
        baseBody: `PERGUNTAS DE IMPLICAÇÃO (${niche.label}):

1. "Se essa situação de {dor_principal} continuar sem solução nos próximos meses, como isso afeta seus planos pessoais e financeiros?"
2. "Você sabia que a demora pode gerar perda de prazos ou dificultar provas importantes?"
3. ⭐ "Isso hoje pesa mais no seu bolso ou na sua tranquilidade no dia a dia?"`
      },
      {
        id: 'sc-at-recap',
        title: 'Atendimento — Recap Inteligente (Construir o GAP)',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Recap • GAP',
        baseBody: `[CONSTRUIR O GAP: ONDE ESTÁ -> ONDE QUER CHEGAR]

"#primeiroNome, pelo que você me trouxe até aqui:
1. Hoje você está enfrentando {dor_principal}.
2. Isso já vem gerando desgaste e prejuízo no seu dia a dia.
3. E o que você precisa agora é {objetivo}.

⭐ Só que tentar resolver isso sem acompanhamento especializado costuma gerar demora, erros ou negativas.

E é exatamente nesse ponto que a {sua_empresa} entra."`
      },
      {
        id: 'sc-at-apresentacao',
        title: 'Atendimento — Apresentação do Método & Cases',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Apresentação',
        baseBody: `[GERAR AUTORIDADE + MÉTODO DA {sua_empresa}]
"#primeiroNome, aqui na {sua_empresa} nós atuamos com foco total em {oferta}, cuidando de cada detalhe técnico para você não ter dor de cabeça:
1. Análise minuciosa de {doc_pedir};
2. Estratégia personalizada e protocolo ágil;
3. Acompanhamento transparente em cada etapa direto pelo WhatsApp."

[PROVA SOCIAL]
"Inclusive, {prova_social}."

[MICRO PACTO]
"Olhando para essa forma de condução do seu caso, ficou claro pra você como funciona?"`
      },
      {
        id: 'sc-at-objecoes',
        title: 'Atendimento — Quebra de Objeções',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Objeções',
        baseBody: `ROTEIRO DE QUEBRA DE OBJEÇÕES ({sua_empresa} — ${niche.label}):

1️⃣ "Preciso pensar / falar com minha família ou sócio":
"Perfeito, #primeiroNome! Geralmente quando alguém precisa pensar, ou ficou alguma dúvida técnica sobre o caminho, ou sobre as condições. Qual dos dois pontos você quer revisar comigo agora para já levar clareza total?"

2️⃣ "Tenho medo de demorar / não dar certo":
"Entendo totalmente. Por isso aqui na {sua_empresa} fazemos primeiro a {diagnostico_nome} com transparência — só avançamos quando há base sólida e você acompanha cada passo."

3️⃣ "Estou sem orçamento / condição agora":
"Justamente por isso desenhamos condições acessíveis e claras para que o investimento caiba na sua realidade enquanto buscamos {objetivo}."`
      },
      {
        id: 'sc-fechamento',
        title: 'Atendimento — Ancoragem & Fechamento (Check Mate)',
        category: 'atendimento',
        channel: 'Reunião',
        stageTag: 'Ancoragem & Fechamento',
        baseBody: `[ANCORAGEM]
"#primeiroNome, comparando o valor envolvido e a tranquilidade de resolver {dor_principal} com uma equipe especializada da {sua_empresa}, o custo real não é começar agora — é continuar perdendo tempo e direitos."

[FECHAMENTO DIRETO]
"Diante de tudo que alinhamos para buscar {objetivo}, já posso te enviar o contrato digital aqui no seu WhatsApp (#numero) para iniciarmos ainda essa semana?"

(Fazer silêncio estratégico e aguardar a resposta)`
      }
    ];

    // Preenche body imediatamente com Atendente, Empresa e Nicho, preservando as 6 tags #...
    return templates.map(t => {
      const fullCtx = Object.assign({}, ctx, {
        doc_pedir: niche.context.doc_pedir,
        diagnostico_nome: niche.context.diagnostico_nome
      });
      return {
        id: t.id,
        title: t.title,
        category: t.category,
        channel: t.channel,
        stageTag: t.stageTag,
        nicheId: niche.id,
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
      '{diagnostico_nome}': c.diagnostico_nome || 'diagnóstico personalizado'
    };
    Object.keys(extra).forEach(k => {
      out = out.split(k).join(extra[k]);
    });
    return out;
  }

  FS.NichesDB = {
    NICHES_DB,
    buildScriptsForNiche,
    renderNicheTemplate,
    listNiches() {
      return Object.values(NICHES_DB);
    },
    getNiche(id) {
      return NICHES_DB[id] || NICHES_DB.marketing_juridico;
    }
  };
})(window.FluxoStudio);
