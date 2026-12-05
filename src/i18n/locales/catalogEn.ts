import type { CategoryId } from '@/types/project'

export interface ProjectTranslation {
  subtitle: string
  description: string
  categoryLabel: string
  animalLabel: string
  capacityLabel: string
  constructionLabel: string
  primaryMaterialLabel: string
  estimatedTime: string
  highlights: string[]
  tools: string[]
  zones: Record<string, { label: string; description: string }>
  components: Record<string, { name: string; material: string; dimensionsM?: string }>
  materials: Record<string, { name: string; unit: string; notes: string; dimensions?: string }>
  files: Record<string, { name: string; description: string }>
}

export interface TutorialTranslation {
  overviewNote: string
  steps: Record<
    number,
    {
      title?: string
      duration?: string
      description: string
      materialsNeeded: string[]
    }
  >
}

export const CATEGORY_EN: Record<CategoryId, { title: string; subtitle: string; description: string }> = {
  'chicken-coops': {
    title: 'Chicken Coops',
    subtitle: 'Galinheiros',
    description: 'Compact, family, and mobile structures with nest boxes, roosts, and wire-mesh run.',
  },
  'poultry-aviaries': {
    title: 'Poultry Aviaries',
    subtitle: 'Aviários',
    description: 'Spacious ventilated modular wings for flock housing with service aisles.',
  },
  'duck-houses': {
    title: 'Duck Houses',
    subtitle: 'Abrigos para patos',
    description: 'Ground-level slatted drainage deck, gentle ramp, and enhanced moisture protection.',
  },
  'pig-pens': {
    title: 'Pig Shelters',
    subtitle: 'Chiqueiros',
    description: 'Heavy-duty concrete base stalls, boundary feeding trough, and conceptual drainage.',
  },
  'quail-houses': {
    title: 'Quail Aviaries',
    subtitle: 'Abrigos para codornas',
    description: 'Multi-tier modular compartments with 12×12 mm fine mesh and external feed rail.',
  },
  'rabbit-hutches': {
    title: 'Rabbit Hutches',
    subtitle: 'Coelheiras',
    description: 'Elevated ventilated modules with dark nesting chamber and front access doors.',
  },
  'farm-buildings': {
    title: 'Farm Buildings',
    subtitle: 'Galpões rurais',
    description: 'Multi-purpose sheds for tool storage, feed sacks, and utility workbenches.',
  },
}

export const DIFFICULTY_EN: Record<string, string> = {
  Iniciante: 'Beginner',
  Intermediário: 'Intermediate',
  Avançado: 'Advanced',
}

export const MATERIAL_CAT_EN: Record<string, string> = {
  Estrutura: 'Framing',
  Cobertura: 'Roofing',
  Fechamento: 'Enclosure',
  Ferragens: 'Hardware',
  Base: 'Foundation',
}

export const COMMON_STEP_TEMPLATE_EN: Record<
  number,
  { title: string; checklist: string[]; tip: string; extraMaterials?: string[] }
> = {
  1: {
    title: 'Site preparation',
    checklist: [
      'Check solar orientation and prevailing cold wind direction',
      'Verify squareness by measuring both perimeter diagonals',
      'Compact soil under all post footing pads',
    ],
    tip: 'Facing the solid wall against cold prevailing winds helps keep the bedding dry.',
    extraMaterials: ['Wooden stakes', 'Layout string', 'Crushed gravel or coarse sand'],
  },
  2: {
    title: 'Foundation and base assembly',
    checklist: [
      'Level every support footing before fastening frame beams',
      'Ensure ground moisture clearance or drainage slope',
      'Double-check final outside base dimensions',
    ],
    tip: 'Use a spirit level along both axes before tightening structural bolts.',
  },
  3: {
    title: 'Structural framing',
    checklist: [
      'Plumb vertical posts using temporary diagonal braces',
      'Fasten upper top plates and mid horizontal rails',
      'Install sloped rafters or roof trusses squarely',
    ],
    tip: 'Pre-drilling timber ends prevents splitting near structural screws.',
  },
  4: {
    title: 'Wall cladding installation',
    checklist: [
      'Preserve top screened ventilation bands as specified',
      'Align siding panels leaving door and nest cutouts clear',
      'Seal bottom sills against direct cold drafts',
    ],
    tip: 'Always clad from bottom to top while keeping the first course level.',
  },
  5: {
    title: 'Roofing installation',
    checklist: [
      'Respect side and longitudinal sheet overlap',
      'Verify eave overhangs shield exterior walls from rain',
      'Fasten with self-drilling screws and EPDM sealing washers',
    ],
    tip: 'Generous eaves reduce splashback on siding and extend timber lifespan.',
  },
  6: {
    title: 'Doors and wire mesh installation',
    checklist: [
      'Pull hardware cloth taut before stapling or battening',
      'Test doors swing freely without scraping floors or sills',
      'Mount secure latches at convenient daily height',
    ],
    tip: 'Fold sharp mesh edges outward or cover seams with wood batten strips.',
  },
  7: {
    title: 'Interior components setup',
    checklist: [
      'Mount removable nests/trays for easy periodic cleaning',
      'Check ergonomic roost, trough, or tray clearances',
      'Verify stability of cleated ramps and internal dividers',
    ],
    tip: 'Slide-in rails and cleated brackets simplify deep cleanouts.',
  },
  8: {
    title: 'Finishing and safety check',
    checklist: [
      'Trim all exposed wire burrs, nails, or sharp screw tips',
      'Apply non-toxic wood sealer and let dry completely',
      'Inspect latches, containment seals, and drainage before housing animals',
    ],
    tip: 'Keep a build note of field adjustments for future maintenance.',
    extraMaterials: ['Non-toxic exterior wood sealer', 'Medium-grit sandpaper', 'Dry initial bedding'],
  },
}

