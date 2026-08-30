import type { CSSProperties } from 'react'
import type { Testimonial } from '../../data/testimonials'

type TripleRowCarouselProps = {
  items: Testimonial[]
}

function Stars() {
  return (
    <span className="testimonial-stars" aria-label="5 de 5 estrelas">
      ★★★★★
    </span>
  )
}

function CarouselRow({
  items,
  reverse,
  duration,
  row,
}: {
  items: Testimonial[]
  reverse: boolean
  duration: number
  row: number
}) {
  const doubled = [...items, ...items]

  return (
    <div className={`testimonial-row testimonial-row--${row}`}>
      <div
        className={`testimonial-track ${reverse ? 'is-reverse' : ''}`}
        style={{ '--marquee-duration': `${duration}s` } as CSSProperties}
      >
        {doubled.map((item, index) => (
          <article
            key={`${item.name}-${index}`}
            className="testimonial-pill"
            aria-hidden={index >= items.length}
          >
            <header>
              <strong>{item.name}</strong>
              <Stars />
            </header>
            <p>“{item.quote}”</p>
          </article>
        ))}
      </div>
    </div>
  )
}

export function TripleRowCarousel({ items }: TripleRowCarouselProps) {
  const rows = [
    items,
    [...items.slice(3), ...items.slice(0, 3)],
    [...items.slice(6), ...items.slice(0, 6)],
  ]

  return (
    <div className="testimonial-marquee">
      {rows.map((row, index) => (
        <CarouselRow
          key={index}
          items={row}
          row={index + 1}
          reverse={index === 1}
          duration={48 + index * 8}
        />
      ))}
    </div>
  )
}
