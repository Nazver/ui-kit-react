import { useState } from 'react'

export default function Tabs({ tabs }) {
  const [active, setActive] = useState(0)

  return (
    <div className="card">
      {tabs.map((tab, i) => (
        <button key={i} className="button" disabled={i === active} onClick={() => setActive(i)}>
          {tab.title}
        </button>
      ))}
      <p>{tabs[active].content}</p>
    </div>
  )
}
