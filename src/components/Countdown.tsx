import { useEffect, useState } from 'react'

function reste(cible: number) {
  const s = Math.max(0, Math.floor((cible - Date.now()) / 1000))
  return [
    { v: Math.floor(s / 86400), l: 'Jours' },
    { v: Math.floor((s % 86400) / 3600), l: 'Heures' },
    { v: Math.floor((s % 3600) / 60), l: 'Min' },
  ]
}

/** Compteur jours / heures / minutes de la bannière Croisière. */
export default function Countdown({ target }: { target: string }) {
  const cible = new Date(target).getTime()
  const [parts, setParts] = useState(() => reste(cible))
  useEffect(() => {
    const t = setInterval(() => setParts(reste(cible)), 15_000)
    return () => clearInterval(t)
  }, [cible])

  return (
    <div className="compteur" role="timer" aria-label={`${parts[0].v} jours, ${parts[1].v} heures, ${parts[2].v} minutes`}>
      {parts.map((p) => (
        <div key={p.l} className="compteur__case">
          <span className="compteur__valeur">{String(p.v).padStart(2, '0')}</span>
          <span className="meta">{p.l}</span>
        </div>
      ))}
    </div>
  )
}
