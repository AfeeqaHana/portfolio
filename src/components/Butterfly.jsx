import { useEffect, useRef } from 'react'

// Scroll-following butterfly with a CSS-3D wing flap — ported verbatim from the
// original vanilla IIFE into a React effect.
export default function Butterfly() {
  const wrapRef = useRef(null)
  const leftRef = useRef(null)
  const rightRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const wL = leftRef.current
    const wR = rightRef.current

    // scroll path: [progress 0-1, x%vw, y%vh, tilt-deg]
    const wp = [
      [0.0, 50, 20, 0], [0.07, 35, 18, -10], [0.14, 65, 28, 12], [0.21, 25, 38, -14],
      [0.28, 62, 48, 8], [0.35, 78, 55, 16], [0.42, 42, 62, -8], [0.5, 22, 53, -16],
      [0.58, 70, 60, 13], [0.65, 50, 70, 0], [0.73, 30, 76, -10], [0.8, 68, 80, 8],
      [0.9, 50, 88, 0], [1.0, 50, 108, 0],
    ]
    const lerp = (a, b, t) => a + (b - a) * t
    function getPos(f) {
      f = Math.max(0, Math.min(1, f))
      let lo = wp[0], hi = wp[wp.length - 1]
      for (let i = 0; i < wp.length - 1; i++) {
        if (f >= wp[i][0] && f <= wp[i + 1][0]) { lo = wp[i]; hi = wp[i + 1]; break }
      }
      const t = lo[0] === hi[0] ? 0 : (f - lo[0]) / (hi[0] - lo[0])
      const s = t * t * (3 - 2 * t)
      return { x: lerp(lo[1], hi[1], s), y: lerp(lo[2], hi[2], s), r: lerp(lo[3], hi[3], s) }
    }

    let cx = 50, cy = 20, cr = 0, tx = 50, ty = 20, tr = 0
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = getPos(max > 0 ? window.scrollY / max : 0)
      tx = p.x; ty = p.y; tr = p.r
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    let time = 0
    let raf
    ;(function tick() {
      raf = requestAnimationFrame(tick)
      time += 0.04
      cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06; cr += (tr - cr) * 0.06
      const px = (cx / 100) * window.innerWidth
      const py = (cy / 100) * window.innerHeight
      wrap.style.left = px + 'px'
      wrap.style.top = py + 'px'

      const raw = Math.sin(time * 3.8)
      const flap = raw > 0 ? raw * 0.82 : raw * 0.28
      const deg = flap * 72
      wL.style.transform = `rotateY(${-deg}deg)`
      wR.style.transform = `rotateY(${deg}deg)`

      const pitch = Math.sin(time * 1.1) * 6
      wrap.style.transform = `perspective(500px) rotate(${cr}deg) rotateX(${pitch}deg)`
    })()

    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div id="butterfly-wrap" ref={wrapRef}>
      <div className="bf-wing bf-wing-left" ref={leftRef}>
        <img src="/assets/images/butterfly.webp" alt="" />
      </div>
      <div className="bf-wing bf-wing-right" ref={rightRef}>
        <img src="/assets/images/butterfly.webp" alt="" />
      </div>
    </div>
  )
}
