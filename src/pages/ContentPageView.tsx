import { Link } from 'react-router-dom'
import { api } from '../api'
import { useApi } from '../api/useApi'
import { BlockView } from '../components/Blocks'
import { iconeRetour } from '../components/icons'
import NotFound from './NotFound'

/** Gabarit « page de contenu » : en-tête de page, sommaire, sections de blocs. */
export default function ContentPageView({ slug }: { slug: string }) {
  const { data: page, error, loading } = useApi(() => api.page(slug), [slug])
  if (loading) return <div className="conteneur"><p className="etat-vide">Chargement…</p></div>
  if (error || !page) return <NotFound />
  const sommaire = page.sections.filter((s) => s.title)

  return (
    <article className="article">
      <header className="article__entete">
        <div className="conteneur article__entete-inner">
          {page.back && (
            <Link to={page.back.to} className="article__retour"><img src={iconeRetour} alt="" width={24} height={24} /><span>{page.back.label}</span></Link>
          )}
          <p className="meta gris-500">{page.kicker}</p>
          <h1 className="article__titre">{page.title}</h1>
          {page.lead && <p className="article__chapo">{page.lead}</p>}
        </div>
      </header>
      <div className={page.toc ? 'conteneur article__contenu article__contenu--sommaire' : 'conteneur article__contenu'}>
        {page.toc && (
          <nav className="sommaire" aria-label="Sur cette page">
            <p className="meta gris-500">Sur cette page</p>
            {sommaire.map((s) => <a key={s.id} href={`#${s.id}`}>{s.title}</a>)}
          </nav>
        )}
        <div className="article__sections">
          {page.sections.map((s) => (
            <section key={s.id} id={s.id} className="article__section">
              {s.title && <h2 className="h3">{s.title}</h2>}
              {s.intro && <p className="gris-500">{s.intro}</p>}
              {s.blocks.map((b, i) => <BlockView key={i} block={b} />)}
            </section>
          ))}
        </div>
      </div>
    </article>
  )
}
