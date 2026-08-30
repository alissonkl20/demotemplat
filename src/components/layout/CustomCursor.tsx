import { motion, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'

export function CustomCursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const followerX = useSpring(x, { stiffness: 520, damping: 44, mass: 0.35 })
  const followerY = useSpring(y, { stiffness: 520, damping: 44, mass: 0.35 })
  const [interactive, setInteractive] = useState(false)

  useEffect(() => {
    const move = (event: PointerEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
      setInteractive(Boolean((event.target as HTMLElement).closest('a, button, [data-cursor]')))
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  return (
    <div className="cursor-layer" aria-hidden="true">
      <motion.span className="cursor-dot" style={{ x, y }} />
      <motion.span
        className="cursor-ring"
        animate={{ scale: interactive ? 1.75 : 1 }}
        style={{ x: followerX, y: followerY }}
      />
    </div>
  )
}
