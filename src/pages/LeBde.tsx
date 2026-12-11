import { Link } from 'react-router-dom'
import { api } from '../api'
import { useApi } from '../api/useApi'
import { CarteMembre } from '../components/Blocks'
import { iconeFleche } from '../components/icons'
import { Bouton } from '../components/ui'
import { saison } from '../config/site'

const liens = [
  { to: '/ton-avis', titre: 'Ton avis', texte: 'Le sondage en cours et les résultats publiés' },
  { to: '/le-bde/qui-sommes-nous', titre: 'Qui sommes-nous', texte: 'Ce qu’on fait et nos engagements' },
  { to: '/le-bde/anciens-bureaux', titre: 'Anciens bureaux', texte: 'Les équipes des saisons passées' },
]

export default function LeBde() {
  const { data: equipe } = useApi(() => api.team())
  const { data: evenements } = useApi(() => api.events())
  const bureau = equipe?.filter((m) => !m.isReferent) ?? []
  const chiffres = [
    { valeur: evenements?.length ?? '–', libelle: 'Événements' },
    { valeur: bureau.length || '–', libelle: 'Membres' },
    { valeur: 1, libelle: 'Croisière' },
  ]

  return (
    <div className="bde">
      <div className="conteneur bde__entete">
        <div className="bde__titres">
          <p className="meta">{saison.split(' · ')[0]}</p>
          <h1 className="display-72">Le BDE</h1>
          <p className="lead gris-700">Une équipe d’étudiants bénévoles qui organise la vie étudiante du Pôle Sup : soirées, WEI, Croisière du SUP et sorties.</p>
        </div>
        <div className="bde__chiffres">
          {chiffres.map((c) => <div key={c.libelle} className="bde__chiffre"><span>{c.valeur}</span><span className="meta gris-500">{c.libelle}</span></div>)}
        </div>
      </div>

      <section className="conteneur bde__equipe">
        <div className="bde__equipe-titre">
          <h2 className="h2">L’équipe</h2>
          <Link to="/le-bde/equipe" className="lien">Toute l’équipe et les référents</Link>
        </div>
        <div className="bde__membres">
          {bureau.slice(0, 6).map((m) => <Link key={m.id} to="/le-bde/equipe" className="bde__membre-lien"><CarteMembre membre={m} grande /></Link>)}
        </div>
      </section>

      <div className="conteneur bde__bas">
        <div className="bde__rejoindre">
          <p className="meta">Recrutement</p>
          <h2 className="h2">Rejoins l’équipe</h2>
          <p>Candidatures en avril, passation en juin. Pas besoin d’expérience.</p>
          <Bouton variante="encre" to="/le-bde/nous-rejoindre">Nous rejoindre</Bouton>
        </div>
        <ul className="liste-liens">
          {liens.map((l) => (
            <li key={l.to}>
              <Link to={l.to}>
                <div><span className="h4">{l.titre}</span><span className="gris-500">{l.texte}</span></div>
                <img src={iconeFleche} alt="" width={28} height={28} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
