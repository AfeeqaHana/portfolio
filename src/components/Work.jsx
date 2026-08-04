import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gsap } from '../lib/gsap'
import Reveal from './Reveal'
import { projects } from '../data/projects'

const TABS = [
  ['all', 'All'], ['web', 'Web'], ['mobile', 'Mobile'], ['uiux', 'UI/UX'],
]

const VISIBLE = 3

// Fan layout target per stack offset (0 = front).
const POS = [
  { y: 0, rotate: 0, zIndex: 6, boxShadow: '0 32px 80px rgba(0,0,0,0.28)' },
  { y: -32, rotate: -5, zIndex: 5, boxShadow: '0 16px 36px rgba(0,0,0,0.16)' },
  { y: -60, rotate: 5, zIndex: 4, boxShadow: '0 10px 20px rgba(0,0,0,0.1)' },
]

const ArrowUpRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M7 17L17 7M17 7H7M17 7v10" />
  </svg>
)

export default function Work() {
  const [tab, setTab] = useState('all')
  const [idx, setIdx] = useState(0)
  const sectionRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      // The whole deck rises as it scrolls through view — a parallax "float"
      // on the stable wrapper, so it never fights the framer-motion card shuffle.
      gsap.fromTo(
        '.deck-wrap',
        { yPercent: 8 },
        {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: true },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  // A project can sit in more than one category — a mobile app case study is
  // both "mobile" and "uiux" — so `category` accepts a string or an array.
  const filtered = useMemo(
    () => (tab === 'all'
      ? projects
      : projects.filter((p) => [].concat(p.category).includes(tab))),
    [tab]
  )

  const changeTab = (t) => { setTab(t); setIdx(0) }

  const len = filtered.length
  const next = () => len && setIdx((i) => (i + 1) % len)
  const prev = () => len && setIdx((i) => (i - 1 + len) % len)
  const goTo = (i) => setIdx(i)

  const count = Math.min(VISIBLE, len)
  const visible = Array.from({ length: count }, (_, offset) => {
    const i = (idx + offset) % len
    return { project: filtered[i], offset }
  })

  return (
    <section id="work" ref={sectionRef}>
      <div className="section-inner">
        <div className="work-header">
          <div>
            <Reveal><div className="section-eyebrow">Selected Work</div></Reveal>
            <Reveal delay={0.1}><div className="section-heading">Projects.</div></Reveal>
          </div>
          <Reveal delay={0.2} style={{ fontSize: 13, color: 'var(--muted)', maxWidth: 260, lineHeight: 1.7, textAlign: 'right' }}>
            A curated selection of web, mobile &amp; design projects.
          </Reveal>
        </div>

        {/* Filter Tabs */}
        <Reveal className="work-tabs">
          {TABS.map(([value, label]) => (
            <button
              key={value}
              className={'work-tab' + (tab === value ? ' active' : '')}
              onClick={() => changeTab(value)}
            >
              {label}
            </button>
          ))}
        </Reveal>

        {/* Envelope Deck */}
        <div className="deck-scene">
          <div className="deck-wrap">
            <div className="deck-stack">
              <AnimatePresence>
                {visible.map(({ project, offset }) => {
                  const pos = POS[offset]
                  return (
                    <motion.div
                      key={project.title}
                      className="project-card dc-visible"
                      initial={{ x: -320, opacity: 0, rotate: -15 }}
                      animate={{ x: 0, opacity: 1, ...pos }}
                      exit={{ x: 320, opacity: 0, rotate: 15, zIndex: 30 }}
                      transition={{ duration: 0.4, ease: [0.34, 1.1, 0.64, 1] }}
                      whileHover={offset === 0 ? {
                        y: -80,
                        scale: 1.06,
                        zIndex: 20,
                        boxShadow: '0 60px 120px rgba(0,0,0,0.45)',
                      } : undefined}
                    >
                      <div className="dc-header">
                        <div className="dc-bg" style={{ background: project.bg, overflow: 'hidden' }}>
                          <img
                            src={project.img}
                            alt={project.alt}
                            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
                          />
                        </div>
                        <div className="dc-year">{project.year}</div>
                        <div className="dc-num-badge">{project.num}</div>
                        <a
                          href={project.link}
                          target={project.link.startsWith('http') ? '_blank' : undefined}
                          rel={project.link.startsWith('http') ? 'noreferrer' : undefined}
                          className="dc-link"
                        >
                          <ArrowUpRight />
                        </a>
                      </div>
                      <div className="dc-body">
                        <div className="dc-cat">{project.cat}</div>
                        <div className="dc-title">{project.title}</div>
                        <div className="dc-desc">{project.desc}</div>
                        <div className="dc-tags">
                          {project.tags.map((t) => <span key={t} className="dc-tag">{t}</span>)}
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </div>

            <div className="deck-envelope">
              <div className="deck-nav">
                <button className="deck-btn" onClick={prev} aria-label="Previous">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6" /></svg>
                </button>
                <div className="deck-dots">
                  {filtered.map((p, i) => (
                    <span
                      key={p.title}
                      className={'deck-dot' + (i === idx ? ' active' : '')}
                      onClick={() => goTo(i)}
                    />
                  ))}
                </div>
                <button className="deck-btn" onClick={next} aria-label="Next">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6" /></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
