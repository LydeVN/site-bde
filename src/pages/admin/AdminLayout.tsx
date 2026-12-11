import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { adminApi } from '../../api/admin'
import { useMocks } from '../../api/client'
import { logoClair } from '../../components/icons'
import { lienAssistance } from '../../config/site'

const sections = [
  { to: 'messages', label: 'Messages' },
  { to: 'annonces', label: 'Annonces' },
  { to: 'evenements', label: 'Événements' },
  { to: 'sondages', label: 'Sondages' },
  { to: 'pages', label: 'Pages et guide' },
  { to: 'equipe', label: 'Équipe' },
  { to: 'liens', label: 'Liens et formulaires' },
  { to: 'accueil', label: 'Accueil' },
]

/** Espace d'administration : accessible uniquement aux comptes admin connectés. */
export default function AdminLayout() {
  const [compte, setCompte] = useState<{ email: string } | null | undefined>(undefined)
  const navigate = useNavigate()
  const { pathname } = useLocation()

  useEffect(() => {
    adminApi.me().then((c) => {
      setCompte(c)
      if (!c) navigate('/admin/connexion', { replace: true, state: { retour: pathname } })
    })
  }, [navigate, pathname])

  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'; meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    return () => { meta.remove() }
  }, [])

  if (!compte) return <div className="admin-chargement">Chargement…</div>

  async function deconnexion() {
    await adminApi.logout()
    navigate('/admin/connexion', { replace: true })
  }

  return (
    <div className="admin">
      <aside className="admin-nav">
        <img src={logoClair} alt="BDE" width={80} height={27} />
        <p className="a-aide">Administration</p>
        <nav aria-label="Administration">
          {sections.map((s) => <NavLink key={s.to} to={s.to}>{s.label}</NavLink>)}
        </nav>
        <a className="a-assistance" href={lienAssistance(pathname.split('/')[2])} target="_blank" rel="noreferrer">
          <span className="a-assistance__badge">Prioritaire</span>
          <strong>Assistance du site ↗</strong>
          <span>Un bug, une question, une évolution ? Ouvrez un ticket, il est traité en priorité.</span>
        </a>
        <div className="admin-nav__pied">
          <a href={import.meta.env.BASE_URL} target="_blank" rel="noreferrer">Voir le site ↗</a>
          <p className="a-aide">{compte.email}</p>
          <button className="a-lien" onClick={deconnexion}>Se déconnecter</button>
        </div>
      </aside>
      <main className="admin-content">
        {useMocks && <p className="a-alerte a-alerte--info">Mode démo : aucune API branchée, les modifications sont perdues au rechargement.</p>}
        <Outlet />
      </main>
    </div>
  )
}
