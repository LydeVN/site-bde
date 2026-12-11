import type { ComponentProps, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { iconeFleche } from './icons'
import type { EventStatus } from '../types'

type Variante = 'encre' | 'principal' | 'jaune' | 'contour'

function classesBouton(variante: Variante, taille: 'L' | 'M', plein?: boolean) {
  return ['bouton', `bouton--${variante}`, taille === 'M' && 'bouton--m', plein && 'bouton--plein'].filter(Boolean).join(' ')
}

/** Bouton de la maquette, rendu en lien (interne ou externe) ou en <button>. */
export function Bouton({ variante = 'encre', taille = 'L', plein, to, href, children, ...rest }:
  { variante?: Variante; taille?: 'L' | 'M'; plein?: boolean; to?: string; href?: string; children: ReactNode } & ComponentProps<'button'>) {
  const className = classesBouton(variante, taille, plein)
  if (to) return <Link className={className} to={to}>{children}</Link>
  if (href) return <a className={className} href={href} target="_blank" rel="noreferrer">{children}</a>
  return <button className={className} {...rest}>{children}</button>
}

const libellesStatut: Record<EventStatus, string> = {
  ouverte: 'Ouverte', dernieres: 'Dernières places', bientot: 'Bientôt', complet: 'Complet', passe: 'Passé',
}

export function Statut({ statut, libelle }: { statut: EventStatus; libelle?: string }) {
  return <span className={`statut statut--${statut}`}>{libelle ?? libellesStatut[statut]}</span>
}

export function LienFleche({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link className="lien-fleche" to={to}>
      {children}
      <img src={iconeFleche} alt="" aria-hidden />
    </Link>
  )
}
