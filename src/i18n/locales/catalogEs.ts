import type { CategoryId } from '@/types/project'
import type { ProjectTranslation, TutorialTranslation } from './catalogEn'

export const CATEGORY_ES: Record<CategoryId, { title: string; subtitle: string; description: string }> = {
  'chicken-coops': {
    title: 'Gallineros',
    subtitle: 'Chicken Coops',
    description: 'Estructuras compactas, familiares y móviles con ponederos, perchas y parque cercado.',
  },
  'poultry-aviaries': {
    title: 'Aviarios',
    subtitle: 'Poultry Aviaries',
    description: 'Módulos amplios y ventilados para cría colectiva con pasillos de manejo.',
  },
  'duck-houses': {
    title: 'Cobertizos para patos',
    subtitle: 'Duck Houses',
    description: 'Suelo drenante a ras del suelo, rampa suave y protección reforzada contra humedad.',
  },
  'pig-pens': {
    title: 'Porquerizas',
    subtitle: 'Pig Pens',
    description: 'Corrales robustos con base de hormigón, comedero frontal y drenaje conceptual.',
  },
  'quail-houses': {
    title: 'Cobertizos para codornices',
    subtitle: 'Quail Houses',
    description: 'Compartimentos modulares en niveles con malla fina 12×12 mm y comedero externo.',
  },
  'rabbit-hutches': {
    title: 'Conejeras',
    subtitle: 'Rabbit Hutches',
    description: 'Módulos elevados ventilados con cámara oscura de nido y puertas frontales.',
  },
  'farm-buildings': {
    title: 'Galpones rurales',
    subtitle: 'Farm Buildings',
    description: 'Estructuras multiuso para almacenamiento de herramientas, pienso y banco de apoyo.',
  },
}

export const DIFFICULTY_ES: Record<string, string> = {
  Iniciante: 'Principiante',
  Intermediário: 'Intermedio',
  Avançado: 'Avanzado',
}

export const MATERIAL_CAT_ES: Record<string, string> = {
  Estrutura: 'Estructura',
  Cobertura: 'Cubierta',
  Fechamento: 'Cerramiento',
  Ferragens: 'Herrajes',
  Base: 'Base',
}

export const COMMON_STEP_TEMPLATE_ES: Record<
  number,
  { title: string; checklist: string[]; tip: string; extraMaterials?: string[] }
> = {
  1: {
    title: 'Preparación del terreno',
    checklist: [
      'Verificar orientación solar y dirección de los vientos fríos',
      'Comprobar escuadra midiendo ambas diagonales del perímetro',
      'Compactar el suelo en los puntos de apoyo de pilares',
    ],
    tip: 'Orientar la pared más cerrada contra el viento frío mantiene seca la cama interior.',
    extraMaterials: ['Estacas de madera', 'Cordel de replanteo', 'Grava o arena gruesa'],
  },
  2: {
    title: 'Construcción de la base',
    checklist: [
      'Nivelar todos los apoyos antes de fijar las vigas base',
      'Garantizar separación del suelo húmedo o pendiente de drenaje',
      'Confirmar medidas exteriores exactas de la base',
    ],
    tip: 'Use nivel de burbuja en ambos ejes antes de apretar los tornillos principales.',
  },
  3: {
    title: 'Montaje de la estructura',
    checklist: [
      'Aplomar pilares verticales con puntales temporales',
      'Fijar vigas superiores y largueros intermedios',
      'Instalar cabios o cerchas inclinadas de cubierta',
    ],
    tip: 'Pretaladrar los extremos de la madera evita rajaduras cerca de los tornillos.',
  },
  4: {
    title: 'Instalación de paredes',
    checklist: [
      'Mantener franjas superiores de ventilación protegidas con malla',
      'Alinear tableros dejando libres los huecos de puertas y nidos',
      'Sellar zócalos inferiores contra corrientes directas',
    ],
    tip: 'Comience siempre el revestimiento de abajo hacia arriba verificando el nivel.',
  },
  5: {
    title: 'Instalación del techo',
    checklist: [
      'Respetar el solape lateral y longitudinal de las chapas',
      'Verificar aleros para proteger paredes de la lluvia',
      'Fijar con tornillos autoperforantes y arandelas de goma',
    ],
    tip: 'Los aleros amplios reducen salpicaduras y alargan la vida útil de la madera.',
  },
  6: {
    title: 'Instalación de puertas y mallas',
    checklist: [
      'Tensar bien la malla metálica dentro de marcos antes de fijar',
      'Comprobar que las puertas abran sin rozar el suelo',
      'Instalar cerrojos firmes a altura cómoda de manejo',
    ],
    tip: 'Doblar bordes cortantes hacia fuera o cubrir con listones de madera.',
  },
  7: {
    title: 'Instalación de componentes internos',
    checklist: [
      'Montar nidos o bandejas extraíbles para limpieza rápida',
      'Comprobar alturas cómodas de perchas, comederos o rampas',
      'Verificar firmeza de rampas con listones y separadores',
    ],
    tip: 'Las piezas deslizantes o sobre guías agilizan la higiene periódica.',
  },
  8: {
    title: 'Acabado e inspección',
    checklist: [
      'Eliminar puntas de clavos, tornillos o rebabas de malla',
      'Aplicar protector atóxico en madera exterior y dejar secar',
      'Probar cierres, estanqueidad y drenaje antes de alojar animales',
    ],
    tip: 'Registre ajustes realizados durante el montaje para futuros mantenimientos.',
    extraMaterials: ['Protector atóxico para madera', 'Lija media', 'Cama seca inicial'],
  },
}

