import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap'

export default function ScrollProgress() {
  const barRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        barRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            start: 0,
            end: () => ScrollTrigger.maxScroll(window),
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      )
    })
    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={barRef}
      className="scroll-progress"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '3px',
        background: 'var(--red)',
        transformOrigin: 'left center',
        transform: 'scaleX(0)',
        zIndex: 200,
        pointerEvents: 'none',
      }}
    />
  )
}
