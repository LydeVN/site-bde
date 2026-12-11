import { useId, useState } from 'react'
import { iconeMoins, iconePlus } from './icons'
import type { Faq as FaqT } from '../types'

/** Question fréquente en accordéon (220 ms, comme dans la maquette). */
export function QuestionFrequente({ question, answer }: FaqT) {
  const [ouvert, setOuvert] = useState(false)
  const id = useId()
  return (
    <div className={ouvert ? 'faq faq--ouvert' : 'faq'}>
      <button className="faq__ligne" aria-expanded={ouvert} aria-controls={id} onClick={() => setOuvert(!ouvert)}>
        <span>{question}</span>
        <img src={ouvert ? iconeMoins : iconePlus} alt="" width={24} height={24} />
      </button>
      <div id={id} className="faq__reponse" role="region" hidden={!ouvert}>
        <p>{answer}</p>
      </div>
    </div>
  )
}

export default function FaqList({ items }: { items: FaqT[] }) {
  return <div className="faq-liste">{items.map((f) => <QuestionFrequente key={f.question} {...f} />)}</div>
}
