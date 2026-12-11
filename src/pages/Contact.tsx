import { useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'
import { ApiError } from '../api/client'
import { useApi } from '../api/useApi'
import { iconeBulle, iconeCalendrier, iconeChevron, iconeErreur, iconeFleche, iconeInstagram, iconeMenu } from '../components/icons'
import { Bouton } from '../components/ui'
import type { ExternalLink } from '../types'

const sujets = ['Question sur un événement', 'Billetterie et remboursement', 'Partenariat', 'Rejoindre le BDE', 'Autre']
const icones = { instagram: iconeInstagram, calendrier: iconeCalendrier, bulle: iconeBulle, formulaire: iconeMenu }
const emailValide = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)

function messageEmail(v: string) {
  if (!v) return 'Indique ton e-mail pour qu’on puisse te répondre.'
  if (!v.includes('@') || /@[^.]*$/.test(v)) return 'Adresse incomplète : ajoute la fin, par exemple @gmail.com'
  return 'Adresse invalide : vérifie qu’il n’y a pas d’espace ou de faute de frappe.'
}

function LienContact({ lien }: { lien: ExternalLink }) {
  const contenu = (
    <>
      <span className="contact-lien__gauche">
        {lien.icon && <img src={icones[lien.icon]} alt="" width={28} height={28} />}
        <span><span className="h5">{lien.label}</span>{lien.description && <span className="gris-500">{lien.description}</span>}</span>
      </span>
      <img src={iconeFleche} alt="" width={24} height={24} />
    </>
  )
  return lien.url.startsWith('/')
    ? <Link className="contact-lien" to={lien.url}>{contenu}</Link>
    : <a className="contact-lien" href={lien.url} target={lien.url.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{contenu}</a>
}

export default function Contact() {
  const { data: liens } = useApi(() => api.links())
  const [sujet, setSujet] = useState(sujets[0])
  const [message, setMessage] = useState('')
  const [email, setEmail] = useState('')
  const [tente, setTente] = useState(false)
  const [etat, setEtat] = useState<'' | 'envoi' | 'ok' | 'erreur'>('')
  const [erreurServeur, setErreurServeur] = useState('')

  const erreurMessage = tente && !message.trim() ? 'Écris ton message avant d’envoyer.' : ''
  const erreurEmail = tente && !emailValide(email) ? messageEmail(email) : ''

  async function envoyer(e: React.FormEvent) {
    e.preventDefault()
    setTente(true)
    if (!message.trim() || !emailValide(email)) return
    setEtat('envoi')
    try {
      await api.sendContact({ subject: sujet, message: message.trim(), email: email.trim() })
      setEtat('ok'); setMessage(''); setTente(false)
    } catch (err) { setErreurServeur(err instanceof ApiError ? err.message : ''); setEtat('erreur') }
  }

  const autres = liens?.filter((l) => l.kind !== 'formulaire') ?? []
  const formulaires = liens?.filter((l) => l.kind === 'formulaire') ?? []

  return (
    <div className="contact">
      <div className="conteneur hub__entete">
        <h1 className="display-72">Contact</h1>
        <p className="lead gris-700">Choisis un sujet : ton message arrive directement au bon pôle. Réponse sous 48 h.</p>
      </div>
      <div className="conteneur contact__corps">
        <form className="formulaire" onSubmit={envoyer} noValidate>
          {etat === 'ok' ? (
            <div className="formulaire__ok" role="status">
              <p className="h3">Message envoyé</p>
              <p className="gris-700">Merci ! Le pôle concerné te répond sous 48 h à l’adresse {email}.</p>
              <Bouton variante="contour" taille="M" onClick={() => setEtat('')}>Envoyer un autre message</Bouton>
            </div>
          ) : (
            <>
              <div className="champ-groupe">
                <label htmlFor="sujet">Sujet</label>
                <div className="select">
                  <select id="sujet" className="champ" value={sujet} onChange={(e) => setSujet(e.target.value)}>
                    {sujets.map((s) => <option key={s}>{s}</option>)}
                  </select>
                  <img src={iconeChevron} alt="" width={22} height={22} />
                </div>
              </div>
              <div className="champ-groupe">
                <label htmlFor="message">Message</label>
                <textarea id="message" className={erreurMessage ? 'champ champ--erreur' : 'champ'} rows={6} maxLength={3000} value={message}
                  onChange={(e) => setMessage(e.target.value)} aria-invalid={!!erreurMessage} aria-describedby={erreurMessage ? 'message-erreur' : undefined} />
                {erreurMessage && <p id="message-erreur" className="erreur-champ"><img src={iconeErreur} alt="" width={18} height={18} />{erreurMessage}</p>}
              </div>
              <div className="champ-groupe">
                <label htmlFor="email">Ton e-mail</label>
                <input id="email" type="email" autoComplete="email" className={erreurEmail ? 'champ champ--erreur' : 'champ'} value={email}
                  onChange={(e) => setEmail(e.target.value)} aria-invalid={!!erreurEmail} aria-describedby={erreurEmail ? 'email-erreur' : undefined} />
                {erreurEmail && <p id="email-erreur" className="erreur-champ"><img src={iconeErreur} alt="" width={18} height={18} />{erreurEmail}</p>}
              </div>
              {etat === 'erreur' && <p className="erreur-champ" role="alert"><img src={iconeErreur} alt="" width={18} height={18} />{erreurServeur || 'L’envoi a échoué. Réessaie dans un instant.'}</p>}
              <Bouton type="submit" variante="principal" disabled={etat === 'envoi'}>{etat === 'envoi' ? 'Envoi…' : 'Envoyer'}</Bouton>
            </>
          )}
        </form>
        <aside className="contact__autres">
          <h2 className="h3">Autres façons de nous joindre</h2>
          {autres.map((l) => <LienContact key={l.id} lien={l} />)}
          {formulaires.length > 0 && (
            <>
              <h2 className="h3 contact__sous-titre">Formulaires</h2>
              {formulaires.map((l) => <LienContact key={l.id} lien={l} />)}
            </>
          )}
        </aside>
      </div>
    </div>
  )
}
