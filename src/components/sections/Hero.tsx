import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { useRef, type PointerEvent } from 'react'
import { orderLink } from '../../data/menu'
import { cityState, instagramHref, site } from '../../data/site'
import { UltimateScrollText } from '../motion/UltimateScrollText'

const copy =
  'Comida caseira de verdade, preparada todos os dias com ingredientes selecionados, muito amor e aquele tempero de família que você sente em cada garfada. O sabor de casa chega quentinho na sua mesa.'

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '13%'])
  const imageScale = useTransform(scrollYProgress, [0, 0.8], [1, 1.08])
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(my, { stiffness: 130, damping: 20 })
  const rotateY = useSpring(mx, { stiffness: 130, damping: 20 })

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    mx.set(((event.clientX - rect.left) / rect.width - 0.5) * 6)
    my.set(((event.clientY - rect.top) / rect.height - 0.5) * -6)
  }

  return (
    <section id="inicio" ref={sectionRef} className="hero-section">
      <div className="hero-sticky">
        <div className="hero-kicker">
          <span>Desde {site.founded}</span>
          <span>{cityState()}</span>
        </div>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Cozinha brasileira, feita de perto</p>
            <h1>
              <span>{site.wordmark.lead}</span>
              <em>{site.wordmark.accent}</em>
            </h1>
            <UltimateScrollText
              progress={scrollYProgress}
              mode="words"
              ghost
              after={
                <div className="hero-actions">
                  <a className="button button--primary" href={orderLink()} target="_blank" rel="noreferrer">
                    <span>Cardápio / Fazer pedido</span>
                    <b>↗</b>
                  </a>
                  <a
                    className="button button--ghost"
                    href={instagramHref()}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Instagram
                  </a>
                </div>
              }
            >
              {copy}
            </UltimateScrollText>
            <p className="hero-note">* {site.deliveryNote}</p>
          </div>

          <motion.div
            className="hero-portrait-wrap"
            onPointerMove={onPointerMove}
            onPointerLeave={() => {
              mx.set(0)
              my.set(0)
            }}
            style={{ rotateX, rotateY, transformPerspective: 1200 }}
            data-cursor
          >
            <motion.div
              className="hero-portrait"
              style={reduceMotion ? undefined : { y: imageY, scale: imageScale }}
            >
              <img
                src="/images/hero.webp"
                alt={`${site.shortName} sorrindo em sua cozinha, segurando uma colher de pau`}
              />
            </motion.div>
            <motion.div
              className="hero-seal"
              animate={reduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 120 120">
                <defs>
                  <path id="sealPath" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" />
                </defs>
                <text>
                  <textPath href="#sealPath">COMIDA DE VERDADE • TODO DIA • </textPath>
                </text>
              </svg>
              <span>{site.initials}</span>
            </motion.div>
          </motion.div>
        </div>

        <div className="scroll-cue" aria-hidden="true">
          <span>Role para descobrir</span>
          <i />
        </div>
      </div>
    </section>
  )
}
