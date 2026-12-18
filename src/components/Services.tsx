import { useState } from 'react'
import { ArrowUpRight, Check, Clock } from 'lucide-react'
import { serviceCategories, services, type ServiceFilter } from '../data/content'
import { scrollToSection } from '../utils/scroll'
import { Reveal } from './Reveal'

interface ServicesProps {
  selectedService: string
  onSelectService: (id: string) => void
}

export function Services({ selectedService, onSelectService }: ServicesProps) {
  const [filter, setFilter] = useState<ServiceFilter>('all')

  const visibleServices =
    filter === 'all' ? services : services.filter((service) => service.category === filter)

  const handleSelect = (id: string) => {
    onSelectService(id)
    scrollToSection('booking')
  }

  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head">
          <Reveal className="section-head__meta">
            <span className="section-head__num">01</span>
            <span className="section-head__label">Услуги и цены</span>
            <span className="section-head__line" aria-hidden="true" />
          </Reveal>

          <div className="section-head__row">
            <Reveal>
              <h2 id="services-title" className="section-head__title">
                Не просто стрижка.
                <br />
                <em>Точная работа.</em>
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="section-head__lead">
                Восемь услуг и один стандарт внимания. Выберите формат — длительность и стоимость
                известны заранее, а детали обсудим до первого движения ножницами.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal className="services__toolbar" delay={80}>
          <div className="filter-group" role="group" aria-label="Фильтр услуг по категориям">
            {serviceCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                className={`filter-chip${filter === category.id ? ' is-active' : ''}`}
                aria-pressed={filter === category.id}
                onClick={() => setFilter(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>
          <p className="services__note">Демо-прайс · не является публичной офертой</p>
        </Reveal>

        <div className="services__grid">
          {visibleServices.map((service, index) => (
            <Reveal key={`${filter}-${service.id}`} delay={index * 70}>
              <article
                className={`service-card${service.featured ? ' service-card--featured' : ''}${
                  selectedService === service.id ? ' is-selected' : ''
                }`}
              >
                <div className="service-card__top">
                  <span className="service-card__index">{String(index + 1).padStart(2, '0')}</span>
                  {service.badge && <span className="service-card__badge">{service.badge}</span>}
                  <span className="service-card__duration">
                    <Clock size={14} aria-hidden="true" />
                    {service.duration}
                  </span>
                </div>

                <div className="service-card__body">
                  <p className="service-card__tagline">{service.tagline}</p>
                  <h3 className="service-card__title">{service.name}</h3>
                  <p className="service-card__desc">{service.description}</p>
                  <ul className="service-card__includes">
                    {service.includes.map((item) => (
                      <li key={item}>
                        <Check size={14} aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="service-card__footer">
                  <div className="service-card__price-wrap">
                    <span className="service-card__price-label">Стоимость</span>
                    <span className="service-card__price">{service.price}</span>
                  </div>
                  <button
                    type="button"
                    className="service-card__btn"
                    aria-label={`Записаться на услугу «${service.name}»`}
                    onClick={() => handleSelect(service.id)}
                  >
                    Записаться
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
