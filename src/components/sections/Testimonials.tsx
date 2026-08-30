import { site } from '../../data/site'
import { testimonials } from '../../data/testimonials'
import { TripleRowCarousel } from '../motion/TripleRowCarousel'

export function Testimonials() {
  return (
    <section id="depoimentos" className="testimonials-section">
      <div className="section-heading">
        <p className="eyebrow">A mesa fica maior quando a gente compartilha</p>
        <h2>
          Quem prova,
          <br />
          <em>volta pra contar.</em>
        </h2>
        <span className="section-heading__count">
          {site.rating.score} · {site.rating.count} avaliações
        </span>
      </div>
      <TripleRowCarousel items={testimonials} />
    </section>
  )
}
