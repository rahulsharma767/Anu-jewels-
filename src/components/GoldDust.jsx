import { useEffect, useRef } from 'react'
import { FINE, LOW, RM } from '../lib/motion'

/** Lightweight drifting gold dust. Pauses when off-screen or the tab is hidden. */
export default function GoldDust({ className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    if (RM) return
    const cv = ref.current
    const ctx = cv.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    const N = LOW || !FINE ? 32 : 70
    let w = 0, h = 0, raf = 0, running = false, visible = true
    let P = []
    const mk = (y) => ({
      x: Math.random() * w, y: y ?? Math.random() * h, r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.12, vy: -(Math.random() * 0.22 + 0.04),
      a: Math.random() * 0.55 + 0.2, t: Math.random() * 6.28, s: Math.random() * 0.025 + 0.006,
      star: Math.random() < 0.12,
    })
    const size = () => {
      w = cv.clientWidth; h = cv.clientHeight
      cv.width = w * dpr; cv.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      P = Array.from({ length: N }, () => mk())
    }
    const frame = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'
      for (const p of P) {
        p.x += p.vx; p.y += p.vy; p.t += p.s
        if (p.y < -6) Object.assign(p, mk(h + 6))
        const a = p.a * (0.5 + 0.5 * Math.sin(p.t))
        ctx.fillStyle = `rgba(230,201,138,${a})`
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill()
        if (p.star && a > 0.45) {
          ctx.strokeStyle = `rgba(255,236,190,${a * 0.6})`; ctx.lineWidth = 0.6
          const l = p.r * 4.5
          ctx.beginPath(); ctx.moveTo(p.x - l, p.y); ctx.lineTo(p.x + l, p.y); ctx.moveTo(p.x, p.y - l); ctx.lineTo(p.x, p.y + l); ctx.stroke()
        }
      }
      raf = requestAnimationFrame(frame)
    }
    const start = () => { if (!running && visible && !document.hidden) { running = true; raf = requestAnimationFrame(frame) } }
    const stop = () => { running = false; cancelAnimationFrame(raf) }
    size()
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop() })
    io.observe(cv)
    const vis = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', vis)
    const ro = new ResizeObserver(() => size())
    ro.observe(cv)
    return () => { stop(); io.disconnect(); ro.disconnect(); document.removeEventListener('visibilitychange', vis) }
  }, [])
  return <canvas ref={ref} className={`pointer-events-none ${className}`} aria-hidden="true" />
}
