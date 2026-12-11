import { Link } from 'react-router-dom'
import { fondBillet, fondBilletMobile, fondTalon, fondTalonMobile, perforation, perforationMobile } from './icons'
import { Statut } from './ui'
import { formatMeta, formatPrix } from '../lib/format'
import { useIsMobile } from '../lib/useMediaQuery'
import type { BdeEvent } from '../types'

/** Carte événement en billet : tout le billet mène à la fiche. */
export default function TicketCard({ event }: { event: BdeEvent }) {
  const mobile = useIsMobile()
  const prix = formatPrix(event.priceCents)
  return (
    <Link to={`/agenda/${event.slug}`} className={event.status === 'passe' ? 'billet billet--passe' : 'billet'}>
      <img className="billet__fond" src={mobile ? fondBilletMobile : fondBillet} alt="" aria-hidden />
      <img className="billet__fond-talon" src={mobile ? fondTalonMobile : fondTalon} alt="" aria-hidden />
      <div className="billet__affiche">
        {event.posterUrl && <img src={event.posterUrl} alt="" loading="lazy" />}
      </div>
      <div className="billet__infos">
        <div className="billet__texte">
          <p className="meta">{formatMeta(event.startsAt)}</p>
          <h3 className="billet__titre">{event.title}</h3>
          <p className="billet__lieu">{event.location}</p>
        </div>
        <Statut statut={event.status} />
      </div>
      <img className="billet__perforation" src={mobile ? perforationMobile : perforation} alt="" aria-hidden />
      <div className="billet__talon">
        <p className="billet__prix">{prix.montant}</p>
        <p className="meta gris-500">{prix.mention(mobile)}</p>
        {event.status === 'complet' && !mobile && <p className="meta">Liste d’attente</p>}
      </div>
      {event.status === 'complet' && <span className="billet__tampon" aria-hidden>Complet</span>}
    </Link>
  )
}
