import { useEffect, useRef } from 'react'
import { SHOWCASE } from '../data/site'
import { RM, Reveal } from '../lib/motion'
import Tile from './Tile'

/** Slow infinite strip. Pauses on hover, drag / swipe to scrub, tiles open the lightbox. */
export default function Marquee() {
  const box = useRef(null)
  const track = useRef(null)

  useEffect(() => {
    if (RM) return
    const el = track.current, wrap = box.current
    let x = 0, half = 0, raf = 0, last = 0, hover = false, visible = true
    let drag = null, vel = 0, moved = false
    const SPEED = 32 // px per second
    const measure = () => { half = el.scrollWidth / 2 }
    const wrapX = () => { if (half) { x %= half; if (x > 0) x -= half } }
    const frame = (t) => {
      const dt = Math.min(64, t - (last || t)); last = t
      if (!drag) {
        if (Math.abs(vel) > 0.02) { x += vel * dt; vel *= 0.95 } else if (!hover) x -= (SPEED * dt) / 1000
      }
      wrapX()
      el.style.transform = `translate3d(${x}px,0,0)`
      raf = requestAnimationFrame(frame)
    }
    const start = () => { if (!raf && visible) { last = 0; raf = requestAnimationFrame(frame) } }
    const stop = () => { cancelAnimationFrame(raf); raf = 0 }

    const down = (e) => { drag = { x0: e.clientX, y0: e.clientY, x: e.clientX, base: x, t: performance.now(), id: e.pointerId, lock: null }; moved = false; vel = 0 }
    const move = (e) => {
      if (!drag) return
      const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0
      if (drag.lock === null && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
        drag.lock = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'
        if (drag.lock === 'x') { moved = true; wrap.setPointerCapture?.(drag.id); wrap.classList.add('cursor-grabbing') }
      }
      if (drag.lock !== 'x') return
      const now = performance.now()
      vel = (e.clientX - drag.x) / Math.max(1, now - drag.t)
      drag.x = e.clientX; drag.t = now
      x = drag.base + dx
    }
    const up = () => { if (drag && drag.lock === 'y') vel = 0; drag = null; wrap.classList.remove('cursor-grabbing') }
    const clickGuard = (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false } }

    measure()
    const ro = new ResizeObserver(measure); ro.observe(el)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop() })
    io.observe(wrap)
    const enter = (e) => { if (e.pointerType === 'mouse') hover = true }
    const leave = () => { hover = false }
    wrap.addEventListener('pointerenter', enter)
    wrap.addEventListener('pointerleave', leave)
    wrap.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    wrap.addEventListener('click', clickGuard, true)
    // keyboard focus pauses too
    wrap.addEventListener('focusin', enter)
    wrap.addEventListener('focusout', leave)
    return () => {
      stop(); ro.disconnect(); io.disconnect()
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up)
    }
  }, [])

  const items = [...SHOWCASE, ...SHOWCASE]

  return (
    <section id="showcase" className="relative overflow-hidden border-y border-hair/40 bg-ink-2 py-14 sm:py-20" aria-label="Showcase of designs">
      <div className="wrap mb-8 flex flex-wrap items-end justify-between gap-3 sm:mb-10">
        <Reveal>
          <p className="eyebrow">Showcase</p>
          <h2 className="mt-3 font-serif text-3xl text-cream sm:text-4xl">From every collection, <em className="text-gold">crafted to order.</em></h2>
        </Reveal>
        <Reveal delay={0.15} as="p" className="text-xs uppercase tracking-label text-muted">
          {RM ? 'Scroll sideways' : 'Drag to explore'} · Tap a piece to view
        </Reveal>
      </div>
      <div
        ref={box}
        className={`marquee-mask cursor-grab select-none ${RM ? 'overflow-x-auto' : ''}`}
        style={{ touchAction: 'pan-y' }}
      >
        <div ref={track} className="flex w-max gap-4 px-4 will-change-transform sm:gap-5">
          {items.map((p, i) => (
            <div key={i} className="w-[168px] shrink-0 sm:w-[210px] lg:w-[228px]" aria-hidden={i >= SHOWCASE.length ? 'true' : undefined}>
              <Tile
                piece={{ ...p, col: { ...p.col, kind: p.col.kind === 'wide' ? 'photo' : p.col.kind } }}
                list={SHOWCASE}
                index={i % SHOWCASE.length}
                size="strip"
                tabIndex={i >= SHOWCASE.length ? -1 : undefined}
              />
              <p className="mt-3 flex justify-between px-1 text-[11px] uppercase tracking-[.18em] text-muted">
                <span>{p.col.name}</span><span className="text-gold">{String(p.n).padStart(2, '0')}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
