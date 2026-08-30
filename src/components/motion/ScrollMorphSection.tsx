import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react'
import { useRef, type ReactNode } from 'react'

type EdgeType = 'straightToCurve' | 'curveToStraight'

type ScrollMorphSectionProps = {
  id?: string
  className?: string
  fillColor: string
  curveDepth?: number
  topEdge?: boolean
  bottomEdge?: boolean
  topEdgeType?: EdgeType
  bottomEdgeType?: EdgeType
  stiffness?: number
  damping?: number
  mass?: number
  children: ReactNode
}

export function ScrollMorphSection({
  id,
  className = '',
  fillColor,
  curveDepth = 96,
  topEdge = true,
  bottomEdge = true,
  topEdgeType = 'straightToCurve',
  bottomEdgeType = 'curveToStraight',
  stiffness = 105,
  damping = 12,
  mass = 0.8,
  children,
}: ScrollMorphSectionProps) {
  const ref = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollY, scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const velocity = useVelocity(scrollY)
  // Low damping on purpose: the edge overshoots and settles like liquid.
  const smoothVelocity = useSpring(velocity, { stiffness, damping, mass })
  const velocityCurve = useTransform(
    smoothVelocity,
    [-1600, 0, 1600],
    [-curveDepth, 0, curveDepth],
  )
  const progressCurve = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0, curveDepth * 0.5, 0],
  )
  // Asymmetric cubic: left/right control points move in opposite directions
  // under velocity, so fast scrolling tilts the edge into an "S" wave.
  const topPath = useTransform(
    [velocityCurve, progressCurve],
    ([speed, progress]: number[]) => {
      const direction = topEdgeType === 'straightToCurve' ? 1 : -1
      const left = reduceMotion ? 0 : (speed * 1.3 + progress) * direction
      const right = reduceMotion ? 0 : (speed * -0.7 + progress * 0.85) * direction
      return `M0,120 C260,${120 + left} 740,${120 + right} 1000,120 L1000,222 L0,222 Z`
    },
  )
  const bottomPath = useTransform(
    [velocityCurve, progressCurve],
    ([speed, progress]: number[]) => {
      const direction = bottomEdgeType === 'straightToCurve' ? 1 : -1
      const left = reduceMotion ? 0 : (speed * 1.3 + progress) * direction
      const right = reduceMotion ? 0 : (speed * -0.7 + progress * 0.85) * direction
      return `M0,-2 L1000,-2 L1000,100 C740,${100 + right} 260,${100 + left} 0,100 Z`
    },
  )

  return (
    <section
      ref={ref}
      id={id}
      className={`morph-section ${className}`}
      style={{ backgroundColor: fillColor }}
    >
      {topEdge && (
        <svg
          className="morph-edge morph-edge--top"
          viewBox="0 0 1000 220"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <motion.path d={topPath} fill={fillColor} />
        </svg>
      )}
      {children}
      {bottomEdge && (
        <svg
          className="morph-edge morph-edge--bottom"
          viewBox="0 0 1000 220"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <motion.path d={bottomPath} fill={fillColor} />
        </svg>
      )}
    </section>
  )
}
