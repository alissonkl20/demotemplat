import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useEffect, useState, type MouseEvent } from 'react'
import { ownerFirstName, site, telHref } from '../../data/site'

const links = [
  { href: '#inicio', label: 'Início' },
  { href: '#marmitas', label: 'Marmitas' },
  { href: '#depoimentos', label: 'Depoimentos' },
  { href: '#localizacao', label: 'Localização' },
]

function PotMark() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M7 13h18v10a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4V13Z" />
      <path d="M4 14h24M11 9h10M14 6h4" />
    </svg>
  )
}

export function Navbar() {
  const { scrollY, scrollYProgress } = useScroll()
  const [visible, setVisible] = useState(true)
  const [solid, setSolid] = useState(false)
  const [active, setActive] = useState('inicio')

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0
    setVisible(latest < previous || latest < 100)
    setSolid(latest > 32)
  })

  useEffect(() => {
    const sections = links
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean) as Element[]
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visibleEntry) setActive(visibleEntry.target.id)
      },
      { rootMargin: '-35% 0px -55%', threshold: [0, 0.2, 0.6] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const magneticMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const element = event.currentTarget
    const rect = element.getBoundingClientRect()
    const x = (event.clientX - rect.left - rect.width / 2) * 0.18
    const y = (event.clientY - rect.top - rect.height / 2) * 0.18
    element.style.transform = `translate(${x}px, ${y}px)`
  }

  const magneticLeave = (event: MouseEvent<HTMLAnchorElement>) => {
    event.currentTarget.style.transform = ''
  }

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
      <motion.header
        className={`site-header ${solid ? 'is-solid' : ''}`}
        animate={{ y: visible ? 0 : '-115%' }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <a href="#inicio" className="brand" aria-label={`${site.name} — início`}>
          <span className="brand__mark">
            <PotMark />
          </span>
          <span>
            {site.wordmark.navLine1}
            <br />
            {site.wordmark.navLine2}
          </span>
        </a>
        <nav aria-label="Navegação principal">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={active === link.href.slice(1) ? 'is-active' : ''}
              onMouseMove={magneticMove}
              onMouseLeave={magneticLeave}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a className="header-phone" href={telHref()}>
          <span>Fale com a {ownerFirstName()}</span>
          <strong>{site.phone.display}</strong>
        </a>
      </motion.header>
    </>
  )
}
