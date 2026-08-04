import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { marqueeItems } from '../data/skills'

const PORTFOLIO = 'PORTFOLIO'.split('')

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    // Respect reduced-motion users.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const scrollTrigger = {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }

      // Distant layer: the giant "PORTFOLIO" text lags, drifts down and scales up.
      gsap.to('.hero-backdrop-text', {
        yPercent: 32,
        scale: 1.22,
        opacity: 0.45,
        ease: 'none',
        scrollTrigger,
      })

      // Foreground labels + scroll hint leave a touch faster for depth separation.
      gsap.to('.hero-left-labels', { yPercent: -70, ease: 'none', scrollTrigger })
      gsap.to('.hero-scroll', { yPercent: -90, opacity: 0, ease: 'none', scrollTrigger })
      gsap.to('.hero-marquee-bar', { yPercent: 60, ease: 'none', scrollTrigger })
    }, heroRef)

    // Recalculate once fonts/images settle.
    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [])

  return (
    <section id="hero" ref={heroRef}>
      {/* Backdrop text */}
      <div className="hero-backdrop">
        <div className="hero-backdrop-text">
          {PORTFOLIO.map((ch, i) => (
            <span key={i} className="hb-char" style={{ animationDelay: `${(0.1 + i * 0.09).toFixed(2)}s` }}>{ch}</span>
          ))}
        </div>
      </div>

      {/* Hero person image */}
      <div className="hero-card">
        <motion.div
          className="hero-card-photo"
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 6.4, ease: 'easeInOut', repeat: Infinity, delay: 2 }}
        >
          <img src="/assets/images/hero.webp" alt="Afeeqa H." />
        </motion.div>
      </div>

      {/* Left labels */}
      <div className="hero-left-labels">
        <div className="hero-role">Software Engineer</div>
        <div className="hero-role">UI/UX Designer</div>
        <div className="hero-role">Full Stack Developer</div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll">SCROLL TO EXPLORE</div>

      {/* Bottom marquee */}
      <div className="hero-marquee-bar">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="marquee-item"><span className="marquee-dot" />{item}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
