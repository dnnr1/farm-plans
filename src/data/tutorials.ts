import type { ProjectTutorial, TutorialStep } from '@/types/project'

function createStandardSteps(config: {
  footprint: string
  baseTitle: string
  baseDesc: string
  baseMaterials: string[]
  frameDesc: string
  frameMaterials: string[]
  wallsDesc: string
  wallsMaterials: string[]
  roofDesc: string
  roofMaterials: string[]
  doorsDesc: string
  doorsMaterials: string[]
  interiorDesc: string
  interiorMaterials: string[]
  finishDesc: string
  durations: [string, string, string, string, string, string, string, string]
}): TutorialStep[] {
  return [
    {
      stepNumber: 1,
      title: 'Preparação do terreno',
      duration: config.durations[0],
      description: `Demarcar a área total de ${config.footprint} com estacas e barbante, conferindo os esquadros diagonais. Remover vegetação superficial e nivelar o solo com leve declive externo para evitar acúmulo de água de chuva.`,
      materialsNeeded: ['Estacas de madeira', 'Barbante de marcação', 'Brita ou areia grossa para regularização'],
      illustrationType: 'site',
      checklist: [
        'Conferir orientação solar e direção predominante dos ventos',
        'Verificar esquadro medindo as duas diagonais do perímetro',
        'Compactar o solo nas áreas de apoio dos pilares',
      ],
      tip: 'Posicionar a face mais fechada contra o vento frio predominante ajuda a manter o abrigo seco.',
    },
    {
      stepNumber: 2,
      title: config.baseTitle,
      duration: config.durations[1],
      description: config.baseDesc,
      materialsNeeded: config.baseMaterials,
      illustrationType: 'base',
      checklist: [
        'Nivelar todos os pontos de apoio antes de fixar o quadro',
        'Garantir afastamento adequado do solo úmido ou caimento de drenagem',
        'Conferir as medidas externas finais da base',
      ],
      tip: 'Use nível de bolha nos dois sentidos antes de travar os parafusos principais.',
    },
    {
      stepNumber: 3,
      title: 'Montagem da estrutura',
      duration: config.durations[2],
      description: config.frameDesc,
      materialsNeeded: config.frameMaterials,
      illustrationType: 'frame',
      checklist: [
        'Aprumar os pilares verticais com auxílio de escoras temporárias',
        'Fixar travessas horizontais superiores e intermediárias',
        'Instalar os caibros ou apoios inclinados da cobertura',
      ],
      tip: 'Pré-furar as pontas das peças de madeira evita rachaduras próximas aos parafusos.',
    },
    {
      stepNumber: 4,
      title: 'Instalação das paredes',
      duration: config.durations[3],
      description: config.wallsDesc,
      materialsNeeded: config.wallsMaterials,
      illustrationType: 'walls',
      checklist: [
        'Manter frestas superiores de ventilação conforme o projeto',
        'Alinhar os painéis deixando os vãos de portas e ninhos livres',
        'Vedar frestas inferiores contra entrada de corrente de ar direta',
      ],
      tip: 'Comece o fechamento sempre de baixo para cima garantindo o nivelamento da primeira peça.',
    },
    {
      stepNumber: 5,
      title: 'Instalação do telhado',
      duration: config.durations[4],
      description: config.roofDesc,
      materialsNeeded: config.roofMaterials,
      illustrationType: 'roof',
      checklist: [
        'Respeitar a sobreposição lateral e longitudinal das telhas',
        'Verificar o alinhamento dos beirais para proteger as paredes da chuva',
        'Fixar com parafusos autobrocantes e arruelas de vedação',
      ],
      tip: 'Os beirais laterais reduzem respingos de chuva nas paredes e aumentam a durabilidade da madeira.',
    },
    {
      stepNumber: 6,
      title: 'Instalação de portas e telas',
      duration: config.durations[5],
      description: config.doorsDesc,
      materialsNeeded: config.doorsMaterials,
      illustrationType: 'doors',
      checklist: [
        'Esticar bem a tela metálica antes de grampear ou aparafusar',
        'Testar abertura livre das portas sem raspagem no piso',
        'Instalar trincos firmes em altura prática para operação diária',
      ],
      tip: 'Dobrar as sobras cortantes da tela para o lado externo ou cobrir com sarrafo de acabamento.',
    },
    {
      stepNumber: 7,
      title: 'Instalação dos componentes internos',
      duration: config.durations[6],
      description: config.interiorDesc,
      materialsNeeded: config.interiorMaterials,
      illustrationType: 'interior',
      checklist: [
        'Fixar componentes móveis de forma que possam ser retirados para limpeza',
        'Conferir altura confortável de poleiros, cochos ou bandejas',
        'Verificar estabilidade da rampa ou compartimentos internos',
      ],
      tip: 'Peças encaixadas ou apoiadas em trilhos facilitam a higienização periódica.',
    },
    {
      stepNumber: 8,
      title: 'Acabamento e inspeção',
      duration: config.durations[7],
      description: config.finishDesc,
      materialsNeeded: ['Selador ou verniz atóxico para madeira', 'Lixa média', 'Cama ou substrato inicial'],
      illustrationType: 'finish',
      checklist: [
        'Remover pontas de pregos, parafusos expostos ou rebarbas de tela',
        'Aplicar proteção na madeira externa e aguardar secagem total',
        'Testar todas as travas, portas e escoamento antes de alojar os animais',
      ],
      tip: 'Documente eventuais ajustes realizados durante a montagem para facilitar manutenções futuras.',
    },
  ]
}

