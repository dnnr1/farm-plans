import type { ModelKey } from '@/types/project'
import type { ModelViewProps } from './BuildingPrimitives'
import {
  FarmShedUtilityModel,
  PoultryAviaryModularModel,
  RabbitHutchElevatedModel,
} from './models/AdditionalModels'
import { ChickenCoopCompactModel } from './models/ChickenCoopCompactModel'
import { ChickenCoopFamilyModel } from './models/ChickenCoopFamilyModel'
import { DuckHouseModel } from './models/DuckHouseModel'
import { MobileChickenTractorModel } from './models/MobileChickenTractorModel'
import { PigShelterModel } from './models/PigShelterModel'
import { QuailAviaryModel } from './models/QuailAviaryModel'

interface ProjectModelRendererProps extends ModelViewProps {
  modelKey: ModelKey
}

export function ProjectModelRenderer({
  modelKey,
  interiorMode = false,
  exploded = false,
}: ProjectModelRendererProps) {
  switch (modelKey) {
    case 'chicken-coop-compact':
      return <ChickenCoopCompactModel interiorMode={interiorMode} exploded={exploded} />
    case 'chicken-coop-family':
      return <ChickenCoopFamilyModel interiorMode={interiorMode} exploded={exploded} />
    case 'mobile-chicken-tractor':
      return <MobileChickenTractorModel interiorMode={interiorMode} exploded={exploded} />
    case 'duck-house':
      return <DuckHouseModel interiorMode={interiorMode} exploded={exploded} />
    case 'pig-shelter':
      return <PigShelterModel interiorMode={interiorMode} exploded={exploded} />
    case 'quail-aviary':
      return <QuailAviaryModel interiorMode={interiorMode} exploded={exploded} />
    case 'poultry-aviary-modular':
      return <PoultryAviaryModularModel interiorMode={interiorMode} exploded={exploded} />
    case 'rabbit-hutch-elevated':
      return <RabbitHutchElevatedModel interiorMode={interiorMode} exploded={exploded} />
    case 'farm-shed-utility':
      return <FarmShedUtilityModel interiorMode={interiorMode} exploded={exploded} />
  }
}
