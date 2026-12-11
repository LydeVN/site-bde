// Données de démonstration (reprises de la maquette), remplacées par l'API Symfony en production.
import type { Faq, Album, Announcement, BdeEvent, Countdown, ExternalLink, Poll, TeamMember } from '../types'

/** Images de démo, servies depuis public/demo (préfixées si le site est publié dans un sous-dossier). */
const DEMO = import.meta.env.BASE_URL + 'demo/'

const inDays = (d: number, h = 18, m = 0) => {
  const date = new Date()
  date.setDate(date.getDate() + d)
  date.setHours(h, m, 0, 0)
  return date.toISOString()
}

export const announcements: Announcement[] = [
  { id: 1, title: 'Inscriptions croisière ouvertes', body: 'Places limitées, inscription via la billetterie.', important: true, publishedAt: inDays(-1), link: '/agenda/croisiere-du-sup' },
]

const faqsSoiree: Faq[] = [
  { question: 'Je peux payer sur place ?', answer: 'Oui, dans la limite des places restantes. La prévente en ligne reste moins chère et garantit ta place.' },
  { question: 'Mon billet est-il nominatif ?', answer: 'Oui. Une pièce d’identité est demandée à l’entrée.' },
  { question: 'Et si je ne peux plus venir ?', answer: 'Écris-nous au moins 48 h avant : on peut transférer ton billet à un autre étudiant.' },
]

export const events: BdeEvent[] = [
  { id: 1, slug: 'afterwork-mi-semaine', drinks: [{ label: 'Bière pression (25 cl)', priceCents: 300 }, { label: 'Verre de vin', priceCents: 350 }, { label: 'Soft', priceCents: 200 }], title: 'Afterwork de mi-semaine', startsAt: inDays(1, 19), location: 'Le Comptoir, Annonay', source: 'bde', category: 'soiree', posterUrl: DEMO + 'affiche-afterwork.webp', priceCents: 500, status: 'ouverte' },
  { id: 2, slug: 'soiree-de-printemps', drinks: [{ label: 'Bière pression (25 cl)', priceCents: 300 }, { label: 'Cocktail du soir', priceCents: 600 }, { label: 'Soft', priceCents: 150 }, { label: 'Eau', priceCents: null }], title: 'Soirée de printemps', startsAt: inDays(3, 22), location: 'Le Caps, Davézieux', source: 'bde', category: 'soiree', posterUrl: DEMO + 'affiche-printemps.webp', priceCents: 800, status: 'dernieres', placesLeft: 12, featured: true, ticketUrl: 'https://www.helloasso.com/',
    endsAt: inDays(4, 3), address: 'Le Caps, 425 chemin du Mas, Davézieux',
    description: 'La soirée qui lance le printemps : DJ du BDE et dress code en couleurs.',
    infos: [
      { label: 'Dress code', value: 'Couleurs de printemps, tenue libre' },
      { label: 'À apporter', value: 'Pièce d’identité et billet sur ton téléphone' },
      { label: 'Âge', value: '18 ans minimum' },
      { label: 'Interdit', value: 'Bouteilles et verre à l’entrée' },
    ],
    prevention: 'Deux référents du BDE sont présents toute la soirée, repérables à leur brassard jaune. Eau gratuite au bar.',
    faqs: faqsSoiree },
  { id: 3, slug: 'tournoi-de-futsal', title: 'Tournoi de futsal', startsAt: inDays(5, 14), location: 'Gymnase du campus', source: 'bde', category: 'sport', posterUrl: DEMO + 'affiche-futsal.webp', priceCents: 0, status: 'ouverte' },
  { id: 4, slug: 'sortie-bowling', title: 'Sortie bowling', startsAt: inDays(17, 18), location: 'Bowling, Davézieux', source: 'bde', category: 'sortie', posterUrl: DEMO + 'affiche-bowling.webp', priceCents: 600, status: 'bientot' },
  { id: 6, slug: 'croisiere-du-sup', title: 'Croisière du SUP', startsAt: inDays(40, 9), endsAt: inDays(43, 18), location: 'Port de Marseille', source: 'bde', category: 'sortie', priceCents: 44900, status: 'dernieres', placesLeft: 38,
    highlight: true, highlightKicker: 'Grand événement · 12 → 15 avril', highlightSubtitle: 'Marseille → Savone → Barcelone · 449 € par personne',
    description: 'Quatre jours en mer avec le BDE : Marseille, Savone, Barcelone.', ticketUrl: 'https://www.helloasso.com/' },
  { id: 7, slug: 'afterwork-fin-annee', drinks: [{ label: 'Bière pression (25 cl)', priceCents: 300 }, { label: 'Vin chaud', priceCents: 250 }, { label: 'Soft', priceCents: 200 }], title: 'Afterwork de fin d’année', startsAt: inDays(48, 18), location: 'Le Comptoir, Annonay', source: 'bde', category: 'soiree', posterUrl: DEMO + 'affiche-afterwork-fin.webp', priceCents: 500, status: 'bientot' },
  { id: 8, slug: 'soiree-karaoke', drinks: [{ label: 'Bière (25 cl)', priceCents: 350 }, { label: 'Cocktail sans alcool', priceCents: 400 }, { label: 'Soft', priceCents: 200 }, { label: 'Eau', priceCents: null }], title: 'Soirée karaoké', startsAt: inDays(49, 20), location: 'La Cave, Annonay', source: 'bde', category: 'soiree', posterUrl: DEMO + 'affiche-karaoke.webp', priceCents: 400, status: 'complet' },
  { id: 9, slug: 'soiree-rentree', drinks: [{ label: 'Bière pression (25 cl)', priceCents: 300 }, { label: 'Pichet de cocktail (1 L)', priceCents: 1200 }, { label: 'Soft', priceCents: 150 }, { label: 'Eau', priceCents: null }], title: 'Soirée de rentrée', startsAt: inDays(-60, 22), location: 'Le Caps, Davézieux', source: 'bde', category: 'soiree', posterUrl: DEMO + 'affiche-printemps.webp', priceCents: 800, status: 'passe' },
  { id: 5, slug: 'reunion-information', title: 'Réunion d’information', startsAt: inDays(8, 12, 30), location: 'Amphi A', source: 'etablissement', category: 'etablissement', priceCents: 0, status: 'ouverte' },
]

