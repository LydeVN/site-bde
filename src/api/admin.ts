// API d'administration. Côté Symfony : routes /api/admin/*, protégées par session (ROLE_ADMIN) + jeton CSRF.
// En mode démo (VITE_API_URL vide), tout est simulé en mémoire et se reflète sur le site public.
import { request, useMocks } from './client'
import * as mocks from '../mocks/data'
import { pages } from '../mocks/pages'
import type { InboxMessage } from '../types'

export type Resource = 'announcements' | 'events' | 'polls' | 'team' | 'links' | 'pages'
type WithId = { id?: number | string }

const delay = <T,>(v: T) => new Promise<T>((r) => setTimeout(() => r(structuredClone(v)), 120))

/** Messages reçus (contact + boîte à idées), en mode démo. */
export const inbox: InboxMessage[] = [
  { id: 1, kind: 'contact', subject: 'Question sur un événement', email: 'etudiant@exemple.fr', message: 'Bonjour, le billet de la soirée de printemps est-il nominatif ?', receivedAt: new Date().toISOString(), read: false },
  { id: 2, kind: 'idee', message: 'Une soirée jeux de société au foyer un jeudi par mois ?', receivedAt: new Date(Date.now() - 864e5).toISOString(), read: true },
]

// Collections de démo (les pages sont indexées par slug : on les expose sous forme de liste).
function store(r: Resource): WithId[] {
  if (r === 'pages') return Object.values(pages).map((p) => ({ ...p, id: p.slug }))
  return ({ announcements: mocks.announcements, events: mocks.events, polls: mocks.polls, team: mocks.team, links: mocks.links } as Record<string, WithId[]>)[r]
}

function save(r: Resource, item: WithId) {
  if (r === 'pages') {
    const p = item as unknown as { slug: string; id?: string }
    if (p.id && p.id !== p.slug) delete pages[p.id]
    const { id: _ignore, ...rest } = p
    void _ignore
    pages[p.slug] = rest as never
    return { ...rest, id: p.slug }
  }
  if (r === 'polls') {
    const p = item as { options?: { id?: number; label: string; votes?: number }[] }
    p.options = (p.options ?? []).filter((o) => o.label?.trim()).map((o, i) => ({ ...o, id: o.id ?? Date.now() + i, votes: o.votes ?? 0 }))
  }
  const list = store(r)
  if (item.id == null) {
    const next = { ...item, id: Math.max(0, ...list.map((x) => Number(x.id))) + 1 }
    list.push(next)
    return next
  }
  const i = list.findIndex((x) => x.id === item.id)
  list[i] = item
  return item
}

export const adminApi = {
  me: () => (useMocks ? delay(sessionStorage.getItem('admin-demo') ? { email: sessionStorage.getItem('admin-demo')! } : null)
    : request<{ email: string } | null>('/api/me').catch(() => null)),
  login: (email: string, password: string) => {
    if (useMocks) { sessionStorage.setItem('admin-demo', email); return delay({ email }) }
    return request<{ email: string }>('/api/login', { method: 'POST', body: JSON.stringify({ email, password }) })
  },
  logout: () => {
    if (useMocks) { sessionStorage.removeItem('admin-demo'); return delay(undefined) }
    return request<void>('/api/logout', { method: 'POST' })
  },

  list: <T,>(r: Resource) => (useMocks ? delay(store(r) as T[]) : request<T[]>(`/api/admin/${r}`)),
  save: <T extends WithId>(r: Resource, item: T) => {
    if (useMocks) return delay(save(r, item) as T)
    return item.id == null
      ? request<T>(`/api/admin/${r}`, { method: 'POST', body: JSON.stringify(item) })
      : request<T>(`/api/admin/${r}/${item.id}`, { method: 'PUT', body: JSON.stringify(item) })
  },
  remove: (r: Resource, id: number | string) => {
    if (useMocks) {
      if (r === 'pages') delete pages[id as string]
      else { const l = store(r); l.splice(l.findIndex((x) => x.id === id), 1) }
      return delay(undefined)
    }
    return request<void>(`/api/admin/${r}/${id}`, { method: 'DELETE' })
  },

  countdown: () => (useMocks ? delay(mocks.countdown) : request<typeof mocks.countdown>('/api/admin/countdown')),
  saveCountdown: (c: typeof mocks.countdown) => {
    if (useMocks) { Object.assign(mocks.countdown, c); return delay(c) }
    return request<typeof c>('/api/admin/countdown', { method: 'PUT', body: JSON.stringify(c) })
  },

  album: () => (useMocks ? delay(mocks.album) : request<typeof mocks.album>('/api/admin/album')),
  saveAlbum: (a: typeof mocks.album) => {
    if (useMocks) { Object.assign(mocks.album, a); return delay(a) }
    return request<typeof a>('/api/admin/album', { method: 'PUT', body: JSON.stringify(a) })
  },

  inbox: () => (useMocks ? delay(inbox) : request<InboxMessage[]>('/api/admin/messages')),
  removeMessage: (id: number) => {
    if (useMocks) { inbox.splice(inbox.findIndex((x) => x.id === id), 1); return delay(undefined) }
    return request<void>(`/api/admin/messages/${id}`, { method: 'DELETE' })
  },
  markRead: (id: number) => {
    if (useMocks) { const m = inbox.find((x) => x.id === id); if (m) m.read = true; return delay(undefined) }
    return request<void>(`/api/admin/messages/${id}`, { method: 'PATCH', body: JSON.stringify({ read: true }) })
  },

  /** Envoi d'image (affiche, photo, plan des locaux). Renvoie l'URL publique. */
  upload: async (file: File): Promise<string> => {
    if (useMocks) return URL.createObjectURL(file)
    const body = new FormData()
    body.append('file', file)
    return (await request<{ url: string }>('/api/admin/uploads', { method: 'POST', body })).url
  },
}
