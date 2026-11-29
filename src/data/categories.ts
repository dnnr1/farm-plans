import type { CategoryInfo } from '@/types/project'

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'chicken-coops',
    title: 'Galinheiros',
    englishTitle: 'Chicken Coops',
    description: 'Estruturas compactas, familiares e móveis com ninhos, poleiros e piquete telado.',
    animalType: 'chicken',
  },
  {
    id: 'poultry-aviaries',
    title: 'Aviários',
    englishTitle: 'Poultry Aviaries',
    description: 'Módulos amplos e ventilados para criação coletiva com corredores de manejo.',
    animalType: 'poultry',
  },
  {
    id: 'duck-houses',
    title: 'Abrigos para patos',
    englishTitle: 'Duck Houses',
    description: 'Piso drenante ao nível do solo, rampa suave e proteção reforçada contra umidade.',
    animalType: 'duck',
  },
  {
    id: 'pig-pens',
    title: 'Chiqueiros',
    englishTitle: 'Pig Pens',
    description: 'Baias robustas com base em concreto, setor de alimentação e drenagem conceitual.',
    animalType: 'pig',
  },
  {
    id: 'quail-houses',
    title: 'Abrigos para codornas',
    englishTitle: 'Quail Houses',
    description: 'Compartimentos modulares em níveis com tela fina e corredor de arraçoamento.',
    animalType: 'quail',
  },
  {
    id: 'rabbit-hutches',
    title: 'Coelheiras',
    englishTitle: 'Rabbit Hutches',
    description: 'Módulos elevados ventilados com ninho reservado e portas frontais de fácil acesso.',
    animalType: 'rabbit',
  },
  {
    id: 'farm-buildings',
    title: 'Galpões rurais',
    englishTitle: 'Farm Buildings',
    description: 'Estruturas multiuso para armazenagem de ferramentas, insumos e bancada de apoio.',
    animalType: 'general',
  },
]