export const countdown: Countdown = {
  label: 'Croisière du SUP',
  kicker: 'Grand événement · Inscriptions ouvertes',
  subtitle: '12 → 15 avril 2027 · Marseille → Savone → Barcelone',
  subtitleShort: 'Marseille · Savone · Barcelone',
  targetDate: '2027-04-12T09:00:00+02:00',
  link: '/agenda/croisiere-du-sup',
}

export const album: Album = {
  caption: 'Croisière du SUP · novembre 2025',
  photos: [
    { url: DEMO + 'photo-1.webp', alt: 'Escale au port' },
    { url: DEMO + 'photo-2.webp', alt: 'Galerie marchande' },
    { url: DEMO + 'photo-3.webp', alt: 'Passage couvert' },
  ],
}

export const team: TeamMember[] = [
  { id: 1, name: 'Lina M.', role: 'Présidente', detail: 'En 3e année', isReferent: false },
  { id: 2, name: 'Hugo R.', role: 'Trésorier', detail: 'En 2e année', isReferent: false },
  { id: 3, name: 'Sarah B.', role: 'Secrétaire', detail: 'En 2e année', isReferent: false },
  { id: 4, name: 'Yanis K.', role: 'Événementiel', detail: 'En 3e année', isReferent: false },
  { id: 5, name: 'Chloé D.', role: 'Communication', detail: 'En 1re année', isReferent: false },
  { id: 6, name: 'Mathis L.', role: 'Partenariats', detail: 'En 2e année', isReferent: false },
  { id: 7, name: 'Inès T.', role: 'Prévention', detail: 'En 2e année', isReferent: false },
  { id: 8, name: 'Noah P.', role: 'Croisière', detail: 'En 3e année', isReferent: false },
  { id: 9, name: 'Prénom N.', role: 'Référent·e', filiere: 'Filière 1', isReferent: true },
  { id: 10, name: 'Prénom N.', role: 'Référent·e', filiere: 'Filière 2', isReferent: true },
  { id: 11, name: 'Prénom N.', role: 'Référent·e', filiere: 'Filière 3', isReferent: true },
  { id: 12, name: 'Prénom N.', role: 'Référent·e', filiere: 'Filière 4', isReferent: true },
]

export const polls: Poll[] = [
  {
    id: 1, status: 'open',
    question: 'Quel thème pour le Gala du SUP ?',
    closesAt: inDays(6, 23, 59),
    responsesCount: 128,
    options: [
      { id: 1, label: 'Années 2000', votes: 54 },
      { id: 2, label: 'Tropical', votes: 41 },
      { id: 3, label: 'Tout en blanc', votes: 33 },
    ],
  },
  {
    id: 2, status: 'closed',
    question: 'Quelle sortie pour mars ?',
    closesAt: '2027-02-01T23:59:00+01:00',
    responsesCount: 212,
    decision: 'Sortie bowling le jeudi 25 mars.',
    options: [
      { id: 4, label: 'Bowling', votes: 114 },
      { id: 5, label: 'Laser game', votes: 66 },
      { id: 6, label: 'Karting', votes: 32 },
    ],
  },
  {
    id: 3, status: 'closed',
    question: 'Quel thème pour la rentrée ?',
    closesAt: '2026-09-20T23:59:00+02:00',
    responsesCount: 163,
    decision: 'Thème plage le samedi 26 septembre.',
    options: [
      { id: 7, label: 'Plage', votes: 77 },
      { id: 8, label: 'Néon', votes: 54 },
      { id: 9, label: 'Western', votes: 32 },
    ],
  },
]

export const links: ExternalLink[] = [
  { id: 1, label: 'Instagram', description: 'Pour les questions rapides', url: 'https://www.instagram.com/', kind: 'reseau', icon: 'instagram' },
  { id: 2, label: 'Rencontrer le BDE', description: 'Sur rendez-vous, sur le campus', url: 'mailto:bde@exemple.fr?subject=Rendez-vous', kind: 'contact', icon: 'calendrier' },
  { id: 3, label: 'Signaler un problème', description: 'Référents prévention, anonyme', url: '/vie-etudiante/prevention#signaler', kind: 'contact', icon: 'bulle' },
  { id: 4, label: 'Réserver une salle', description: 'Formulaire de réservation', url: '#', kind: 'formulaire', icon: 'formulaire' },
]
