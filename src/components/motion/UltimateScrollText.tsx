import {
  motion,
  type MotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react'
import type { ReactNode } from 'react'

type RevealMode = 'words' | 'letters' | 'lines'

type UltimateScrollTextProps = {
  children: string
  progress: MotionValue<number>
  mode?: RevealMode
  className?: string
  ghost?: boolean
  start?: number
  end?: number
  after?: ReactNode
}

type UnitProps = {
  value: string
  index: number
  count: number
  progress: MotionValue<number>
  start: number
  end: number
  isLetter: boolean
  reduceMotion: boolean | null
}

function RevealUnit({
  value,
  index,
  count,
  progress,
  start,
  end,
  isLetter,
  reduceMotion,
}: UnitProps) {
  const unitStart = start + (index / count) * (end - start)
  const unitEnd = Math.min(unitStart + (end - start) / Math.max(count * 0.52, 1), end)
  const opacity = useTransform(progress, [unitStart, unitEnd], [0.12, 1])
  const y = useTransform(progress, [unitStart, unitEnd], ['0.24em', '0em'])
  const blur = useTransform(progress, [unitStart, unitEnd], ['blur(5px)', 'blur(0px)'])

  return (
    <motion.span
      aria-hidden="true"
      className={isLetter ? 'reveal-letter' : 'reveal-unit'}
      style={
        reduceMotion
          ? undefined
          : {
              opacity,
              y,
              filter: blur,
            }
      }
    >
      {value}
      {!isLetter && '\u00A0'}
    </motion.span>
  )
}

export function UltimateScrollText({
  children,
  progress,
  mode = 'words',
  className = '',
  ghost = true,
  start = 0.15,
  end = 0.7,
  after,
}: UltimateScrollTextProps) {
  const reduceMotion = useReducedMotion()
  const values =
    mode === 'letters'
      ? Array.from(children)
      : mode === 'lines'
        ? children.split('\n')
        : children.trim().split(/\s+/)
  const ctaOpacity = useTransform(progress, [0.72, 0.84], [0, 1])
  const ctaY = useTransform(progress, [0.72, 0.84], [28, 0])

  return (
    <div className={`scroll-copy ${className}`}>
      <span className="sr-only">{children}</span>
      {ghost && (
        <span aria-hidden="true" className="scroll-copy__ghost">
          {children}
        </span>
      )}
      <span aria-hidden="true" className="scroll-copy__live">
        {values.map((value, index) => (
          <RevealUnit
            key={`${value}-${index}`}
            value={value}
            index={index}
            count={values.length}
            progress={progress}
            start={start}
            end={end}
            isLetter={mode === 'letters'}
            reduceMotion={reduceMotion}
          />
        ))}
      </span>
      {after && (
        <motion.div
          className="scroll-copy__after"
          style={reduceMotion ? undefined : { opacity: ctaOpacity, y: ctaY }}
        >
          {after}
        </motion.div>
      )}
    </div>
  )
}
