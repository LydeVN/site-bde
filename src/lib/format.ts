const jour = new Intl.DateTimeFormat('fr-FR', { weekday: 'short' })
const jourLong = new Intl.DateTimeFormat('fr-FR', { weekday: 'short', day: 'numeric', month: 'long' })

const sansPoint = (s: string) => s.replace('.', '')

/** Mois en capitales, abrégé au-delà de 5 lettres (« MARS », « DÉC. ») pour tenir sur une ligne. */
function mois(d: Date) {
  const long = d.toLocaleDateString('fr-FR', { month: 'long' })
  return (long.length > 5 ? d.toLocaleDateString('fr-FR', { month: 'short' }) : long).toUpperCase()
}

/** « MAR 9 MARS · 19 H » */
export function formatMeta(iso: string) {
  const d = new Date(iso)
  const j = sansPoint(jour.format(d)).toUpperCase()
  const m = d.getMinutes()
  return `${j} ${d.getDate()} ${mois(d)} · ${d.getHours()} H${m ? ` ${String(m).padStart(2, '0')}` : ''}`
}

/** « JEU 11 MARS » */
export function formatJour(iso: string) {
  const d = new Date(iso)
  return `${sansPoint(jour.format(d)).toUpperCase()} ${d.getDate()} ${mois(d)}`
}

/** « 22 h » */
export function formatHeure(iso: string) {
  const d = new Date(iso)
  const m = d.getMinutes()
  return `${d.getHours()} h${m ? ` ${String(m).padStart(2, '0')}` : ''}`
}

export function formatDateLongue(iso: string) {
  return sansPoint(jourLong.format(new Date(iso)))
}

/** « dim. 14 mars » */
export function formatCourt(iso: string) {
  return new Date(iso).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'long' })
}

export function formatPrix(cents: number | null | undefined) {
  if (!cents) return { montant: '0 €', mention: () => 'GRATUIT' }
  const euros = cents % 100 ? (cents / 100).toFixed(2).replace('.', ',') : String(cents / 100)
  return { montant: `${euros} €`, mention: (mobile: boolean) => (mobile ? 'PAR PERS.' : 'PAR PERSONNE') }
}

/** Prix court d'une boisson : « 3 € », « 2,50 € » ou « Gratuit ». */
export function formatPrixCourt(cents: number | null | undefined) {
  if (!cents) return 'Gratuit'
  return `${cents % 100 ? (cents / 100).toFixed(2).replace('.', ',') : cents / 100} €`
}
