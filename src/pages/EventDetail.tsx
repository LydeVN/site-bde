import { Link, useParams } from 'react-router-dom'
import { api } from '../api'
import { useApi } from '../api/useApi'
import FaqList from '../components/Faq'
import { iconeAttention, iconeCalendrier, iconeLieu, iconeRetour } from '../components/icons'
import { Bouton, Statut } from '../components/ui'
import { downloadIcs, itineraireUrl } from '../lib/calendar'
import { formatPrix, formatPrixCourt } from '../lib/format'
import NotFound from './NotFound'

const dateLongue = (iso: string) => {
  const s = new Date(iso).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  return s[0].toUpperCase() + s.slice(1)
}
const heure = (iso: string) => {
  const d = new Date(iso)
  return `${d.getHours()} h${d.getMinutes() ? ` ${String(d.getMinutes()).padStart(2, '0')}` : ''}`
}

async function partager(title: string) {
  const url = location.href
  if (navigator.share) await navigator.share({ title, url }).catch(() => {})
  else await navigator.clipboard?.writeText(url)
}

export default function EventDetail() {
  const { slug = '' } = useParams()
  const { data: e, error, loading } = useApi(() => api.event(slug), [slug])
  if (loading) return <div className="conteneur fiche"><p className="etat-vide">Chargement…</p></div>
  if (error || !e) return <NotFound />

  const passe = e.status === 'passe'
  const prix = formatPrix(e.priceCents)
  const libelleStatut = e.status === 'dernieres' && e.placesLeft ? `Dernières places · ${e.placesLeft} restantes` : undefined

  return (
    <div className={passe ? 'fiche fiche--passe' : 'fiche'}>
      <div className="conteneur">
        <Link to="/agenda" className="fiche__retour"><img src={iconeRetour} alt="" width={20} height={20} />Agenda</Link>
        <div className="fiche__haut">
          {e.posterUrl && <div className="fiche__affiche"><img src={e.posterUrl} alt={`Affiche : ${e.title}`} /></div>}
          <div className="fiche__infos">
            <Statut statut={e.status} libelle={libelleStatut} />
            <h1 className="h1">{e.title}</h1>
            {e.description && <p className="lead gris-700">{e.description}</p>}
            <div className="fiche__lignes">
              <div className="fiche__ligne">
                <img src={iconeCalendrier} alt="" width={28} height={28} />
                <div><p className="meta gris-500">Quand</p><p className="fiche__valeur">{dateLongue(e.startsAt)} · {heure(e.startsAt)}{e.endsAt && ` – ${heure(e.endsAt)}`}</p></div>
                {!passe && <button className="lien" onClick={() => downloadIcs(e)}>Ajouter à mon agenda</button>}
              </div>
              <div className="fiche__ligne">
                <img src={iconeLieu} alt="" width={28} height={28} />
                <div><p className="meta gris-500">Où</p><p className="fiche__valeur">{e.address ?? e.location}</p></div>
                <a className="lien" href={itineraireUrl(e.address ?? e.location)} target="_blank" rel="noreferrer">Itinéraire</a>
              </div>
            </div>
            {!passe && (
              <div className="fiche__achat">
                <p className="fiche__prix"><span className="h3">{prix.montant}</span>
                  <span className="meta gris-500">{prix.mention(false)}{e.placesLeft ? ` · ${e.placesLeft} places restantes` : ''}</span></p>
                {e.ticketUrl && e.status !== 'complet' && e.status !== 'bientot' && (
                  <>
                    <div><Bouton variante="principal" href={e.ticketUrl}>Prendre ma place</Bouton></div>
                    <p className="petit gris-500">Paiement sécurisé sur HelloAsso.</p>
                  </>
                )}
              </div>
            )}
            <div><Bouton variante="contour" taille="M" onClick={() => partager(e.title)}>Partager</Bouton></div>
          </div>
        </div>
      </div>

      {(e.drinks?.length || e.infos?.length || e.prevention || e.faqs?.length) ? (
        <div className="conteneur fiche__bas">
          {e.drinks?.length ? (
            <section className="fiche__carte" aria-labelledby="carte-titre">
              <h2 id="carte-titre" className="h3">La carte</h2>
              <ul>
                {e.drinks.map((b, i) => (
                  <li key={i}><span>{b.label}</span><span className="fiche__carte-pointilles" aria-hidden /><span className="fiche__carte-prix">{formatPrixCourt(b.priceCents)}</span></li>
                ))}
              </ul>
              <p className="meta gris-500">Avec modération.</p>
            </section>
          ) : null}
          {e.infos?.length ? (
            <section className="fiche__savoir">
              <h2 className="h3">À savoir</h2>
              {e.infos.map((i) => <div key={i.label}><p className="meta gris-500">{i.label}</p><p>{i.value}</p></div>)}
            </section>
          ) : null}
          {e.prevention && (
            <Link to="/vie-etudiante/prevention" className="encart-prevention">
              <p className="encart-prevention__titre"><img src={iconeAttention} alt="" width={22} height={22} /><span className="meta">Prévention</span></p>
              <p>{e.prevention}</p>
              <p className="encart-prevention__lien">Contacts utiles et page prévention</p>
            </Link>
          )}
          {e.faqs?.length ? (
            <section className="fiche__questions">
              <h2 className="h3">Questions</h2>
              <FaqList items={e.faqs} />
            </section>
          ) : null}
        </div>
      ) : <div className="fiche__espace" />}
    </div>
  )
}
