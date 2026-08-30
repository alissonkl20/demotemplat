import { site, whatsappHref } from './site'

export type Nutrition = {
  label: string
  value: string
}

export type Meal = {
  id: string
  number: string
  eyebrow: string
  title: string
  description: string
  price: string
  image: string
  imageAlt: string
  tone: 'cream' | 'terracotta' | 'dark'
  nutrition: Nutrition[]
}

export const meals: Meal[] = [
  {
    id: 'tradicional',
    number: '01',
    eyebrow: 'O clássico do dia a dia',
    title: 'Marmita Tradicional Completa',
    description:
      'Arroz soltinho, feijão carioca cozido na hora, bife acebolado macio e suculento, acompanhado de uma salada fresca e higienizada. O sabor de casa que transforma o almoço em pausa de verdade.',
    price: 'R$ 22,90',
    image: '/images/tradicional.webp',
    imageAlt: 'Marmita tradicional com arroz, feijão, bife acebolado e salada',
    tone: 'cream',
    nutrition: [
      { label: 'Calorias', value: '680 kcal' },
      { label: 'Proteínas', value: '42g' },
      { label: 'Carboidratos', value: '75g' },
      { label: 'Gorduras', value: '18g' },
      { label: 'Fibras', value: '6,5g' },
      { label: 'Sódio', value: '480mg' },
    ],
  },
  {
    id: 'fitness',
    number: '02',
    eyebrow: 'Leve & nutritiva',
    title: 'Marmita Fitness Equilibrada',
    description:
      'Arroz integral de grãos selecionados, feijão preto temperado de forma leve, peito de frango grelhado em tiras macias com ervas finas, brócolis cozido no vapor e cenouras em rodelas.',
    price: 'R$ 24,90',
    image: '/images/fitness.webp',
    imageAlt: 'Marmita fitness com frango, arroz integral, brócolis e cenoura',
    tone: 'terracotta',
    nutrition: [
      { label: 'Calorias', value: '450 kcal' },
      { label: 'Proteínas', value: '38g' },
      { label: 'Carboidratos', value: '48g' },
      { label: 'Gorduras', value: '8g' },
      { label: 'Fibras', value: '9,0g' },
      { label: 'Sódio', value: '320mg' },
    ],
  },
  {
    id: 'picanha',
    number: '03',
    eyebrow: 'Premium & especial',
    title: 'Marmita Executiva de Picanha',
    description:
      'Generosas fatias de picanha grelhada ao ponto com alho crocante, batatas rústicas douradas com alecrim, vagem salteada no azeite e nossa farofa artesanal especial.',
    price: 'R$ 32,90',
    image: '/images/picanha.webp',
    imageAlt: 'Marmita executiva de picanha com batatas, vagem e farofa',
    tone: 'dark',
    nutrition: [
      { label: 'Calorias', value: '820 kcal' },
      { label: 'Proteínas', value: '48g' },
      { label: 'Carboidratos', value: '62g' },
      { label: 'Gorduras', value: '28g' },
      { label: 'Fibras', value: '5,0g' },
      { label: 'Sódio', value: '550mg' },
    ],
  },
]

export const orderLink = (meal?: string) =>
  whatsappHref(
    meal
      ? `Olá, ${site.shortName}! Quero pedir a ${meal}.`
      : `Olá, ${site.shortName}! Quero conhecer o cardápio de hoje.`,
  )
