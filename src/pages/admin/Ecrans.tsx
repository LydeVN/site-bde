// Écrans d'administration. Chaque écran décrit ses champs ; Crud fait le reste.
import { useState } from 'react'
import { adminApi } from '../../api/admin'
import { useApi } from '../../api/useApi'
import Crud from '../../components/admin/Crud'
import { Champs, type Field } from '../../components/admin/Fields'
import { BlocsEditeur } from './BlocsEditeur'
import { formatCourt } from '../../lib/format'
import type { Album, Countdown, InboxMessage } from '../../types'
import { ApiError } from '../../api/client'

type Obj = Record<string, unknown>
const s = (v: unknown) => (v == null ? '' : String(v))
const date = (v: unknown) => (typeof v === 'string' && v ? formatCourt(v) : '—')
const slugify = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// ---------- Annonces ----------
export function Annonces() {
  return (
    <Crud resource="announcements" title="Annonces" intro="Les annonces importantes s’affichent en haut de l’accueil."
      empty="Aucune annonce pour l’instant."
      nouveau={() => ({ title: '', body: '', important: true, publishedAt: new Date().toISOString() })}
      validate={(a) => (!s(a.title).trim() ? 'Le titre est obligatoire.' : undefined)}
      fields={[
        { name: 'title', label: 'Titre', type: 'text', required: true },
        { name: 'body', label: 'Texte', type: 'textarea' },
        { name: 'link', label: 'Lien (facultatif)', type: 'url', help: 'Une page du site (ex. /agenda) ou une adresse complète.' },
        { name: 'important', label: 'Afficher sur l’accueil', type: 'checkbox' },
        { name: 'publishedAt', label: 'Date de publication', type: 'datetime', required: true },
        { name: 'expiresAt', label: 'Masquer après le', type: 'datetime', help: 'Facultatif : l’annonce disparaît automatiquement.' },
      ]}
      columns={[
        { label: 'Titre', render: (a) => s(a.title) },
        { label: 'Accueil', render: (a) => (a.important ? 'Oui' : 'Non') },
        { label: 'Publiée le', render: (a) => date(a.publishedAt) },
      ]} />
  )
}