export const PROJECTS_ES: Record<string, ProjectTranslation> = {
  'chicken-coop-compact': {
    subtitle: 'Gallinero compacto elevado para hasta 10 gallinas',
    description:
      'Gallinero funcional en madera tratada con dormitorio elevado, techo a dos aguas, dos nidos externos, perchas cilíndricas, parque cercado y zona inferior sombreada cerrada con malla.',
    categoryLabel: 'Gallineros',
    animalLabel: 'Gallinas',
    capacityLabel: 'Hasta 10 gallinas',
    constructionLabel: 'Estructura fija',
    primaryMaterialLabel: 'Madera tratada',
    estimatedTime: '14–18 horas',
    highlights: [
      'Recolección exterior de huevos sin entrar al dormitorio',
      'Elevación de 45 cm protege contra humedad y roedores',
      'Techo a dos aguas con aleros evacua la lluvia eficazmente',
      'Puerta amplia y parque cerrado bajo el gallinero sin huecos de fuga',
    ],
    tools: [
      'Sierra circular o serrucho',
      'Atornillador y brocas',
      'Cinta métrica, escuadra y nivel',
      'Alicate de corte para malla',
      'Martillo y grapadora manual',
      'Brocha o rodillo para protector',
    ],
    zones: {
      shelter: {
        label: 'Refugio elevado',
        description: 'Dormitorio cerrado a 45 cm con 2 perchas y acceso por rampa con listones.',
      },
      run: {
        label: 'Parque cercado',
        description: 'Área exterior en malla galvanizada con zócalo cerrado bajo el refugio.',
      },
    },
    components: {
      A1: { name: 'Base y pilares del refugio', material: 'Pino tratado 7×7 cm' },
      A2: { name: 'Nidos externos dobles', material: 'Contrachapado marino 15 mm' },
      A3: { name: 'Perchas dobles redondeadas', material: 'Listón redondeado' },
      A4: { name: 'Parque cerrado en malla', material: 'Listones 5×5 cm + malla' },
    },
    materials: {
      m1: { name: 'Postes estructurales tratados', unit: 'pzas', notes: 'Pilares principales y bastidor de piso' },
      m2: { name: 'Listones para bastidores', unit: 'pzas', notes: 'Estructura del parque y cierre inferior' },
      m3: { name: 'Tablas machihembradas', unit: 'tablas', notes: 'Paredes laterales y trasera del refugio' },
      m4: { name: 'Tablero contrachapado marino', unit: 'planchas', notes: 'Piso, divisoria y módulo de nidos' },
      m5: { name: 'Placas de techo onduladas', unit: 'hojas', notes: 'Cubierta a dos aguas 28° sobre dormitorio' },
      m6: { name: 'Malla hexagonal galvanizada', unit: 'm lineales', dimensions: 'altura 1,50 m (malla 1")', notes: 'Perímetro, techo del parque y cierre inferior' },
      m7: { name: 'Kit de tornillos, bisagras y cerrojos', unit: 'kit', dimensions: 'herrajes galvanizados', notes: 'Fijación general, 3 puertas y tapa de nido' },
    },
    files: {
      f1: { name: 'Plano Técnico — Cotas Generales', description: 'Plantas baja, frontal y lateral a escala conceptual.' },
      f2: { name: 'Lista de Materiales y Cortes', description: 'Hoja exportable con estimaciones de madera y herrajes.' },
      f3: { name: 'Especificación Dimensional 3D', description: 'Referencia geométrica conceptual con ejes principales.' },
    },
  },
  'chicken-coop-family': {
    subtitle: 'Gallinero familiar amplio para hasta 20 gallinas',
    description:
      'Modelo ampliado con cabina de altura cómoda, 4 nidos extraíbles, escalera de 3 perchas, puerta de mantenimiento, patio inferior sombreado cerrado y parque protegido de la lluvia.',
    categoryLabel: 'Gallineros',
    animalLabel: 'Gallinas',
    capacityLabel: 'Hasta 20 gallinas',
    constructionLabel: 'Estructura fija',
    primaryMaterialLabel: 'Madera y metal',
    estimatedTime: '24–30 horas',
    highlights: [
      'Altura frontal cómoda para ingreso de pie durante la limpieza',
      'Cuatro nidos modulares extraíbles para rápida desinfección',
      'Cubierta continua protege comederos y zona seca externa',
      'Ventilación superior cruzada sellada con malla antipredadores',
    ],
    tools: [
      'Sierra circular y caladora',
      'Atornillador de impacto',
      'Nivel láser o de manguera',
      'Escuadra metálica grande',
      'Alicate y remachadora',
      'Lijadora orbital',
    ],
    zones: {
      shelter: {
        label: 'Cabina cubierta',
        description: 'Dormitorio cerrado con 4 nidos extraíbles, 3 perchas y puerta peatonal.',
      },
      run: {
        label: 'Parque con sobrecubierta',
        description: 'Recinto en malla soldada cerrado integralmente hasta la cubierta.',
      },
    },
    components: {
      B1: { name: 'Pórtico principal en madera', material: 'Viga 7×10 cm' },
      B2: { name: 'Módulo de 4 nidos extraíbles', material: 'Contrachapado 15 mm' },
      B3: { name: 'Escalera de perchas (3 niveles)', material: 'Listón 5×4 cm' },
      B4: { name: 'Puerta de mantenimiento', material: 'Madera + malla' },
    },
    materials: {
      m1: { name: 'Vigas de madera cepillada', unit: 'pzas', notes: 'Pilares y vigas principales' },
      m2: { name: 'Cabios intermedios', unit: 'pzas', notes: 'Correas de techo y refuerzos' },
      m3: { name: 'Tablas de revestimiento', unit: 'tablas', notes: 'Cerramiento lateral de cabina' },
      m4: { name: 'Chapa metálica trapezoidal', unit: 'hojas', notes: 'Cubierta 12° sobre cabina y zona seca' },
      m5: { name: 'Malla soldada cal. 16', unit: 'm lineales', dimensions: 'altura 1,80 m (malla 2,5 cm)', notes: 'Parque, cierre inferior y mamparo superior' },
      m6: { name: 'Contrachapado marino 15 mm', unit: 'planchas', notes: 'Piso de cabina y nidos extraíbles' },
      m7: { name: 'Kit de herrajes y cerrojos', unit: 'conjunto', dimensions: 'tornillos, escuadras y cerrojos', notes: 'Fijación en madera y chapas' },
    },
    files: {
      f1: { name: 'Plano Técnico — Gallinero Familiar', description: 'Plantas, alzados y detalle del módulo de nidos.' },
      f2: { name: 'Hoja de Materiales', description: 'Lista de piezas, longitudes y cantidades conceptuales.' },
      f3: { name: 'Referencia DXF', description: 'Contornos y disposición de vigas.' },
    },
  },
  'mobile-chicken-tractor': {
    subtitle: 'Gallinero móvil con ruedas para rotación de pasto',
    description:
      'Estructura ligera sobre patines diseñada para desplazamiento diario. Combina refugio trasero con doble nido, parque cercado con zócalo cerrado bajo el dormitorio, ruedas neumáticas y asas frontales.',
    categoryLabel: 'Gallineros',
    animalLabel: 'Gallinas',
    capacityLabel: 'Hasta 12 gallinas',
    constructionLabel: 'Estructura móvil',
    primaryMaterialLabel: 'Madera ligera y metal',
    estimatedTime: '10–14 horas',
    highlights: [
      'Traslado sencillo por una persona con palanca sobre ruedas',
      'Permite pastoreo rotacional continuo y control natural del suelo',
      'Perfil bajo resistente al viento con peso reducido',
      'Malla perimetral bajo el refugio evita fugas al caminar la rampa',
    ],
    tools: [
      'Sierra caladora o circular',
      'Taladro atornillador',
      'Llave fija para eje de ruedas',
      'Grapadora de presión',
      'Cinta métrica y escuadra',
    ],
    zones: {
      shelter: {
        label: 'Refugio trasero',
        description: 'Módulo cerrado superior con doble nido y perchas redondeadas.',
      },
      run: {
        label: 'Zona móvil de pastoreo',
        description: 'Base abierta directa al césped con laterales y techo en malla.',
      },
    },
    components: {
      C1: { name: 'Chasis perimetral tipo trineo', material: 'Pino tratado 5×10 cm' },
      C2: { name: 'Eje con dos ruedas', material: 'Acero + neumáticos Ø 40 cm' },
      C3: { name: 'Cubierta ligera inclinada', material: 'Chapa cincada/aluminio' },
      C4: { name: 'Asas frontales de tracción', material: 'Madera con barra de agarre' },
    },
    materials: {
      m1: { name: 'Tablones ligeros para patines', unit: 'pzas', notes: 'Largueros deslizantes biselados' },
      m2: { name: 'Listones ligeros de marco', unit: 'pzas', notes: 'Montantes y travesaños' },
      m3: { name: 'Contrachapado fino 10 mm', unit: 'planchas', notes: 'Cerramiento trasero y nidos' },
      m4: { name: 'Chapas ligeras de cubierta', unit: 'hojas', notes: 'Techo ligero con pendiente 9°' },
      m5: { name: 'Ruedas + eje 3/4"', unit: 'conjuntos', dimensions: 'Ø 40 cm + barra 3/4"', notes: 'Soportes metálicos traseros' },
      m6: { name: 'Malla hexagonal galvanizada', unit: 'm lineales', dimensions: 'altura 1,00 m (malla 1")', notes: 'Envolvente total incluyendo faldón bajo el refugio' },
    },
    files: {
      f1: { name: 'Guía Dimensional — Tractor Móvil', description: 'Montaje del chasis y articulación de ruedas.' },
      f2: { name: 'Lista de Materiales Ligeros', description: 'Cantidades optimizadas para reducir peso.' },
      f3: { name: 'Ejes y Cortes DXF', description: 'Geometría conceptual de largueros.' },
    },
  },
  'duck-house': {
    subtitle: 'Cobertizo a ras de suelo para patos con piso lavable',
    description:
      'Diseñado para palmípedos: piso de listones lavable a 12 cm con faldón perimetral sellado, franjas de ventilación altas, rampa ancha antideslizante, corral cubierto en malla y estanque de baño sobre grava.',
    categoryLabel: 'Cobertizos para patos',
    animalLabel: 'Patos',
    capacityLabel: 'Hasta 12 patos',
    constructionLabel: 'Estructura fija',
    primaryMaterialLabel: 'Madera impermeabilizada',
    estimatedTime: '14–16 horas',
    highlights: [
      'Entrada ancha y rampa suave adaptadas a la anatomía del pato',
      'Tarima de listones desmontable para lavado rápido con manguera',
      'Ventilación superior continua reduce humedad interior',
      'Corral con techo de malla protege contra depredadores y fugas',
    ],
    tools: [
      'Sierra circular',
      'Taladro y broca avellanadora',
      'Nivel y escuadra',
      'Pala y pisón manual para grava',
      'Grapadora para malla',
    ],
    zones: {
      shelter: {
        label: 'Refugio ventilado',
        description: 'Cabina baja con tarima lavable y esquinas de puesta.',
      },
      run: {
        label: 'Patio drenante con techo',
        description: 'Base de grava cercada lateral y superiormente con malla.',
      },
      water: {
        label: 'Zona de baño',
        description: 'Pila empotrada sobre grava drenante con escalón de acceso.',
      },
    },
    components: {
      D1: { name: 'Tarima de listones desmontable', material: 'Madera tratada' },
      D2: { name: 'Rampa ancha baja inclinación', material: 'Tabla con listones antideslizantes' },
      D3: { name: 'Techo con aleros amplios', material: 'Chapa ondulada terracota' },
      D4: { name: 'Pila de agua empotrada', material: 'Polietileno / mampostería' },
    },
    materials: {
      m1: { name: 'Vigas resistentes a humedad', unit: 'pzas', notes: 'Apoyo de tarima sobre bloques' },
      m2: { name: 'Listones tratados', unit: 'pzas', notes: 'Paredes y bastidores del parque' },
      m3: { name: 'Tablas para tarima y paredes', unit: 'tablas', notes: 'Separación de 8 mm para drenaje' },
      m4: { name: 'Placas onduladas con vierteaguas', unit: 'hojas', notes: 'Pendiente 14° y aleros de 30 cm' },
      m5: { name: 'Malla soldada recubierta', unit: 'm lineales', dimensions: 'altura 1,20 m', notes: 'Laterales, techo del parque y respiraderos' },
      m6: { name: 'Grava n° 1 y geotextil', unit: 'm³', dimensions: 'capa de 10 cm', notes: 'Drenaje bajo el estanque' },
    },
    files: {
      f1: { name: 'Plano Técnico — Cobertizo Patos', description: 'Vistas acotadas y detalle del piso lavable.' },
      f2: { name: 'Lista de Materiales', description: 'Madera, grava y herrajes.' },
      f3: { name: 'Esquema DXF', description: 'Planta general incluyendo sector de baño.' },
    },
  },
  'pig-shelter': {
    subtitle: 'Porqueriza doble en hormigón y madera para hasta 6 cerdos',
    description:
      'Diseño robusto de dos corrales independientes con muros de bloque de hormigón, losa con pendiente hacia canaleta en U frontal, comederos en línea con rejas de barrotes y techo inclinado.',
    categoryLabel: 'Porquerizas',
    animalLabel: 'Cerdos',
    capacityLabel: 'Hasta 6 cerdos',
    constructionLabel: 'Albañilería y madera',
    primaryMaterialLabel: 'Concreto y madera',
    estimatedTime: '36–48 horas',
    highlights: [
      'División en dos corrales facilita separación por lotes',
      'Muros bajos en bloque de hormigón con albardilla resistente',
      'Comederos frontales con reja vertical permiten suministro desde el pasillo',
      'Pendiente conceptual del 3% evacua líquidos hacia la canaleta en U',
    ],
    tools: [
      'Hormigonera o artesa de mezcla',
      'Paleta, llana y plomada',
      'Sierra circular para vigas',
      'Nivel láser o manguera',
      'Taladro percutor y llaves',
    ],
    zones: {
      shelter: {
        label: 'Corral 1 — Descanso',
        description: 'Área seca de descanso con muro cortaviento y tarima de madera.',
      },
      shelter2: {
        label: 'Corral 2 — Descanso',
        description: 'Segundo corral independiente para manejo por tamaño.',
      },
      service: {
        label: 'Pasillo de alimentación y drenaje',
        description: 'Comedero en línea sobre límite del corral, puertas y canaleta frontal.',
      },
    },
    components: {
      P1: { name: 'Losa inclinada con canaleta', material: 'Hormigón fratasado' },
      P2: { name: 'Muros divisorios de corrales', material: 'Bloque de hormigón + albardilla' },
      P3: { name: 'Cubierta inclinada reforzada', material: 'Vigas 8×16 cm + chapa' },
      P4: { name: 'Comedero lineal con reja', material: 'Hormigón moldeado + barras acero' },
    },
    materials: {
      m1: { name: 'Hormigón para losa', unit: 'm³', notes: 'Caída conceptual del 3% hacia canaleta frontal' },
      m2: { name: 'Bloques de hormigón estructural', unit: 'unid.', notes: 'Muretas perimetrales y divisoria central' },
      m3: { name: 'Pilares y cabios de madera', unit: 'pzas', notes: 'Anclajes metálicos y cubierta 10°' },
      m4: { name: 'Tablones para puertas de corral', unit: 'tablas', notes: 'Puertas de acceso reforzadas' },
      m5: { name: 'Chapas metálicas o fibrocemento', unit: 'hojas', notes: 'Techo completo con canalón frontal' },
      m6: { name: 'Anclajes U y bisagras pesadas', unit: 'kit', dimensions: 'pernos 1/2" y pletina 5 mm', notes: 'Fijación en hormigón y portones' },
    },
    files: {
      f1: { name: 'Lámina Conceptual — Porqueriza Doble', description: 'Plantas, cortes y sentido de drenaje.' },
      f2: { name: 'Cómputo de Hormigón y Madera', description: 'Tabla editable de planificación.' },
      f3: { name: 'Boceto Técnico DXF', description: 'Distribución de corrales y comedero.' },
    },
  },
  'quail-aviary': {
    subtitle: 'Aviario modular de 3 niveles para hasta 60 codornices',
    description:
      'Estructura modular vertical optimizada con malla fina antifuga 12×12 mm, techos internos de seguridad bajo cada bandeja extraíble, módulo de cría lateral cerrado y comederos lineales externos.',
    categoryLabel: 'Cobertizos para codornices',
    animalLabel: 'Codornices',
    capacityLabel: 'Hasta 60 codornices',
    constructionLabel: 'Estructura modular',
    primaryMaterialLabel: 'Madera y malla fina',
    estimatedTime: '16–20 horas',
    highlights: [
      'Malla fina 12×12 mm y tabique interno evitan cualquier fuga',
      'Subtechos de malla protegen módulos incluso al extraer bandejas',
      'Tres niveles multiplican capacidad en solo 3,64 m²',
      'Comederos externos abastecen sin abrir las jaulas',
    ],
    tools: [
      'Ingletadora o serrucho fino',
      'Atornillador y alicate de corte',
      'Cinta métrica, escuadra y prensas',
      'Tijera para chapa fina',
      'Grapadora de malla',
    ],
    zones: {
      shelter: {
        label: 'Módulos en 3 niveles',
        description: 'Seis jaulas modulares en 3 pisos con bandejas deslizantes.',
      },
      service: {
        label: 'Pasillo de alimentación',
        description: 'Corredor frontal bajo placa translúcida para rellenar canales.',
      },
      run: {
        label: 'Módulo lateral de recría',
        description: 'Compartimento lateral de 2 niveles sellado con malla superior.',
      },
    },
    components: {
      Q1: { name: 'Bastidores modulares', material: 'Listón cepillado 5×5 cm' },
      Q2: { name: 'Compartimentos (3 pisos)', material: 'Malla 12×12 mm + guías' },
      Q3: { name: 'Bandejas colectoras', material: 'Chapa galvanizada doblada' },
      Q4: { name: 'Comederos lineales frontales', material: 'Canal PVC o galvanizado' },
    },
    materials: {
      m1: { name: 'Listones secos cepillados', unit: 'pzas', notes: 'Columnas y guías deslizantes' },
      m2: { name: 'Malla soldada fina (12×12 mm)', unit: 'm lineales', dimensions: 'altura 1,00 m', notes: 'Frentes, pisos, subtechos y recría' },
      m3: { name: 'Chapas galvanizadas n° 26', unit: 'pzas', notes: 'Bandejas bajo cada nivel' },
      m4: { name: 'Chapa opaca + placa translúcida', unit: 'hojas', notes: 'Cubierta 13° con solape estanco' },
      m5: { name: 'Contrachapado marino 12 mm', unit: 'planchas', notes: 'Fondo cortaviento y divisorias' },
      m6: { name: 'Canales de comedero y pestillos', unit: 'conjuntos', dimensions: '90 cm c/u', notes: 'Fijación frontal y puertas' },
    },
    files: {
      f1: { name: 'Plano Modular — Codornices', description: 'Detalle de los 3 niveles y holguras de bandeja.' },
      f2: { name: 'Lista de Cortes y Mallas', description: 'Medidas de listones y chapas.' },
      f3: { name: 'Esquema DXF', description: 'Alzado frontal y sección.' },
    },
  },
  'poultry-aviary-modular': {
    subtitle: 'Aviario colectivo ventilado para 35 aves diversas',
    description:
      'Estructura amplia de paso con módulos cada 2,0 m, cerchas completas, cumbrera ventilada tipo linternín cerrada con malla en todos sus lados, batería de 5 nidos apoyada y parque cercado.',
    categoryLabel: 'Aviarios',
    animalLabel: 'Aves diversas',
    capacityLabel: 'Hasta 35 aves',
    constructionLabel: 'Estructura modular',
    primaryMaterialLabel: 'Madera y metal',
    estimatedTime: '32–40 horas',
    highlights: [
      'Pórticos cada 2,0 m facilitan ampliación futura por módulos',
      'Linternín superior completamente sellado con malla renovando el aire',
      'Altura libre lateral de 2,00 m para tránsito cómodo',
    ],
    tools: [
      'Sierra circular',
      'Atornillador y taladro',
      'Escalera doble y nivel láser',
      'Alicate de corte y escuadra',
    ],
    zones: {
      shelter: {
        label: 'Ala de nidos y perchas',
        description: 'Ala cerrada en U con batería de 5 nidos y escalera de perchas.',
      },
      run: {
        label: 'Galería y parque cercado',
        description: 'Amplia zona ventilada con puerta peatonal y comederos colgantes.',
      },
    },
    components: {
      V1: { name: 'Pórticos cada 2,0 m', material: 'Doble madera 7×12 cm' },
      V2: { name: 'Linternín de ventilación sellado', material: 'Madera + malla' },
      V3: { name: 'Batería de 5 nidos y perchas', material: 'Madera cepillada' },
    },
    materials: {
      m1: { name: 'Pilares y vigas tratadas', unit: 'pzas', notes: '4 pórticos principales' },
      m2: { name: 'Chapas metálicas onduladas', unit: 'hojas', notes: 'Dos aguas 20° con linternín' },
      m3: { name: 'Malla galvanizada 1"', unit: 'm lineales', dimensions: 'altura 2,00 m', notes: 'Galería, hastial y linternín' },
      m4: { name: 'Tablas para cerramiento lateral', unit: 'tablas', notes: 'Protección cortaviento del ala de nidos' },
    },
    files: {
      f1: { name: 'Plano Técnico — Aviario Modular', description: 'Esquema de pórticos cada 2,0 m y cubierta.' },
      f2: { name: 'Lista de Materiales', description: 'Cómputo preliminar por módulo.' },
    },
  },
  'rabbit-hutch-elevated': {
    subtitle: 'Conejera elevada doble con nido privado',
    description:
      'Conejera ergonómica elevada a 65 cm sobre patas alineadas con sus tabiques internos, cámara de nido protegida, dos módulos en malla con bandeja inferior extraíble y tapa superior articulada.',
    categoryLabel: 'Conejeras',
    animalLabel: 'Conejos',
    capacityLabel: 'Hasta 8 conejos',
    constructionLabel: 'Estructura modular',
    primaryMaterialLabel: 'Madera tratada',
    estimatedTime: '8–12 horas',
    highlights: [
      'Altura de 65 cm evita agacharse durante el manejo diario',
      'Cámara oscura separada con paso arqueado interno',
      'Techo abatible con bisagras traseras para limpieza superior',
    ],
    tools: [
      'Serrucho o caladora',
      'Atornillador',
      'Cinta métrica y escuadra',
      'Grapadora y alicate',
    ],
    zones: {
      shelter: {
        label: 'Cámara de nido cerrada',
        description: 'Compartimento oscuro libre de corrientes de aire.',
      },
      run: {
        label: 'Dos compartimentos en malla',
        description: 'Módulos aireados con suelo de malla y puertas independientes.',
      },
    },
    components: {
      R1: { name: 'Caballete elevado con refuerzo en H', material: 'Listón 6×6 cm' },
      R2: { name: 'Módulo triple sobre patas alineadas', material: 'Madera + malla soldada' },
      R3: { name: 'Tapa abatible impermeabilizada', material: 'Contrachapado + lámina' },
    },
    materials: {
      m1: { name: 'Listones cepillados', unit: 'pzas', notes: 'Patas alineadas bajo los tabiques' },
      m2: { name: 'Contrachapado marino 15 mm', unit: 'planchas', notes: 'Paredes de nido, fondo y cubierta' },
      m3: { name: 'Malla soldada 12×25 mm', unit: 'm lineales', dimensions: 'altura 0,80 m', notes: 'Piso ventilado y puertas frontales' },
      m4: { name: 'Lámina asfáltica impermeable', unit: 'm²', notes: 'Impermeabilización del techo 12°' },
    },
    files: {
      f1: { name: 'Plano Técnico — Conejera Doble', description: 'Plantas y despiece para dos tableros.' },
      f2: { name: 'Lista de Materiales', description: 'Relación conceptual de piezas.' },
    },
  },
  'farm-shed-utility': {
    subtitle: 'Galpón rural multiuso de 24 m² para herramientas y pienso',
    description:
      'Galpón compacto con losa de hormigón, pilares anclados, 4 cerchas completas con pendural, puerta doble con traviesas en X de 1,80 m, ventana lateral acristalada y banco de trabajo interior.',
    categoryLabel: 'Galpones rurales',
    animalLabel: 'Uso general rural',
    capacityLabel: '24,0 m² útiles',
    constructionLabel: 'Estructura fija',
    primaryMaterialLabel: 'Concreto y madera',
    estimatedTime: '48–60 horas',
    highlights: [
      'Puerta doble de 1,80 m permite entrada de carretillas y máquinas',
      'Cumbrera a 3,10 m ofrece ventilación y amplio volumen útil',
      'Incluye banco de trabajo, estantes y tarima para sacos',
    ],
    tools: [
      'Hormigonera y nivel láser',
      'Sierra circular y sierra sable',
      'Atornillador de alto par',
      'Escalera extensible y plomada',
    ],
    zones: {
      service: {
        label: 'Zona de banco y almacén',
        description: 'Banco lateral, estantería superior y tarima de almacenaje.',
      },
      shelter: {
        label: 'Paso libre de acceso',
        description: 'Acceso despejado mediante puerta doble de 1,80 m.',
      },
    },
    components: {
      G1: { name: 'Losa de hormigón', material: 'Hormigón armado ligero' },
      G2: { name: 'Pórticos y cerchas de cubierta', dimensionsM: 'luz 4,00 m × h = 3,10 m', material: 'Viga 8×16 cm' },
      G3: { name: 'Puerta doble frontal en X', material: 'Tablas estructuradas' },
    },
    materials: {
      m1: { name: 'Hormigón para solera', unit: 'm³', notes: 'Base nivelada impermeable' },
      m2: { name: 'Vigas y pilares de madera maciza', unit: 'pzas', notes: 'Pilares y cerchas 21°' },
      m3: { name: 'Tablas de cerramiento exterior', unit: 'tablas', notes: 'Revestimiento con hueco para ventana' },
      m4: { name: 'Placas termoacústicas o fibrocemento', unit: 'hojas', notes: 'Cubierta a dos aguas 21°' },
    },
    files: {
      f1: { name: 'Lámina Conceptual — Galpón 24 m²', description: 'Plantas y disposición de cerchas.' },
      f2: { name: 'Lista Preliminar de Materiales', description: 'Hoja estimativa conceptual.' },
    },
  },
}

