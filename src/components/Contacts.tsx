import { useState } from 'react'
import { ArrowUpRight, Clock, Info, MapPin, Plus, Send } from 'lucide-react'
import { faqItems } from '../data/content'
import { buildTelegramShareUrl } from '../utils/telegram'
import { Reveal } from './Reveal'

const questionMessage =
  'Здравствуйте! Хочу задать вопрос о стрижке и уходе в VERNITSKIY BARBER STUDIO. Это сообщение с демо-сайта-концепта.'

export function Contacts() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const questionUrl = buildTelegramShareUrl(questionMessage)

  return (
    <section id="contacts" className="section contacts" aria-labelledby="contacts-title">
      <div className="container">
        <div className="section-head">
          <Reveal className="section-head__meta">
            <span className="section-head__num">05</span>
            <span className="section-head__label">Контакты</span>
            <span className="section-head__line" aria-hidden="true" />
          </Reveal>

          <div className="section-head__row">
            <Reveal>
              <h2 id="contacts-title" className="section-head__title">
                Начнём с <em>разговора.</em>
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="section-head__lead">
                Никаких звонков и онлайн-оплат. Один понятный маршрут: собрать сообщение, открыть
                Telegram и обсудить детали в переписке.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="contacts__grid">
          <Reveal className="contact-card contact-card--gold">
            <div className="contact-card__top">
              <span className="contact-card__icon">
                <Send size={20} aria-hidden="true" />
              </span>
              <span className="contact-card__label">Telegram</span>
            </div>
            <h3>Заявка в переписке</h3>
            <p>
              Соберите сообщение в форме — откроется Telegram, где вы сами выберете чат и отправите
              текст.
            </p>
            <div className="contact-card__actions">
              <a href="#booking" className="btn btn--gold btn--small">
                Собрать заявку
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                href={questionUrl}
                className="contact-card__link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Открыть Telegram с вопросом
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={80} className="contact-card">
            <div className="contact-card__top">
              <span className="contact-card__icon">
                <MapPin size={20} aria-hidden="true" />
              </span>
              <span className="contact-card__label">Локация</span>
            </div>
            <h3>Москва · Патриаршие пруды</h3>
            <p>
              Вымышленная локация концепта. Точного адреса нет — студия не ведёт реальный приём.
            </p>
            <span className="contact-card__meta">демо-локация</span>
          </Reveal>

          <Reveal delay={160} className="contact-card">
            <div className="contact-card__top">
              <span className="contact-card__icon">
                <Clock size={20} aria-hidden="true" />
              </span>
              <span className="contact-card__label">График</span>
            </div>
            <h3>Ежедневно 10:00–22:00</h3>
            <p>
              Демо-график для примера. В реальном проекте здесь было бы расписание мастера.
            </p>
            <span className="contact-card__meta">по предварительной записи</span>
          </Reveal>

          <Reveal delay={220} className="contact-card contact-card--wide">
            <div className="contact-card__wide-main">
              <div className="contact-card__top">
                <span className="contact-card__icon">
                  <Info size={20} aria-hidden="true" />
                </span>
                <span className="contact-card__label">Важно</span>
              </div>
              <h3>Это демонстрационный концепт</h3>
              <p>
                Сайт не является официальным сайтом реального мастера. Имена, цены, фотографии
                и локация — демонстрационные. Мы не принимаем оплату и не бронируем время.
              </p>
            </div>
            <a href="#home" className="contact-card__link contact-card__link--up">
              Вернуться наверх
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <div className="faq">
          <Reveal className="faq__intro">
            <span className="section-head__label">Вопросы о проекте</span>
            <h3>Коротко о важном.</h3>
            <p>
              Если что-то осталось неясным, ответы ниже помогут отделить демо-концепт от реального
              сервиса.
            </p>
          </Reveal>

          <div className="faq__list">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index
              const panelId = `faq-panel-${index}`

              return (
                <Reveal key={item.question} delay={index * 50}>
                  <div className={`faq__item${isOpen ? ' is-open' : ''}`}>
                    <h4 className="faq__heading">
                      <button
                        type="button"
                        className="faq__trigger"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                      >
                        <span>{item.question}</span>
                        <span className="faq__icon" aria-hidden="true">
                          <Plus size={18} />
                        </span>
                      </button>
                    </h4>
                    <div id={panelId} className="faq__panel" hidden={!isOpen}>
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
