import { Children, cloneElement, createElement, isValidElement, useEffect, useRef, useState } from 'react'

const mq = (q) => typeof window !== 'undefined' && window.matchMedia && window.matchMedia(q).matches
export const RM = mq('(prefers-reduced-motion: reduce)')
export const FINE = mq('(hover: hover) and (pointer: fine)')
export const LOW = typeof navigator !== 'undefined' && ((navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4)
/** heavy pointer-driven effects: tilt, magnetic, cursor glow, mouse depth */
export const FX = !RM && FINE && !LOW

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const EASE = 'cubic-bezier(.22,1,.36,1)'

/** Adds `in` once the element scrolls into view. */
export function useInView(opts = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(RM)
  useEffect(() => {
    const el = ref.current
    if (!el || inView) return
    if (!('IntersectionObserver' in window)) { setInView(true); return }
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect() } },
      { rootMargin: opts.margin || '0px 0px -12% 0px', threshold: opts.threshold ?? 0.08 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [inView])
  return [ref, inView]
}

/** Generic reveal wrapper. kind: rv | stg | curtain | rule */
export function Reveal({ as = 'div', kind = 'rv', delay = 0, className = '', style, children, ...rest }) {
  const [ref, inView] = useInView()
  return createElement(
    as,
    { ref, className: `${kind} ${inView ? 'in' : ''} ${className}`, style: { '--d': `${delay}s`, ...style }, ...rest },
    children,
  )
}

/** Staggered children: sets --i on each direct child */
export function Stagger({ as = 'div', className = '', delay = 0, children, ...rest }) {
  const [ref, inView] = useInView()
  return createElement(
    as,
    { ref, className: `stg ${inView ? 'in' : ''} ${className}`, style: { '--d': `${delay}s` }, ...rest },
    Children.map(children, (c, i) => (isValidElement(c) ? cloneElement(c, { style: { ...(c.props.style || {}), '--i': i } }) : c)),
  )
}

/** Heading whose words rise in, mask by mask. `a` plain part, `b` italic-gold part. */
export function SplitHeading({ as = 'h2', a, b, br = false, className = 'h2', delay = 0, id }) {
  const [ref, inView] = useInView()
  let w = 0
  const words = (txt, em) =>
    txt.split(' ').map((word, i, arr) => (
      <span key={`${em ? 'b' : 'a'}${i}`}>
        <span className="sw"><span style={{ '--w': w++ }} className={em ? 'gold-em' : ''}>{word}</span></span>
        {i < arr.length - 1 ? ' ' : ''}
      </span>
    ))
  return createElement(
    as,
    { ref, id, className: `split ${inView ? 'in' : ''} ${className}`, style: { '--d': `${delay}s` } },
    <>
      {a && words(a, false)}
      {a && b ? (br ? <br /> : ' ') : null}
      {b && <em className="not-italic">{words(b, true)}</em>}
    </>,
  )
}

/** Number that counts up when visible */
export function CountUp({ to, from = 0, suffix = '', plain = false, duration = 1800 }) {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const [v, setV] = useState(RM ? to : from)
  useEffect(() => {
    if (!inView || RM) { if (RM) setV(to); return }
    let raf, t0
    const tick = (t) => {
      t0 ??= t
      const p = clamp((t - t0) / duration)
      const e = 1 - Math.pow(1 - p, 4)
      setV(Math.round(from + (to - from) * e))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView])
  const shown = plain ? String(v) : v.toLocaleString('en-IN')
  return <span ref={ref} aria-label={`${plain ? to : to.toLocaleString('en-IN')}${suffix}`}>{shown}{suffix}</span>
}

/** Magnetic hover for primary buttons */
export function useMagnetic(strength = 0.3) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !FX) return
    const move = (e) => {
      const r = el.getBoundingClientRect()
      const x = e.clientX - (r.left + r.width / 2)
      const y = e.clientY - (r.top + r.height / 2)
      el.style.transform = `translate3d(${x * strength}px, ${y * strength * 1.2}px, 0)`
    }
    const leave = () => { el.style.transform = '' }
    el.addEventListener('pointermove', move, { passive: true })
    el.addEventListener('pointerleave', leave)
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) }
  }, [strength])
  return ref
}

/** Global: ripple on every .btn press, tilt on every [data-tilt] */
export function useGlobalEffects() {
  useEffect(() => {
    const down = (e) => {
      const btn = e.target.closest && e.target.closest('.btn')
      if (!btn || RM) return
      const r = btn.getBoundingClientRect()
      const s = document.createElement('span')
      s.className = 'ripple'
      s.style.left = `${e.clientX - r.left}px`
      s.style.top = `${e.clientY - r.top}px`
      btn.appendChild(s)
      setTimeout(() => s.remove(), 850)
    }
    document.addEventListener('pointerdown', down, { passive: true })

    let raf = 0, last = null, current = null
    const apply = () => {
      raf = 0
      if (!last) return
      const { el, x, y } = last
      const r = el.getBoundingClientRect()
      const px = clamp((x - r.left) / r.width), py = clamp((y - r.top) / r.height)
      const amp = parseFloat(el.dataset.tilt) || 8
      const card = el.querySelector('[data-tilt-card]') || el
      card.style.transform = `rotateX(${(0.5 - py) * amp}deg) rotateY(${(px - 0.5) * amp * 1.2}deg) translateZ(0)`
      el.style.setProperty('--mx', `${px * 100}%`)
      el.style.setProperty('--my', `${py * 100}%`)
    }
    const move = (e) => {
      const el = e.target.closest && e.target.closest('[data-tilt]')
      if (current && current !== el) reset(current)
      current = el
      if (!el) return
      last = { el, x: e.clientX, y: e.clientY }
      if (!raf) raf = requestAnimationFrame(apply)
    }
    const reset = (el) => {
      const card = el.querySelector('[data-tilt-card]') || el
      card.style.transform = ''
    }
    if (FX) document.addEventListener('pointermove', move, { passive: true })
    return () => {
      document.removeEventListener('pointerdown', down)
      document.removeEventListener('pointermove', move)
    }
  }, [])
}

/** One rAF-throttled scroll listener shared by everyone */
const subs = new Set()
let ticking = false
function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => { ticking = false; subs.forEach((f) => f()) })
}
export function useScrollFrame(fn, deps = []) {
  useEffect(() => {
    subs.add(fn)
    if (subs.size === 1) {
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('resize', onScroll, { passive: true })
    }
    fn()
    return () => {
      subs.delete(fn)
      if (!subs.size) { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
    }
  }, deps)
}

/** Parallax: translate an element by (distance of its centre from viewport centre) * speed */
export function useParallax(speed = 0.1) {
  const ref = useRef(null)
  useScrollFrame(() => {
    const el = ref.current
    if (!el || RM) return
    if (innerWidth < 1024) { el.style.transform = ''; return } // keep stacked layouts tidy on phones / tablets
    const r = el.parentElement.getBoundingClientRect()
    if (r.bottom < -200 || r.top > innerHeight + 200) return
    const c = r.top + r.height / 2 - innerHeight / 2
    el.style.transform = `translate3d(0, ${(-c * speed).toFixed(1)}px, 0)`
  })
  return ref
}
