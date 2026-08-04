import { useEffect, useState } from 'react'

const LINKS = [
  ['#about', 'About'], ['#work', 'Work'], ['#experience', 'Experience'],
  ['#skills', 'Skills'], ['#contact', 'Contact'],
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let lastY = 0
    const onScroll = () => {
      const y = window.scrollY
      const goingDown = y > 100 && y > lastY
      setScrolled(y > 40)
      setHidden(goingDown)
      lastY = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const hideCls = hidden ? ' hidden' : ''

  return (
    <>
      <a href="#" className={'site-brand' + hideCls}>
        Afeeqa<span style={{ fontWeight: 900, color: 'var(--red)' }}>.</span>
      </a>

      <a href="#contact" className={'site-cta' + hideCls}>Let's Talk →</a>

      <nav className={(scrolled ? 'scrolled' : '') + (hidden ? ' hidden' : '')}>
        <div className="nav-links">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </div>
      </nav>
    </>
  )
}
