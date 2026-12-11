import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  iconeEnveloppe, iconeFermer, iconeFlecheExterne, iconeFlecheMenu, iconeInstagram, iconeInstagramPapier,
  iconeMenu, logoClair, logoEncre, logoMenu,
} from './icons'
import { liensExternes, navigation, saison } from '../config/site'

function EnTete({ onMenu }: { onMenu: () => void }) {
  return (
    <header className="entete">
      <div className="entete__inner">
        <Link to="/" className="entete__logo" aria-label="Accueil BDE Pôle Sup">
          <img src={logoClair} alt="BDE" width={97} height={33} />
        </Link>
        <nav className="entete__nav" aria-label="Navigation principale">
          {navigation.filter((n) => n.to !== '/ton-avis').map((n) => (
            <NavLink key={n.to} to={n.to}>{n.label}</NavLink>
          ))}
        </nav>
        <div className="entete__actions">
          <NavLink to="/contact">Contact</NavLink>
          <a href={liensExternes.instagram} target="_blank" rel="noreferrer" aria-label="Instagram du BDE">
            <img src={iconeInstagram} alt="" width={24} height={24} />
          </a>
        </div>
        <button className="entete__burger" onClick={onMenu} aria-label="Ouvrir le menu" aria-controls="menu-mobile">
          <img src={iconeMenu} alt="" width={28} height={28} />
        </button>
      </div>
    </header>
  )
}

function MenuMobile({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div className="menu" id="menu-mobile" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="menu__entete">
        <Link to="/" onClick={onClose}><img src={logoMenu} alt="BDE" width={97} height={33} /></Link>
        <button className="menu__fermer" onClick={onClose} aria-label="Fermer le menu">
          <img src={iconeFermer} alt="" width={24} height={24} />
        </button>
      </div>
      <nav className="menu__nav" aria-label="Navigation principale">
        {navigation.map((n) => (
          <NavLink key={n.to} to={n.to} onClick={onClose}>
            <span>{n.label}</span>
            <img src={iconeFlecheMenu} alt="" width={28} height={28} />
          </NavLink>
        ))}
      </nav>
      <div className="menu__secondaire">
        <hr />
        <Link to="/contact" onClick={onClose}><img src={iconeEnveloppe} alt="" width={22} height={22} />Contact</Link>
        <a href={liensExternes.siteCampus} target="_blank" rel="noreferrer"><img src={iconeFlecheExterne} alt="" width={22} height={22} />Site du Campus</a>
        <a href={liensExternes.instagram} target="_blank" rel="noreferrer"><img src={iconeInstagramPapier} alt="" width={22} height={22} />Instagram</a>
      </div>
      <p className="meta gris-300 menu__saison">{saison}</p>
    </div>
  )
}

function PiedDePage() {
  return (
    <footer className="pied">
      <div className="pied__inner">
        <div className="pied__haut">
          <div className="pied__marque">
            <img src={logoEncre} alt="BDE" width={97} height={33} />
            <p className="gris-300">Le QG de la vie étudiante<br />du Pôle Sup, à Annonay.</p>
          </div>
          <div className="pied__colonnes">
            <div className="pied__col">
              <p className="meta pied__titre">Navigation</p>
              {navigation.map((n) => <Link key={n.to} to={n.to}>{n.label}</Link>)}
            </div>
            <div className="pied__groupe">
            <div className="pied__col">
              <p className="meta pied__titre">Contacts utiles</p>
              <Link to="/contact">Contact</Link>
              <Link to="/vie-etudiante/prevention">Prévention</Link>
            </div>
            <div className="pied__col">
              <p className="meta pied__titre">Liens</p>
              <a href={liensExternes.siteCampus} target="_blank" rel="noreferrer">Site du Campus</a>
              <a href={liensExternes.instagram} target="_blank" rel="noreferrer">Instagram</a>
              <Link to="/mentions-legales">Mentions légales</Link>
            </div>
            </div>
          </div>
        </div>
        <p className="meta gris-300">{saison}</p>
      </div>
    </footer>
  )
}

export default function Layout() {
  const [menu, setMenu] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  return (
    <>
      <a className="sr-only" href="#contenu">Aller au contenu</a>
      <EnTete onMenu={() => setMenu(true)} />
      {menu && <MenuMobile onClose={() => setMenu(false)} />}
      <main id="contenu"><Outlet /></main>
      <PiedDePage />
    </>
  )
}
