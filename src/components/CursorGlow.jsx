import { useEffect, useRef } from 'react'
import { FX } from '../lib/motion'

/** Soft gold light that follows the cursor (desktop only, off for touch and reduced motion). */
export default function CursorGlow() {
  const ref = useRef(null)
  useEffect(() => {
    if (!FX) return
    const el = ref.current
    let tx = -500, ty = -500, x = tx, y = ty, raf = 0
    const loop = () => {
      x += (tx - x) * 0.14; y += (ty - y) * 0.14
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(loop) : 0
    }
    const move = (e) => { tx = e.clientX; ty = e.clientY; el.style.opacity = '1'; if (!raf) raf = requestAnimationFrame(loop) }
    const out = () => { el.style.opacity = '0' }
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', out)
    return () => { window.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', out); cancelAnimationFrame(raf) }
  }, [])
  if (!FX) return null
  return <div ref={ref} className="cursor-glow" aria-hidden="true" />
}
