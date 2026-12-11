// Éditeur des pages de contenu : informations de la page, puis sections composées de blocs.
import { Champ, Champs, type Field } from '../../components/admin/Fields'

type Obj = Record<string, unknown>

const t = (name: string, label: string, extra: Partial<Field> = {}): Field => ({ name, label, type: 'text', ...extra })
const ta = (name: string, label: string): Field => ({ name, label, type: 'textarea' })

/** Champs de chaque type de bloc (mêmes noms que le type Block du site). */
const blocs: Record<string, { label: string; fields: Field[] }> = {
  text: { label: 'Paragraphe', fields: [ta('text', 'Texte')] },
  steps: { label: 'Étapes numérotées', fields: [{ name: 'items', label: 'Étape', type: 'list', fields: [t('title', 'Titre'), ta('text', 'Texte')] }] },
  bullets: { label: 'Liste à puces', fields: [{ name: 'items', label: 'Puce', type: 'strings' }] },
  numbers: { label: 'Numéros utiles', fields: [
    { name: 'tone', label: 'Style', type: 'select', required: true, options: [{ value: 'encre', label: 'Foncé (urgence)' }, { value: 'clair', label: 'Clair' }] },
    { name: 'items', label: 'Numéro', type: 'list', fields: [t('label', 'Libellé'), t('number', 'Numéro')] },
  ] },
  callout: { label: 'Encadré', fields: [
    { name: 'icon', label: 'Icône', type: 'select', required: true, options: [{ value: 'bulle', label: 'Bulle' }, { value: 'attention', label: 'Attention' }] },
    t('title', 'Titre'), ta('text', 'Texte'),
    { name: 'link', label: 'Lien', type: 'list', addLabel: '+ Ajouter un lien', fields: [t('label', 'Libellé'), t('to', 'Adresse')] },
  ] },
  cards: { label: 'Cartes', fields: [{ name: 'items', label: 'Carte', type: 'list', fields: [t('kicker', 'Surtitre'), t('title', 'Titre'), ta('text', 'Texte'), t('to', 'Lien (facultatif)'), t('linkLabel', 'Texte du lien (facultatif)')] }] },
  faq: { label: 'Questions fréquentes', fields: [{ name: 'items', label: 'Question', type: 'list', fields: [t('question', 'Question'), ta('answer', 'Réponse')] }] },
  map: { label: 'Plan des locaux', fields: [
    { name: 'imageUrl', label: 'Image du plan', type: 'image', help: 'Tant qu’aucun plan n’est envoyé, un emplacement « Plan à venir » s’affiche.' },
    { name: 'places', label: 'Lieu', type: 'list', addLabel: '+ Ajouter un lieu', fields: [
      t('name', 'Nom'), t('office', 'Bureau / étage'), ta('description', 'Qui y aller voir, pour quoi'),
      { name: 'x', label: 'Position horizontale sur le plan (0 à 100 %)', type: 'number' },
      { name: 'y', label: 'Position verticale sur le plan (0 à 100 %)', type: 'number' },
    ] },
  ] },
  contacts: { label: 'Contacts', fields: [{ name: 'items', label: 'Contact', type: 'list', fields: [t('category', 'Catégorie'), t('name', 'Nom'), t('role', 'Rôle'), t('office', 'Bureau'), t('email', 'E-mail'), t('phone', 'Téléphone')] }] },
  stats: { label: 'Chiffres clés', fields: [{ name: 'items', label: 'Chiffre', type: 'list', fields: [t('value', 'Valeur'), t('label', 'Libellé')] }] },
  links: { label: 'Liens', fields: [{ name: 'items', label: 'Lien', type: 'list', fields: [t('label', 'Libellé'), t('to', 'Adresse')] }] },
  timeline: { label: 'Frise (années)', fields: [{ name: 'items', label: 'Année', type: 'list', fields: [t('year', 'Année'), t('title', 'Titre'), ta('text', 'Texte')] }] },
  cta: { label: 'Bouton', fields: [t('label', 'Texte du bouton'), t('to', 'Adresse'), t('note', 'Mention à côté')] },
}