export const PROJECTS_EN: Record<string, ProjectTranslation> = {
  'chicken-coop-compact': {
    subtitle: 'Elevated compact chicken coop for up to 10 hens',
    description:
      'Functional treated-timber compact coop with elevated sleeping quarters, gable roof, two external egg boxes, rounded roosts, fenced run, and enclosed shaded under-coop bay.',
    categoryLabel: 'Chicken Coops',
    animalLabel: 'Chickens',
    capacityLabel: 'Up to 10 hens',
    constructionLabel: 'Fixed structure',
    primaryMaterialLabel: 'Treated wood',
    estimatedTime: '14–18 hours',
    highlights: [
      'External egg collection lid without entering the coop',
      '45 cm floor elevation prevents dampness and protects from rodents',
      'Gable roof with eaves sheds rain cleanly away from walls',
      'Wide maintenance door for easy bedding replacement',
    ],
    tools: [
      'Circular saw or handsaw',
      'Cordless drill & bits',
      'Tape measure, square & spirit level',
      'Wire cutters',
      'Hammer & heavy-duty staple gun',
      'Brush or roller for wood sealer',
    ],
    zones: {
      shelter: {
        label: 'Elevated Shelter',
        description: 'Enclosed roosting cabin 45 cm above grade with 2 roosts and cleated ramp access.',
      },
      run: {
        label: 'Fenced Wire Run',
        description: 'Galvanized mesh yard with predator-proof under-coop bay and front access gate.',
      },
    },
    components: {
      A1: { name: 'Shelter base & posts', material: '7×7 cm treated timber' },
      A2: { name: 'Double external nest box', material: '15 mm marine plywood' },
      A3: { name: 'Dual rounded interior roosts', material: 'Rounded hardwood dowel' },
      A4: { name: 'Screened run enclosure', material: '5×5 cm battens + wire mesh' },
    },
    materials: {
      m1: { name: 'Treated structural posts', unit: 'pcs', notes: 'Main corner posts and base frame' },
      m2: { name: 'Framing studs & rails', unit: 'pcs', notes: 'Run framing and under-coop skirt rails' },
      m3: { name: 'Tongue-and-groove wall boards', unit: 'boards', notes: 'Shelter exterior and back cladding' },
      m4: { name: 'Marine plywood sheets', unit: 'sheets', notes: 'Shelter deck floor, divider & nest boxes' },
      m5: { name: 'Corrugated lightweight roof panels', unit: 'sheets', notes: '28° gable roof over sleeping shelter' },
      m6: { name: 'Galvanized hexagonal wire mesh', unit: 'linear m', dimensions: 'height 1.50 m (1" mesh)', notes: 'Run perimeter, roof top & under-coop skirting' },
      m7: { name: 'Screws, strap hinges & latches', unit: 'kit', dimensions: 'galvanized hardware set', notes: 'Framing, 3 doors & nest box lid' },
    },
    files: {
      f1: { name: 'Technical Sheet — General Dimensions', description: 'Conceptual scaled floor plan, front and side elevations.' },
      f2: { name: 'Materials & Cut List', description: 'Exportable spreadsheet with estimated timber, roofing and hardware quantities.' },
      f3: { name: '3D Dimensional Spec', description: 'Conceptual geometry reference with main axes and dimensions.' },
    },
  },
  'chicken-coop-family': {
    subtitle: 'Spacious family coop for up to 20 hens',
    description:
      'Expanded family coop with generous walk-in sheltered cabin, 4 removable nests, 3-tier roost ladder, human service door, enclosed under-coop bay, and rain-shielded run.',
    categoryLabel: 'Chicken Coops',
    animalLabel: 'Chickens',
    capacityLabel: 'Up to 20 hens',
    constructionLabel: 'Fixed structure',
    primaryMaterialLabel: 'Wood and metal',
    estimatedTime: '24–30 hours',
    highlights: [
      'Walk-in front clearance for easy standing maintenance',
      'Four removable modular nest boxes for fast sanitization',
      'Extended continuous metal roof shields feeding area from rain',
      'Cross-ventilation strip under eaves protected with hardware cloth',
    ],
    tools: [
      'Circular saw & jigsaw',
      'Impact driver',
      'Laser level or water level',
      'Large framing square',
      'Wire cutters & rivet gun',
      'Orbital sander',
    ],
    zones: {
      shelter: {
        label: 'Covered Cabin',
        description: 'Closed sleeping cabin with 4 removable nests, 3-tier roost ladder and service door.',
      },
      run: {
        label: 'Covered & Open Run',
        description: 'Welded-mesh enclosure partially shaded by continuous metal roof.',
      },
    },
    components: {
      B1: { name: 'Main timber portal frame', material: '7×10 cm timber' },
      B2: { name: '4-compartment removable nests', material: '15 mm plywood' },
      B3: { name: '3-tier roost ladder', material: '5×4 cm hardwood rails' },
      B4: { name: 'Human maintenance door', material: 'Wood frame + mesh vent' },
    },
    materials: {
      m1: { name: 'Dressed timber beams', unit: 'pcs', notes: 'Main posts and roof girders' },
      m2: { name: 'Intermediate rafters', unit: 'pcs', notes: 'Roof rafters and purlins' },
      m3: { name: 'Exterior wall siding boards', unit: 'boards', notes: 'Sleeping cabin walls' },
      m4: { name: 'Painted trapezoidal metal roof sheets', unit: 'sheets', notes: '12° rain protection over cabin and dry run' },
      m5: { name: '16-gauge galvanized welded mesh', unit: 'linear m', dimensions: 'height 1.80 m (2.5 cm mesh)', notes: 'Run enclosure, under-coop skirting & bulkhead' },
      m6: { name: '15 mm marine plywood', unit: 'sheets', notes: 'Cabin deck and removable nest module' },
      m7: { name: 'Hardware & security latch kit', unit: 'set', dimensions: 'screws, brackets & bolts', notes: 'Timber framing and sheet fasteners' },
    },
    files: {
      f1: { name: 'Technical Sheet — Family Coop', description: 'Floor plans, orthographic elevations and nest module details.' },
      f2: { name: 'Materials Spreadsheet', description: 'Detailed conceptual member lengths and counts.' },
      f3: { name: 'DXF Geometry Reference', description: 'Main framing layout and beam axes.' },
    },
  },
  'mobile-chicken-tractor': {
    subtitle: 'Wheeled mobile coop for rotational pasture grazing',
    description:
      'Lightweight mobile tractor designed for daily moves across pasture. Pairs an elevated rear shelter with dual nests, full wire containment (including under-shelter skirt), pneumatic wheels, and front handles.',
    categoryLabel: 'Chicken Coops',
    animalLabel: 'Chickens',
    capacityLabel: 'Up to 12 hens',
    constructionLabel: 'Mobile structure',
    primaryMaterialLabel: 'Light wood & metal',
    estimatedTime: '10–14 hours',
    highlights: [
      'Easy single-person relocation using wheel lever geometry',
      'Supports daily rotational grazing and natural soil fertilization',
      'Low-profile frame resists wind with low curb weight',
      'Full wire containment eliminates gaps beneath skids and shelter',
    ],
    tools: [
      'Jigsaw or circular saw',
      'Drill / driver',
      'Wrench for wheel axle bolts',
      'Heavy-duty mesh stapler',
      'Tape measure & square',
    ],
    zones: {
      shelter: {
        label: 'Rear Shelter',
        description: 'Enclosed elevated rear module with double nest box and roosts.',
      },
      run: {
        label: 'Mobile Grazing Run',
        description: 'Open-bottom pasture frame enclosed on all sides and top with mesh.',
      },
    },
    components: {
      C1: { name: 'Perimeter skid sled chassis', material: 'Treated 5×10 cm pine' },
      C2: { name: 'Wheel & axle assembly', material: 'Steel axle + solid/pneumatic tires' },
      C3: { name: 'Lightweight sloped roof', material: 'Corrugated aluminum/zinc sheet' },
      C4: { name: 'Front traction pull handles', material: 'Treated wood + crossbar grip' },
    },
    materials: {
      m1: { name: 'Skid runner boards', unit: 'pcs', notes: 'Beveled ground-sliding skids' },
      m2: { name: 'Lightweight framing battens', unit: 'pcs', notes: 'Run studs and top rails' },
      m3: { name: '10 mm thin marine plywood', unit: 'sheets', notes: 'Rear shelter cladding & nest dividers' },
      m4: { name: 'Corrugated zinc/aluminum roof sheets', unit: 'sheets', notes: 'Lightweight 9° weather roof' },
      m5: { name: 'Wheels + 3/4" steel axle', unit: 'sets', dimensions: 'Ø 40 cm + 3/4" bar', notes: 'Rear wheel brackets & pivot mounts' },
      m6: { name: 'Galvanized hexagonal mesh', unit: 'linear m', dimensions: 'height 1.00 m (1" mesh)', notes: 'Grazing run sides, top & under-shelter skirt' },
    },
    files: {
      f1: { name: 'Dimensional Guide — Mobile Tractor', description: 'Lightweight skid assembly and wheel mounting scheme.' },
      f2: { name: 'Lightweight Materials List', description: 'Quantities optimized to minimize total weight.' },
      f3: { name: 'DXF Axes & Cuts', description: 'Conceptual skid and frame geometry.' },
    },
  },
  'duck-house': {
    subtitle: 'Ground-level waterproof duck shelter with washable floor',
    description:
      'Engineered specifically for waterfowl ergonomics: low slatted drainage floor, ground containment skirting, high screened eave vents, wide non-slip ramp, covered gravel pen, and recessed bathing basin.',
    categoryLabel: 'Duck Houses',
    animalLabel: 'Ducks',
    capacityLabel: 'Up to 12 ducks',
    constructionLabel: 'Fixed structure',
    primaryMaterialLabel: 'Waterproofed wood',
    estimatedTime: '14–16 hours',
    highlights: [
      'Wide low entry ramp suited to duck anatomy',
      'Modular slatted duckboard sections lift out for hose washdown',
      'Continuous high screened vents reduce condensation',
      'Covered wire-mesh pen encloses bathing area safely from predators',
    ],
    tools: [
      'Circular saw',
      'Drill with countersink bit',
      'Spirit level & square',
      'Shovel & hand tamper for gravel',
      'Wire staple gun',
    ],
    zones: {
      shelter: {
        label: 'Ventilated Closed Shelter',
        description: 'Low cabin with removable slatted deck and floor-level nesting corners.',
      },
      run: {
        label: 'Gravel Drainage Yard',
        description: 'Gravel pad framed with wire mesh sides and top protection.',
      },
      water: {
        label: 'Water Bathing Zone',
        description: 'Recessed heavy-duty water basin with traction step and drainage pad.',
      },
    },
    components: {
      D1: { name: 'Removable slatted deck', material: 'Treated hardwood slats' },
      D2: { name: 'Wide low-slope cleated ramp', material: 'Deck board + anti-slip cleats' },
      D3: { name: 'Wide-overhang rain roof', material: 'Terracotta corrugated sheet' },
      D4: { name: 'Built-in water basin', material: 'Molded HDPE / light masonry' },
    },
    materials: {
      m1: { name: 'Moisture-resistant floor sleepers', unit: 'pcs', notes: 'Deck joists on concrete blocks' },
      m2: { name: 'Treated framing studs', unit: 'pcs', notes: 'Shelter walls & covered pen frame' },
      m3: { name: 'Slatted floor & wall boards', unit: 'boards', notes: '8 mm drainage gaps on shelter floor' },
      m4: { name: 'Drip-edge roof sheets', unit: 'sheets', notes: '14° pitch with 30 cm eaves' },
      m5: { name: 'PVC-coated or galvanized mesh', unit: 'linear m', dimensions: 'height 1.20 m', notes: 'Pen sides, top & high eave vents' },
      m6: { name: 'Crushed gravel #1 & geotextile', unit: 'm³', dimensions: '10 cm layer', notes: 'Drainage around water basin' },
    },
    files: {
      f1: { name: 'Technical Sheet — Duck House', description: 'Dimensioned views and washable slatted floor layout.' },
      f2: { name: 'Materials List', description: 'Timber, gravel and hardware estimate.' },
      f3: { name: 'DXF Schematic Drawing', description: 'Floor plan layout including water sector.' },
    },
  },
  'pig-shelter': {
    subtitle: 'Heavy concrete & timber dual-bay pig shelter for up to 6 pigs',
    description:
      'Heavy-duty conceptual dual-bay pen with concrete block walls, poured concrete slab sloped to a front U-drainage channel, boundary linear troughs with steel feeding grilles, caretaker doors, and timber-framed metal roof.',
    categoryLabel: 'Pig Shelters',
    animalLabel: 'Swine',
    capacityLabel: 'Up to 6 pigs',
    constructionLabel: 'Masonry & timber',
    primaryMaterialLabel: 'Concrete & wood',
    estimatedTime: '36–48 hours',
    highlights: [
      'Twin independent bays simplify herd management and sorting',
      'Concrete block walls with coping caps resist heavy rooting',
      'Boundary troughs + steel feeding bars allow external feeding cleanly',
      '3% conceptual floor slope channels washwater into front gutter',
    ],
    tools: [
      'Concrete mixer or mortar tub',
      'Trowel, float & plumb bob',
      'Circular saw for roof beams',
      'Laser or water level',
      'Hammer drill & wrenches',
    ],
    zones: {
      shelter: {
        label: 'Bay 1 — Resting Area',
        description: 'Sheltered dry resting stall with masonry windbreak wall and bedding deck.',
      },
      shelter2: {
        label: 'Bay 2 — Resting Area',
        description: 'Second independent bay for batch or weight separation.',
      },
      service: {
        label: 'Feeding Corridor & Drain',
        description: 'Boundary trough, vertical steel feed grille, access gates & drainage channel.',
      },
    },
    components: {
      P1: { name: 'Sloped concrete slab & gutter', material: 'Troweled concrete' },
      P2: { name: 'Masonry bay partition walls', material: 'Concrete blocks + coping cap' },
      P3: { name: 'Heavy mono-pitch roof', material: '8×16 cm beams + metal roof' },
      P4: { name: 'Boundary linear feed trough', material: 'Poured concrete + steel bars' },
    },
    materials: {
      m1: { name: 'Ready-mix or site concrete', unit: 'm³', notes: 'Slab with 3% conceptual drainage fall to gutter' },
      m2: { name: 'Structural concrete blocks', unit: 'units', notes: 'Perimeter and center bay walls to 1.05 m' },
      m3: { name: 'Heavy timber posts & rafters', unit: 'pcs', notes: 'Post anchors and 10° roof framing' },
      m4: { name: 'Heavy planks for bay gates', unit: 'boards', notes: 'Caretaker access gates with heavy hinges' },
      m5: { name: 'Corrugated metal or fiber-cement sheets', unit: 'sheets', notes: 'Full shade & rain roof with front gutter' },
      m6: { name: 'Anchor brackets & heavy hinges', unit: 'kit', dimensions: '1/2" anchors & 5 mm steel straps', notes: 'Post base anchors and gate hardware' },
    },
    files: {
      f1: { name: 'Conceptual Sheet — Twin Pig Pen', description: 'Floor plans, sections & drainage direction.' },
      f2: { name: 'Concrete & Timber Estimate', description: 'Editable table for preliminary planning.' },
      f3: { name: 'DXF Technical Sketch', description: 'Bay layout and boundary trough geometry.' },
    },
  },
  'quail-aviary': {
    subtitle: 'Modular 3-tier quail aviary for up to 60 birds',
    description:
      'Vertical modular rack engineered for small spaces with 12×12 mm fine predator/escape-proof welded mesh, slide-out galvanized trays with safety sub-ceilings, side nursery bay, external feeders, and skylight roof.',
    categoryLabel: 'Quail Aviaries',
    animalLabel: 'Quail',
    capacityLabel: 'Up to 60 quail',
    constructionLabel: 'Modular structure',
    primaryMaterialLabel: 'Wood & fine mesh',
    estimatedTime: '16–20 hours',
    highlights: [
      'Fine 12×12 mm welded mesh seals against escapes and predators',
      'Safety sub-ceilings lock compartments even when trays slide out',
      'Three modular levels triple capacity on a 3.64 m² footprint',
      'External linear feeders refill cleanly without opening doors',
    ],
    tools: [
      'Miter saw or fine handsaw',
      'Cordless drill & flush wire cutters',
      'Tape measure, square & bar clamps',
      'Aviation tin snips',
      'Mesh staple gun',
    ],
    zones: {
      shelter: {
        label: '3-Tier Cage Rack',
        description: 'Six modular wire compartments across 3 vertical levels with slide-out trays.',
      },
      service: {
        label: 'Feeding Service Aisle',
        description: 'Translucent roofed front walkway for refilling linear troughs & tray pull-out.',
      },
      run: {
        label: 'Lateral Nursery Bay',
        description: 'Dedicated two-level side compartment enclosed in fine mesh with top guard.',
      },
    },
    components: {
      Q1: { name: 'Modular timber portal rack', material: 'Dressed 5×5 cm pine' },
      Q2: { name: 'Compartments (3 tiers)', material: '12×12 mm fine mesh + guides' },
      Q3: { name: 'Slide-out droppings trays', material: 'Folded galvanized steel' },
      Q4: { name: 'External linear feed troughs', material: 'PVC or galvanized gutter' },
    },
    materials: {
      m1: { name: 'Kiln-dried dressed framing', unit: 'pcs', notes: 'Vertical rack posts & tray guide rails' },
      m2: { name: 'Fine welded wire mesh (12×12 mm)', unit: 'linear m', dimensions: 'height 1.00 m', notes: 'Cage fronts, floors, sub-ceilings & nursery' },
      m3: { name: '26-gauge galvanized steel trays', unit: 'pcs', notes: 'Removable droppings trays under each bay' },
      m4: { name: 'Opaque metal + translucent roof sheets', unit: 'sheets', notes: '13° sloped roof with overlapped daylight aisle strip' },
      m5: { name: '12 mm marine plywood', unit: 'sheets', notes: 'Windbreak rear, left side & center divider' },
      m6: { name: 'Feed troughs, nipple line & latches', unit: 'sets', dimensions: '90 cm each', notes: 'External front feeders and door catches' },
    },
    files: {
      f1: { name: 'Modular Sheet — Quail Aviary', description: '3-tier section, tray clearances & feeder mounts.' },
      f2: { name: 'Cut & Fine-Mesh Schedule', description: 'Exact component lengths and sheet counts.' },
      f3: { name: 'DXF Front Elevation', description: 'Conceptual front & side cross-sections.' },
    },
  },
  'poultry-aviary-modular': {
    subtitle: 'Spacious ventilated modular aviary for 35 assorted poultry',
    description:
      'High-clearance walk-in modular structure featuring 2.0 m portal bays, king-post trusses, raised wire-screened ridge monitor (lanternim) for passive airflow, sheltered 5-nest wing, and screened gallery yard.',
    categoryLabel: 'Poultry Aviaries',
    animalLabel: 'Assorted poultry',
    capacityLabel: 'Up to 35 birds',
    constructionLabel: 'Modular structure',
    primaryMaterialLabel: 'Wood & metal',
    estimatedTime: '32–40 hours',
    highlights: [
      'Modular 2.0 m bay spacing allows easy future length expansion',
      'Wire-sealed ridge monitor promotes natural thermal airflow',
      '2.0 m eave wall clearance makes walk-in care effortless',
    ],
    tools: [
      'Circular saw',
      'Drill & impact driver',
      'Stepladder & laser level',
      'Wire cutters & framing square',
    ],
    zones: {
      shelter: {
        label: 'Nest & Roost Wing',
        description: 'Wind-shielded timber wing housing 5-nest battery and freestanding roost ladder.',
      },
      run: {
        label: 'Walk-In Screened Gallery',
        description: 'High-bay wire-mesh yard with hanging feeders and full-height service door.',
      },
    },
    components: {
      V1: { name: 'Modular portal trusses @ 2.0 m', material: 'Double 7×12 cm timber' },
      V2: { name: 'Screened ridge lanternim vent', material: 'Wood frame + fine mesh' },
      V3: { name: '5-nest battery & roost trestle', material: 'Dressed lumber' },
    },
    materials: {
      m1: { name: 'Treated eucalyptus/pine columns', unit: 'pcs', notes: '4 structural portal bents' },
      m2: { name: 'Corrugated metal roof panels', unit: 'sheets', notes: '20° gable slopes with raised ridge vent' },
      m3: { name: '1" galvanized wire mesh', unit: 'linear m', dimensions: 'height 2.00 m', notes: 'Gallery enclosure, gable & lanternim screens' },
      m4: { name: 'Exterior timber shelter boards', unit: 'boards', notes: 'U-shaped windbreak shelter walls' },
    },
    files: {
      f1: { name: 'Technical Sheet — Modular Aviary', description: '2.0 m portal truss layout & ridge vent details.' },
      f2: { name: 'Materials Schedule', description: 'Preliminary per-bay bill of materials.' },
    },
  },
  'rabbit-hutch-elevated': {
    subtitle: 'Double elevated rabbit hutch with private nest box',
    description:
      'Ergonomic hutch elevated 65 cm off the ground on H-braced legs aligned with internal compartment dividers, featuring a dark nest chamber, two welded-wire compartments with pull-out drop tray, and hinged weather roof.',
    categoryLabel: 'Rabbit Hutches',
    animalLabel: 'Rabbits',
    capacityLabel: 'Up to 8 rabbits',
    constructionLabel: 'Modular structure',
    primaryMaterialLabel: 'Treated wood',
    estimatedTime: '8–12 hours',
    highlights: [
      '65 cm ergonomic stand eliminates stooping during feeding & care',
      'Dark enclosed nesting chamber separated by pass-through partition',
      'Lift-up hinged waterproof roof allows top access cleanout',
    ],
    tools: [
      'Handsaw or jigsaw',
      'Cordless screwdriver',
      'Tape measure & square',
      'Stapler & wire cutters',
    ],
    zones: {
      shelter: {
        label: 'Enclosed Nest Chamber',
        description: 'Draft-free dark nesting compartment with solid door and arch pass-through.',
      },
      run: {
        label: 'Twin Wire-Mesh Bays',
        description: 'Self-cleaning wire-floor bays with independent doors & under-tray.',
      },
    },
    components: {
      R1: { name: 'H-braced elevated stand', material: '6×6 cm dressed posts' },
      R2: { name: '3-bay compartment module', material: 'Plywood + welded wire mesh' },
      R3: { name: 'Hinged mono-slope roof lid', material: 'Plywood + waterproof membrane' },
    },
    materials: {
      m1: { name: 'Dressed timber legs & rails', unit: 'pcs', notes: 'Posts aligned directly beneath dividers' },
      m2: { name: '15 mm marine plywood', unit: 'sheets', notes: 'Nest box walls, back cladding & roof deck' },
      m3: { name: 'Galvanized 12×25 mm welded mesh', unit: 'linear m', dimensions: 'height 0.80 m', notes: 'Bay floor and hinged front cage doors' },
      m4: { name: 'Asphalt roofing or waterproof membrane', unit: 'm²', notes: '12° mono-slope weather cover' },
    },
    files: {
      f1: { name: 'Technical Sheet — Double Hutch', description: 'Elevations and plywood sheet cutting diagram.' },
      f2: { name: 'Materials List', description: 'Conceptual component list.' },
    },
  },
  'farm-shed-utility': {
    subtitle: 'Multi-purpose 24 m² utility shed for tools and feed',
    description:
      'Compact rural utility building with concrete slab, heavy timber portal posts anchored with steel brackets, king-post trusses, X-braced 1.80 m double barn doors, glazed ventilation window, and interior workbench.',
    categoryLabel: 'Farm Buildings',
    animalLabel: 'General farm use',
    capacityLabel: '24.0 m² floor',
    constructionLabel: 'Fixed structure',
    primaryMaterialLabel: 'Concrete & wood',
    estimatedTime: '48–60 hours',
    highlights: [
      '1.80 m wide double barn doors fit wheelbarrows and mowers',
      '3.10 m ridge clearance provides natural airflow and storage volume',
      'Built-in timber workbench, shelving, and feed pallet storage',
    ],
    tools: [
      'Concrete mixer & laser level',
      'Circular saw & reciprocating saw',
      'High-torque impact driver',
      'Extension ladder & plumb bob',
    ],
    zones: {
      service: {
        label: 'Workbench & Storage Zone',
        description: 'Rear wall workbench, upper tool shelf, and pallet storage.',
      },
      shelter: {
        label: 'Clear Access Bay',
        description: 'Open circulation bay served by 1.80 m double barn doors.',
      },
    },
    components: {
      G1: { name: 'Concrete slab-on-grade', dimensionsM: '6.00 × 4.00 × 0.12 m', material: 'Light reinforced concrete' },
      G2: { name: 'King-post roof trusses', dimensionsM: '4.00 m span × h = 3.10 m', material: '8×16 cm beams' },
      G3: { name: 'X-braced double barn doors', material: 'Framed timber boards' },
    },
    materials: {
      m1: { name: 'Slab-on-grade concrete', unit: 'm³', notes: 'Level moisture-resistant concrete base' },
      m2: { name: 'Solid timber columns & trusses', unit: 'pcs', notes: 'Perimeter posts and 21° gable trusses' },
      m3: { name: 'Exterior vertical cladding boards', unit: 'boards', notes: 'Perimeter siding with glazed window opening' },
      m4: { name: 'Insulated or fiber-cement roof panels', unit: 'sheets', notes: '21° gable roof with ridge cap & fascia' },
    },
    files: {
      f1: { name: 'Conceptual Sheet — 24 m² Shed', description: 'Floor plans, elevations & conceptual truss spacing.' },
      f2: { name: 'Preliminary Materials List', description: 'Conceptual supply estimate spreadsheet.' },
    },
  },
}

