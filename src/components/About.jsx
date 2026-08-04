import { Fragment } from 'react'
import Reveal from './Reveal'

const COLS = [
  ['01', 'Design', 'Research, wireframes, design systems and pixel-perfect prototypes in Figma — interfaces that feel effortless to use.'],
  ['02', 'Develop', 'Full-stack builds with React, Next.js and Node.js — scalable, maintainable code that ships fast and stays fast.'],
  ['03', 'AI & ML', 'Machine learning, computer vision and generative AI — bringing intelligence into products with PyTorch and modern tooling.'],
]

const STATS = [
  ['1', 'Years Exp.'],
  ['10', 'Projects'],
  ['6', 'Clients'],
]

export default function About() {
  return (
    <section id="about">
      <div className="section-inner">
        <Reveal><div className="section-eyebrow">Who I Am</div></Reveal>
        <Reveal delay={0.1}><div className="section-heading">About me.</div></Reveal>

        {/* Editorial statement */}
        <Reveal className="about-statement">
          I'm <span className="ab-name">Afeeqa<span className="ab-dot">.</span></span> — a software engineer who{' '}
          <em className="ab-em">designs</em> and a designer who <em className="ab-em">ships</em>.
          Based in Sri Lanka, I turn rough ideas into{' '}
          <span className="ab-underline">clean, human-centred</span> digital products —
          from the first wireframe to the final line of code.
        </Reveal>

        {/* Craft columns */}
        <div className="about-cols">
          {COLS.map(([num, title, text], i) => (
            <Reveal key={num} className="about-col" delay={i * 0.1}>
              <div className="ab-col-top"><span className="ab-col-num">{num}</span><span className="ab-col-star">✦</span></div>
              <h3 className="ab-col-title">{title}</h3>
              <p className="ab-col-text">{text}</p>
            </Reveal>
          ))}
        </div>

        {/* Stats strip */}
        <Reveal className="about-strip">
          <div className="ab-stats">
            {STATS.map(([num, label], i) => (
              <Fragment key={label}>
                <div className="ab-stat">
                  <div className="ab-stat-num">{num}<span>+</span></div>
                  <div className="ab-stat-label">{label}</div>
                </div>
                {i < STATS.length - 1 && <div className="ab-stat-sep" />}
              </Fragment>
            ))}
          </div>
          <div className="ab-signature">~ nice to meet you<span>!</span></div>
        </Reveal>
      </div>
    </section>
  )
}
