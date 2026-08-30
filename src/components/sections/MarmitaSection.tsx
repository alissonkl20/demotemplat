import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { orderLink, type Meal } from '../../data/menu'
import { ScrollMorphSection } from '../motion/ScrollMorphSection'

const fills = {
  cream: '#f8f3ec',
  terracotta: '#b94f30',
  dark: '#2c1810',
}

export function MarmitaSection({ meal, index }: { meal: Meal; index: number }) {
  const contentRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: contentRef,
    offset: ['start end', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['-7%', '7%'])
  const textY = useTransform(scrollYProgress, [0, 1], [50, -30])
  const isReverse = index % 2 === 1

  return (
    <ScrollMorphSection
      id={index === 0 ? 'marmitas' : meal.id}
      fillColor={fills[meal.tone]}
      className={`meal-section meal-section--${meal.tone}`}
      curveDepth={index === 1 ? 132 : 104}
      topEdgeType={isReverse ? 'curveToStraight' : 'straightToCurve'}
      bottomEdgeType={isReverse ? 'straightToCurve' : 'curveToStraight'}
    >
      <div ref={contentRef} className={`meal-shell ${isReverse ? 'is-reverse' : ''}`}>
        <motion.div
          className="meal-media"
          initial={reduceMotion ? false : { clipPath: 'inset(15% 12% 15% 12% round 45%)' }}
          whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 0%)' }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.img
            src={meal.image}
            alt={meal.imageAlt}
            style={reduceMotion ? undefined : { y: imageY, scale: 1.13 }}
          />
          <span className="meal-media__index">{meal.number}</span>
        </motion.div>

        <motion.div className="meal-content" style={reduceMotion ? undefined : { y: textY }}>
          <div className="meal-meta">
            <span>{meal.eyebrow}</span>
            <span>Feita hoje</span>
          </div>
          <h2>{meal.title}</h2>
          <p className="meal-description">{meal.description}</p>

          <div className="meal-order">
            <strong>{meal.price}</strong>
            <a
              href={orderLink(meal.title)}
              target="_blank"
              rel="noreferrer"
              className="button button--order"
            >
              Pedir agora <b>↗</b>
            </a>
          </div>
        </motion.div>

        <div className="nutrition-strip" aria-label={`Informações nutricionais da ${meal.title}`}>
          {meal.nutrition.map((item, itemIndex) => (
            <motion.div
              className="nutrition-pill"
              key={item.label}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: itemIndex * 0.06, duration: 0.6 }}
            >
              <span>{String(itemIndex + 1).padStart(2, '0')}</span>
              <small>{item.label}</small>
              <strong>{item.value}</strong>
            </motion.div>
          ))}
        </div>
      </div>
    </ScrollMorphSection>
  )
}
