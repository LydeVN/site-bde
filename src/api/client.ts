// Client HTTP unique vers l'API Symfony.
// VITE_API_URL=mock (ou absent) : données de démonstration (src/mocks), sans serveur.
// VITE_API_URL vide : API sur le même domaine que le site (en dev, Vite la relaie : voir vite.config.ts).
// VITE_API_URL=https://api.exemple.fr : API sur un autre domaine (CORS à configurer côté Symfony).

const RAW = import.meta.env.VITE_API_URL ?? 'mock'
export const useMocks = RAW === 'mock'
export const API_URL = useMocks ? '' : RAW.replace(/\/$/, '')

export class ApiError extends Error {
  status: number
  /** Erreurs par champ renvoyées par l'API (422). */
  errors: Record<string, string>
  constructor(status: number, message: string, errors: Record<string, string> = {}) {
    super(message)
    this.status = status
    this.errors = errors
  }
}

/** En-tête exigé par l'API sur toute écriture (protection CSRF). */
export const CSRF_HEADER = { 'X-Requested-With': 'fetch' }

export async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const isForm = init.body instanceof FormData
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    credentials: 'include', // cookie de session admin et cookie anonyme de vote
    headers: { ...(isForm ? {} : { 'Content-Type': 'application/json' }), Accept: 'application/json', ...CSRF_HEADER, ...init.headers },
  })
  if (!res.ok) {
    let body: { message?: string; errors?: Record<string, string> } = {}
    try { body = await res.json() } catch { /* réponse non JSON */ }
    throw new ApiError(res.status, body.message ?? 'Erreur réseau. Réessaie dans un instant.', body.errors)
  }
  if (res.status === 204) return undefined as T
  return res.json() as Promise<T>
}
