import { useEffect } from 'react'
import { Bouton } from '../components/ui'

export default function NotFound() {
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'; meta.content = 'noindex'
    document.head.appendChild(meta)
    return () => { meta.remove() }
  }, [])
  return (
    <div className="conteneur introuvable">
      <div className="introuvable__affiche" aria-hidden>
        <p className="meta">Erreur · Page introuvable</p>
        <p className="introuvable__code">404</p>
        <p className="meta">Soirée annulée ?</p>
      </div>
      <div className="introuvable__message">
        <h1 className="h1">Cette page n’existe pas, ou plus.</h1>
        <p className="lead gris-500">Le lien est peut-être périmé. L’agenda, lui, est à jour.</p>
        <div className="introuvable__actions">
          <Bouton variante="encre" to="/agenda">Voir l’agenda</Bouton>
          <Bouton variante="contour" to="/">Retour à l’accueil</Bouton>
        </div>
      </div>
    </div>
  )
}
