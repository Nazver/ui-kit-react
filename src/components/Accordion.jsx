import { useState } from 'react'

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <div>
      {items.map((item, i) => (
        <div key={i} className="accordion-item">
          <button onClick={() => setOpenIndex(openIndex === i ? null : i)}>
            {openIndex === i ? '▼' : '▶'} {item.title}
          </button>
          {openIndex === i && <p>{item.content}</p>}
        </div>
      ))}
    </div>
  )
}
