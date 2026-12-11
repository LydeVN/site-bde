import { API_URL, request, useMocks } from './client'
import * as mocks from '../mocks/data'
import { pages } from '../mocks/pages'
import { inbox } from './admin'
import type { ContactMessage, ContentPage, Album, Announcement, BdeEvent, Countdown, ExternalLink, Poll, TeamMember } from '../types'

const delay = <T,>(v: T) => new Promise<T>((r) => setTimeout(() => r(structuredClone(v)), 150))
const qs = (p?: Record<string, string | undefined>) => {
  const s = new URLSearchParams(Object.entries(p ?? {}).filter(([, v]) => v) as [string, string][]).toString()
  return s ? `?${s}` : ''
}

// Démo : les messages envoyés apparaissent dans l'admin (Messages).
function demoInbox(message: string, contact?: ContactMessage) {
  inbox.unshift({ id: Date.now(), kind: contact ? 'contact' : 'idee', subject: contact?.subject, email: contact?.email, message, receivedAt: new Date().toISOString(), read: false })
  return delay(undefined)
}

export const api = {
  announcements: () => (useMocks ? delay(mocks.announcements) : request<Announcement[]>('/api/announcements')),
  /** Par défaut : événements à venir. past=true : archives. */
  events: (params?: { from?: string; to?: string; past?: boolean }) => {
    if (useMocks) {
      const now = new Date().toISOString()
      return delay(mocks.events
        .filter((e) => (params?.past ? e.startsAt < now : e.startsAt >= (params?.from ?? now)) && (!params?.to || e.startsAt <= params.to))
        .sort((a, b) => a.startsAt.localeCompare(b.startsAt)))
    }
    return request<BdeEvent[]>(`/api/events${qs({ from: params?.from, to: params?.to, past: params?.past ? '1' : undefined })}`)
  },
  event: (slug: string) => {
    if (useMocks) {
      const e = mocks.events.find((x) => x.slug === slug)
      return e ? delay(e) : Promise.reject(new Error('Événement introuvable'))
    }
    return request<BdeEvent>(`/api/events/${encodeURIComponent(slug)}`)
  },
  /** Flux iCalendar pour « S’abonner à l’agenda ». */
  calendarFeedUrl: () => `${API_URL}/api/events.ics`,
  featuredEvent: () => (useMocks ? delay(mocks.events.find((e) => e.featured) ?? null) : request<BdeEvent | null>('/api/events/featured')),
  page: (slug: string) => {
    if (useMocks) return pages[slug] ? delay(pages[slug]) : Promise.reject(new Error('Page introuvable'))
    return request<ContentPage>(`/api/pages/${encodeURIComponent(slug)}`)
  },
  countdown: () => (useMocks ? delay(mocks.countdown) : request<Countdown>('/api/countdown')),
  album: () => (useMocks ? delay(mocks.album) : request<Album>('/api/album')),
  team: () => (useMocks ? delay(mocks.team) : request<TeamMember[]>('/api/team')),
  links: () => (useMocks ? delay(mocks.links) : request<ExternalLink[]>('/api/links')),
  /** Boîte à idées : lue par le bureau, jamais publiée. */
  sendIdea: (text: string) => (useMocks ? demoInbox(text) : request<void>('/api/ideas', { method: 'POST', body: JSON.stringify({ text }) })),
  sendContact: (msg: ContactMessage) => (useMocks ? demoInbox(msg.message, msg) : request<void>('/api/contact', { method: 'POST', body: JSON.stringify(msg) })),
  polls: () => (useMocks ? delay(mocks.polls) : request<Poll[]>('/api/polls')),
  vote: (pollId: number, optionId: number) => {
    if (useMocks) {
      const poll = mocks.polls.find((p) => p.id === pollId)!
      poll.options.find((o) => o.id === optionId)!.votes++
      poll.responsesCount++
      poll.hasVoted = true
      return delay(poll)
    }
    return request<Poll>(`/api/polls/${pollId}/votes`, { method: 'POST', body: JSON.stringify({ optionId }) })
  },
}
