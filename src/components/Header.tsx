import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { ArrowUpRight, Menu, Send, X } from 'lucide-react'
import { navItems } from '../data/content'
import { useLockBodyScroll } from '../hooks/useLockBodyScroll'
import { Logo } from './Logo'

interface HeaderProps {
  activeSection: string
}

export function Header({ activeSection }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useLockBodyScroll(menuOpen)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
        return
      }

      if (event.key !== 'Tab') return

      const panel = panelRef.current
      if (!panel) return
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((element) => element.offsetParent !== null)
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const closeMenu = () => {
    setMenuOpen(false)
    menuButtonRef.current?.focus()
  }

  const handleBackdropClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (event.target === event.currentTarget) closeMenu()
  }

  return (
    <>
      <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container header__inner">
          <Logo />

          <nav className="header__nav" aria-label="Основная навигация">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`header__link${activeSection === item.id ? ' is-active' : ''}`}
                aria-current={activeSection === item.id ? 'location' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header__actions">
            <a
              href="#booking"
              className={`btn btn--gold btn--small header__cta${activeSection === 'booking' ? ' is-active' : ''}`}
            >
              Записаться
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className="header__burger"
              aria-label="Открыть меню"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={22} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div className={`menu${menuOpen ? ' is-open' : ''}`} aria-hidden={!menuOpen}>
        <button
          type="button"
          className="menu__backdrop"
          aria-label="Закрыть меню"
          tabIndex={menuOpen ? 0 : -1}
          onClick={handleBackdropClick}
        />
        <div
          ref={panelRef}
          id="mobile-menu"
          className="menu__panel"
          role="dialog"
          aria-modal="true"
          aria-label="Меню сайта"
        >
          <div className="menu__top">
            <Logo compact />
            <button
              ref={closeButtonRef}
              type="button"
              className="menu__close"
              aria-label="Закрыть меню"
              onClick={closeMenu}
            >
              <X size={22} aria-hidden="true" />
            </button>
          </div>

          <nav className="menu__nav" aria-label="Мобильная навигация">
            {navItems.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`menu__link${activeSection === item.id ? ' is-active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                <span className="menu__index">{String(index + 1).padStart(2, '0')}</span>
                <span className="menu__label">{item.label}</span>
                <ArrowUpRight size={20} aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="menu__footer">
            <a href="#booking" className="btn btn--gold btn--wide" onClick={() => setMenuOpen(false)}>
              Записаться через Telegram
              <Send size={16} aria-hidden="true" />
            </a>
            <p className="menu__demo">
              <strong>DEMO / CONCEPT.</strong> Демонстрационный сайт. Не является официальным ресурсом
              реального мастера.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
