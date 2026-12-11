import { Link } from 'react-router-dom'
import FaqList from './Faq'
import { iconeAttention, iconeBulle, iconeFleche, puce } from './icons'
import type { Block, TeamMember } from '../types'
import { Bouton } from './ui'

const lienInterne = (to: string) => to.startsWith('/')

function LienSouligne({ to, children }: { to: string; children: string }) {
  return lienInterne(to)
    ? <Link className="lien" to={to}>{children}</Link>
    : <a className="lien" href={to} target="_blank" rel="noreferrer">{children}</a>
}

/** Rendu d'un bloc de contenu (les mêmes blocs sont éditables dans l'admin). */
export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'text':
      return <p className="bloc-texte">{block.text}</p>
    case 'steps':
      return (
        <ol className="etapes">
          {block.items.map((s, i) => (
            <li key={i} className="etape">
              <span className="etape__num">{i + 1}</span>
              <div><p className="etape__titre">{s.title}</p><p className="gris-500">{s.text}</p></div>
            </li>
          ))}
        </ol>
      )
    case 'bullets':
      return (
        <ul className="puces">
          {block.items.map((t, i) => <li key={i}><img src={puce} alt="" width={6} height={15} /><span>{t}</span></li>)}
        </ul>
      )
    case 'numbers':
      return (
        <ul className={`numeros numeros--${block.tone}`}>
          {block.items.map((n, i) => (
            <li key={i}>
              <span>{n.label}</span>
              <a href={`tel:${n.number.replace(/\s/g, '')}`}>{n.number}</a>
            </li>
          ))}
        </ul>
      )
    case 'callout':
      return (
        <div className="encadre">
          <p className="encadre__titre"><img src={block.icon === 'bulle' ? iconeBulle : iconeAttention} alt="" width={24} height={24} />{block.title}</p>
          <p>{block.text}</p>
          {block.link && <LienSouligne to={block.link.to}>{block.link.label}</LienSouligne>}
        </div>
      )
    case 'cards':
      return (
        <div className="cartes">
          {block.items.map((c, i) => {
            const contenu = (
              <>
                {c.kicker && <p className="meta gris-500">{c.kicker}</p>}
                <p className="h4">{c.title}</p>
                <p className="gris-700">{c.text}</p>
                {c.to && (c.linkLabel ? <span className="lien">{c.linkLabel}</span> : <img src={iconeFleche} alt="" width={24} height={24} />)}
              </>
            )
            return c.to && !lienInterne(c.to)
              ? <a key={i} href={c.to} target="_blank" rel="noreferrer" className="carte carte--lien">{contenu}</a>
              : c.to
              ? <Link key={i} to={c.to} className="carte carte--lien">{contenu}</Link>
              : <div key={i} className="carte">{contenu}</div>
          })}
        </div>
      )
    case 'faq':
      return <FaqList items={block.items} />
    case 'map':
      return (
        <div className="plan">
          <div className="plan__image">
            {block.imageUrl ? (
              <>
                <img src={block.imageUrl} alt="Plan des locaux" />
                {block.places.filter((p) => p.x != null && p.y != null).map((p, i) => (
                  <span key={p.id ?? i} className="plan__repere" style={{ left: `${p.x}%`, top: `${p.y}%` }} aria-hidden>{i + 1}</span>
                ))}
              </>
            ) : (
              <div className="plan__vide"><p className="meta">Plan des locaux</p><p className="gris-500">Le plan sera ajouté prochainement.</p></div>
            )}
          </div>
          <ol className="etapes">
            {block.places.map((p, i) => (
              <li key={p.id ?? i} className="etape">
                <span className="etape__num">{i + 1}</span>
                <div>
                  <p className="etape__titre">{p.name}{p.office && <span className="meta gris-500"> · {p.office}</span>}</p>
                  <p className="gris-500">{p.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )
    case 'contacts':
      return (
        <div className="cartes cartes--2">
          {block.items.map((c, i) => (
            <div key={c.id ?? i} className="carte">
              <p className="meta gris-500">{c.category}</p>
              <p className="h4">{c.name}</p>
              <p className="gris-700">{c.role}{c.office && ` · ${c.office}`}</p>
              {c.email && <a className="lien" href={`mailto:${c.email}`}>{c.email}</a>}
              {c.phone && <a className="lien" href={`tel:${c.phone.replace(/\s/g, '')}`}>{c.phone}</a>}
            </div>
          ))}
        </div>
      )
    case 'members':
      return <div className="membres">{block.items.map((m) => <CarteMembre key={m.id} membre={m} />)}</div>
    case 'stats':
      return (
        <div className="chiffres">
          {block.items.map((c, i) => <div key={i} className="chiffre"><span>{c.value}</span><span className="meta">{c.label}</span></div>)}
        </div>
      )
    case 'links':
      return <p className="liens-ligne">{block.items.map((l, i) => <LienSouligne key={i} to={l.to}>{l.label}</LienSouligne>)}</p>
    case 'timeline':
      return (
        <ul className="frise">
          {block.items.map((t, i) => (
            <li key={i}><span className="frise__annee">{t.year}</span><div><p className="etape__titre">{t.title}</p><p className="gris-500">{t.text}</p></div></li>
          ))}
        </ul>
      )
    case 'cta':
      return (
        <div className="appel">
          <Bouton variante="jaune" to={lienInterne(block.to) ? block.to : undefined} href={lienInterne(block.to) ? undefined : block.to}>{block.label}</Bouton>
          {block.note && <span className="meta gris-500">{block.note}</span>}
        </div>
      )
  }
}

export const initiales = (nom: string) => nom.split(/[\s.]+/).filter(Boolean).map((x) => x[0]).join('').slice(0, 2).toUpperCase()

/** Carte d'un membre de l'équipe (pastille avec initiales tant qu'il n'y a pas de photo). */
export function CarteMembre({ membre, grande = false }: { membre: TeamMember; grande?: boolean }) {
  return (
    <div className={grande ? 'membre membre--grand' : 'membre'}>
      <div className="membre__photo">{membre.photoUrl ? <img src={membre.photoUrl} alt="" /> : <span aria-hidden>{initiales(membre.name)}</span>}</div>
      <p className="membre__nom">{membre.name}</p>
      <p className="meta gris-700">{membre.isReferent && membre.filiere ? membre.filiere : membre.role}</p>
      {!grande && membre.detail && <p className="petit gris-500">{membre.detail}</p>}
    </div>
  )
}