export const TUTORIALS_EN: Record<string, TutorialTranslation> = {
  'chicken-coop-compact': {
    overviewNote: 'Illustrative 8-step assembly sequence for the 3.00 × 1.80 m compact coop. Conceptual dimensions must be verified against local lumber.',
    steps: {
      1: {
        description: 'Stake out the 3.00 × 1.80 m perimeter checking diagonals for squareness. Clear turf and grade slightly outward for rainwater runoff.',
        duration: '1h 30m',
        materialsNeeded: ['Wooden stakes', 'Layout string', 'Coarse gravel or sand'],
      },
      2: {
        title: 'Elevated base & under-coop skirting',
        duration: '2h 00m',
        description: 'Build the 1.20 × 1.80 m cabin floor frame at 0.45 m elevation on level blocks, fix 15 mm plywood deck, and install treated bottom ground sills.',
        materialsNeeded: ['7×7 cm treated posts', '15 mm marine plywood', 'Level concrete footing pads'],
      },
      3: {
        duration: '2h 30m',
        description: 'Raise corner posts up to 1.58 m eaves and 2.10 m ridge, erect the 1.80 × 1.80 × 1.50 m run frame, and fasten king-post roof trusses and purlins.',
        materialsNeeded: ['7×7 cm posts', '5×5 cm battens', 'Structural wood screws'],
      },
      4: {
        duration: '2h 00m',
        description: 'Clad cabin walls with tongue-and-groove boards leaving a framed 0.72 × 0.38 m left cutout for nest boxes, front pop-hole, and screened eave vents.',
        materialsNeeded: ['15 cm siding boards', '15 mm divider plywood'],
      },
      5: {
        duration: '1h 30m',
        description: 'Install the 6 corrugated roof sheets at 28° gable pitch with 18 cm eaves, metal ridge cap flashing, and fascia trim.',
        materialsNeeded: ['Corrugated panels 95×200 cm', 'Ridge flashing', 'Sealing washer screws'],
      },
      6: {
        duration: '2h 00m',
        description: 'Enclose the run perimeter, roof top, AND under-coop shade bay with 1" mesh stapled into wood frames so no gap remains. Hang framed doors.',
        materialsNeeded: ['1" hexagonal wire mesh', 'Strap hinges & latches', 'Heavy staples'],
      },
      7: {
        duration: '1h 30m',
        description: 'Mount the double external nest box with hinged lid, bracket the two rounded roosts inside, fit the cleated ramp, and hang feeder/drinker.',
        materialsNeeded: ['External 2-nest box', 'Rounded dowel roosts', 'Cleated ramp'],
      },
      8: {
        duration: '1h 30m',
        description: 'Sand sharp wood edges, coat exterior timber with non-toxic sealer, and inspect every door seal and mesh staple before introducing hens.',
        materialsNeeded: ['Non-toxic wood sealer', 'Medium sandpaper', 'Clean bedding'],
      },
    },
  },
  'chicken-coop-family': {
    overviewNote: 'Conceptual assembly sequence for the 4.50 × 2.40 m (10.80 m²) family coop with continuous metal roof and enclosed under-coop shade yard.',
    steps: {
      1: { duration: '2h 00m', description: 'Stake out the 4.50 × 2.40 m layout checking squareness and compact footing spots.', materialsNeeded: ['Wooden stakes', 'String line', 'Gravel'] },
      2: { title: 'Cabin base & under-coop sills', duration: '3h 30m', description: 'Set 10 concrete footing pads across 4.50 m and assemble the 0.40 m elevated cabin deck on 7×10 cm beams.', materialsNeeded: ['7×10 cm beams', '15 mm marine plywood', 'Concrete footings'] },
      3: { duration: '4h 30m', description: 'Erect vertical posts (1.76 m rear to 2.24 m front) linking cabin and run under continuous 12° rafters and purlins.', materialsNeeded: ['7×10 cm columns', '5×7 cm rafters', 'Metal brackets'] },
      4: { duration: '4h 00m', description: 'Clad the 2.00 × 2.40 m cabin preserving screened upper eave vent bands and the pop-hole divider.', materialsNeeded: ['Cladding boards', 'Trim battens'] },
      5: { duration: '3h 00m', description: 'Fasten painted trapezoidal steel sheets at 12° across cabin and Bay 1 feeding zone.', materialsNeeded: ['Metal roof sheets', 'Self-drilling screws'] },
      6: { duration: '4h 00m', description: 'Hang the 0.80 × 1.72 m human door, frame welded mesh along run sides/top, close the under-coop skirt, and screen the transition bulkhead.', materialsNeeded: ['16-ga welded mesh', 'Heavy hinges', 'Latch bolts'] },
      7: { duration: '3h 00m', description: 'Slide in the 4-nest removable module, bolt the 3-tier roost ladder onto floor stringers, mount cleated ramp & suspended feeder/drinker.', materialsNeeded: ['4-nest module', 'Roost ladder', 'Cleated ramp'] },
      8: { duration: '2h 00m', description: 'Inspect roof screws, test removable nests, seal exterior timber and verify predator-proof latches.', materialsNeeded: ['Wood sealer', 'Sandpaper', 'Dry litter'] },
    },
  },
  'mobile-chicken-tractor': {
    overviewNote: 'Illustrative sequence for the 3.20 × 1.50 m lightweight mobile chicken tractor with zero-gap ground skids.',
    steps: {
      1: { duration: '1h 00m', description: 'Check flat pasture assembly pad and prepare skid runner layout (3.20 × 1.50 m).', materialsNeeded: ['Level turf area', 'Square & tape'] },
      2: { title: 'Sled chassis & pull handles', duration: '1h 30m', description: 'Join beveled 3.20 m ground skids with crossbars, corner gussets, and angled front traction handles.', materialsNeeded: ['Treated pine skids', 'Corner gussets', 'Galvanized bolts'] },
      3: { duration: '2h 00m', description: 'Build lightweight 3.5×5 cm frame raising rear shelter (1.20 × 1.50 m) to 1.35 m and front grazing run to 0.95 m.', materialsNeeded: ['3.5×5 cm battens', 'Corner braces'] },
      4: { duration: '1h 30m', description: 'Clad rear shelter in 10 mm marine plywood keeping floor elevated at 0.42 m with pop-hole divider.', materialsNeeded: ['10 mm plywood', 'Finish trim'] },
      5: { duration: '1h 00m', description: 'Mount light zinc/aluminum roof at 9° pitch over rear shelter with framing rafters.', materialsNeeded: ['Corrugated light sheets', 'Sealing washers'] },
      6: { duration: '2h 00m', description: 'Wrap the 2.00 × 1.50 m run and under-shelter cavity completely in 1" mesh; mount rear cleanout door & Ø 40 cm wheels on steel brackets.', materialsNeeded: ['1" hexagonal mesh', '2 wheels + 3/4" axle', 'Hinges'] },
      7: { duration: '1h 30m', description: 'Seat two hardwood roosts into side cleats, insert twin rear nest box, hang cleated ramp, feeder & drinker from center rail.', materialsNeeded: ['Dowel roosts', 'Nest dividers', 'Suspension wire'] },
      8: { duration: '1h 00m', description: 'Test lifting front handles onto rear wheels, trim mesh ends, and seal exterior plywood.', materialsNeeded: ['Wood sealer', 'Sandpaper', 'Bedding'] },
    },
  },
  'duck-house': {
    overviewNote: 'Conceptual build sequence for the 3.40 × 2.00 m waterproof duck shelter and enclosed splash yard.',
    steps: {
      1: { duration: '1h 30m', description: 'Excavate 10 cm pad across 3.40 × 2.00 m, lay geotextile & compact #1 crushed gravel for rapid drainage.', materialsNeeded: ['Stakes & string', 'Geotextile + #1 gravel'] },
      2: { title: 'Gravel pad & 12 cm slatted deck', duration: '2h 30m', description: 'Set concrete blocks, sleep joists, removable slatted deck panels (8 mm gaps), and ground-level perimeter containment skirting.', materialsNeeded: ['Timber sleepers', 'Treated slats', 'Containment baseboard'] },
      3: { duration: '2h 00m', description: 'Erect shelter frame (1.00 m rear to 1.48 m front) and 1.15 m enclosed outdoor yard posts.', materialsNeeded: ['5×5 cm treated posts', 'Stainless/galvanized screws'] },
      4: { duration: '2h 00m', description: 'Install moisture-resistant timber walls leaving 15 cm continuous screened eave vents under both front and rear roofs.', materialsNeeded: ['Waterproofed siding', 'Eave vent mesh'] },
      5: { duration: '1h 30m', description: 'Fasten 6 corrugated sheets at 14° with 30 cm rain overhangs on all edges and fascia trim.', materialsNeeded: ['Terracotta roof sheets', 'EPDM fasteners'] },
      6: { duration: '2h 00m', description: 'Fit front cleanout door, side/top wire-mesh pen frames, and hinged front gate so ducks remain safe from predators.', materialsNeeded: ['Welded wire mesh', 'Hinges & latches'] },
      7: { duration: '1h 30m', description: 'Place wide cleated ramp (0.65 × 0.55 m), low ground-level nesting partitions, and recessed water bathing basin with step.', materialsNeeded: ['Cleated duck ramp', 'Molded water basin', 'Entry step'] },
      8: { duration: '1h 30m', description: 'Coat floor slats with non-toxic sealer, hose-test gravel drainage and inspect every door catch.', materialsNeeded: ['Non-toxic waterproofing', 'Hose test'] },
    },
  },
  'pig-shelter': {
    overviewNote: 'Illustrative sequence for the 5.00 × 3.20 m masonry and timber pig shelter. Actual structural construction requires licensed engineering review.',
    steps: {
      1: { duration: '3h 00m', description: 'Grade & compact sub-base for 5.00 × 3.20 m slab, verifying 3% conceptual drainage slope toward front.', materialsNeeded: ['Stakes & laser level', 'Compacted gravel base'] },
      2: { title: 'Sloped concrete slab & U-gutter', duration: '8h 00m', description: 'Form and pour 12 cm concrete slab with recessed front U-drainage channel and corner grate outlet.', materialsNeeded: ['Concrete mix', 'Form boards', 'Steel drain grate'] },
      3: { duration: '10h 00m', description: 'Lay 1.05 m concrete block walls forming twin stalls, pour coping caps, and bolt timber columns in steel U-anchors.', materialsNeeded: ['Concrete blocks', '8×16 cm timbers', 'Steel U-anchors'] },
      4: { duration: '6h 00m', description: 'Trowel smooth interior masonry for washdown sanitation and fit upper rear windbreak boards.', materialsNeeded: ['Rendering mortar', 'Heavy timber boards'] },
      5: { duration: '4h 00m', description: 'Mount 5 sloped 10° rafters, purlins, metal roof sheets, and front rain gutter draining cleanly.', materialsNeeded: ['Roof sheets', 'Timber purlins', 'Front rain gutter'] },
      6: { duration: '4h 00m', description: 'Hang heavy plank caretaker gates between bays and install vertical 15 cm steel feed grille bars over boundary troughs.', materialsNeeded: ['3 cm gate planks', 'Steel grille rods', 'Heavy hinges'] },
      7: { duration: '3h 00m', description: 'Cast hollow concrete boundary troughs along stall fronts and place dry wooden bedding pallets inside stalls.', materialsNeeded: ['Concrete troughs', 'Bedding pallets'] },
      8: { duration: '2h 00m', description: 'Allow concrete full cure, flush-test drainage gutter, and check every gate latch under load.', materialsNeeded: ['Water hose test', 'Sealer on wood gates'] },
    },
  },
  'quail-aviary': {
    overviewNote: 'Modular assembly guide for the 2.60 × 1.40 m 3-tier quail aviary with 12×12 mm escape-proof mesh.',
    steps: {
      1: { duration: '1h 00m', description: 'Verify flat gravel pad for 2.60 × 1.40 m footprint.', materialsNeeded: ['Level gravel pad', 'Square'] },
      2: { title: 'Rack base & level footings', duration: '2h 00m', description: 'Place 10 moisture-proof footings and square the base timber rails for the 3-tier rack & corridor.', materialsNeeded: ['4.5×4.5 cm framing', 'Concrete blocks'] },
      3: { duration: '3h 00m', description: 'Erect vertical portal columns with tray runner rails spaced cleanly at 38, 80, and 122 cm.', materialsNeeded: ['Dressed framing', 'Tray guide runners'] },
      4: { duration: '2h 00m', description: 'Fasten 12 mm marine plywood rear windbreak, left wall, and central partition isolating the side nursery bay.', materialsNeeded: ['12 mm marine plywood', 'Wood screws'] },
      5: { duration: '1h 30m', description: 'Mount 13° sloped roof using green metal over cages and overlapped translucent daylight panel over the service aisle.', materialsNeeded: ['Metal & translucent sheets', 'Roofing screws'] },
      6: { duration: '3h 00m', description: 'Install 12×12 mm mesh cage floors, safety sub-ceilings under every tray, nursery top mesh, and individual front access doors.', materialsNeeded: ['12×12 mm fine mesh', 'Small hinges & catches'] },
      7: { duration: '2h 00m', description: 'Slide in the 6 galvanized trays, hook external PVC linear feeders on fronts, and run water nipple lines.', materialsNeeded: ['Galvanized trays', 'Linear feeders', 'Water nipple line'] },
      8: { duration: '1h 30m', description: 'Confirm smooth tray sliding, clip every sharp wire tail flush, and test all 7 compartment catches.', materialsNeeded: ['Fine wire cutters', 'Sealer'] },
    },
  },
  'poultry-aviary-modular': {
    overviewNote: 'Conceptual 2.0 m modular build sequence for the 6.00 × 3.00 m poultry aviary with screened lanternim monitor.',
    steps: {
      1: { duration: '2h 30m', description: 'Lay out the 6.00 × 3.00 m pad locating 4 portal stations spaced every 2.00 m.', materialsNeeded: ['Stakes & string', 'Laser level'] },
      2: { title: 'Concrete perimeter pad & anchors', duration: '4h 00m', description: 'Pour concrete slab & perimeter curb, setting steel U-brackets for 8 portal posts.', materialsNeeded: ['Concrete slab', 'Steel U-anchors'] },
      3: { duration: '7h 00m', description: 'Erect 4 timber portals with knee braces, king-post trusses, purlins, and monitor framing.', materialsNeeded: ['7×12 cm columns & trusses', 'Through-bolts'] },
      4: { duration: '4h 00m', description: 'Sheathe left wing (2.24 × 3.00 m) in timber boards with upper wire vent strips and wooden gable.', materialsNeeded: ['Siding boards', 'Trim battens'] },
      5: { duration: '4h 30m', description: 'Fasten 20° metal slopes leaving central vent slot covered by raised mesh-sealed terracotta lanternim hood.', materialsNeeded: ['Metal roof sheets', 'Lanternim flashing'] },
      6: { duration: '5h 00m', description: 'Enclose gallery bays, right gable triangle, lanternim sides & ends in 1" mesh; hang full walk-in door.', materialsNeeded: ['2.00 m galvanized mesh', 'Hinges & bolt latch'] },
      7: { duration: '3h 00m', description: 'Assemble 5-nest floor-supported battery, freestanding 3-tier roost ladder, and suspend feeders/drinkers.', materialsNeeded: ['5-nest box unit', 'Trestle roost ladder'] },
      8: { duration: '2h 00m', description: 'Tighten structural hardware, inspect mesh closures around monitor ends, and coat exterior wood.', materialsNeeded: ['Exterior sealer', 'Clean bedding'] },
    },
  },
  'rabbit-hutch-elevated': {
    overviewNote: 'Compact assembly steps for the 2.20 × 1.00 m double elevated hutch with H-braced legs aligned to dividers.',
    steps: {
      1: { duration: '0h 45m', description: 'Level four patio paver spots for the 2.20 × 1.00 m stand.', materialsNeeded: ['Paver blocks', 'Spirit level'] },
      2: { title: 'H-braced 65 cm stand', duration: '1h 15m', description: 'Join 6×6 cm posts at divider stations (-1.06, -0.35, +0.35, +1.06 m) with lower H-stretchers at 22 cm.', materialsNeeded: ['6×6 cm timber', 'Structural screws'] },
      3: { duration: '1h 30m', description: 'Frame cage floor perimeter at 0.65 m and sloped rafters (1.36 m back to 1.55 m front).', materialsNeeded: ['6×6 cm rails', 'Wood screws'] },
      4: { duration: '1h 30m', description: 'Clad nest box floor, back, sides and dark chamber partition with cut pass-through arch.', materialsNeeded: ['15 mm marine plywood'] },
      5: { duration: '1h 00m', description: 'Mount waterproof hinged mono-slope lid at 12° using rear strap hinges.', materialsNeeded: ['Plywood + membrane', 'Rear strap hinges'] },
      6: { duration: '1h 30m', description: 'Fasten self-cleaning 12×25 mm wire floor over open bays and mount 3 aligned hinged front doors.', materialsNeeded: ['12×25 mm welded mesh', 'Hinges & latches'] },
      7: { duration: '1h 00m', description: 'Slide galvanized drop pan beneath wire floor and mount feed bowls & drinker brackets.', materialsNeeded: ['Galvanized drop pan', 'Ceramic bowls'] },
      8: { duration: '1h 00m', description: 'Sand rough edges, seal exterior plywood, and verify smooth roof hinge opening.', materialsNeeded: ['Non-toxic sealer', 'Sandpaper'] },
    },
  },
  'farm-shed-utility': {
    overviewNote: 'Conceptual reference build steps for the 6.00 × 4.00 m (24 m²) utility shed. Local structural engineering validation required before real construction.',
    steps: {
      1: { duration: '4h 00m', description: 'Grade & compact 6.00 × 4.00 m gravel base and vapor barrier.', materialsNeeded: ['Gravel base', 'Plastic vapor barrier'] },
      2: { title: 'Concrete slab-on-grade', duration: '10h 00m', description: 'Pour 12 cm thick level concrete pad across 6.00 × 4.00 m.', materialsNeeded: ['3.0 m³ concrete', 'Formwork & wire mesh'] },
      3: { duration: '12h 00m', description: 'Anchor 8×16 cm columns in steel U-brackets and raise 4 king-post roof trusses (3.10 m peak).', materialsNeeded: ['8×16 cm timber beams', 'Steel post anchors'] },
      4: { duration: '10h 00m', description: 'Clad perimeter walls and triangular gable ends framing 1.80 m front doors and left side multi-pane window.', materialsNeeded: ['Cladding boards', 'Window frame & glass'] },
      5: { duration: '6h 00m', description: 'Install purlins, 21° terracotta gable panels, ridge cap flashing, and rake fascia.', materialsNeeded: ['16 roof panels', 'Ridge cap & trim'] },
      6: { duration: '5h 00m', description: 'Build and hang twin X-braced 0.90 × 2.06 m barn doors with heavy hinges and center bolt.', materialsNeeded: ['Heavy door planks', 'Strap hinges & latch'] },
      7: { duration: '4h 00m', description: 'Build heavy 2.55 m interior workbench, wall shelving, and feed pallet platform.', materialsNeeded: ['Workbench planks', 'Shelf brackets'] },
      8: { duration: '3h 00m', description: 'Seal all exterior wood siding, inspect window & roof seals, and organize storage bins.', materialsNeeded: ['Exterior wood stain', 'Sandpaper'] },
    },
  },
}
