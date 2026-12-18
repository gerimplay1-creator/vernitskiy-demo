import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

interface MobileCtaProps {
  hidden: boolean
}

export function MobileCta({ hidden }: MobileCtaProps) {
  const [scrolledPastHero, setScrolledPastHero] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolledPastHero(window.scrollY > 520)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const visible = scrolledPastHero && !hidden

  return (
    <aside className={`mobile-cta${visible ? ' is-visible' : ''}`} aria-label="Быстрая запись в Telegram" aria-hidden={!visible}>
      <div className="mobile-cta__text">
        <span>Запись в Telegram</span>
        <small>демо · без брони</small>
      </div>
      <a href="#booking" className="btn btn--gold btn--small" tabIndex={visible ? 0 : -1}>
        Записаться
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </aside>
  )
}
