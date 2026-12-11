import { Link } from 'react-router-dom'
import { api } from '../api'
import { useApi } from '../api/useApi'
import Countdown from '../components/Countdown'
import TicketCard from '../components/TicketCard'
import { Bouton, LienFleche, Statut } from '../components/ui'
import { iconeFleche } from '../components/icons'
import { formatCourt, formatHeure, formatJour } from '../lib/format'
import { useIsMobile } from '../lib/useMediaQuery'

const raccourcis = [
  { to: '/vie-etudiante/guide-de-rentree', titre: 'Guide de rentrée', texte: 'Tout pour bien démarrer au Pôle Sup' },
  { to: '/vie-etudiante/bons-plans', titre: 'Bons plans', texte: 'Les astuces des étudiants, à Annonay et autour' },
  { to: '/vie-etudiante/prevention', titre: 'Prévention et bien-être', texte: 'Contacts utiles, avant chaque soirée' },
]

export default function Home() {
  const mobile = useIsMobile()
  const une = useApi(api.featuredEvent)
  const evts = useApi(() => api.events())
  const cd = useApi(api.countdown)
  const polls = useApi(api.polls)
  const album = useApi(api.album)
  const ouverts = polls.data?.filter((p) => p.status === 'open') ?? []
  const sondage = ouverts.find((p) => !p.hasVoted) ?? ouverts[0]
  const annonces = useApi(api.announcements)
  const maintenant = new Date().toISOString()
  const annonce = annonces.data?.find((a) => a.important && a.publishedAt <= maintenant && (!a.expiresAt || a.expiresAt > maintenant))
  const aVenir = (evts.data ?? []).filter((e) => !e.highlight).slice(0, mobile ? 3 : 4)

  return (
    <div className="accueil">
      {annonce && (
        <div className="annonce" role="region" aria-label="Annonce">
          <div className="conteneur annonce__inner">
            <span className="meta">Annonce</span>
            <p><strong>{annonce.title}</strong>{annonce.body && ` · ${annonce.body}`}</p>
            {annonce.link && (annonce.link.startsWith('/')
              ? <Link className="lien" to={annonce.link}>En savoir plus</Link>
              : <a className="lien" href={annonce.link} target="_blank" rel="noreferrer">En savoir plus</a>)}
          </div>
        </div>
      )}
      {une.data && (
        <section className="une" aria-labelledby="une-titre">
          <div className="une__inner">
            {mobile && <p className="meta">À la une · Cette semaine</p>}
            <div className="une__corps">
              <div className="une__affiche">{une.data.posterUrl && <img src={une.data.posterUrl} alt={`Affiche : ${une.data.title}`} />}</div>
              <div className="une__texte">
                {!mobile && <p className="meta">À la une · Cette semaine</p>}
                <p className="une__date">{formatJour(une.data.startsAt)}</p>
                <h1 id="une-titre" className="une__titre">{une.data.title}</h1>
                <p className="une__lieu">{formatHeure(une.data.startsAt)} · {une.data.location}</p>
                <Statut statut={une.data.status}
                  libelle={une.data.status === 'dernieres' && une.data.placesLeft && !mobile ? `Dernières places · ${une.data.placesLeft} restantes` : undefined} />
                {!mobile && (
                  <div className="une__actions">
                    {une.data.ticketUrl ? <Bouton href={une.data.ticketUrl}>Prendre ma place</Bouton> : <Bouton to={`/agenda/${une.data.slug}`}>Voir l’événement</Bouton>}
                    <Bouton variante="principal" to="/agenda">Voir l’agenda</Bouton>
                  </div>
                )}
              </div>
            </div>
            {mobile && (une.data.ticketUrl
              ? <Bouton plein href={une.data.ticketUrl}>Prendre ma place</Bouton>
              : <Bouton plein to={`/agenda/${une.data.slug}`}>Voir l’événement</Bouton>)}
          </div>
        </section>
      )}

      <div className="accueil__sections">
        {/* Sur mobile, la croisière passe avant « À venir » */}
        {cd.data && (
          <section className="conteneur section-accueil croisiere" style={{ order: mobile ? 0 : 1 }} aria-labelledby="croisiere-titre">
            <div className="croisiere__banniere">
              <div className="croisiere__texte">
                <p className="meta croisiere__kicker">{cd.data.kicker}</p>
                <h2 id="croisiere-titre" className="croisiere__titre">{cd.data.label}</h2>
                <p className="croisiere__sous-titre">{mobile ? cd.data.subtitleShort : cd.data.subtitle}</p>
                {!mobile && cd.data.link && <div className="croisiere__cta"><Bouton variante="jaune" to={cd.data.link}>Découvrir la croisière</Bouton></div>}
              </div>
              <Countdown target={cd.data.targetDate} />
              {mobile && cd.data.link && <Bouton variante="jaune" taille="M" plein to={cd.data.link}>Découvrir la croisière</Bouton>}
            </div>
          </section>
        )}

        <section className="conteneur section-accueil" style={{ order: mobile ? 1 : 0 }} aria-labelledby="avenir-titre">
          <div className="titre-section">
            <h2 id="avenir-titre" className="h2">À venir</h2>
            <LienFleche to="/agenda">Tout l’agenda</LienFleche>
          </div>
          {evts.error ? <p className="etat-erreur">Impossible de charger l’agenda.</p>
            : aVenir.length === 0 && !evts.loading ? <p className="etat-vide">Aucun événement à venir pour le moment.</p>
            : <div className="grille-billets">{aVenir.map((e) => <TicketCard key={e.id} event={e} />)}</div>}
        </section>

        <div className="conteneur section-accueil avis-images" style={{ order: 2 }}>
          {sondage && (
            <section className="carte avis" aria-labelledby="avis-titre">
              <p className="meta gris-500">Sondage{sondage.closesAt && ` · Clôture ${formatCourt(sondage.closesAt)}`}</p>
              <h2 id="avis-titre" className="avis__titre">{sondage.question}</h2>
              <p className="avis__texte">
                Anonyme, une minute, {sondage.responsesCount} réponses.{!mobile && ' Le résultat et la décision seront publiés ici.'}
              </p>
              <div className="avis__cta"><Bouton variante="contour" taille="M" to="/ton-avis">Donner mon avis</Bouton></div>
            </section>
          )}
          {album.data && (
            <section className="images" aria-labelledby="images-titre">
              <div className="titre-section">
                <h2 id="images-titre" className="h2">En images</h2>
                <a className="lien-fleche" href="https://www.instagram.com/" target="_blank" rel="noreferrer">L’album<img src={iconeFleche} alt="" /></a>
              </div>
              <div className="images__grille">
                {album.data.photos.map((p) => <img key={p.url} src={p.url} alt={p.alt} loading="lazy" />)}
              </div>
              <p className="images__legende">{album.data.caption}</p>
            </section>
          )}
        </div>

        <section className="conteneur section-accueil vie" style={{ order: 3 }} aria-labelledby="vie-titre">
          <h2 id="vie-titre" className="h2">Vie étudiante</h2>
          <div className="vie__liste">
            {raccourcis.map((r) => (
              <Link key={r.to} to={r.to} className="vie__lien">
                <span className="vie__texte">
                  <span className="vie__titre">{r.titre}</span>
                  <span className="vie__desc">{r.texte}</span>
                </span>
                <img src={iconeFleche} alt="" width={24} height={24} />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
