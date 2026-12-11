import type { BdeEvent } from '../types'

const ics = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
const esc = (s: string) => s.replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n')

/** Télécharge un fichier .ics pour « Ajouter à mon agenda ». */
export function downloadIcs(e: BdeEvent) {
  const end = e.endsAt ?? new Date(new Date(e.startsAt).getTime() + 3 * 3600_000).toISOString()
  const body = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//BDE Pole Sup//Site//FR', 'BEGIN:VEVENT',
    `UID:${e.slug}@bde-polesup`, `DTSTAMP:${ics(new Date().toISOString())}`,
    `DTSTART:${ics(e.startsAt)}`, `DTEND:${ics(end)}`,
    `SUMMARY:${esc(e.title)}`, `LOCATION:${esc(e.address ?? e.location)}`,
    e.description ? `DESCRIPTION:${esc(e.description)}` : '',
    `URL:${location.origin}/agenda/${e.slug}`, 'END:VEVENT', 'END:VCALENDAR',
  ].filter(Boolean).join('\r\n')
  const url = URL.createObjectURL(new Blob([body], { type: 'text/calendar' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: `${e.slug}.ics` })
  a.click()
  URL.revokeObjectURL(url)
}

export const itineraireUrl = (adresse: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(adresse)}`
