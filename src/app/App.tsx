import { useEffect } from 'react'
import { CustomCursor } from '../components/layout/CustomCursor'
import { Footer } from '../components/layout/Footer'
import { GrainOverlay } from '../components/layout/GrainOverlay'
import { Navbar } from '../components/layout/Navbar'
import { Hero } from '../components/sections/Hero'
import { Location } from '../components/sections/Location'
import { MarmitaSection } from '../components/sections/MarmitaSection'
import { Testimonials } from '../components/sections/Testimonials'
import { meals } from '../data/menu'
import { site } from '../data/site'
import { initSmoothScroll } from '../lib/lenis'

export default function App() {
  useEffect(() => {
    const lenis = initSmoothScroll()
    const hash = window.location.hash
    const hashTimer = hash
      ? window.setTimeout(() => {
          const target = document.querySelector(hash)
          if (target) {
            if (lenis) lenis.scrollTo(target as HTMLElement, { immediate: true })
            else target.scrollIntoView()
          }
        }, 80)
      : undefined

    return () => {
      if (hashTimer) window.clearTimeout(hashTimer)
      lenis?.destroy()
    }
  }, [])

  return (
    <>
      <Navbar />
      <CustomCursor />
      <GrainOverlay />
      <main>
        <Hero />

        <section className="menu-intro" aria-labelledby="menu-title">
          <div>
            <p className="eyebrow">O cardápio de hoje</p>
            <h2 id="menu-title">
              Três jeitos de
              <br />
              <em>saborear o cuidado.</em>
            </h2>
          </div>
          <p>
            Ingredientes frescos entram cedo na cozinha. Cada panela tem seu tempo, cada
            prato sai com nome, destino e um pouco da história da {site.shortName}.
          </p>
          <span aria-hidden="true">↓</span>
        </section>

        {meals.map((meal, index) => (
          <MarmitaSection key={meal.id} meal={meal} index={index} />
        ))}

        <Testimonials />
        <Location />
      </main>
      <Footer />
    </>
  )
}
