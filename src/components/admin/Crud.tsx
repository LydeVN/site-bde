import { useState } from 'react'
import { adminApi, type Resource } from '../../api/admin'
import { ApiError } from '../../api/client'
import { useApi } from '../../api/useApi'
import { Champs, type Field } from './Fields'

type Obj = Record<string, unknown> & { id?: number | string }

export type Colonne = { label: string; render: (item: Obj) => React.ReactNode }

/**
 * Écran d'administration générique : liste + formulaire de création / modification / suppression.
 * Le formulaire est décrit par `fields` ; `validate` renvoie un message d'erreur ou rien.
 */
export default function Crud({ resource, title, intro, fields, columns, empty, nouveau, validate, publicUrl, editor }: {
  resource: Resource
  title: string
  intro?: string
  fields?: Field[]
  columns: Colonne[]
  empty: string
  nouveau: () => Obj
  validate?: (item: Obj) => string | undefined
  publicUrl?: (item: Obj) => string | undefined
  /** Éditeur personnalisé (ex. blocs de page) à la place des champs. */
  editor?: (value: Obj, onChange: (v: Obj) => void) => React.ReactNode
}) {
  const { data, loading, error, setData } = useApi(() => adminApi.list<Obj>(resource), [resource])
  const [edition, setEdition] = useState<Obj | null>(null)
  const [etat, setEtat] = useState<{ type: 'ok' | 'erreur'; texte: string } | null>(null)
  const [envoi, setEnvoi] = useState(false)

  async function enregistrer(e: React.FormEvent) {
    e.preventDefault()
    if (!edition) return
    const msg = validate?.(edition)
    if (msg) { setEtat({ type: 'erreur', texte: msg }); return }
    setEnvoi(true)
    try {
      const saved = await adminApi.save(resource, edition)
      const liste = data ?? []
      const existe = liste.some((x) => x.id === edition.id) && edition.id != null
      setData(existe ? liste.map((x) => (x.id === edition.id ? saved : x)) : [...liste, saved])
      setEdition(null)
      setEtat({ type: 'ok', texte: 'Enregistré. Le site est à jour.' })
    } catch (err) {
      setEtat({ type: 'erreur', texte: err instanceof ApiError && err.status === 422 ? err.message : 'Enregistrement impossible. Vérifie ta connexion et réessaie.' })
    } finally { setEnvoi(false) }
  }

  async function supprimer(item: Obj) {
    if (!window.confirm('Supprimer définitivement cet élément ? Cette action est irréversible.')) return
    try {
      await adminApi.remove(resource, item.id!)
      setData((data ?? []).filter((x) => x.id !== item.id))
      setEdition(null)
      setEtat({ type: 'ok', texte: 'Supprimé.' })
    } catch (err) { setEtat({ type: 'erreur', texte: err instanceof ApiError ? err.message : 'Suppression impossible.' }) }
  }

  if (edition) {
    const lien = publicUrl?.(edition)
    return (
      <form className="a-form" onSubmit={enregistrer}>
        <button type="button" className="a-lien" onClick={() => { setEdition(null); setEtat(null) }}>← {title}</button>
        <h1>{edition.id == null ? 'Nouveau' : 'Modifier'}</h1>
        {etat?.type === 'erreur' && <p className="a-alerte a-alerte--erreur" role="alert">{etat.texte}</p>}
        {editor ? editor(edition, setEdition) : <Champs fields={fields!} value={edition} onChange={setEdition} />}
        <div className="a-form__pied">
          <button className="a-bouton" disabled={envoi}>{envoi ? 'Enregistrement…' : 'Enregistrer'}</button>
          <button type="button" className="a-bouton a-bouton--secondaire" onClick={() => { setEdition(null); setEtat(null) }}>Annuler</button>
          {lien && edition.id != null && <a className="a-lien" href={lien} target="_blank" rel="noreferrer">Voir sur le site</a>}
          {edition.id != null && <button type="button" className="a-lien a-lien--danger" onClick={() => supprimer(edition)}>Supprimer</button>}
        </div>
      </form>
    )
  }

  return (
    <>
      <div className="a-titre">
        <div><h1>{title}</h1>{intro && <p className="a-aide">{intro}</p>}</div>
        <button className="a-bouton" onClick={() => { setEtat(null); setEdition(nouveau()) }}>+ Ajouter</button>
      </div>
      {etat && <p className={`a-alerte a-alerte--${etat.type}`} role="status">{etat.texte}</p>}
      {loading ? <p>Chargement…</p> : error ? <p className="a-alerte a-alerte--erreur">Impossible de charger la liste.</p> : !data?.length ? <p className="a-vide">{empty}</p> : (
        <table className="a-table">
          <thead><tr>{columns.map((c) => <th key={c.label}>{c.label}</th>)}<th><span className="sr-only">Actions</span></th></tr></thead>
          <tbody>
            {data.map((item) => (
              <tr key={String(item.id)}>
                {columns.map((c) => <td key={c.label}>{c.render(item)}</td>)}
                <td className="a-table__actions"><button className="a-lien" onClick={() => { setEtat(null); setEdition(structuredClone(item)) }}>Modifier</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  )
}
