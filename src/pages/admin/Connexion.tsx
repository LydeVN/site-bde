import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { adminApi } from '../../api/admin'
import { ApiError, useMocks } from '../../api/client'
import { logoClair } from '../../components/icons'

export default function Connexion() {
  const [email, setEmail] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [erreur, setErreur] = useState('')
  const [envoi, setEnvoi] = useState(false)
  const navigate = useNavigate()
  const retour = (useLocation().state as { retour?: string } | null)?.retour ?? '/admin'

  async function connecter(e: React.FormEvent) {
    e.preventDefault()
    setEnvoi(true); setErreur('')
    try {
      await adminApi.login(email.trim(), motDePasse)
      navigate(retour.startsWith('/admin') && retour !== '/admin/connexion' ? retour : '/admin', { replace: true })
    } catch (err) {
      setErreur(err instanceof ApiError ? err.message : 'Connexion impossible. Réessaie dans un instant.')
    } finally { setEnvoi(false) }
  }

  return (
    <div className="a-connexion">
      <form className="a-form a-connexion__carte" onSubmit={connecter}>
        <img src={logoClair} alt="BDE" width={97} height={33} />
        <h1>Administration</h1>
        {useMocks && <p className="a-alerte a-alerte--info">Mode démo : n’importe quel e-mail et mot de passe fonctionnent.</p>}
        {erreur && <p className="a-alerte a-alerte--erreur" role="alert">{erreur}</p>}
        <div className="a-champ"><label htmlFor="email">E-mail</label><input id="email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        <div className="a-champ"><label htmlFor="mdp">Mot de passe</label><input id="mdp" type="password" autoComplete="current-password" required value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} /></div>
        <button className="a-bouton" disabled={envoi}>{envoi ? 'Connexion…' : 'Se connecter'}</button>
      </form>
    </div>
  )
}
