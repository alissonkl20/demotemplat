import { site } from './site'

/** Pontos do Locations Map. Edite esta lista para marcar cozinhas, parceiros e entregas. */
export type MapLocation = {
  id: string
  title: string
  place: string
  lat: number
  lng: number
  description: string
  meta?: string
  image?: string
  country?: string
}

function coord(value: string, fallback: number) {
  if (!value) return fallback
  const next = Number(value)
  return Number.isFinite(next) ? next : fallback
}

const extras: MapLocation[] = [
  {
    id: 'campinas',
    title: 'Ponto Demo Campinas',
    place: 'Centro · 2024',
    lat: -22.9056,
    lng: -47.0608,
    description: 'Ponto de retirada demo na região metropolitana.',
    meta: '2024',
  },
  {
    id: 'rio',
    title: 'Ponto Demo Rio',
    place: 'Lapa · 2024',
    lat: -22.9129,
    lng: -43.2003,
    description: 'Unidade demo para entregas e retirada no Rio.',
    meta: '2024',
  },
  {
    id: 'lisboa',
    title: 'Ponto Demo Lisboa',
    place: 'Chiado · 2024',
    lat: 38.7108,
    lng: -9.1416,
    description: 'Parceiro demo em Portugal.',
    meta: '2024',
  },
  {
    id: 'porto',
    title: 'Ponto Demo Porto',
    place: 'Cedofeita · 2025',
    lat: 41.1496,
    lng: -8.611,
    description: 'Segundo ponto demo em Portugal — agrupa com Lisboa no zoom afastado.',
    meta: '2025',
  },
  {
    id: 'buenos-aires',
    title: 'Ponto Demo Buenos Aires',
    place: 'Palermo · 2024',
    lat: -34.5889,
    lng: -58.4306,
    description: 'Hub demo na América do Sul.',
    meta: '2024',
  },
  {
    id: 'cidade-do-mexico',
    title: 'Ponto Demo Cidade do México',
    place: 'Roma Norte · 2023',
    lat: 19.4194,
    lng: -99.1606,
    description: 'Ponto demo na América do Norte.',
    meta: '2023',
  },
]

export function getMapLocations(): MapLocation[] {
  const kitchen: MapLocation = {
    id: 'cozinha',
    title: site.name,
    place: `${site.address.neighborhood} · ${site.founded}`,
    lat: coord(site.map.lat, -23.55052),
    lng: coord(site.map.lng, -46.633308),
    description: site.description,
    meta: String(site.founded),
  }

  return [kitchen, ...extras]
}
