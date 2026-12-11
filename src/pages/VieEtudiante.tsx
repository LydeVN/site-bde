import { Link } from 'react-router-dom'
import { api } from '../api'
import { useApi } from '../api/useApi'
import { iconeAttentionJaune, iconeFleche } from '../components/icons'
import { Bouton } from '../components/ui'

const assos = [
  { to: '/le-bde', titre: 'BDE', texte: 'Soirées, WEI, Croisière du SUP' },
  { to: '/vie-etudiante/bureaux-et-clubs', titre: 'Bureau des projets à impact', texte: 'Engagement et solidarité' },
  { to: '/vie-etudiante/bureaux-et-clubs', titre: 'Bureau des projets culturels', texte: 'Sorties, expos, concerts' },
]

export default function VieEtudiante() {
  const prevention = useApi(() => api.page('prevention'))
  const bonsPlans = useApi(() => api.page('bons-plans'))
  const urgences = prevention.data?.sections.flatMap((s) => s.blocks)
    .flatMap((b) => (b.type === 'numbers' ? b.items : []))
    .filter((n) => ['15', '112', '3114'].includes(n.number)) ?? []
  const plans = bonsPlans.data?.sections.flatMap((s) => s.blocks).flatMap((b) => (b.type === 'cards' ? b.items : [])).slice(0, 3) ?? []

  return (
    <div className="vie-hub">
      <div className="conteneur hub__entete">
        <h1 className="display-72">Vie étudiante</h1>
        <p className="lead gris-700">Tout ce qu’il faut savoir pour vivre le Pôle Sup, au-delà des cours.</p>
      </div>

      <div className="conteneur hub__duo">
        <Link to="/vie-etudiante/guide-de-rentree" className="hub__guide">
          <p className="meta">Rentrée 2027</p>
          <h2 className="h2">Le guide de rentrée</h2>
          <p className="hub__guide-texte">Les étapes avant la rentrée, les dix premiers jours, le plan du campus et les contacts utiles.</p>
          <span className="bouton bouton--encre">Lire le guide</span>
        </Link>
        <Link to="/vie-etudiante/prevention" className="hub__prevention">
          <p className="hub__prevention-titre"><img src={iconeAttentionJaune} alt="" width={24} height={24} /><span className="meta">Prévention · En cas d’urgence</span></p>
          {urgences.map((u) => (
            <p key={u.number} className="hub__numero"><span className="h2">{u.number}</span><span>{u.number === '112' ? 'Urgences européennes' : u.label}</span></p>
          ))}
          <span className="hub__prevention-lien">Référents du BDE et signalement anonyme</span>
        </Link>
      </div>

      <section className="conteneur hub__section">
        <h2 className="h2"><Link to="/vie-etudiante/bons-plans">Bons plans</Link></h2>
        <div className="cartes">
          {plans.map((p) => (
            <Link key={p.title} to="/vie-etudiante/bons-plans" className="carte carte--lien">
              <p className="meta gris-500">{p.kicker}</p>
              <p className="h4">{p.title}</p>
              <p className="gris-700">{p.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="conteneur hub__section">
        <h2 className="h2">Assos et bureaux</h2>
        <div className="cartes">
          {assos.map((a) => (
            <Link key={a.titre} to={a.to} className="carte carte--lien">
              <p className="h4">{a.titre}</p>
              <p className="gris-700">{a.texte}</p>
              <img src={iconeFleche} alt="" width={24} height={24} />
            </Link>
          ))}
        </div>
      </section>

      <div className="conteneur hub__pied">
        <Bouton variante="contour" taille="M" to="/vie-etudiante/faq">Questions fréquentes</Bouton>
      </div>
    </div>
  )
}