export const TUTORIALS_ES: Record<string, TutorialTranslation> = {
  'chicken-coop-compact': {
    overviewNote: 'Secuencia ilustrativa en 8 pasos para el gallinero compacto de 3,00 × 1,80 m. Medidas conceptuales a verificar según material disponible.',
    steps: {
      1: { duration: '1h 30m', description: 'Replantear 3,00 × 1,80 m comprobando escuadra en diagonales y nivelar con ligera pendiente externa.', materialsNeeded: ['Estacas', 'Cordel', 'Grava fina'] },
      2: { title: 'Base elevada y zócalos inferiores', duration: '2h 00m', description: 'Montar bastidor de piso (1,20 × 1,80 m) a 0,45 m sobre bloques nivelados, fijar tablero marino 15 mm y zócalos al suelo.', materialsNeeded: ['Postes 7×7 cm', 'Contrachapado 15 mm', 'Bloques nivelados'] },
      3: { duration: '2h 30m', description: 'Levantar pilares hasta 1,58 m en aleros y 2,10 m en cumbrera, armar parque y fijar cerchas del techo.', materialsNeeded: ['Postes 7×7 cm', 'Listones 5×5 cm', 'Tornillos estructurales'] },
      4: { duration: '2h 00m', description: 'Revestir paredes dejando vano de 0,72 × 0,38 m para nidos externos, piquera frontal y respiraderos con malla.', materialsNeeded: ['Tablas 15 cm', 'Contrachapado divisorio'] },
      5: { duration: '1h 30m', description: 'Colocar 6 placas de cubierta a 28° con aleros de 18 cm, caballete metálico y remates.', materialsNeeded: ['Placas onduladas', 'Cumbrera', 'Tornillos con junta'] },
      6: { duration: '2h 00m', description: 'Cerrar todo el parque, su techo y el perímetro bajo el dormitorio con malla enmarcada. Instalar puertas con bisagras.', materialsNeeded: ['Malla hexagonal 1"', 'Bisagras y cerrojos', 'Grapas'] },
      7: { duration: '1h 30m', description: 'Acoplar el nido externo con tapa articulada, fijar las 2 perchas cilíndricas, colocar rampa y colgar comedero/bebedero.', materialsNeeded: ['Nido doble', 'Perchas cilíndricas', 'Rampa con listones'] },
      8: { duration: '1h 30m', description: 'Lijar cantos, aplicar protector atóxico y revisar estanqueidad de cierres antes de alojar gallinas.', materialsNeeded: ['Protector atóxico', 'Lija', 'Cama limpia'] },
    },
  },
  'chicken-coop-family': {
    overviewNote: 'Secuencia conceptual de montaje para gallinero familiar de 4,50 × 2,40 m (10,80 m²) con cierre completo y nidos extraíbles.',
    steps: {
      1: { duration: '2h 00m', description: 'Marcar los 4,50 × 2,40 m verificando diagonales y compactar apoyos.', materialsNeeded: ['Estacas', 'Cordel', 'Grava'] },
      2: { title: 'Base de cabina y zapatas', duration: '3h 30m', description: 'Colocar 10 apoyos nivelados y construir plataforma elevada a 0,40 m sobre vigas 7×10 cm.', materialsNeeded: ['Vigas 7×10 cm', 'Contrachapado 15 mm', 'Bloques'] },
      3: { duration: '4h 30m', description: 'Levantar pilares (1,76 m atrás, 2,24 m al frente) conectando cabina y parque bajo cabios a 12°.', materialsNeeded: ['Vigas 7×10 cm', 'Cabios 5×7 cm', 'Escuadras metálicas'] },
      4: { duration: '4h 00m', description: 'Cerrar cabina manteniendo franja superior ventilada con malla y hueco de paso hacia el parque.', materialsNeeded: ['Tablas de fachada', 'Listones de remate'] },
      5: { duration: '3h 00m', description: 'Atornillar chapas trapezoidales pintadas a 12° cubriendo cabina y zona de alimentación.', materialsNeeded: ['Chapas metálicas', 'Tornillos autoperforantes'] },
      6: { duration: '4h 00m', description: 'Montar puerta peatonal (0,80 × 1,72 m), cerrar parque lateral/techo, faldón bajo cabina y mamparo superior con malla soldada.', materialsNeeded: ['Malla soldada cal. 16', 'Bisagras', 'Cerrojos'] },
      7: { duration: '3h 00m', description: 'Insertar batería de 4 nidos extraíbles, apoyar escalera de 3 perchas en el piso, fijar rampa y comederos.', materialsNeeded: ['Módulo 4 nidos', 'Escalera de perchas', 'Rampa ancha'] },
      8: { duration: '2h 00m', description: 'Revisar tornillería de cubierta, probar extracción de nidos, proteger madera y verificar cerrojos.', materialsNeeded: ['Protector de madera', 'Lija', 'Cama'] },
    },
  },
  'mobile-chicken-tractor': {
    overviewNote: 'Pasos ilustrativos para tractor avícola móvil de 3,20 × 1,50 m con faldón de contención completo.',
    steps: {
      1: { duration: '1h 00m', description: 'Nivelar zona de armado de 3,20 × 1,50 m sobre terreno llano.', materialsNeeded: ['Superficie nivelada', 'Escuadra'] },
      2: { title: 'Chasis patín y asas de tiro', duration: '1h 30m', description: 'Unir largueros biselados de 3,20 m con travesaños, escuadras y asas frontales con barra de agarre.', materialsNeeded: ['Pino tratado', 'Refuerzos diagonales', 'Tornillos'] },
      3: { duration: '2h 00m', description: 'Armar estructura ligera de 3,5×5 cm elevando módulo trasero a 1,35 m y zona de pasto a 0,95 m.', materialsNeeded: ['Listones 3,5×5 cm', 'Escuadras'] },
      4: { duration: '1h 30m', description: 'Revestir refugio trasero con contrachapado fino 10 mm dejando piso elevado a 0,42 m.', materialsNeeded: ['Contrachapado 10 mm', 'Remates'] },
      5: { duration: '1h 00m', description: 'Fijar cubierta metálica ligera a 9° sobre cabios del módulo trasero.', materialsNeeded: ['Chapa ligera', 'Arandelas de goma'] },
      6: { duration: '2h 00m', description: 'Cercar zona de pasto, techo y hueco bajo el refugio con malla 1"; montar puerta trasera y ruedas Ø 40 cm.', materialsNeeded: ['Malla hexagonal 1"', '2 ruedas + eje 3/4"', 'Bisagras'] },
      7: { duration: '1h 30m', description: 'Fijar perchas en listones laterales, nido doble, rampa con listones y colgar comedero/bebedero.', materialsNeeded: ['Perchas', 'Divisoria nido', 'Cables'] },
      8: { duration: '1h 00m', description: 'Probar levante frontal sobre ruedas, rematar alambres y aplicar protector.', materialsNeeded: ['Protector', 'Lija', 'Cama'] },
    },
  },
  'duck-house': {
    overviewNote: 'Guía conceptual para cobertizo de patos de 3,40 × 2,00 m con piso lavable y parque cubierto.',
    steps: {
      1: { duration: '1h 30m', description: 'Excavar 10 cm en 3,40 × 2,00 m, colocar geotextil y compactar grava n° 1 para drenaje.', materialsNeeded: ['Estacas', 'Geotextil y grava n° 1'] },
      2: { title: 'Base drenante y tarima de listones', duration: '2h 30m', description: 'Asentar bloques, vigas soporte, tarima desmontable con ranuras de 8 mm y zócalo inferior sellado.', materialsNeeded: ['Vigas soporte', 'Tablas de tarima', 'Zócalo tratado'] },
      3: { duration: '2h 00m', description: 'Erguer postes del abrigo (1,00 m atrás a 1,48 m frente) y corral exterior de 1,15 m.', materialsNeeded: ['Listones tratados', 'Tornillos inox/galv.'] },
      4: { duration: '2h 00m', description: 'Cerrar paredes manteniendo franja continua de ventilación de 15 cm con malla bajo aleros.', materialsNeeded: ['Tablas tratadas', 'Malla de ventilación'] },
      5: { duration: '1h 30m', description: 'Instalar cubierta a 14° con aleros largos de 30 cm en todo el perímetro.', materialsNeeded: ['Placas terracota', 'Fijaciones selladas'] },
      6: { duration: '2h 00m', description: 'Montar puerta trasera de limpieza, paneles laterales y techo en malla del corral con puerta frontal.', materialsNeeded: ['Malla soldada', 'Bisagras y cerrojos'] },
      7: { duration: '1h 30m', description: 'Colocar rampa ancha con listones (0,65 × 0,55 m), tabiques de nido y estanque empotrado con peldaño.', materialsNeeded: ['Rampa ancha', 'Pila de agua', 'Escalón'] },
      8: { duration: '1h 30m', description: 'Impermeabilizar tarima, probar drenaje con agua y revisar cierres.', materialsNeeded: ['Impermeabilizante atóxico', 'Prueba de agua'] },
    },
  },
  'pig-shelter': {
    overviewNote: 'Guía conceptual para porqueriza doble de 5,00 × 3,20 m. Construcción real exige validación técnica.',
    steps: {
      1: { duration: '3h 00m', description: 'Compactar sub-base de 5,00 × 3,20 m verificando pendiente conceptual del 3% al frente.', materialsNeeded: ['Estacas y nivel', 'Base de grava'] },
      2: { title: 'Losa de hormigón y canaleta en U', duration: '8h 00m', description: 'Encofrar y verter losa de 12 cm con canaleta frontal y rejilla de desagüe.', materialsNeeded: ['Hormigón', 'Encofrado', 'Rejilla metálica'] },
      3: { duration: '10h 00m', description: 'Levantar muros de bloque a 1,05 m, rematar albardillas y anclar pilares 8×16 cm con pletinas U.', materialsNeeded: ['Bloques hormigón', 'Madera 8×16 cm', 'Anclajes U'] },
      4: { duration: '6h 00m', description: 'Enfoscado interior lavable de muretas y cierre superior trasero contra viento.', materialsNeeded: ['Mortero', 'Tablones pesados'] },
      5: { duration: '4h 00m', description: 'Fijar 5 vigas inclinadas a 10°, correas, chapas y canalón frontal.', materialsNeeded: ['Chapas cubierta', 'Correas', 'Canalón'] },
      6: { duration: '4h 00m', description: 'Instalar puertas de servicio y rejas verticales de barrotes cada 15 cm sobre el comedero.', materialsNeeded: ['Tablones 3 cm', 'Barras acero', 'Herrajes pesados'] },
      7: { duration: '3h 00m', description: 'Moldear comederos huecos en el límite de corrales y colocar tarimas secas interiores.', materialsNeeded: ['Hormigón comedero', 'Tarimas secas'] },
      8: { duration: '2h 00m', description: 'Respetar curado completo, probar desagüe en canaleta y verificar pasadores.', materialsNeeded: ['Prueba de lavado', 'Protector madera'] },
    },
  },
  'quail-aviary': {
    overviewNote: 'Secuencia modular para aviario de codornices de 2,60 × 1,40 m en 3 pisos con malla antifuga 12×12 mm.',
    steps: {
      1: { duration: '1h 00m', description: 'Preparar base firme nivelada de 2,60 × 1,40 m en grava.', materialsNeeded: ['Base nivelada', 'Escuadra'] },
      2: { title: 'Base y nivelación modular', duration: '2h 00m', description: 'Colocar 10 apoyos nivelados y montar el bastidor base para torre y pasillo.', materialsNeeded: ['Listones 4,5×4,5 cm', 'Bloques'] },
      3: { duration: '3h 00m', description: 'Erguer montantes verticales con guías horizontales exactas a 38, 80 y 122 cm.', materialsNeeded: ['Listones cepillados', 'Guías de bandeja'] },
      4: { duration: '2h 00m', description: 'Colocar tablero marino 12 mm en fondo, lateral izquierdo y tabique divisorio de recría.', materialsNeeded: ['Contrachapado 12 mm', 'Tornillos'] },
      5: { duration: '1h 30m', description: 'Instalar techo a 13° combinando chapa verde y franja translúcida sobre el pasillo.', materialsNeeded: ['Chapa + placa luz', 'Fijaciones'] },
      6: { duration: '3h 00m', description: 'Colocar malla 12×12 mm en pisos, subtechos de seguridad bajo bandejas, techo de recría y puertas.', materialsNeeded: ['Malla fina 12×12 mm', 'Bisagras pequeñas'] },
      7: { duration: '2h 00m', description: 'Introducir las 6 bandejas galvanizadas, acoplar comederos PVC frontales y línea de bebederos.', materialsNeeded: ['Bandejas chapa', 'Canales comedero', 'Tubos agua'] },
      8: { duration: '1h 30m', description: 'Probar deslizamiento de bandejas, recortar puntas de alambre y revisar cierres.', materialsNeeded: ['Alicate de precisión', 'Protector'] },
    },
  },
  'poultry-aviary-modular': {
    overviewNote: 'Guía conceptual por módulos de 2,0 m para aviario colectivo de 6,00 × 3,00 m con linternín ventilado.',
    steps: {
      1: { duration: '2h 30m', description: 'Replantear 6,00 × 3,00 m ubicando los 4 ejes de pórticos cada 2,00 m.', materialsNeeded: ['Estacas', 'Nivel láser'] },
      2: { title: 'Solera y anclajes metálicos', duration: '4h 00m', description: 'Ejecutar losa perimetral nivelada e instalar anclajes U en los 8 apoyos.', materialsNeeded: ['Hormigón', 'Anclajes U'] },
      3: { duration: '7h 00m', description: 'Levantar 4 pórticos con tornapuntas, cerchas con pendural, correas y estructura del linternín.', materialsNeeded: ['Vigas 7×12 cm', 'Pernos pasantes'] },
      4: { duration: '4h 00m', description: 'Revestir el ala cerrada (2,24 × 3,00 m) con franjas altas en malla y hastial triangular.', materialsNeeded: ['Tablas', 'Listones'] },
      5: { duration: '4h 30m', description: 'Colocar cubierta a dos aguas 20° y techo elevado del linternín central.', materialsNeeded: ['Chapas metálicas', 'Remates'] },
      6: { duration: '5h 00m', description: 'Cerrar galería, hastial derecho y extremos del linternín con malla 1"; colgar puerta de paso.', materialsNeeded: ['Malla 2,00 m', 'Kit puerta'] },
      7: { duration: '3h 00m', description: 'Montar batería de 5 nidos con patas, escalera caballete de perchas y comederos suspendidos.', materialsNeeded: ['Módulo 5 nidos', 'Caballete perchas'] },
      8: { duration: '2h 00m', description: 'Reapretar tornillería, revisar cierres del linternín y proteger madera.', materialsNeeded: ['Protector exterior', 'Cama'] },
    },
  },
  'rabbit-hutch-elevated': {
    overviewNote: 'Montaje compacto de conejera elevada de 2,20 × 1,00 m con patas alineadas bajo divisores.',
    steps: {
      1: { duration: '0h 45m', description: 'Nivelar apoyos firmes sobre el terreno para caballete de 2,20 × 1,00 m.', materialsNeeded: ['Baldosas de apoyo', 'Nivel'] },
      2: { title: 'Caballete de 65 cm reforzado', duration: '1h 15m', description: 'Ensamblar patas 6×6 cm en ejes (-1,06, -0,35, +0,35, +1,06 m) con refuerzos en H.', materialsNeeded: ['Listones 6×6 cm', 'Tornillos'] },
      3: { duration: '1h 30m', description: 'Armar bastidor de suelo a 0,65 m y marco superior inclinado (1,36 m atrás, 1,55 m frente).', materialsNeeded: ['Listones 6×6 cm', 'Tornillos'] },
      4: { duration: '1h 30m', description: 'Cerrar cámara de nido, fondo y laterales con tablero marino 15 mm y paso arqueado.', materialsNeeded: ['Contrachapado 15 mm'] },
      5: { duration: '1h 00m', description: 'Montar tapa abatible monoagua a 12° con membrana impermeable y bisagras traseras.', materialsNeeded: ['Tablero + lámina', 'Bisagras traseras'] },
      6: { duration: '1h 30m', description: 'Fijar malla 12×25 mm en suelo abierto y colgar las 3 puertas frontales entre pilares.', materialsNeeded: ['Malla soldada 12×25 mm', 'Bisagras y cerrojos'] },
      7: { duration: '1h 00m', description: 'Colocar bandeja extraíble bajo el piso de malla y comederos cerámicos interiores.', materialsNeeded: ['Bandeja galvanizada', 'Comederos'] },
      8: { duration: '1h 00m', description: 'Lijar cantos, aplicar protector atóxico y probar apertura del techo.', materialsNeeded: ['Protector atóxico', 'Lija'] },
    },
  },
  'farm-shed-utility': {
    overviewNote: 'Pasos conceptuales de referencia para galpón de 6,00 × 4,00 m (24 m²). Requiere validación técnica para obra real.',
    steps: {
      1: { duration: '4h 00m', description: 'Compactar sub-base de 6,00 × 4,00 m con lámina antihumedad.', materialsNeeded: ['Grava compactada', 'Lámina plástica'] },
      2: { title: 'Solera de hormigón', duration: '10h 00m', description: 'Verter losa nivelada de 12 cm de espesor en 6,00 × 4,00 m.', materialsNeeded: ['3,0 m³ hormigón', 'Mallazo ligero'] },
      3: { duration: '12h 00m', description: 'Anclar pilares 8×16 cm con pletinas U y montar 4 cerchas con pendural (cumbrera 3,10 m).', materialsNeeded: ['Vigas 8×16 cm', 'Anclajes acero'] },
      4: { duration: '10h 00m', description: 'Cerrar paredes y hastiales triangulares dejando puerta doble de 1,80 m y ventana lateral.', materialsNeeded: ['Tablas', 'Marco y cristal ventana'] },
      5: { duration: '6h 00m', description: 'Instalar correas, 16 chapas a dos aguas 21°, caballete y remates.', materialsNeeded: ['16 chapas cubierta', 'Cumbrera'] },
      6: { duration: '5h 00m', description: 'Construir y colgar dos hojas con refuerzo en X (1,80 × 2,06 m) y cerrojo central.', materialsNeeded: ['Tablas gruesas', 'Bisagras pesadas'] },
      7: { duration: '4h 00m', description: 'Armar banco de trabajo interior, estantería alta y tarima para sacos.', materialsNeeded: ['Tablones banco', 'Escuadras'] },
      8: { duration: '3h 00m', description: 'Proteger madera exterior, revisar sellados de ventana y techo y organizar herramientas.', materialsNeeded: ['Protector exterior', 'Lija'] },
    },
  },
}
