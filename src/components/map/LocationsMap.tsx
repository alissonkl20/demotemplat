import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react'
import { getMapLocations } from '../../data/locations'
import {
  clusterPins,
  countries,
  countryBounds,
  createPath,
  createProjection,
  findCountry,
  locateItems,
  projections,
  projectPoint,
  type LocatedItem,
  type ProjectionName,
} from '../../lib/geo'

const labels = {
  worldwide: 'Mundo',
  singular: 'localização',
  plural: 'localizações',
  empty: 'Nenhuma localização neste país.',
  zoomIn: 'Aproximar mapa',
  zoomOut: 'Afastar mapa',
  reset: 'Ver o mundo inteiro',
}

type View = { x: number; y: number; k: number }

const minZoom = 1
const maxZoom = 8

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function countLabel(count: number) {
  return `${count} ${count === 1 ? labels.singular : labels.plural}`
}

export function LocationsMap() {
  const items = useMemo(() => locateItems(getMapLocations()), [])
  const canvasRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ width: 800, height: 640 })
  const [projectionName, setProjectionName] = useState<ProjectionName>('equalEarth')
  const [view, setView] = useState<View>({ x: 0, y: 0, k: 1 })
  const [hoverCountry, setHoverCountry] = useState('')
  const [filterCountry, setFilterCountry] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [page, setPage] = useState(0)
  const [pageSize, setPageSize] = useState(4)
  const [announce, setAnnounce] = useState('')
  const drag = useRef<{ x: number; y: number; view: View; moved: boolean } | null>(null)

  useEffect(() => {
    const node = canvasRef.current
    if (!node) return undefined
    const observer = new ResizeObserver(([entry]) => {
      const next = entry.contentRect
      if (next.width > 0 && next.height > 0) {
        setSize({ width: next.width, height: next.height })
      }
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const media = window.matchMedia('(max-width: 760px)')
    const sync = () => setPageSize(media.matches ? 3 : 4)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const node = canvasRef.current
    if (!node) return undefined
    const onWheel = (event: WheelEvent) => {
      event.preventDefault()
      event.stopPropagation()
      const rect = node.getBoundingClientRect()
      const px = event.clientX - rect.left
      const py = event.clientY - rect.top
      const factor = event.deltaY < 0 ? 1.18 : 1 / 1.18
      setView((current) => {
        const nextK = clamp(current.k * factor, minZoom, maxZoom)
        return {
          k: nextK,
          x: px - ((px - current.x) / current.k) * nextK,
          y: py - ((py - current.y) / current.k) * nextK,
        }
      })
    }
    node.addEventListener('wheel', onWheel, { passive: false })
    return () => node.removeEventListener('wheel', onWheel)
  }, [])

  const projection = useMemo(
    () => createProjection(projectionName, size.width, size.height),
    [projectionName, size.height, size.width],
  )
  const path = useMemo(() => createPath(projection), [projection])

  const filtered = useMemo(
    () => (filterCountry ? items.filter((item) => item.countryId === filterCountry) : items),
    [filterCountry, items],
  )

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage = Math.min(page, pageCount - 1)
  const visible = filtered.slice(safePage * pageSize, safePage * pageSize + pageSize)

  const clusters = useMemo(() => {
    const points = items.flatMap((item) => {
      const point = projectPoint(projection, item.lng, item.lat)
      if (!point) return []
      return [
        {
          item,
          x: point[0] * view.k + view.x,
          y: point[1] * view.k + view.y,
        },
      ]
    })
    return clusterPins(points, 36)
  }, [items, projection, view])

  const headerTitle = filterCountry
    ? items.find((item) => item.countryId === filterCountry)?.countryLabel || labels.worldwide
    : labels.worldwide

  const setFilter = (countryId: string) => {
    setFilterCountry(countryId)
    setPage(0)
    setSelectedId(null)
    const list = countryId ? items.filter((item) => item.countryId === countryId) : items
    setAnnounce(
      `${countryId ? list[0]?.countryLabel || labels.worldwide : labels.worldwide}, ${countLabel(list.length)}`,
    )
  }

  const zoomAt = (px: number, py: number, factor: number) => {
    setView((current) => {
      const nextK = clamp(current.k * factor, minZoom, maxZoom)
      const wx = (px - current.x) / current.k
      const wy = (py - current.y) / current.k
      return { k: nextK, x: px - wx * nextK, y: py - wy * nextK }
    })
  }

  const fitCountry = (countryId: string) => {
    const feature = findCountry(countryId)
    if (!feature) return
    const [[x0, y0], [x1, y1]] = countryBounds(path, feature)
    const width = Math.max(x1 - x0, 24)
    const height = Math.max(y1 - y0, 24)
    const k = clamp(Math.min((size.width * 0.72) / width, (size.height * 0.72) / height), 1.2, maxZoom)
    setView({
      k,
      x: size.width / 2 - ((x0 + x1) / 2) * k,
      y: size.height / 2 - ((y0 + y1) / 2) * k,
    })
  }

  const resetView = () => {
    setView({ x: 0, y: 0, k: 1 })
    setFilter('')
  }

  const selectItem = (item: LocatedItem) => {
    setSelectedId(item.id)
    setFilterCountry(item.countryId)
    setPage(0)
    setAnnounce(`${item.title}. ${item.countryLabel}`)
    const point = projectPoint(projection, item.lng, item.lat)
    if (!point) return
    const k = clamp(Math.max(view.k, 3.2), minZoom, maxZoom)
    setView({
      k,
      x: size.width / 2 - point[0] * k,
      y: size.height / 2 - point[1] * k,
    })
  }

  const onPointerDown = (event: PointerEvent<SVGSVGElement>) => {
    if (event.button !== 0) return
    drag.current = { x: event.clientX, y: event.clientY, view, moved: false }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const onPointerMove = (event: PointerEvent<SVGSVGElement>) => {
    if (!drag.current) return
    const dx = event.clientX - drag.current.x
    const dy = event.clientY - drag.current.y
    if (Math.hypot(dx, dy) > 4) drag.current.moved = true
    setView({
      ...drag.current.view,
      x: drag.current.view.x + dx,
      y: drag.current.view.y + dy,
    })
  }

  return (
    <div className="locations-map">
      <div className="locations-map__canvas" ref={canvasRef} data-lenis-prevent>
        <svg
          className="locations-map__svg"
          viewBox={`0 0 ${size.width} ${size.height}`}
          role="img"
          aria-label="Mapa-múndi interativo com localizações"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={() => {
            drag.current = null
          }}
          onPointerCancel={() => {
            drag.current = null
          }}
        >
          <rect className="locations-map__sea" width={size.width} height={size.height} />
          <g transform={`translate(${view.x} ${view.y}) scale(${view.k})`}>
            {countries.features.map((feature) => {
              const code = String(feature.id ?? '').padStart(3, '0')
              const active =
                filterCountry === code ||
                items.some((item) => item.countryId === code && item.id === selectedId)
              const hovered = hoverCountry === code
              const hasPin = items.some((item) => item.countryId === code)
              const d = path(feature)
              if (!d) return null
              return (
                <path
                  key={code || d.slice(0, 24)}
                  d={d}
                  className={`locations-map__country${active ? ' is-active' : ''}${hovered ? ' is-hover' : ''}${hasPin ? ' has-pin' : ''}`}
                  onPointerEnter={() => setHoverCountry(code)}
                  onPointerLeave={() => setHoverCountry('')}
                  onClick={(event) => {
                    event.stopPropagation()
                    if (drag.current?.moved) return
                    if (filterCountry === code) {
                      resetView()
                      return
                    }
                    setFilter(code)
                    fitCountry(code)
                  }}
                />
              )
            })}
          </g>
        </svg>

        <div className="locations-map__pins">
          {clusters.map((cluster) => {
            if (cluster.type === 'group') {
              return (
                <button
                  key={cluster.id}
                  type="button"
                  className="locations-map__cluster"
                  style={{ left: cluster.x, top: cluster.y }}
                  aria-label={`${cluster.items.length} localizações agrupadas. Clique para aproximar.`}
                  onClick={() => zoomAt(cluster.x, cluster.y, 2.1)}
                >
                  {cluster.items.length}
                </button>
              )
            }

            const selected = selectedId === cluster.item.id
            return (
              <button
                key={cluster.id}
                type="button"
                className={`locations-map__pin${selected ? ' is-selected' : ''}`}
                style={{ left: cluster.x, top: cluster.y }}
                aria-label={`${cluster.item.title}, ${cluster.item.countryLabel}`}
                aria-pressed={selected}
                onClick={() => selectItem(cluster.item)}
              >
                <span className="locations-map__pulse" aria-hidden="true" />
              </button>
            )
          })}
        </div>

        <div className="locations-map__chrome">
          <div className="locations-map__projections" role="tablist" aria-label="Projeção do mapa">
            {projections.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={projectionName === item.id}
                className={projectionName === item.id ? 'is-active' : ''}
                onClick={() => {
                  setProjectionName(item.id)
                  setView({ x: 0, y: 0, k: 1 })
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="locations-map__zoom">
            <button type="button" aria-label={labels.zoomIn} onClick={() => zoomAt(size.width / 2, size.height / 2, 1.28)}>
              +
            </button>
            <button type="button" aria-label={labels.zoomOut} onClick={() => zoomAt(size.width / 2, size.height / 2, 1 / 1.28)}>
              −
            </button>
            <button type="button" aria-label={labels.reset} onClick={resetView}>
              Mundo
            </button>
          </div>
        </div>
      </div>

      <aside className="locations-map__sidebar" aria-label="Lista de localizações">
        <header className="locations-map__sidebar-head">
          <p className="eyebrow">{headerTitle}</p>
          <strong>{countLabel(filtered.length)}</strong>
        </header>

        <ul className="locations-map__list">
          {visible.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={`locations-map__card${selectedId === item.id ? ' is-selected' : ''}`}
                aria-current={selectedId === item.id ? 'true' : undefined}
                onClick={() => selectItem(item)}
              >
                {item.image ? <img src={item.image} alt="" /> : null}
                <span>
                  <strong>{item.title}</strong>
                  <em>
                    {item.place}
                    {item.countryLabel ? ` · ${item.countryLabel}` : ''}
                  </em>
                  <b>{item.description}</b>
                </span>
              </button>
            </li>
          ))}
        </ul>

        {filtered.length === 0 ? <p className="locations-map__empty">{labels.empty}</p> : null}

        {pageCount > 1 ? (
          <div className="locations-map__pager">
            <button type="button" disabled={safePage === 0} onClick={() => setPage(safePage - 1)}>
              Anterior
            </button>
            <span>
              {safePage + 1} / {pageCount}
            </span>
            <button type="button" disabled={safePage >= pageCount - 1} onClick={() => setPage(safePage + 1)}>
              Próxima
            </button>
          </div>
        ) : null}
      </aside>

      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
    </div>
  )
}
