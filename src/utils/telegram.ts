import type { Service } from '../data/content'

export interface BookingDraft {
  service: Service
  date: string
  time: string
  name: string
  contact: string
  comment: string
}

export function getSiteUrl(): string {
  return window.location.href.split('#')[0]
}

export function buildTelegramShareUrl(message: string, siteUrl = getSiteUrl()): string {
  return `https://t.me/share/url?url=${encodeURIComponent(siteUrl)}&text=${encodeURIComponent(message)}`
}

function formatPreferredDate(date: string): string {
  if (!date) return 'уточню в переписке'
  const parsed = new Date(`${date}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return date
  return parsed.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
}

export function buildBookingMessage(draft: BookingDraft): string {
  const lines = [
    'Здравствуйте! Хочу записаться в VERNITSKIY BARBER STUDIO.',
    '',
    `Услуга: ${draft.service.name} — ${draft.service.price}`,
    `Желаемая дата: ${formatPreferredDate(draft.date)}`,
    `Удобное время: ${draft.time === 'Гибко' ? 'обсужу в переписке' : draft.time}`,
    `Имя: ${draft.name.trim() || 'не указано'}`,
  ]

  if (draft.contact.trim()) lines.push(`Контакт для ответа: ${draft.contact.trim()}`)
  if (draft.comment.trim()) lines.push(`Комментарий: ${draft.comment.trim()}`)

  lines.push(
    '',
    'Это демо-заявка с концепт-сайта. Время не забронировано — детали подтверждаются только в переписке.',
  )

  return lines.join('\n')
}

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Fall through to the legacy copy path when clipboard access is denied.
  }

  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const copied = document.execCommand('copy')
    document.body.removeChild(textarea)
    return copied
  } catch {
    return false
  }
}
