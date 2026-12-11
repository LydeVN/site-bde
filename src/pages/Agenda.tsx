import { useMemo, useState } from 'react'
import { api } from '../api'
import { useApi } from '../api/useApi'
import TicketCard from '../components/TicketCard'
import { Bouton, Statut } from '../components/ui'
import type { BdeEvent, EventCategory } from '../types'

type Filtre = 'tout' | EventCategory | 'gratuit'
const filtres: { id: Filtre; label: string }[] = [
  { id: 'tout', label: 'Tout' },
  { id: 'soiree', label: 'Soirées' },
  { id: 'activite', label: 'Activités' },
  { id: 'sortie', label: 'Sorties' },
  { id: 'sport', label: 'Sport' },
  { id: 'gratuit', label: 'Gratuit' },
  { id: 'etablissement', label: 'Établissement' },
]

const moisAnnee = (iso: string) => new Date(iso).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })

function grouperParMois(events: BdeEvent[]) {
  const groupes = new Map<string, BdeEvent[]>()
  for (const e of events) {
    const k = moisAnnee(e.startsAt)
    groupes.set(k, [...(groupes.get(k) ?? []), e])
  }
  return [...groupes]
}

function GrandEvenement({ e }: { e: BdeEvent }) {
  return (
    <article className="grand-evt">
      <div className="grand-evt__texte">
        <p className="meta">{e.highlightKicker}</p>
        <h3 className="grand-evt__titre">{e.title}</h3>
        <p className="grand-evt__sous-titre">{e.highlightSubtitle}</p>
      </div>
      <div className="grand-evt__actions">
        {e.placesLeft != null && <Statut statut="dernieres" libelle={`${e.placesLeft} places restantes`} />}
        <Bouton to={`/agenda/${e.slug}`}>Voir l’événement</Bouton>
      </div>
    </article>
  )
}

export default function Agenda() {
  const [passes, setPasses] = useState(false)
  const { data, error, loading } = useApi(() => api.events({ past: passes }), [passes])
  const [filtre, setFiltre] = useState<Filtre>('tout')

  const liste = useMemo(() => (data ?? [])
    .filter((e) => filtre === 'tout' || (filtre === 'gratuit' ? !e.priceCents : e.category === filtre))
    .sort((a, b) => (passes ? b.startsAt.localeCompare(a.startsAt) : a.startsAt.localeCompare(b.startsAt))), [data, filtre, passes])

  return (
    <div className="agenda">
      <div className="conteneur agenda__entete">
        <div className="agenda__titre-ligne">
          <div className="agenda__titre">
            <h1 className="display-72">{passes ? 'Archives' : 'Agenda'}</h1>
            <p className="agenda__resume">
              Saison 2026–27 · {data ? `${data.length} événement${data.length > 1 ? 's' : ''} ${passes ? 'passés' : 'à venir'}` : '…'}
            </p>
          </div>
          <Bouton variante="contour" taille="M" href={api.calendarFeedUrl()}>S’abonner à l’agenda</Bouton>
        </div>
        <div className="filtres" role="group" aria-label="Filtrer les événements">
          {filtres.map((f) => (
            <button key={f.id} className="filtre" aria-pressed={filtre === f.id} onClick={() => setFiltre(f.id)}>{f.label}</button>
          ))}
        </div>
      </div>

      <div className="conteneur agenda__liste">
        {error ? <p className="etat-erreur">Impossible de charger l’agenda.</p>
          : !loading && liste.length === 0 ? (
            <div className="agenda__vide">
              <p className="h4">Rien de prévu pour l’instant.</p>
              <p className="gris-500">De nouveaux événements arrivent bientôt. Suis-nous sur Instagram pour ne rien rater.</p>
            </div>
          )
          : grouperParMois(liste).map(([mois, evts]) => (
            <section key={mois} className="mois" aria-label={mois}>
              <div className="mois__titre"><p className="meta">{mois}</p><span /></div>
              <div className="mois__evts">
                {evts.filter((e) => e.highlight).map((e) => <GrandEvenement key={e.id} e={e} />)}
                <div className="grille-billets">
                  {evts.filter((e) => !e.highlight).map((e) => <TicketCard key={e.id} event={e} />)}
                </div>
              </div>
            </section>
          ))}
      </div>

      <div className="agenda__pied">
        <Bouton variante="contour" taille="M" onClick={() => { setPasses(!passes); setFiltre('tout') }}>
          {passes ? 'Voir les événements à venir' : 'Voir les événements passés'}
        </Bouton>
      </div>
    </div>
  )
}
