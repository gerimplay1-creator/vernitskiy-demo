import { Info } from 'lucide-react'
import { principles } from '../data/content'
import { withBase, withBaseSrcSet } from '../utils/assets'
import { Reveal } from './Reveal'

export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container about__inner">
        <Reveal className="about__visual">
          <figure className="about__figure">
            <div className="about__frame">
              <img
                src={withBase('/images/master-portrait.webp')}
                srcSet={withBaseSrcSet(
                  '/images/master-portrait-640.webp 640w, /images/master-portrait.webp 853w',
                )}
                sizes="(max-width: 900px) 90vw, 38vw"
                width={853}
                height={1280}
                alt="Чёрно-белый кадр: барбер с машинкой выводит линию на шее клиента"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="about__stamp" aria-hidden="true">
              <span>DEMO</span>
              <span>CONCEPT</span>
            </div>
            <figcaption className="about__caption">
              <span className="about__caption-name">Верницкий</span>
              <span className="about__caption-role">Концепт-образ мастера · не реальный человек</span>
            </figcaption>
          </figure>
        </Reveal>

        <div className="about__content">
          <Reveal className="section-head__meta">
            <span className="section-head__num">03</span>
            <span className="section-head__label">О мастере</span>
            <span className="section-head__line" aria-hidden="true" />
          </Reveal>

          <Reveal>
            <h2 id="about-title" className="section-head__title about__title">
              Меньше лишнего.
              <br />
              <em>Больше характера.</em>
            </h2>
          </Reveal>

          <Reveal delay={80} className="about__notice">
            <Info size={18} aria-hidden="true" />
            <p>
              <strong>Верницкий — вымышленный мастер.</strong> Биография, принципы и подпись — часть
              демо-сценария, а не история реального человека.
            </p>
          </Reveal>

          <Reveal delay={120} className="about__text">
            <p>
              Я не делаю «как на картинке». Смотрю на посадку головы, плотность волос, привычки
              и характер. Форма должна работать без укладки каждый час и оставаться вашей.
            </p>
            <p>
              Такой подход придуман для концепта — и описан здесь, чтобы показать тон и сервис
              будущей студии: спокойный ритм, честный разговор и внимание к деталям.
            </p>
          </Reveal>

          <div className="about__principles">
            {principles.map((principle, index) => (
              <Reveal key={principle.number} delay={index * 80} className="principle">
                <span className="principle__num">{principle.number}</span>
                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={140} className="about__footer">
            <div className="about__signature">
              <span>Верницкий</span>
              <small>Основатель концепта · демо-персонаж</small>
            </div>
            <div className="about__metrics" aria-label="Принципы формата">
              <div>
                <strong>01</strong>
                <span>гость в кресле</span>
              </div>
              <div>
                <strong>60–90</strong>
                <span>минут на визит</span>
              </div>
              <div>
                <strong>0</strong>
                <span>очередей и спешки</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
