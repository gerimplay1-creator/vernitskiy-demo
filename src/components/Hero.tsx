import { ArrowDown, ArrowUpRight, Check } from 'lucide-react'
import { withBase } from '../utils/assets'

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__monogram" aria-hidden="true">
        V
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">
            <span className="eyebrow__line" aria-hidden="true" />
            Барбершинг · Москва · Концепт
          </p>

          <h1 id="hero-title" className="hero__title">
            Форма,
            <br />
            <em>которая</em>
            <br />
            говорит за вас.
          </h1>

          <p className="hero__lead">
            Премиальный барбершинг для тех, кто ценит точность, тишину и детали. Стрижка, борода
            и ритуалы ухода в одном пространстве.
          </p>

          <div className="hero__actions">
            <a href="#booking" className="btn btn--gold btn--large">
              Записаться через Telegram
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a href="#gallery" className="btn btn--ghost btn--large">
              Смотреть работы
              <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>

          <ul className="hero__meta" aria-label="Особенности формата">
            <li>
              <Check size={14} aria-hidden="true" />
              Один мастер
            </li>
            <li>
              <Check size={14} aria-hidden="true" />
              Без спешки
            </li>
            <li>
              <Check size={14} aria-hidden="true" />
              Только по записи
            </li>
          </ul>
        </div>

        <div className="hero__visual">
          <figure className="hero__frame">
            <img
              className="hero__image"
              src={withBase('/images/hero-portrait.webp')}
              width={853}
              height={1280}
              alt="Барбер оформляет волнистые волосы клиента ножницами в тёмном зале"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            <div className="hero__frame-shade" aria-hidden="true" />
            <figcaption className="hero__caption">
              <span>Vernitskiy</span>
              <span>Barber Studio</span>
            </figcaption>
          </figure>

          <div className="hero__stamp" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs>
                <path
                  id="hero-stamp-circle"
                  d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
                />
              </defs>
              <text>
                <textPath href="#hero-stamp-circle" startOffset="0%">
                  VERNITSKIY · BARBER STUDIO · DEMO ·
                </textPath>
              </text>
            </svg>
            <span className="hero__stamp-center">V</span>
          </div>

          <div className="hero__note">
            <span className="hero__note-index">01</span>
            <p>
              Один мастер. Один гость.
              <br />
              <em>Полное внимание.</em>
            </p>
          </div>

          <span className="hero__vertical" aria-hidden="true">
            Barber studio — est. 2026 — concept
          </span>
        </div>
      </div>

      <div className="container hero__bottom">
        <a href="#services" className="hero__scroll" aria-label="Листайте к услугам и ценам">
          <span>Листайте</span>
          <span className="hero__scroll-line" aria-hidden="true" />
        </a>
        <p className="hero__demo-note">
          <strong>DEMO / CONCEPT</strong> · Демонстрационный сайт, не официальный ресурс реального мастера
        </p>
      </div>
    </section>
  )
}
