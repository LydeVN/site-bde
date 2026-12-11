// Modèles partagés avec l'API Symfony (à garder alignés avec les entités Doctrine).

export type EventSource = 'bde' | 'etablissement'
export type EventStatus = 'ouverte' | 'dernieres' | 'bientot' | 'complet' | 'passe'
export type EventCategory = 'soiree' | 'activite' | 'sortie' | 'sport' | 'etablissement'

export interface Faq {
  question: string
  answer: string
}

export interface Announcement {
  id: number
  title: string
  body: string
  important: boolean
  publishedAt: string // ISO 8601
  expiresAt?: string
  link?: string
}

export interface BdeEvent {
  id: number
  slug: string
  title: string
  description?: string
  startsAt: string // ISO 8601
  endsAt?: string
  location: string
  address?: string
  source: EventSource
  category: EventCategory
  posterUrl?: string
  /** Grand événement (ex. croisière) : carte jaune pleine largeur dans l'agenda. */
  highlight?: boolean
  highlightKicker?: string
  highlightSubtitle?: string
  /** Bloc « À savoir » : couples libellé / valeur. */
  infos?: { label: string; value: string }[]
  prevention?: string
  faqs?: Faq[]
  priceCents: number | null // null ou 0 = gratuit
  /** Carte des boissons (soirées) : prix en centimes, null ou 0 = gratuit. */
  drinks?: { label: string; priceCents: number | null }[]
  status: EventStatus
  placesLeft?: number
  /** Lien externe de billetterie (HelloAsso) — pas de paiement intégré en V1. */
  ticketUrl?: string
  featured?: boolean
}

export interface Countdown {
  label: string
  kicker: string // « Grand événement · Inscriptions ouvertes »
  subtitle: string // « 12 → 15 avril 2027 · Marseille → Savone → Barcelone »
  subtitleShort: string // version mobile
  targetDate: string // ISO 8601
  link?: string
}

export interface TeamMember {
  id: number
  name: string
  role: string
  filiere?: string
  isReferent: boolean
  /** Ligne d'info sous le rôle, ex. « En 3e année ». */
  detail?: string
  photoUrl?: string
}

export interface Contact {
  id: number
  name: string
  role: string
  office?: string
  email?: string
  phone?: string
  category: string
}

export interface Place {
  id: number
  name: string
  description: string
  office?: string
  x?: number // position sur le plan en % (0-100)
  y?: number
}

export interface PollOption {
  id: number
  label: string
  votes: number
}

export interface Poll {
  id: number
  question: string
  description?: string
  closesAt?: string
  responsesCount: number
  options: PollOption[]
  hasVoted?: boolean
  /** open : vote possible ; closed : résultats publiés. */
  status: 'open' | 'closed'
  /** Décision prise par le bureau, affichée avec les résultats. */
  decision?: string
}

export interface Album {
  caption: string
  photos: { url: string; alt: string }[]
}

export interface ExternalLink {
  id: number
  label: string
  url: string
  kind: 'contact' | 'formulaire' | 'reseau'
  description?: string
  icon?: 'instagram' | 'calendrier' | 'bulle' | 'formulaire'
}

export interface ContactMessage {
  subject: string
  message: string
  email: string
}

/* ===== Pages de contenu (Vie étudiante, Le BDE, mentions légales…) éditables depuis l'admin ===== */

export type Block =
  | { type: 'text'; text: string }
  | { type: 'steps'; items: { title: string; text: string }[] }
  | { type: 'bullets'; items: string[] }
  | { type: 'numbers'; tone: 'encre' | 'clair'; items: { label: string; number: string }[] }
  | { type: 'callout'; icon: 'bulle' | 'attention'; title: string; text: string; link?: { label: string; to: string } }
  | { type: 'cards'; items: { kicker?: string; title: string; text: string; to?: string; linkLabel?: string }[] }
  | { type: 'faq'; items: Faq[] }
  | { type: 'map'; imageUrl?: string; places: Place[] }
  | { type: 'contacts'; items: Contact[] }
  | { type: 'members'; items: TeamMember[] }
  | { type: 'stats'; items: { value: string; label: string }[] }
  | { type: 'links'; items: { label: string; to: string }[] }
  | { type: 'timeline'; items: { year: string; title: string; text: string }[] }
  | { type: 'cta'; label: string; to: string; note?: string }

export interface PageSection {
  id: string
  title?: string
  intro?: string
  blocks: Block[]
}

export interface ContentPage {
  slug: string
  kicker: string
  title: string
  lead?: string
  back?: { label: string; to: string }
  /** Sommaire « Sur cette page » à gauche (desktop). */
  toc?: boolean
  sections: PageSection[]
}

/** Message reçu via le formulaire de contact ou la boîte à idées (visible dans l'admin uniquement). */
export interface InboxMessage {
  id: number
  kind: 'contact' | 'idee'
  subject?: string
  email?: string
  message: string
  receivedAt: string
  read: boolean
}
