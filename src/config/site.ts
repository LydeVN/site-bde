// Liens globaux du site (modifiables plus tard depuis l'admin).
export const navigation = [
  { to: '/agenda', label: 'Agenda' },
  { to: '/vie-etudiante', label: 'Vie étudiante' },
  { to: '/le-bde', label: 'Le BDE' },
  { to: '/ton-avis', label: 'Ton avis' },
]

export const liensExternes = {
  instagram: 'https://www.instagram.com/',
  siteCampus: '#', // URL du site du campus à fournir
}

export const saison = 'Saison 2026–27 · Site tenu par le BDE'

/**
 * Assistance prioritaire (bouton dans l'admin), vers la page de contact du développeur.
 * Réglable sans toucher au code via VITE_ASSISTANCE_URL et VITE_ASSISTANCE_SITE.
 */
export const assistance = {
  url: import.meta.env.VITE_ASSISTANCE_URL || 'https://assistance.itiselys.fr/fr',
  site: import.meta.env.VITE_ASSISTANCE_SITE || 'bde_sd', // identifiant du site client
}

/** Lien d'assistance avec les paramètres du ticket (aucune donnée personnelle). */
export function lienAssistance(section?: string) {
  const u = new URL(assistance.url)
  u.searchParams.set('site', assistance.site)
  u.searchParams.set('priorite', 'prioritaire')
  u.searchParams.set('origine', 'admin')
  if (section) u.searchParams.set('section', section)
  return u.toString()
}
