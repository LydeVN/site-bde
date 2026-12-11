import { useState } from 'react'
import { adminApi } from '../../api/admin'

/** Description déclarative d'un champ de formulaire d'administration. */
export type Field = {
  name: string
  label: string
  type: 'text' | 'textarea' | 'number' | 'euros' | 'datetime' | 'select' | 'checkbox' | 'image' | 'url' | 'strings' | 'list'
  required?: boolean
  help?: string
  options?: { value: string; label: string }[]
  /** Pour type 'list' : champs de chaque élément. */
  fields?: Field[]
  /** Pour type 'list' : libellé du bouton d'ajout. */
  addLabel?: string
  /** N'affiche le champ que si la condition est vraie. */
  when?: (v: Record<string, unknown>) => boolean
}

type Obj = Record<string, unknown>

// <input type="datetime-local"> ↔ ISO 8601
const versLocal = (iso?: unknown) => {
  if (typeof iso !== 'string' || !iso) return ''
  const d = new Date(iso)
  return new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 16)
}
const versIso = (local: string) => (local ? new Date(local).toISOString() : undefined)

function ChampImage({ value, onChange, id }: { value?: string; onChange: (v?: string) => void; id: string }) {
  const [envoi, setEnvoi] = useState(false)
  const [erreur, setErreur] = useState('')
  async function choisir(f?: File) {
    if (!f) return
    if (!f.type.startsWith('image/')) { setErreur('Choisis une image (JPG, PNG ou WebP).'); return }
    if (f.size > 5e6) { setErreur('Image trop lourde (5 Mo maximum).'); return }
    setEnvoi(true); setErreur('')
    try { onChange(await adminApi.upload(f)) } catch { setErreur('Envoi impossible, réessaie.') } finally { setEnvoi(false) }
  }
  return (
    <div className="a-image">
      {value ? <img src={value} alt="" /> : <div className="a-image__vide">Aucune image</div>}
      <div className="a-image__actions">
        <label className="a-bouton a-bouton--secondaire">
          {envoi ? 'Envoi…' : value ? 'Remplacer' : 'Choisir une image'}
          <input id={id} type="file" accept="image/*" hidden onChange={(e) => choisir(e.target.files?.[0])} />
        </label>
        {value && <button type="button" className="a-lien" onClick={() => onChange(undefined)}>Retirer</button>}
      </div>
      {erreur && <p className="a-erreur">{erreur}</p>}
    </div>
  )
}

export function Champ({ field, value, onChange, prefix = '' }: { field: Field; value: unknown; onChange: (v: unknown) => void; prefix?: string }) {
  const id = `${prefix}${field.name}`
  const label = <label htmlFor={id}>{field.label}{field.required && <span aria-hidden> *</span>}</label>
  const aide = field.help && <p className="a-aide">{field.help}</p>
  let input: React.ReactNode
  switch (field.type) {
    case 'textarea':
      input = <textarea id={id} rows={4} value={(value as string) ?? ''} required={field.required} onChange={(e) => onChange(e.target.value)} />
      break
    case 'number':
      input = <input id={id} type="number" value={(value as number) ?? ''} onChange={(e) => onChange(e.target.value === '' ? undefined : Number(e.target.value))} />
      break
    case 'euros':
      input = <input id={id} type="number" min={0} step="0.01" value={value == null ? '' : (value as number) / 100}
        onChange={(e) => onChange(e.target.value === '' ? null : Math.round(Number(e.target.value) * 100))} />
      break
    case 'datetime':
      input = <input id={id} type="datetime-local" value={versLocal(value)} required={field.required} onChange={(e) => onChange(versIso(e.target.value))} />
      break
    case 'select':
      input = (
        <select id={id} value={(value as string) ?? ''} required={field.required} onChange={(e) => onChange(e.target.value || undefined)}>
          {!field.required && <option value="">—</option>}
          {field.options!.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      )
      break
    case 'checkbox':
      return (
        <div className="a-champ a-champ--case">
          <input id={id} type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} />
          {label}{aide}
        </div>
      )
    case 'image':
      input = <ChampImage id={id} value={value as string | undefined} onChange={onChange} />
      break
    case 'strings': {
      const items = (value as string[]) ?? []
      input = (
        <div className="a-liste">
          {items.map((t, i) => (
            <div key={i} className="a-liste__ligne">
              <input aria-label={`${field.label} ${i + 1}`} value={t} onChange={(e) => onChange(items.map((x, j) => (j === i ? e.target.value : x)))} />
              <button type="button" className="a-lien" onClick={() => onChange(items.filter((_, j) => j !== i))}>Retirer</button>
            </div>
          ))}
          <button type="button" className="a-bouton a-bouton--secondaire" onClick={() => onChange([...items, ''])}>+ Ajouter</button>
        </div>
      )
      break
    }
    case 'list': {
      const items = (value as Obj[]) ?? []
      const maj = (i: number, v: Obj) => onChange(items.map((x, j) => (j === i ? v : x)))
      const bouger = (i: number, d: number) => {
        const c = [...items]; const [x] = c.splice(i, 1); c.splice(i + d, 0, x); onChange(c)
      }
      input = (
        <div className="a-liste">
          {items.map((it, i) => (
            <fieldset key={i} className="a-sous-form">
              <legend>{field.label} {i + 1}</legend>
              {field.fields!.map((f) => (
                <Champ key={f.name} field={f} prefix={`${id}-${i}-`} value={it[f.name]} onChange={(v) => maj(i, { ...it, [f.name]: v })} />
              ))}
              <div className="a-sous-form__actions">
                {i > 0 && <button type="button" className="a-lien" onClick={() => bouger(i, -1)}>Monter</button>}
                {i < items.length - 1 && <button type="button" className="a-lien" onClick={() => bouger(i, 1)}>Descendre</button>}
                <button type="button" className="a-lien a-lien--danger" onClick={() => onChange(items.filter((_, j) => j !== i))}>Retirer</button>
              </div>
            </fieldset>
          ))}
          <button type="button" className="a-bouton a-bouton--secondaire" onClick={() => onChange([...items, {}])}>{field.addLabel ?? '+ Ajouter'}</button>
        </div>
      )
      break
    }
    default:
      input = <input id={id} type={field.type === 'url' ? 'text' : 'text'} inputMode={field.type === 'url' ? 'url' : undefined}
        value={(value as string) ?? ''} required={field.required} onChange={(e) => onChange(e.target.value)} />
  }
  return <div className="a-champ">{label}{aide}{input}</div>
}

/** Rend une liste de champs liés à un objet. */
export function Champs({ fields, value, onChange, prefix }: { fields: Field[]; value: Obj; onChange: (v: Obj) => void; prefix?: string }) {
  return <>{fields.filter((f) => !f.when || f.when(value)).map((f) => (
    <Champ key={f.name} field={f} prefix={prefix} value={value[f.name]} onChange={(v) => onChange({ ...value, [f.name]: v })} />
  ))}</>
}
