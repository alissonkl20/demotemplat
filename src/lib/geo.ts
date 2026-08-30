import {
  geoContains,
  geoEqualEarth,
  geoMercator,
  geoNaturalEarth1,
  geoPath,
  type GeoPermissibleObjects,
  type GeoProjection,
} from 'd3-geo'
import type { Feature, FeatureCollection, Geometry } from 'geojson'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import { countryCode, countryName } from '../data/countryNames'
import worldAtlas from '../data/countries-110m.json'
import type { MapLocation } from '../data/locations'

export type ProjectionName = 'mercator' | 'equalEarth' | 'naturalEarth'

export type CountryFeature = Feature<Geometry, { name?: string }> & { id?: string | number }

export type LocatedItem = MapLocation & {
  countryId: string
  countryLabel: string
}

export type MapCluster =
  | { type: 'pin'; id: string; x: number; y: number; item: LocatedItem }
  | { type: 'group'; id: string; x: number; y: number; items: LocatedItem[] }

const topology = worldAtlas as unknown as Topology<{
  countries: GeometryCollection
  land: GeometryCollection
}>

export const countries = feature(topology, topology.objects.countries) as FeatureCollection<
  Geometry,
  { name?: string }
>

export const projections: { id: ProjectionName; label: string }[] = [
  { id: 'equalEarth', label: 'Equal Earth' },
  { id: 'naturalEarth', label: 'Natural Earth' },
  { id: 'mercator', label: 'Mercator' },
]

export function createProjection(name: ProjectionName, width: number, height: number) {
  const pad = 28
  const projection =
    name === 'mercator' ? geoMercator() : name === 'naturalEarth' ? geoNaturalEarth1() : geoEqualEarth()

  return projection.fitExtent(
    [
      [pad, pad],
      [width - pad, height - pad],
    ],
    { type: 'Sphere' },
  )
}

export function createPath(projection: GeoProjection) {
  return geoPath(projection)
}

export function detectCountryId(lng: number, lat: number) {
  for (const next of countries.features) {
    if (geoContains(next as GeoPermissibleObjects, [lng, lat])) {
      return countryCode(next.id)
    }
  }
  return ''
}

export function locateItems(items: MapLocation[]): LocatedItem[] {
  return items.map((item) => {
    const numericOverride = Boolean(item.country && !Number.isNaN(Number(item.country)))
    const countryId = numericOverride ? countryCode(item.country) : detectCountryId(item.lng, item.lat)
    return {
      ...item,
      countryId,
      countryLabel:
        item.country && !numericOverride ? item.country : countryName(countryId),
    }
  })
}

export function projectPoint(projection: GeoProjection, lng: number, lat: number) {
  return projection([lng, lat])
}

export function clusterPins(
  points: { item: LocatedItem; x: number; y: number }[],
  radius: number,
): MapCluster[] {
  const unused = [...points]
  const clusters: MapCluster[] = []

  while (unused.length) {
    const first = unused.shift()
    if (!first) break
    const nearby = [first]
    for (let index = unused.length - 1; index >= 0; index -= 1) {
      const candidate = unused[index]
      if (Math.hypot(candidate.x - first.x, candidate.y - first.y) <= radius) {
        nearby.push(candidate)
        unused.splice(index, 1)
      }
    }

    if (nearby.length === 1) {
      clusters.push({ type: 'pin', id: first.item.id, x: first.x, y: first.y, item: first.item })
      continue
    }

    clusters.push({
      type: 'group',
      id: nearby
        .map((point) => point.item.id)
        .sort()
        .join('-'),
      x: nearby.reduce((sum, point) => sum + point.x, 0) / nearby.length,
      y: nearby.reduce((sum, point) => sum + point.y, 0) / nearby.length,
      items: nearby.map((point) => point.item),
    })
  }

  return clusters
}

export function countryBounds(path: ReturnType<typeof geoPath>, feature: CountryFeature) {
  return path.bounds(feature)
}

export function findCountry(countryId: string) {
  return countries.features.find((next) => countryCode(next.id) === countryId) as CountryFeature | undefined
}
