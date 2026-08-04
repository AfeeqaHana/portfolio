import { useEffect, useState } from 'react'

const NAME = ['A', 'F', 'E', 'E', 'Q', 'A']

export default function Loader() {
  const [pct, setPct] = useState(0)
  const [label, setLabel] = useState('Loading Experience')
  const [hide, setHide] = useState(false)

  useEffect(() => {
    let current = 0
    const iv = setInterval(() => {
      current = Math.min(current + Math.random() * 15, 100)
      setPct(current)
      if (current >= 100) {
        clearInterval(iv)
        setLabel('Welcome')
        setTimeout(() => setHide(true), 400)
      }
    }, 80)
    return () => clearInterval(iv)
  }, [])

  return (
    <div id="loader" className={hide ? 'hide' : ''}>
      <div className="loader-name">
        {NAME.map((ch, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.05}s` }}>{ch}</span>
        ))}
      </div>
      <div className="loader-bar">
        <div className="loader-progress" style={{ width: pct + '%' }} />
      </div>
      <div className="loader-pct">{label}</div>
    </div>
  )
}