// Le lien d'un encadré est un objet unique côté site : on l'édite comme une liste d'au plus un élément.
const versEdition = (b: Obj) => (b.type === 'callout' ? { ...b, link: b.link ? [b.link] : [] } : b)
const versSite = (b: Obj) => (b.type === 'callout' ? { ...b, link: (b.link as Obj[] | undefined)?.[0] } : b)

function Bloc({ value, onChange, onRemove, prefix }: { value: Obj; onChange: (v: Obj) => void; onRemove: () => void; prefix: string }) {
  const def = blocs[value.type as string]
  const edition = versEdition(value)
  return (
    <fieldset className="a-sous-form a-bloc">
      <legend>{def?.label ?? String(value.type)}</legend>
      {def && <Champs prefix={prefix} fields={def.fields} value={edition} onChange={(v) => onChange(versSite(v))} />}
      <div className="a-sous-form__actions"><button type="button" className="a-lien a-lien--danger" onClick={onRemove}>Retirer ce bloc</button></div>
    </fieldset>
  )
}

export function BlocsEditeur({ value, onChange }: { value: Obj; onChange: (v: Obj) => void }) {
  const sections = (value.sections as Obj[]) ?? []
  const majSection = (i: number, s: Obj) => onChange({ ...value, sections: sections.map((x, j) => (j === i ? s : x)) })
  return (
    <>
      <Champs value={value} onChange={onChange} fields={[
        t('title', 'Titre de la page', { required: true }),
        t('slug', 'Adresse', { help: 'Ex. guide-de-rentree → /vie-etudiante/guide-de-rentree' }),
        t('kicker', 'Surtitre', { help: 'Ex. « Vie étudiante · Prévention »' }),
        ta('lead', 'Chapeau'),
        { name: 'toc', label: 'Afficher le sommaire « Sur cette page »', type: 'checkbox' },
      ]} />
      <Champ field={{ name: 'back', label: 'Rubrique parente', type: 'select', options: [
        { value: '/vie-etudiante', label: 'Vie étudiante' }, { value: '/le-bde', label: 'Le BDE' },
      ] }} value={(value.back as Obj | undefined)?.to} onChange={(to) => onChange({ ...value, back: to ? { to, label: to === '/le-bde' ? 'Le BDE' : 'Vie étudiante' } : undefined })} />

      <h2 className="a-h2">Sections</h2>
      {sections.map((sec, i) => {
        const blocsSec = (sec.blocks as Obj[]) ?? []
        return (
          <fieldset key={i} className="a-section">
            <legend>Section {i + 1}{sec.title ? ` · ${sec.title}` : ''}</legend>
            <Champs prefix={`s${i}-`} value={sec} onChange={(v) => majSection(i, v)} fields={[
              t('title', 'Titre de la section'), ta('intro', 'Introduction'), t('id', 'Ancre', { help: 'Utilisée par le sommaire, ex. avant-la-rentree' }),
            ]} />
            {blocsSec.map((b, k) => (
              <Bloc key={k} prefix={`s${i}-b${k}-`} value={b}
                onChange={(v) => majSection(i, { ...sec, blocks: blocsSec.map((x, j) => (j === k ? v : x)) })}
                onRemove={() => majSection(i, { ...sec, blocks: blocsSec.filter((_, j) => j !== k) })} />
            ))}
            <div className="a-ajout-bloc">
              <label htmlFor={`ajout-${i}`}>Ajouter un bloc</label>
              <select id={`ajout-${i}`} value="" onChange={(e) => e.target.value && majSection(i, { ...sec, blocks: [...blocsSec, { type: e.target.value, items: [] }] })}>
                <option value="">Choisir…</option>
                {Object.entries(blocs).map(([k, d]) => <option key={k} value={k}>{d.label}</option>)}
              </select>
            </div>
            <div className="a-sous-form__actions">
              <button type="button" className="a-lien a-lien--danger" onClick={() => onChange({ ...value, sections: sections.filter((_, j) => j !== i) })}>Retirer la section</button>
            </div>
          </fieldset>
        )
      })}
      <button type="button" className="a-bouton a-bouton--secondaire" onClick={() => onChange({ ...value, sections: [...sections, { id: `section-${sections.length + 1}`, blocks: [] }] })}>+ Ajouter une section</button>
    </>
  )
}
