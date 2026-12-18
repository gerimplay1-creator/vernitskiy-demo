import { ArrowUp, Send } from 'lucide-react'
import { navItems } from '../data/content'
import { Logo } from './Logo'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo />
            <p>
              Премиальный барбершинг. Демонстрационный концепт, созданный чтобы показать дизайн
              и сценарий сервиса.
            </p>
          </div>

          <nav className="footer__nav" aria-label="Навигация в подвале">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
            <a href="#booking">Запись</a>
          </nav>

          <div className="footer__cta">
            <span>Готовы собрать заявку?</span>
            <a href="#booking" className="btn btn--gold btn--small">
              Записаться через Telegram
              <Send size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer__disclaimer">
          <span className="demo-pill">DEMO / CONCEPT</span>
          <p>
            VERNITSKIY BARBER STUDIO — вымышленная студия. Сайт не является официальным сайтом
            реального мастера, не оказывает услуги, не бронирует время и не принимает оплату. Имена,
            цены, фотографии и локация — демонстрационные.
          </p>
        </div>

        <div className="footer__bottom">
          <span>© {year} VERNITSKIY BARBER STUDIO · DEMO / CONCEPT</span>
          <span>Фото: Pixabay · демо-материалы</span>
          <a href="#home" className="footer__up">
            Наверх
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