// ---------- Événements ----------
const categories = [
  { value: 'soiree', label: 'Soirée' }, { value: 'activite', label: 'Activité' }, { value: 'sortie', label: 'Sortie' },
  { value: 'sport', label: 'Sport' }, { value: 'etablissement', label: 'Établissement' },
]
const statuts = [
  { value: 'ouverte', label: 'Ouverte' }, { value: 'dernieres', label: 'Dernières places' }, { value: 'bientot', label: 'Bientôt' },
  { value: 'complet', label: 'Complet' }, { value: 'passe', label: 'Passé' },
]
export function Evenements() {
  return (
    <Crud resource="events" title="Événements" intro="Événements du BDE et de l’établissement, affichés dans l’agenda."
      empty="Aucun événement."
      nouveau={() => ({ title: '', slug: '', source: 'bde', category: 'soiree', status: 'bientot', priceCents: null, location: '', startsAt: '' })}
      validate={(e) => !s(e.title).trim() ? 'Le titre est obligatoire.' : !e.startsAt ? 'La date de début est obligatoire.' : !s(e.location).trim() ? 'Le lieu est obligatoire.'
        : e.ticketUrl && !/^https:\/\//.test(s(e.ticketUrl)) ? 'Le lien de billetterie doit commencer par https://' : undefined}
      publicUrl={(e) => `/agenda/${s(e.slug)}`}
      editor={(v, onChange) => (
        <Champs value={v} onChange={(n) => onChange({ ...n, slug: v.id == null && (!v.slug || v.slug === slugify(s(v.title))) ? slugify(s(n.title)) : n.slug })} fields={champsEvenement} />
      )}
      columns={[
        { label: 'Titre', render: (e) => s(e.title) },
        { label: 'Date', render: (e) => date(e.startsAt) },
        { label: 'Catégorie', render: (e) => categories.find((c) => c.value === e.category)?.label },
        { label: 'Statut', render: (e) => statuts.find((c) => c.value === e.status)?.label },
      ]} />
  )
}
const champsEvenement: Field[] = [
  { name: 'title', label: 'Titre', type: 'text', required: true },
  { name: 'slug', label: 'Adresse de la page', type: 'text', help: 'Générée depuis le titre. Ex. soiree-de-printemps → /agenda/soiree-de-printemps' },
  { name: 'description', label: 'Accroche', type: 'textarea' },
  { name: 'posterUrl', label: 'Affiche (format 4:5)', type: 'image' },
  { name: 'source', label: 'Organisé par', type: 'select', required: true, options: [{ value: 'bde', label: 'BDE' }, { value: 'etablissement', label: 'Établissement' }] },
  { name: 'category', label: 'Catégorie', type: 'select', required: true, options: categories },
  { name: 'startsAt', label: 'Début', type: 'datetime', required: true },
  { name: 'endsAt', label: 'Fin', type: 'datetime' },
  { name: 'location', label: 'Lieu', type: 'text', required: true },
  { name: 'address', label: 'Adresse (pour l’itinéraire)', type: 'text' },
  { name: 'priceCents', label: 'Prix en euros (vide = gratuit)', type: 'euros' },
  { name: 'drinks', label: 'Boisson', type: 'list', addLabel: '+ Ajouter une boisson', help: 'Carte des boissons affichée sur la fiche (surtout pour les soirées). Prix vide = gratuit.', fields: [
    { name: 'label', label: 'Boisson', type: 'text', help: 'Ex. Bière pression (25 cl)' }, { name: 'priceCents', label: 'Prix en euros', type: 'euros' },
  ] },
  { name: 'status', label: 'Statut de la billetterie', type: 'select', required: true, options: statuts },
  { name: 'placesLeft', label: 'Places restantes (facultatif)', type: 'number' },
  { name: 'ticketUrl', label: 'Lien HelloAsso', type: 'url', help: 'Le paiement se fait sur HelloAsso.' },
  { name: 'featured', label: 'Mettre « À la une » sur l’accueil', type: 'checkbox' },
  { name: 'highlight', label: 'Grand événement (carte jaune dans l’agenda)', type: 'checkbox' },
  { name: 'highlightKicker', label: 'Surtitre du grand événement', type: 'text', when: (v) => !!v.highlight },
  { name: 'highlightSubtitle', label: 'Sous-titre du grand événement', type: 'text', when: (v) => !!v.highlight },
  { name: 'infos', label: 'À savoir', type: 'list', addLabel: '+ Ajouter une info', fields: [
    { name: 'label', label: 'Libellé', type: 'text' }, { name: 'value', label: 'Valeur', type: 'text' },
  ] },
  { name: 'prevention', label: 'Encart prévention', type: 'textarea' },
  { name: 'faqs', label: 'Question', type: 'list', addLabel: '+ Ajouter une question', fields: [
    { name: 'question', label: 'Question', type: 'text' }, { name: 'answer', label: 'Réponse', type: 'textarea' },
  ] },
]

// ---------- Sondages ----------
export function Sondages() {
  return (
    <Crud resource="polls" title="Sondages" intro="Un sondage ouvert apparaît sur « Ton avis » et sur l’accueil. Une fois clos, ses résultats sont publiés avec la décision."
      empty="Aucun sondage."
      nouveau={() => ({ question: '', status: 'open', responsesCount: 0, options: [{ label: '', votes: 0 }, { label: '', votes: 0 }] })}
      validate={(p) => {
        const opts = (p.options as Obj[]) ?? []
        if (!s(p.question).trim()) return 'La question est obligatoire.'
        if (opts.filter((o) => s(o.label).trim()).length < 2) return 'Il faut au moins deux réponses.'
      }}
      fields={[
        { name: 'question', label: 'Question', type: 'text', required: true },
        { name: 'status', label: 'État', type: 'select', required: true, options: [{ value: 'open', label: 'Ouvert (vote possible)' }, { value: 'closed', label: 'Clos (résultats publiés)' }] },
        { name: 'closesAt', label: 'Clôture le', type: 'datetime' },
        { name: 'options', label: 'Réponse', type: 'list', addLabel: '+ Ajouter une réponse', fields: [
          { name: 'label', label: 'Libellé', type: 'text' },
        ] },
        { name: 'decision', label: 'Décision prise', type: 'text', help: 'Affichée sous les résultats, ex. « Sortie bowling le jeudi 25 mars. »', when: (v) => v.status === 'closed' },
      ]}
      columns={[
        { label: 'Question', render: (p) => s(p.question) },
        { label: 'État', render: (p) => (p.status === 'open' ? 'Ouvert' : 'Clos') },
        { label: 'Réponses', render: (p) => s(p.responsesCount) },
      ]} />
  )
}

// ---------- Équipe ----------
export function Equipe() {
  return (
    <Crud resource="team" title="Équipe" intro="Le bureau et les référents par filière (page Le BDE › L’équipe)."
      empty="Aucun membre."
      nouveau={() => ({ name: '', role: '', isReferent: false })}
      validate={(m) => (!s(m.name).trim() ? 'Le nom est obligatoire.' : m.isReferent && !s(m.filiere).trim() ? 'Indique la filière du référent.' : undefined)}
      fields={[
        { name: 'name', label: 'Nom affiché', type: 'text', required: true, help: 'Ex. « Lina M. »' },
        { name: 'role', label: 'Rôle', type: 'text', required: true },
        { name: 'isReferent', label: 'Référent·e de filière', type: 'checkbox' },
        { name: 'filiere', label: 'Filière', type: 'text', when: (v) => !!v.isReferent },
        { name: 'detail', label: 'Détail', type: 'text', help: 'Ex. « En 2e année »' },
        { name: 'photoUrl', label: 'Photo (facultatif)', type: 'image', help: 'Sans photo, les initiales sont affichées.' },
      ]}
      columns={[
        { label: 'Nom', render: (m) => s(m.name) },
        { label: 'Rôle', render: (m) => s(m.role) },
        { label: 'Référent', render: (m) => (m.isReferent ? s(m.filiere) || 'Oui' : '—') },
      ]} />
  )
}

// ---------- Liens ----------
export function Liens() {
  return (
    <Crud resource="links" title="Liens et formulaires" intro="Affichés sur la page Contact : réseaux, prise de rendez-vous, signalement, formulaires de réservation."
      empty="Aucun lien."
      nouveau={() => ({ label: '', url: '', kind: 'contact' })}
      validate={(l) => (!s(l.label).trim() || !s(l.url).trim() ? 'Le libellé et l’adresse sont obligatoires.' : undefined)}
      fields={[
        { name: 'label', label: 'Libellé', type: 'text', required: true },
        { name: 'description', label: 'Description', type: 'text' },
        { name: 'url', label: 'Adresse', type: 'url', required: true, help: 'https://…, mailto:…, ou une page du site (/vie-etudiante/prevention).' },
        { name: 'kind', label: 'Rubrique', type: 'select', required: true, options: [{ value: 'contact', label: 'Autres façons de nous joindre' }, { value: 'reseau', label: 'Réseau social' }, { value: 'formulaire', label: 'Formulaire' }] },
        { name: 'icon', label: 'Icône', type: 'select', options: [{ value: 'instagram', label: 'Instagram' }, { value: 'calendrier', label: 'Calendrier' }, { value: 'bulle', label: 'Bulle' }, { value: 'formulaire', label: 'Liste' }] },
      ]}
      columns={[
        { label: 'Libellé', render: (l) => s(l.label) },
        { label: 'Adresse', render: (l) => <span className="a-tronque">{s(l.url)}</span> },
      ]} />
  )
}

// ---------- Pages ----------
export function Pages() {
  return (
    <Crud resource="pages" title="Pages et guide" intro="Guide de rentrée (avec le plan des locaux), prévention, bons plans, FAQ, pages du BDE, mentions légales."
      empty="Aucune page."
      nouveau={() => ({ slug: '', kicker: '', title: '', sections: [] })}
      validate={(p) => (!s(p.title).trim() ? 'Le titre est obligatoire.' : !/^[a-z0-9-]+$/.test(s(p.slug)) ? 'L’adresse ne peut contenir que des lettres minuscules, chiffres et tirets.' : undefined)}
      publicUrl={(p) => (s(p.slug) === 'mentions-legales' ? '/mentions-legales' : (p.back as Obj | undefined)?.to === '/le-bde' ? `/le-bde/${s(p.slug)}` : `/vie-etudiante/${s(p.slug)}`)}
      editor={(v, onChange) => <BlocsEditeur value={v} onChange={onChange} />}
      columns={[
        { label: 'Titre', render: (p) => s(p.title) },
        { label: 'Rubrique', render: (p) => s(p.kicker) },
      ]} />
  )
}

// ---------- Accueil : compte à rebours et photos ----------
function Reglage<T extends object>({ titre, aide, charger, enregistrer, fields }: {
  titre: string; aide: string; charger: () => Promise<T>; enregistrer: (v: T) => Promise<T>; fields: Field[]
}) {
  const { data, setData, loading } = useApi(charger)
  const [etat, setEtat] = useState<{ type: 'ok' | 'erreur'; texte: string } | null>(null)
  if (loading) return <p>Chargement…</p>
  async function envoyer(e: React.FormEvent) {
    e.preventDefault()
    try { await enregistrer(data!); setEtat({ type: 'ok', texte: 'Enregistré. Le site est à jour.' }) }
    catch (err) { setEtat({ type: 'erreur', texte: err instanceof ApiError ? err.message : 'Enregistrement impossible.' }) }
  }
  return (
    <form className="a-form" onSubmit={envoyer}>
      <h2 className="a-h2">{titre}</h2>
      <p className="a-aide">{aide}</p>
      {etat && <p className={`a-alerte a-alerte--${etat.type}`} role="status">{etat.texte}</p>}
      <Champs value={(data ?? {}) as Obj} onChange={(v) => setData(v as T)} fields={fields} prefix={`${titre}-`} />
      <div className="a-form__pied"><button className="a-bouton">Enregistrer</button></div>
    </form>
  )
}

export function Accueil() {
  return (
    <>
      <div className="a-titre"><div><h1>Accueil</h1><p className="a-aide">Bannière de la croisière et photos « En images ».</p></div></div>
      <Reglage<Countdown> titre="Compte à rebours" aide="Bannière jaune de l’accueil." charger={() => adminApi.countdown()} enregistrer={(v) => adminApi.saveCountdown(v)} fields={[
        { name: 'label', label: 'Titre', type: 'text', required: true },
        { name: 'kicker', label: 'Surtitre', type: 'text' },
        { name: 'subtitle', label: 'Sous-titre', type: 'text' },
        { name: 'subtitleShort', label: 'Sous-titre court (mobile)', type: 'text' },
        { name: 'targetDate', label: 'Date du départ', type: 'datetime', required: true },
        { name: 'link', label: 'Lien du bouton', type: 'url', help: 'Ex. /agenda/croisiere-du-sup' },
      ]} />
      <Reglage<Album> titre="Photos « En images »" aide="Trois photos conseillées, format paysage." charger={() => adminApi.album()} enregistrer={(v) => adminApi.saveAlbum(v)} fields={[
        { name: 'caption', label: 'Légende', type: 'text', help: 'Ex. « Croisière du SUP · novembre 2025 »' },
        { name: 'photos', label: 'Photo', type: 'list', addLabel: '+ Ajouter une photo', fields: [
          { name: 'url', label: 'Image', type: 'image' },
          { name: 'alt', label: 'Description (pour les lecteurs d’écran)', type: 'text' },
        ] },
      ]} />
    </>
  )
}

// ---------- Messages ----------
export function Messages() {
  const { data, setData, loading } = useApi(() => adminApi.inbox())
  const [ouvert, setOuvert] = useState<number | null>(null)
  async function ouvrir(m: InboxMessage) {
    setOuvert(ouvert === m.id ? null : m.id)
    if (!m.read) { await adminApi.markRead(m.id); setData((data ?? []).map((x) => (x.id === m.id ? { ...x, read: true } : x))) }
  }
  async function supprimer(m: InboxMessage) {
    if (!window.confirm('Supprimer définitivement ce message ?')) return
    await adminApi.removeMessage(m.id)
    setData((data ?? []).filter((x) => x.id !== m.id))
  }
  return (
    <>
      <div className="a-titre"><div><h1>Messages</h1><p className="a-aide">Formulaire de contact et boîte à idées. Les idées sont anonymes.</p></div></div>
      {loading ? <p>Chargement…</p> : !data?.length ? <p className="a-vide">Aucun message.</p> : (
        <ul className="a-messages">
          {data.map((m) => (
            <li key={m.id} className={m.read ? '' : 'a-messages--nonlu'}>
              <button className="a-messages__entete" aria-expanded={ouvert === m.id} onClick={() => ouvrir(m)}>
                <span className="a-badge">{m.kind === 'idee' ? 'Idée' : 'Contact'}</span>
                <strong>{m.subject ?? m.message.slice(0, 60)}</strong>
                <span className="a-aide">{formatCourt(m.receivedAt)}</span>
              </button>
              {ouvert === m.id && (
                <div className="a-messages__corps">
                  <p>{m.message}</p>
                  <div className="a-messages__actions">
                    {m.email && <a className="a-bouton a-bouton--secondaire" href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject ?? ''}`)}`}>Répondre à {m.email}</a>}
                    <button className="a-lien a-lien--danger" onClick={() => supprimer(m)}>Supprimer</button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
