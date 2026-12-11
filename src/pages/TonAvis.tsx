import { useState } from 'react'
import { api } from '../api'
import { ApiError } from '../api/client'
import { useApi } from '../api/useApi'
import { iconeCheck } from '../components/icons'
import { Bouton } from '../components/ui'
import { formatCourt } from '../lib/format'
import type { Poll } from '../types'

const pourcent = (p: Poll, votes: number) => {
  const total = p.options.reduce((s, o) => s + o.votes, 0)
  return total ? Math.round((votes / total) * 100) : 0
}

function Resultats({ poll }: { poll: Poll }) {
  const max = Math.max(...poll.options.map((o) => o.votes))
  return (
    <div className="resultats">
      {poll.options.map((o) => {
        const pc = pourcent(poll, o.votes)
        return (
          <div key={o.id} className="resultat">
            <p><span>{o.label}</span><strong>{pc} %</strong></p>
            <div className="resultat__barre" role="meter" aria-valuenow={pc} aria-valuemin={0} aria-valuemax={100} aria-label={o.label}>
              <span style={{ width: `${pc}%` }} className={o.votes === max ? 'resultat__tete' : undefined} />
            </div>
          </div>
        )
      })}
    </div>
  )
}

function SondageEnCours({ poll: initial }: { poll: Poll }) {
  const [poll, setPoll] = useState(initial)
  const [choix, setChoix] = useState<number | null>(null)
  const [envoi, setEnvoi] = useState(false)
  const [erreur, setErreur] = useState('')

  async function envoyer(e: React.FormEvent) {
    e.preventDefault()
    if (choix == null) { setErreur('Choisis une réponse avant d’envoyer.'); return }
    setEnvoi(true); setErreur('')
    try { setPoll(await api.vote(poll.id, choix)) } catch (err) { setErreur(err instanceof ApiError ? err.message : 'L’envoi a échoué. Réessaie dans un instant.') } finally { setEnvoi(false) }
  }

  return (
    <form className="sondage" onSubmit={envoyer}>
      <p className="meta gris-500">En cours{poll.closesAt && ` · Clôture ${formatCourt(poll.closesAt)}`}</p>
      <h2 className="h2">{poll.question}</h2>
      {poll.hasVoted ? (
        <>
          <Resultats poll={poll} />
          <p className="sondage__merci"><img src={iconeCheck} alt="" width={20} height={20} />Merci, ton avis est enregistré. Résultat final à la clôture.</p>
        </>
      ) : (
        <>
          <fieldset className="sondage__options">
            <legend className="sr-only">{poll.question}</legend>
            {poll.options.map((o) => (
              <label key={o.id} className={choix === o.id ? 'option option--choisie' : 'option'}>
                <input type="radio" name={`sondage-${poll.id}`} value={o.id} checked={choix === o.id} onChange={() => setChoix(o.id)} />
                <span className="option__rond" aria-hidden />
                <span>{o.label}</span>
              </label>
            ))}
          </fieldset>
          {erreur && <p className="erreur-champ" role="alert">{erreur}</p>}
          <div className="sondage__pied">
            <Bouton type="submit" variante="principal" disabled={envoi}>{envoi ? 'Envoi…' : 'Envoyer mon avis'}</Bouton>
            <span className="gris-500">{poll.responsesCount} réponses pour l’instant</span>
          </div>
        </>
      )}
    </form>
  )
}

function BoiteAIdees() {
  const [texte, setTexte] = useState('')
  const [etat, setEtat] = useState<'' | 'envoi' | 'ok' | 'erreur'>('')
  const [erreurIdee, setErreurIdee] = useState('')
  async function envoyer(e: React.FormEvent) {
    e.preventDefault()
    if (!texte.trim()) return
    setEtat('envoi')
    try { await api.sendIdea(texte.trim()); setTexte(''); setEtat('ok') } catch (err) { setErreurIdee(err instanceof ApiError ? err.message : ''); setEtat('erreur') }
  }
  return (
    <form className="idees" onSubmit={envoyer}>
      <p className="meta">Boîte à idées</p>
      <h2 className="h2">Une idée ?</h2>
      <p>Soirée, sortie ou amélioration : elle est lue par le bureau, jamais publiée.</p>
      <label className="sr-only" htmlFor="idee">Ton idée</label>
      <textarea id="idee" className="champ champ--blanc" rows={5} maxLength={1000} placeholder="Écris ton idée…" value={texte} onChange={(e) => { setTexte(e.target.value); setEtat('') }} />
      <Bouton type="submit" variante="encre" taille="M" disabled={etat === 'envoi' || !texte.trim()}>Envoyer l’idée</Bouton>
      {etat === 'ok' && <p role="status">Merci, ton idée a bien été envoyée au bureau.</p>}
      {etat === 'erreur' && <p role="alert">{erreurIdee || 'L’envoi a échoué. Réessaie dans un instant.'}</p>}
    </form>
  )
}

export default function TonAvis() {
  const { data: sondages, loading } = useApi(() => api.polls())
  const enCours = sondages?.filter((p) => p.status === 'open') ?? []
  const clos = sondages?.filter((p) => p.status === 'closed') ?? []

  return (
    <div className="page-avis">
      <div className="conteneur hub__entete">
        <h1 className="display-72">Ton avis</h1>
        <p className="lead gris-700">Anonyme, ouvert à tous, une minute. Le résultat est toujours publié, avec la décision prise.</p>
      </div>
      <div className="conteneur avis__haut">
        <div className="avis__sondages">
          {loading && <p className="etat-vide">Chargement…</p>}
          {!loading && enCours.length === 0 && (
            <div className="sondage"><p className="meta gris-500">Pas de sondage en cours</p><p>Le prochain arrive bientôt. En attendant, dépose une idée.</p></div>
          )}
          {enCours.map((p) => <SondageEnCours key={p.id} poll={p} />)}
        </div>
        <BoiteAIdees />
      </div>
      {clos.length > 0 && (
        <section className="conteneur avis__resultats">
          <h2 className="h2">Résultats publiés</h2>
          <div className="avis__grille">
            {clos.map((p) => (
              <article key={p.id} className="carte resultat-carte">
                <p className="meta gris-500">Clos le {p.closesAt ? formatCourt(p.closesAt) : '–'} · {p.responsesCount} réponses</p>
                <h3 className="h4">{p.question}</h3>
                <Resultats poll={p} />
                {p.decision && <p className="decision"><img src={iconeCheck} alt="" width={20} height={20} />Décision : {p.decision}</p>}
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
