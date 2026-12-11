import { Link } from 'react-router-dom'
import { api } from '../api'
import { useApi } from '../api/useApi'
import { BlockView, CarteMembre } from '../components/Blocks'
import { iconeRetour } from '../components/icons'

/** L'équipe : bureau + référents par filière, gérés dans l'admin (Équipe). */
export default function Equipe() {
  const { data: equipe, loading } = useApi(() => api.team())
  const bureau = equipe?.filter((m) => !m.isReferent) ?? []
  const referents = equipe?.filter((m) => m.isReferent) ?? []

  return (
    <article className="article">
      <header className="article__entete">
        <div className="conteneur article__entete-inner">
          <Link to="/le-bde" className="article__retour"><img src={iconeRetour} alt="" width={24} height={24} /><span>Le BDE</span></Link>
          <p className="meta gris-500">Le BDE · L’équipe</p>
          <h1 className="article__titre">Le bureau 2026–27</h1>
          <p className="article__chapo">Des étudiants bénévoles, élus en juin pour un an. Tu peux écrire à chacun depuis la page Contact.</p>
        </div>
      </header>
      <div className="conteneur article__contenu">
        <div className="article__sections">
          {loading && <p className="etat-vide">Chargement…</p>}
          <section className="article__section">
            <h2 className="h3">Le bureau</h2>
            <div className="membres">{bureau.map((m) => <CarteMembre key={m.id} membre={m} />)}</div>
          </section>
          {referents.length > 0 && (
            <section className="article__section" id="referents">
              <h2 className="h3">Les référents par filière</h2>
              <p className="gris-500">Ton premier contact pour toute question sur ta promo, les événements ou une situation à signaler.</p>
              <div className="membres">{referents.map((m) => <CarteMembre key={m.id} membre={m} />)}</div>
            </section>
          )}
          <BlockView block={{ type: 'callout', icon: 'bulle', title: 'Le bureau change chaque année.', text: 'Les candidatures ouvrent en avril pour l’année suivante.', link: { label: 'Nous rejoindre', to: '/le-bde/nous-rejoindre' } }} />
        </div>
      </div>
    </article>
  )
}
