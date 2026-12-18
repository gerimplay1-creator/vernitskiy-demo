import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react'
import {
  galleryCategories,
  galleryItems,
  type GalleryCategory,
  type GalleryItem,
} from '../data/content'
import { useLockBodyScroll } from '../hooks/useLockBodyScroll'
import { withBase, withBaseSrcSet } from '../utils/assets'
import { Reveal } from './Reveal'

const galleryCategoryLabels: Record<GalleryItem['category'], string> = {
  hair: 'Стрижки',
  beard: 'Борода',
  atmosphere: 'Атмосфера',
}

interface LightboxProps {
  items: GalleryItem[]
  index: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

function Lightbox({ items, index, onClose, onPrev, onNext }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const item = items[index]

  useLockBodyScroll(true)

  useEffect(() => {
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
    closeRef.current?.focus()
    return () => previouslyFocused?.focus()
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key === 'ArrowLeft') {
        onPrev()
        return
      }
      if (event.key === 'ArrowRight') {
        onNext()
        return
      }
      if (event.key !== 'Tab') return

      const dialog = dialogRef.current
      if (!dialog) return
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>('button:not([disabled])'))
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
  }, [onClose, onPrev, onNext])

  if (!item) return null

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Просмотр работы: ${item.title}`}>
      <button type="button" className="lightbox__backdrop" aria-label="Закрыть просмотр" tabIndex={-1} onClick={onClose} />

      <div ref={dialogRef} className="lightbox__dialog">
        <div className="lightbox__top">
          <span className="lightbox__counter">
            {String(index + 1).padStart(2, '0')}
            <span> / {String(items.length).padStart(2, '0')}</span>
          </span>
          <button
            ref={closeRef}
            type="button"
            className="lightbox__close"
            aria-label="Закрыть просмотр"
            onClick={onClose}
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        <div className="lightbox__media">
          <img
            key={item.id}
            className="lightbox__image"
            src={withBase(item.src)}
            width={item.width}
            height={item.height}
            alt={item.alt}
          />
        </div>

        <div className="lightbox__bottom">
          <div>
            <p className="lightbox__category">{galleryCategoryLabels[item.category]} · демо-референс</p>
            <h3 className="lightbox__title">{item.title}</h3>
            <p className="lightbox__subtitle">{item.subtitle}</p>
          </div>
          <div className="lightbox__nav">
            <button type="button" onClick={onPrev} aria-label="Предыдущая работа">
              <ArrowLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" onClick={onNext} aria-label="Следующая работа">
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Gallery() {
  const [filter, setFilter] = useState<GalleryCategory['id']>('all')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filteredItems = useMemo(
    () => (filter === 'all' ? galleryItems : galleryItems.filter((item) => item.category === filter)),
    [filter],
  )

  const closeLightbox = useCallback(() => setLightboxIndex(null), [])

  const showPrev = useCallback(() => {
    setLightboxIndex((current) => {
      if (current === null) return current
      return (current - 1 + filteredItems.length) % filteredItems.length
    })
  }, [filteredItems.length])

  const showNext = useCallback(() => {
    setLightboxIndex((current) => {
      if (current === null) return current
      return (current + 1) % filteredItems.length
    })
  }, [filteredItems.length])

  const handleFilterChange = (nextFilter: GalleryCategory['id']) => {
    setFilter(nextFilter)
    setLightboxIndex(null)
  }

  return (
    <section id="gallery" className="section gallery" aria-labelledby="gallery-title">
      <div className="container">
        <div className="section-head">
          <Reveal className="section-head__meta">
            <span className="section-head__num">02</span>
            <span className="section-head__label">Галерея работ</span>
            <span className="section-head__line" aria-hidden="true" />
          </Reveal>

          <div className="section-head__row">
            <Reveal>
              <h2 id="gallery-title" className="section-head__title">
                Сначала смотрим.
                <br />
                <em>Потом выбираем.</em>
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="section-head__lead">
                Десять кадров о настроении и деталях: чистые переходы, работа с бородой, свет
                и атмосфера кресла. Это визуальный референс концепта, а не портфолио реального мастера.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal className="gallery__toolbar" delay={80}>
          <div className="filter-group" role="group" aria-label="Фильтр галереи по категориям">
            {galleryCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                className={`filter-chip${filter === category.id ? ' is-active' : ''}`}
                aria-pressed={filter === category.id}
                onClick={() => handleFilterChange(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>
          <p className="gallery__note">Стоковые фото Pixabay · демо-материалы</p>
        </Reveal>

        <div className="gallery__grid">
          {filteredItems.map((item, index) => (
            <button
              key={`${filter}-${item.id}`}
              type="button"
              className="gallery__card"
              aria-label={`Открыть фото «${item.title}»`}
              onClick={() => setLightboxIndex(index)}
            >
              <img
                src={withBase(item.src)}
                srcSet={withBaseSrcSet(item.srcSet)}
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                width={item.width}
                height={item.height}
                alt={item.alt}
                loading="lazy"
                decoding="async"
              />
              <span className="gallery__overlay">
                <span className="gallery__tag">{galleryCategoryLabels[item.category]}</span>
                <span className="gallery__title">{item.title}</span>
                <span className="gallery__subtitle">{item.subtitle}</span>
              </span>
              <span className="gallery__expand" aria-hidden="true">
                <Expand size={16} />
              </span>
            </button>
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          items={filteredItems}
          index={lightboxIndex}
          onClose={closeLightbox}
          onPrev={showPrev}
          onNext={showNext}
        />
      )}
    </section>
  )
}