export const TUTORIALS: Record<string, ProjectTutorial> = {
  'chicken-coop-compact': {
    projectId: 'chicken-coop-compact',
    overviewNote:
      'Sequência ilustrativa dividida em 8 etapas para montagem do galinheiro compacto de 3,00 × 1,80 m. As medidas são conceituais e devem ser revisadas conforme o material disponível localmente.',
    steps: createStandardSteps({
      footprint: '3,00 × 1,80 m',
      baseTitle: 'Construção da base elevada',
      baseDesc:
        'Montar o quadro do piso do abrigo (1,20 × 1,80 m) sobre quatro pilares elevados a 0,45 m do solo, apoiados em blocos nivelados. Fixar a chapa de compensado naval 15 mm sobre o quadro.',
      baseMaterials: ['Caibros 7×7 cm', 'Compensado naval 15 mm', 'Blocos de apoio nivelados'],
      frameDesc:
        'Erguer os montantes do abrigo até 1,25 m na lateral e 2,10 m na cumeeira, além do pórtico do piquete (1,80 × 1,80 × 1,50 m). Travar as terças do telhado duas águas.',
      frameMaterials: ['Caibros 7×7 cm', 'Sarrafos 5×5 cm', 'Parafusos estruturais'],
      wallsDesc:
        'Revestir as paredes do abrigo com tábuas macho-fêmea deixando o vão de 0,70 × 0,35 m na lateral esquerda para acoplar os dois ninhos externos e uma pequena passagem frontal para a rampa.',
      wallsMaterials: ['Tábuas de fechamento 15 cm', 'Compensado para divisória interna'],
      roofDesc:
        'Instalar as 6 folhas de telha ondulada formando duas águas sobre o abrigo com beiral de 20 cm, garantindo vedação na cumeeira.',
      roofMaterials: ['Telhas onduladas 95×200 cm', 'Cumeeira', 'Parafusos com borracha de vedação'],
      doorsDesc:
        'Fechar o piquete de 1,80 × 1,80 m com tela hexagonal galvanizada (incluindo o teto do cercado). Instalar a porta frontal do piquete e a porta de limpeza do abrigo.',
      doorsMaterials: ['Tela hexagonal 1,50 m', 'Dobradiças e trincos', 'Grampos U'],
      interiorDesc:
        'Acoplar os dois ninhos de postura externos com tampa basculante superior, fixar os dois poleiros arredondados internos e encaixar a rampa antiderrapante entre o piquete e o abrigo.',
      interiorMaterials: ['Ninhos em compensado 15 mm', 'Sarrafos arredondados para poleiros', 'Rampa com ripas'],
      finishDesc:
        'Lixar arestas da rampa e das tampas dos ninhos, aplicar selador protetor na face externa da madeira e verificar a vedação de todas as telas antes do uso.',
      durations: ['1h 30min', '2h 00min', '2h 30min', '2h 00min', '1h 30min', '2h 00min', '1h 30min', '1h 30min'],
    }),
  },
  'chicken-coop-family': {
    projectId: 'chicken-coop-family',
    overviewNote:
      'Sequência conceitual de montagem para o galinheiro familiar de 4,50 × 2,40 m (área total 10,80 m²) com cobertura contínua e ninhos removíveis.',
    steps: createStandardSteps({
      footprint: '4,50 × 2,40 m',
      baseTitle: 'Construção da base da cabine e sapatas',
      baseDesc:
        'Posicionar os pontos de apoio de toda a extensão de 4,50 m e montar a plataforma elevada de 2,00 × 2,40 m a 0,40 m do solo com vigas 7×10 cm e piso em compensado naval.',
      baseMaterials: ['Vigas 7×10 cm', 'Compensado naval 15 mm', 'Sapatas ou blocos'],
      frameDesc:
        'Levantar os pilares verticais de 1,75 m (frente) até 2,35 m (cumeeira) conectando a cabine e o piquete de 2,50 × 2,40 m em uma única estrutura rígida.',
      frameMaterials: ['Vigas 7×10 cm', 'Caibros 5×7 cm', 'Cantoneiras metálicas'],
      wallsDesc:
        'Fechar a cabine de 2,00 × 2,40 m deixando faixa superior de ventilação protegida sob o beiral e abertura lateral para encaixe do módulo de 4 ninhos.',
      wallsMaterials: ['Tábuas de revestimento', 'Sarrafos de acabamento'],
      roofDesc:
        'Instalar as chapas metálicas trapezoidais cobrindo integralmente o abrigo e avançando sobre a zona de alimentação do piquete para proteção contra chuva.',
      roofMaterials: ['Chapas metálicas 105×260 cm', 'Parafusos autobrocantes'],
      doorsDesc:
        'Instalar a porta humana de manutenção (0,80 × 1,75 m), a portinhola interna entre abrigo e piquete e envolver todo o piquete com tela soldada galvanizada.',
      doorsMaterials: ['Tela soldada fio 16', 'Dobradiças reforçadas', 'Ferrolhos'],
      interiorDesc:
        'Encaixar a bateria de 4 ninhos removíveis sobre trilhos laterais e montar a escada com 3 níveis de poleiros em degraus na metade traseira da cabine.',
      interiorMaterials: ['Módulo de 4 ninhos', 'Sarrafos 5×4 cm para poleiros', 'Rampa larga'],
      finishDesc:
        'Revisar a fixação das telhas, testar remoção dos ninhos para limpeza, aplicar proteção na madeira externa e conferir todos os fechos.',
      durations: ['2h 00min', '3h 30min', '4h 30min', '4h 00min', '3h 00min', '4h 00min', '3h 00min', '2h 00min'],
    }),
  },
  'mobile-chicken-tractor': {
    projectId: 'mobile-chicken-tractor',
    overviewNote:
      'Etapas ilustrativas para o galinheiro móvel de 3,20 × 1,50 m priorizando leveza estrutural e facilidade de deslocamento.',
    steps: createStandardSteps({
      footprint: '3,20 × 1,50 m',
      baseTitle: 'Montagem do chassi tipo trenó',
      baseDesc:
        'Unir as duas longarinas inferiores de 3,20 m com travessas de 1,50 m chanfradas nas pontas para deslizar suavemente sobre o gramado sem enroscar.',
      baseMaterials: ['Tábuas de pinus tratado 3,5×10×320 cm', 'Parafusos galvanizados'],
      frameDesc:
        'Construir o quadro leve de sarrafos 3,5×5 cm elevando o abrigo traseiro (1,20 × 1,50 m) e mantendo a altura máxima total em 1,35 m para boa estabilidade contra vento.',
      frameMaterials: ['Sarrafos 3,5×5 cm', 'Esquadros leves'],
      wallsDesc:
        'Fechar o compartimento superior traseiro com compensado fino 10 mm para reduzir peso, deixando abertura inferior de acesso ao pasto.',
      wallsMaterials: ['Compensado 10 mm', 'Sarrafos de acabamento'],
      roofDesc:
        'Fixar as chapas leves sobre o módulo do abrigo e parte frontal com inclinação de 18°, garantindo sombra e proteção contra chuva.',
      roofMaterials: ['Chapas metálicas leves', 'Arruelas de vedação'],
      doorsDesc:
        'Envolver a área de pastejo (2,00 × 1,50 m) com tela hexagonal, instalar tampa superior de acesso e montar o eixo traseiro com as duas rodas Ø 40 cm e alças frontais.',
      doorsMaterials: ['Tela hexagonal 1,00 m', '2 rodas + eixo 3/4"', 'Dobradiças leves'],
      interiorDesc:
        'Instalar dois poleiros baixos internos, ninho duplo traseiro acessível por fora e ganchos internos para comedouro e bebedouro suspensos.',
      interiorMaterials: ['Poleiros de madeira', 'Divisória do ninho', 'Ganchos de suspensão'],
      finishDesc:
        'Testar o levantamento frontal pelas alças verificando o apoio nas rodas traseiras, remover pontas de tela e aplicar selador leve.',
      durations: ['1h 00min', '1h 30min', '2h 00min', '1h 30min', '1h 00min', '2h 00min', '1h 30min', '1h 00min'],
    }),
  },
  'duck-house': {
    projectId: 'duck-house',
    overviewNote:
      'Tutorial conceitual para o abrigo de patos de 3,40 × 2,00 m com foco em fácil lavagem, baixa altura de acesso e controle de umidade.',
    steps: createStandardSteps({
      footprint: '3,40 × 2,00 m',
      baseTitle: 'Base drenante e estrado elevado a 12 cm',
      baseDesc:
        'Executar camada de brita compactada na área externa de 1,80 × 2,00 m (com rebaixo para bacia de água) e posicionar as vigas de apoio do estrado do abrigo (1,60 × 2,00 m) a 12 cm do solo.',
      baseMaterials: ['Brita n° 1 e manta geotêxtil', 'Vigas 7×10 cm', 'Tábuas para piso ripado'],
      frameDesc:
        'Montar a estrutura perimetral do abrigo com altura de parede de 1,15 m e ponto alto de 1,65 m, além dos postes do cercado externo de 1,20 m de altura.',
      frameMaterials: ['Sarrafos tratados 5×5 cm', 'Parafusos inox ou galvanizados'],
      wallsDesc:
        'Fechar as paredes inferiores do abrigo preservando uma faixa contínua de ventilação de 15 cm logo abaixo do telhado, protegida com tela contra predadores.',
      wallsMaterials: ['Tábuas impermeabilizadas', 'Tela fina para fresta de ventilação'],
      roofDesc:
        'Instalar o telhado de 6 folhas com inclinação de 16° e beirais generosos de 30 cm em todas as faces para proteger as áreas de ventilação contra chuva.',
      roofMaterials: ['Telhas onduladas 95×240 cm', 'Fixadores com vedação'],
      doorsDesc:
        'Instalar a porta ampla de acesso traseiro para lavagem e o cercamento externo em tela soldada, além da portinhola baixa frontal para os patos.',
      doorsMaterials: ['Tela soldada 1,20 m', 'Dobradiças e trincos'],
      interiorDesc:
        'Posicionar o estrado ripado removível em seções leves, encaixar a rampa larga antiderrapante (0,65 × 0,55 m) e assentar a bacia de água na extremidade drenante.',
      interiorMaterials: ['Seções de estrado ripado', 'Rampa larga', 'Bacia de água'],
      finishDesc:
        'Aplicar impermeabilizante atóxico nas tábuas do piso e paredes internas, testar escoamento de água com mangueira e revisar todas as travas.',
      durations: ['1h 30min', '2h 30min', '2h 00min', '2h 00min', '1h 30min', '2h 00min', '1h 30min', '1h 30min'],
    }),
  },
  'pig-shelter': {
    projectId: 'pig-shelter',
    overviewNote:
      'Roteiro conceitual ilustrativo para o abrigo de suínos de 5,00 × 3,20 m. Qualquer execução real em alvenaria e concreto deve ser avaliada por profissional habilitado.',
    steps: createStandardSteps({
      footprint: '5,00 × 3,20 m',
      baseTitle: 'Laje de concreto com canaleta conceitual',
      baseDesc:
        'Executar fôrma de 5,00 × 3,20 m e concretar base de 12 cm de espessura com caimento conceitual suave em direção à canaleta frontal de drenagem e limpeza.',
      baseMaterials: ['Concreto estrutural', 'Madeira para fôrma', 'Canaleta moldada'],
      frameDesc:
        'Levantar as muretas de blocos de concreto até 1,05 m formando as duas baias (2,50 × 1,98 m cada) e fixar os pilares de madeira 8×16 cm nos chumbadores até 2,40 m.',
      frameMaterials: ['Blocos de concreto 14×19×39 cm', 'Pilares e vigas 8×16 cm', 'Chumbadores'],
      wallsDesc:
        'Rebocar internamente as muretas das baias para facilitar limpeza e montar o fechamento superior parcial contra ventos frios na face traseira.',
      wallsMaterials: ['Argamassa de revestimento', 'Tábuas pesadas de fechamento'],
      roofDesc:
        'Instalar as vigas inclinadas (14°) e fixar as 10 telhas de cobertura garantindo sombreamento integral sobre as duas baias e sobre o cocho frontal.',
      roofMaterials: ['Telhas 110×244 cm', 'Terças de madeira', 'Parafusos de fixação'],
      doorsDesc:
        'Montar os dois portões frontais reforçados com tábuas de 3,0 cm e ferragens pesadas ligando as baias ao corredor de manejo.',
      doorsMaterials: ['Tábuas pesadas 20×3,0 cm', 'Dobradiças e ferrolhos 5 mm'],
      interiorDesc:
        'Moldar ou instalar o cocho linear de 4,20 m na divisa frontal de cada baia, permitindo abastecimento externo pelo corredor sem entrar nas baias.',
      interiorMaterials: ['Cocho linear em concreto/PVC', 'Divisória anti-desperdício'],
      finishDesc:
        'Aguardar cura do concreto, testar o escoamento de água de lavagem na canaleta frontal e verificar firmeza dos portões e travas.',
      durations: ['3h 00min', '8h 00min', '10h 00min', '6h 00min', '4h 00min', '4h 00min', '3h 00min', '2h 00min'],
    }),
  },
  'quail-aviary': {
    projectId: 'quail-aviary',
    overviewNote:
      'Sequência modular para o aviário de codornas de 2,60 × 1,40 m com 3 níveis verticais e malha fina anti-predadores.',
    steps: createStandardSteps({
      footprint: '2,60 × 1,40 m',
      baseTitle: 'Base elevada e nivelamento dos pórticos',
      baseDesc:
        'Montar a base elevada a 35 cm do chão sobre 6 pés de apoio nivelados, criando suporte rígido para os três pavimentos verticais e o corredor frontal de manejo.',
      baseMaterials: ['Sarrafos aparelhados 4,5×4,5 cm', 'Sapatas de proteção contra umidade'],
      frameDesc:
        'Erguer os pórticos modulares com travessas exatas a cada 42 cm de altura para apoiar os três níveis de compartimentos e o módulo lateral de recria.',
      frameMaterials: ['Sarrafos aparelhados', 'Guias laterais para bandejas'],
      wallsDesc:
        'Fechar o painel traseiro e as laterais expostas com compensado naval 12 mm para proteção contra correntes de ar, mantendo a frente aberta para tela e comedouros.',
      wallsMaterials: ['Compensado naval 12 mm', 'Parafusos para madeira'],
      roofDesc:
        'Fixar a cobertura superior inclinada a 15° combinando telha opaca e uma faixa translúcida protegida para iluminação natural suave.',
      roofMaterials: ['Telhas opacas e translúcida', 'Fixadores com vedação'],
      doorsDesc:
        'Aplicar a tela soldada de malha fina (12×12 mm) em todas as frentes, divisórias e portas articuladas individuais de cada compartimento.',
      doorsMaterials: ['Tela malha fina 12×12 mm', 'Dobradiças pequenas e trincos'],
      interiorDesc:
        'Inserir as 6 bandejas coletoras em chapa galvanizada sob cada módulo e encaixar as calhas externas dos comedouros lineares no corredor frontal.',
      interiorMaterials: ['Chapas galvanizadas 90×85 cm', 'Calhas de comedouro 90 cm'],
      finishDesc:
        'Testar o deslizamento suave de todas as bandejas, eliminar rebarbas cortantes na malha fina e conferir o alinhamento das portas.',
      durations: ['1h 00min', '2h 00min', '3h 00min', '2h 00min', '1h 30min', '3h 00min', '2h 00min', '1h 30min'],
    }),
  },
  'poultry-aviary-modular': {
    projectId: 'poultry-aviary-modular',
    overviewNote:
      'Roteiro conceitual por módulos de 2,0 m para o aviário coletivo de 6,00 × 3,00 m com lanternim de ventilação.',
    steps: createStandardSteps({
      footprint: '6,00 × 3,00 m',
      baseTitle: 'Marcação e mureta/sapatas dos pórticos',
      baseDesc:
        'Locar os 4 eixos de pórticos espaçados a cada 2,00 m ao longo dos 6,00 m de comprimento, preparando sapatas niveladas para os pilares.',
      baseMaterials: ['Concreto magro para sapatas', 'Mureta baixa de contenção'],
      frameDesc:
        'Erguer os 4 pórticos de 3,00 m de largura e 2,00 m de pé-direito lateral, unindo-os com terças longitudinais e estrutura elevada do lanternim.',
      frameMaterials: ['Vigas e pilares 7×12 cm', 'Parafusos passantes'],
      wallsDesc:
        'Fechar a ala protegida (2,28 × 3,00 m) com tábuas em U para conter ventos frios na área de ninhos e poleiros.',
      wallsMaterials: ['Tábuas de fechamento', 'Sarrafos de travamento'],
      roofDesc:
        'Instalar as telhas em duas águas deixando abertura central elevada no lanternim protegida com tela contra pássaros silvestres.',
      roofMaterials: ['Telhas metálicas 105×200 cm', 'Tela para lanternim'],
      doorsDesc:
        'Envolver o pátio telado com tela malha 1" de 2,00 m de altura e instalar a porta dupla de serviço na extremidade do corredor.',
      doorsMaterials: ['Tela galvanizada 2,00 m', 'Kit porta dupla'],
      interiorDesc:
        'Montar a bateria coletiva de ninhos na ala fechada e os poleiros escalonados em madeira aparelhada.',
      interiorMaterials: ['Madeira para poleiros', 'Ninhos modulares'],
      finishDesc:
        'Conferir todos os apertos estruturais, testar portas e realizar limpeza final do piso.',
      durations: ['2h 30min', '4h 00min', '7h 00min', '4h 00min', '4h 30min', '5h 00min', '3h 00min', '2h 00min'],
    }),
  },
  'rabbit-hutch-elevated': {
    projectId: 'rabbit-hutch-elevated',
    overviewNote:
      'Passo a passo compacto para montagem da coelheira elevada dupla de 2,20 × 1,00 m.',
    steps: createStandardSteps({
      footprint: '2,20 × 1,00 m',
      baseTitle: 'Montagem do cavalete de 65 cm',
      baseDesc:
        'Cortar os 4 pés em caibro 6×6 cm e travar o quadro inferior elevado a 0,65 m do solo para conforto de manejo.',
      baseMaterials: ['Caibros 6×6 cm', 'Parafusos 5×80 mm'],
      frameDesc:
        'Construir o corpo principal de 2,20 × 1,00 × 0,75 m sobre o cavalete, prevendo a divisória interna entre os dois compartimentos e a câmara de ninho.',
      frameMaterials: ['Caibros 6×6 cm', 'Sarrafos de apoio'],
      wallsDesc:
        'Fechar as costas, as laterais e a câmara de ninho (0,75 × 1,00 m) com chapas de compensado naval 15 mm.',
      wallsMaterials: ['Compensado naval 15 mm'],
      roofDesc:
        'Montar a tampa monoágua com inclinação de 12°, aplicando manta asfáltica ou telha leve para proteção contra chuva.',
      roofMaterials: ['Compensado + manta impermeável', 'Dobradiças de tampa'],
      doorsDesc:
        'Instalar tela soldada no piso ventilado e nas duas portas frontais independentes com trincos seguros.',
      doorsMaterials: ['Tela soldada 12×25 mm', 'Dobradiças e trincos'],
      interiorDesc:
        'Abrir a passagem interna para a câmara de ninho e instalar suportes internos para bebedouro tipo nipple e comedouro.',
      interiorMaterials: ['Suportes metálicos', 'Ripas de acabamento'],
      finishDesc:
        'Lixar bordas da madeira, aplicar selador atóxico externo e testar a abertura basculante do teto.',
      durations: ['0h 45min', '1h 15min', '1h 30min', '1h 30min', '1h 00min', '1h 30min', '1h 00min', '1h 00min'],
    }),
  },
  'farm-shed-utility': {
    projectId: 'farm-shed-utility',
    overviewNote:
      'Etapas conceituais de referência para o galpão multiuso de 6,00 × 4,00 m (24 m²). Projetos edificados definitivos requerem validação técnica local.',
    steps: createStandardSteps({
      footprint: '6,00 × 4,00 m',
      baseTitle: 'Execução do radier de concreto',
      baseDesc:
        'Preparar sub-base compactada com brita, lona impermeável e concretar radier nivelado de 6,00 × 4,00 m com espessura de 12 cm.',
      baseMaterials: ['Concreto 3,0 m³', 'Lona plástica e malha leve'],
      frameDesc:
        'Chumbar os pilares de madeira 8×16 cm no perímetro e montar as tesouras pré-fabricadas do telhado com cumeeira a 3,10 m.',
      frameMaterials: ['Vigas e pilares 8×16 cm', 'Chumbadores metálicos'],
      wallsDesc:
        'Fechar as quatro fachadas com tábuas alinhadas deixando vão frontal de 1,80 × 2,10 m para porta dupla e janela lateral de ventilação.',
      wallsMaterials: ['Tábuas de vedação 15 cm', 'Esquadria de janela'],
      roofDesc:
        'Instalar as 16 telhas em duas águas com cumeeira e beirais de 40 cm protegendo todo o entorno das paredes.',
      roofMaterials: ['Telhas 110×244 cm', 'Cumeeira e fixadores'],
      doorsDesc:
        'Fabricar e instalar as duas folhas da porta frontal de 1,80 × 2,10 m com ferrolho central e dobradiças reforçadas.',
      doorsMaterials: ['Tábuas estruturadas', 'Dobradiças pesadas e ferrolho'],
      interiorDesc:
        'Montar a bancada de apoio de 3,0 m ao longo da parede lateral e prateleiras altas para armazenamento seco de sacaria e ferramentas.',
      interiorMaterials: ['Pranchas de bancada', 'Mãos-francesas'],
      finishDesc:
        'Aplicar selador/stain protetor em toda a madeira externa, revisar vedações do telhado e organizar o espaço interno.',
      durations: ['4h 00min', '10h 00min', '12h 00min', '10h 00min', '6h 00min', '5h 00min', '4h 00min', '3h 00min'],
    }),
  },
}
