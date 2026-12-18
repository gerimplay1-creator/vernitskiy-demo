import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from 'react'
import { AlertCircle, CheckCircle2, Copy, Send, ShieldCheck } from 'lucide-react'
import { bookingSteps, services, timeSlots } from '../data/content'
import {
  buildBookingMessage,
  buildTelegramShareUrl,
  copyText,
} from '../utils/telegram'
import { Reveal } from './Reveal'

interface BookingProps {
  selectedService: string
  onSelectService: (id: string) => void
}

type Status = { type: 'success' | 'error'; text: string } | null

function getLocalDateString(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function openInNewTab(url: string): void {
  const link = document.createElement('a')
  link.href = url
  link.target = '_blank'
  link.rel = 'noopener noreferrer'
  document.body.appendChild(link)
  link.click()
  link.remove()
}

export function Booking({ selectedService, onSelectService }: BookingProps) {
  const [date, setDate] = useState('')
  const [time, setTime] = useState(timeSlots[0] ?? 'Гибко')
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [comment, setComment] = useState('')
  const [nameError, setNameError] = useState('')
  const [status, setStatus] = useState<Status>(null)
  const nameInputRef = useRef<HTMLInputElement>(null)

  const selected = services.find((service) => service.id === selectedService) ?? services[0]!
  const minDate = useMemo(() => getLocalDateString(new Date()), [])

  const message = useMemo(
    () =>
      buildBookingMessage({
        service: selected,
        date,
        time,
        name,
        contact,
        comment,
      }),
    [selected, date, time, name, contact, comment],
  )

  useEffect(() => {
    setStatus(null)
  }, [selectedService, date, time, name, contact, comment])

  const handleNameChange = (value: string) => {
    setName(value)
    if (nameError && value.trim().length >= 2) setNameError('')
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (name.trim().length < 2) {
      setNameError('Укажите имя — минимум 2 символа.')
      setStatus({
        type: 'error',
        text: 'Проверьте имя: без него не получится собрать заявку.',
      })
      nameInputRef.current?.focus()
      return
    }

    setNameError('')
    openInNewTab(buildTelegramShareUrl(message))
    setStatus({
      type: 'success',
      text: 'Telegram открыт в новой вкладке. Сообщение не отправляется автоматически — выберите чат и отправьте его сами.',
    })
  }

  const handleCopy = async () => {
    const copied = await copyText(message)
    setStatus(
      copied
        ? { type: 'success', text: 'Текст заявки скопирован. Вставьте его в чат Telegram.' }
        : {
            type: 'error',
            text: 'Не удалось скопировать автоматически. Выделите текст в предпросмотре и скопируйте вручную.',
          },
    )
  }

  return (
    <section id="booking" className="section booking" aria-labelledby="booking-title">
      <div className="booking__glow" aria-hidden="true" />

      <div className="container booking__inner">
        <div className="booking__intro">
          <Reveal className="section-head__meta">
            <span className="section-head__num">04</span>
            <span className="section-head__label">Запись через Telegram</span>
            <span className="section-head__line" aria-hidden="true" />
          </Reveal>

          <Reveal>
            <h2 id="booking-title" className="section-head__title booking__title">
              Ваше время.
              <br />
              <em>Ваш ритм.</em>
            </h2>
          </Reveal>

          <Reveal delay={80}>
            <p className="booking__lead">
              Выберите услугу, желаемый день и удобный час. Сайт подготовит сообщение и откроет
              Telegram — останется выбрать чат и отправить текст.
            </p>
          </Reveal>

          <ol className="booking__steps">
            {bookingSteps.map((step, index) => (
              <li key={step.number}>
                <Reveal delay={100 + index * 70} className="booking-step">
                  <span className="booking-step__num">{step.number}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal delay={220} className="booking__notice">
            <ShieldCheck size={20} aria-hidden="true" />
            <div>
              <strong>Демо-режим, без бронирования.</strong>
              <p>
                Форма не резервирует время, не отправляет данные на сервер и не принимает оплату.
                Она только собирает текст и открывает Telegram.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120} className="booking__card-wrap">
          <form className="booking__form" onSubmit={handleSubmit} noValidate>
            <div className="booking__form-head">
              <div>
                <span className="booking__form-kicker">Шаг 1 из 1</span>
                <h3 className="booking__form-title">Собрать заявку</h3>
              </div>
              <span className="demo-pill">DEMO</span>
            </div>

            <div className="field">
              <label className="field__label" htmlFor="booking-service">
                Услуга
              </label>
              <div className="select-wrap">
                <select
                  id="booking-service"
                  className="field__control field__control--select"
                  value={selected.id}
                  onChange={(event) => onSelectService(event.target.value)}
                >
                  {services.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name} — {service.price}
                    </option>
                  ))}
                </select>
              </div>
              <p className="field__hint">
                {selected.duration} · {selected.price} · можно изменить выбор из прайса
              </p>
            </div>

            <div className="booking__row">
              <div className="field">
                <label className="field__label" htmlFor="booking-date">
                  Желаемая дата <span>необязательно</span>
                </label>
                <input
                  id="booking-date"
                  className="field__control"
                  type="date"
                  value={date}
                  min={minDate}
                  onChange={(event) => setDate(event.target.value)}
                />
              </div>

              <div className="field">
                <label className="field__label" htmlFor="booking-name">
                  Ваше имя <span>обязательно</span>
                </label>
                <input
                  ref={nameInputRef}
                  id="booking-name"
                  className={`field__control${nameError ? ' is-invalid' : ''}`}
                  type="text"
                  value={name}
                  placeholder="Как к вам обращаться"
                  autoComplete="name"
                  maxLength={60}
                  aria-invalid={Boolean(nameError)}
                  aria-describedby={nameError ? 'booking-name-error' : undefined}
                  onChange={(event) => handleNameChange(event.target.value)}
                />
                {nameError && (
                  <p id="booking-name-error" className="field__error">
                    {nameError}
                  </p>
                )}
              </div>
            </div>

            <fieldset className="field field--fieldset">
              <legend className="field__label">
                Удобное время <span>необязательно</span>
              </legend>
              <div className="time-slots">
                {timeSlots.map((slot) => (
                  <label key={slot} className={`time-slot${time === slot ? ' is-active' : ''}`}>
                    <input
                      type="radio"
                      name="booking-time"
                      value={slot}
                      checked={time === slot}
                      onChange={() => setTime(slot)}
                    />
                    <span>{slot}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="field">
              <label className="field__label" htmlFor="booking-contact">
                Контакт для ответа <span>необязательно</span>
              </label>
              <input
                id="booking-contact"
                className="field__control"
                type="text"
                value={contact}
                placeholder="@username или телефон"
                autoComplete="tel"
                maxLength={80}
                onChange={(event) => setContact(event.target.value)}
              />
            </div>

            <div className="field">
              <label className="field__label" htmlFor="booking-comment">
                Комментарий <span>необязательно</span>
              </label>
              <textarea
                id="booking-comment"
                className="field__control field__control--textarea"
                value={comment}
                placeholder="Пожелания по форме, длине, бороде или удобному времени"
                rows={3}
                maxLength={400}
                onChange={(event) => setComment(event.target.value)}
              />
            </div>

            <div className="booking__preview">
              <div className="booking__preview-head">
                <span>Предпросмотр сообщения</span>
                <span>текст формируется в браузере</span>
              </div>
              <pre className="booking__preview-text" aria-label="Текст будущего сообщения в Telegram">
                {message}
              </pre>
            </div>

            <div className="booking__actions">
              <button type="submit" className="btn btn--gold btn--wide">
                Открыть Telegram с заявкой
                <Send size={17} aria-hidden="true" />
              </button>
              <button type="button" className="btn btn--ghost" onClick={handleCopy}>
                <Copy size={17} aria-hidden="true" />
                Скопировать текст
              </button>
            </div>

            {status && (
              <p
                className={`booking__status booking__status--${status.type}`}
                role="status"
                aria-live="polite"
              >
                {status.type === 'success' ? (
                  <CheckCircle2 size={18} aria-hidden="true" />
                ) : (
                  <AlertCircle size={18} aria-hidden="true" />
                )}
                {status.text}
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
