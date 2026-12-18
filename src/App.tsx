import { useEffect, useState } from 'react'
import { ArrowDown } from 'lucide-react'
import { About } from './components/About'
import { Booking } from './components/Booking'
import { Contacts } from './components/Contacts'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { MobileCta } from './components/MobileCta'
import { Services } from './components/Services'
import { sectionIds } from './data/content'

function getActiveSection(): string {
  const probe = window.scrollY + window.innerHeight * 0.35
  let current: string = sectionIds[0]

  for (const id of sectionIds) {
    const element = document.getElementById(id)
    if (element && element.getBoundingClientRect().top + window.scrollY <= probe) {
      current = id
    }
  }

  return current
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home')
  const [selectedService, setSelectedService] = useState<string>('signature-cut')

  useEffect(() => {
    const targetId = window.location.hash.slice(1)
    if (!targetId) return

    let cancelled = false

    const jumpToHash = () => {
      if (cancelled) return
      const element = document.getElementById(targetId)
      if (!element) return
      const scrollPadding = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
      const top = element.getBoundingClientRect().top + window.scrollY - scrollPadding
      window.scrollTo({ top, behavior: 'instant' })
    }

    const frame = requestAnimationFrame(jumpToHash)
    void document.fonts?.ready.then(() => requestAnimationFrame(jumpToHash))

    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      setActiveSection(getActiveSection())
    }

    const handleScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        Перейти к содержанию
      </a>

      <aside className="demo-bar" aria-label="Предупреждение о демо-режиме">
        <div className="container demo-bar__inner">
          <span className="demo-bar__badge">DEMO / CONCEPT</span>
          <p>
            <span className="demo-bar__long">
              Демонстрационный сайт. Не является официальным сайтом реального мастера.
            </span>
            <span className="demo-bar__short">Демо-концепт. Не официальный сайт мастера.</span>
          </p>
          <a href="#booking" className="demo-bar__link">
            Как это работает
            <ArrowDown size={13} aria-hidden="true" />
          </a>
        </div>
      </aside>

      <Header activeSection={activeSection} />

      <main id="main">
        <Hero />
        <Marquee />
        <Services selectedService={selectedService} onSelectService={setSelectedService} />
        <Gallery />
        <About />
        <Booking selectedService={selectedService} onSelectService={setSelectedService} />
        <Contacts />
      </main>

      <Footer />
      <MobileCta hidden={activeSection === 'booking'} />
    </>
  )
}
