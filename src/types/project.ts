export type UnitSystem = 'metric' | 'imperial'

export type AnimalType =
  | 'chicken'
  | 'poultry'
  | 'duck'
  | 'pig'
  | 'quail'
  | 'rabbit'
  | 'general'

export type CategoryId =
  | 'chicken-coops'
  | 'poultry-aviaries'
  | 'duck-houses'
  | 'pig-pens'
  | 'quail-houses'
  | 'rabbit-hutches'
  | 'farm-buildings'

export type ConstructionType = 'fixed' | 'mobile' | 'modular'

export type PrimaryMaterial = 'wood' | 'wood-metal' | 'concrete-wood' | 'steel-mesh'

export type CapacitySize = 'small' | 'medium' | 'large'

export type DifficultyLevel = 'Iniciante' | 'Intermediário' | 'Avançado'

export type ModelKey =
  | 'chicken-coop-compact'
  | 'chicken-coop-family'
  | 'mobile-chicken-tractor'
  | 'duck-house'
  | 'pig-shelter'
  | 'quail-aviary'
  | 'poultry-aviary-modular'
  | 'rabbit-hutch-elevated'
  | 'farm-shed-utility'

export interface CategoryInfo {
  id: CategoryId
  title: string
  englishTitle: string
  description: string
  animalType: AnimalType
  modelKey: ModelKey
}

export interface BlueprintZone {
  id: string
  label: string
  xRatio: number
  yRatio: number
  wRatio: number
  hRatio: number
  lengthM: number
  widthM: number
  tone: 'shelter' | 'run' | 'service' | 'water'
  description: string
}

export interface BlueprintComponentSpec {
  code: string
  name: string
  dimensionsM: string
  material: string
}

export interface ProjectDimensions {
  lengthM: number
  widthM: number
  heightM: number
  areaM2: number
  wallHeightM: number
  floorElevationM: number
  roofPitchDeg: number
  zones: BlueprintZone[]
  components: BlueprintComponentSpec[]
}

export interface MaterialItem {
  id: string
  name: string
  category: 'Estrutura' | 'Cobertura' | 'Fechamento' | 'Ferragens' | 'Base'
  quantity: number
  unit: string
  dimensions: string
  notes: string
}

export interface ProjectFileItem {
  id: string
  name: string
  format: 'PDF' | 'DXF' | 'CSV' | '3D'
  size: string
  description: string
}

export interface Project {
  id: string
  slug: string
  name: string
  subtitle: string
  description: string
  categoryId: CategoryId
  categoryLabel: string
  animalType: AnimalType
  animalLabel: string
  capacityLabel: string
  capacityCount: number
  capacitySize: CapacitySize
  constructionType: ConstructionType
  constructionLabel: string
  primaryMaterial: PrimaryMaterial
  primaryMaterialLabel: string
  difficulty: DifficultyLevel
  estimatedTime: string
  popular: boolean
  featured?: boolean
  modelKey: ModelKey
  hasInteriorView: boolean
  hasExplodedView: boolean
  dimensions: ProjectDimensions
  tools: string[]
  materials: MaterialItem[]
  highlights: string[]
  files: ProjectFileItem[]
}

export type TutorialIllustrationType =
  | 'site'
  | 'base'
  | 'frame'
  | 'walls'
  | 'roof'
  | 'doors'
  | 'interior'
  | 'finish'

export interface TutorialStep {
  stepNumber: number
  title: string
  duration: string
  description: string
  materialsNeeded: string[]
  illustrationType: TutorialIllustrationType
  checklist: string[]
  tip: string
}

export interface ProjectTutorial {
  projectId: string
  overviewNote: string
  steps: TutorialStep[]
}
