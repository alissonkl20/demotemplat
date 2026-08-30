import Lenis from 'lenis'

export function initSmoothScroll() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduceMotion) return null

  return new Lenis({
    autoRaf: true,
    anchors: { offset: 0, duration: 1.4 },
    duration: 1.15,
    smoothWheel: true,
    wheelMultiplier: 0.92,
  })
}
