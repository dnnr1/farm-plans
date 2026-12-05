import ghibliChickens from '@/assets/illustrations/ghibli-chickens.jpg'
import ghibliDucks from '@/assets/illustrations/ghibli-ducks.jpg'
import ghibliPigs from '@/assets/illustrations/ghibli-pigs.jpg'
import ghibliRabbitsQuails from '@/assets/illustrations/ghibli-rabbits-quails.jpg'
import type { AnimalType } from '@/types/project'

export const PASTORAL_IMAGES = {
  chickens: ghibliChickens,
  ducks: ghibliDucks,
  pigs: ghibliPigs,
  rabbitsQuails: ghibliRabbitsQuails,
} as const

export function getAnimalIllustration(animalType: AnimalType): {
  src: string
  objectPosition: string
} {
  switch (animalType) {
    case 'duck':
      return { src: ghibliDucks, objectPosition: 'center 62%' }
    case 'pig':
      return { src: ghibliPigs, objectPosition: '58% 65%' }
    case 'rabbit':
      return { src: ghibliRabbitsQuails, objectPosition: '28% 68%' }
    case 'quail':
      return { src: ghibliRabbitsQuails, objectPosition: '74% 72%' }
    case 'general':
      return { src: ghibliChickens, objectPosition: '84% 44%' }
    case 'poultry':
      return { src: ghibliChickens, objectPosition: '56% 68%' }
    case 'chicken':
    default:
      return { src: ghibliChickens, objectPosition: '42% 72%' }
  }
}

export interface PastoralShowcaseItem {
  id: string
  src: string
  link: string
  titleKey: string
  captionKey: string
}

export const PASTORAL_SHOWCASE: PastoralShowcaseItem[] = [
  {
    id: 'chickens',
    src: ghibliChickens,
    link: '/catalog?category=chicken-coops',
    titleKey: 'home.pastoral.chickensTitle',
    captionKey: 'home.pastoral.chickensCaption',
  },
  {
    id: 'pigs',
    src: ghibliPigs,
    link: '/catalog?category=pig-pens',
    titleKey: 'home.pastoral.pigsTitle',
    captionKey: 'home.pastoral.pigsCaption',
  },
  {
    id: 'ducks',
    src: ghibliDucks,
    link: '/catalog?category=duck-houses',
    titleKey: 'home.pastoral.ducksTitle',
    captionKey: 'home.pastoral.ducksCaption',
  },
  {
    id: 'rabbits-quails',
    src: ghibliRabbitsQuails,
    link: '/catalog?category=rabbit-hutches',
    titleKey: 'home.pastoral.smallAnimalsTitle',
    captionKey: 'home.pastoral.smallAnimalsCaption',
  },
]
