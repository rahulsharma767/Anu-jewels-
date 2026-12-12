import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { waLink } from '../data/site'
import { EASE, RM } from '../lib/motion'
import { Arrow, Chat, Close } from './Icons'

const Ctx = createContext(() => {})
export const useLightbox = () => useContext(Ctx)

/** Visible picture rect of an <img> (accounts for object-fit: contain) */
function contentRect(imgEl) {
  const r = imgEl.getBoundingClientRect()
  const fit = getComputedStyle(imgEl).objectFit
  const nw = imgEl.naturalWidth, nh = imgEl.naturalHeight
  if (fit !== 'contain' || !nw || !nh) return r
  const s = Math.min(r.width / nw, r.height / nh)
  const w = nw * s, h = nh * s
  return { left: r.left + (r.width - w) / 2, top: r.top + (r.height - h) / 2, width: w, height: h }
}

export function LightboxProvider({ children }) {
  const [state, setState] = useState(null) // { list, index, origin }
  const open = useCallback((list, index, origin) => setState({ list, index, origin }), [])
  return (
    <Ctx.Provider value={open}>
      {children}
      {state && <Lightbox {...state} onClose={() => setState(null)} />}
    </Ctx.Provider>
  )
}

function Lightbox({ list, index: start, origin, onClose }) {
  const [index, setIndex] = useState(start)
  const [closing, setClosing] = useState(false)
  const root = useRef(null)
  const imgRef = useRef(null)
  const lastFocus = useRef(document.activeElement)
  const dir = useRef(0)
  const touch = useRef(null)
  const piece = list[index]
  const { col, n, tag } = piece

  const enquiry = waLink(
    `Hi Anu Jewels, I am interested in ${col.name}, Design ${n}${tag ? ` (${tag})` : ''}. Please share details.`,
  )

  // lock scroll + focus
  useEffect(() => {
    const html = document.documentElement
    const sbw = innerWidth - html.clientWidth
    html.style.overflow = 'hidden'
    html.style.paddingRight = sbw ? `${sbw}px` : ''
    root.current?.querySelector('[data-autofocus]')?.focus({ preventScroll: true })
    return () => {
      html.style.overflow = ''
      html.style.paddingRight = ''
      lastFocus.current?.focus?.({ preventScroll: true })
    }
  }, [])

  // shared-element open (FLIP from the tile)
  useLayoutEffect(() => {
    const el = imgRef.current
    const fromImg = origin?.querySelector('img')
    if (!el || !fromImg || RM) return
    const run = () => {
      const a = contentRect(fromImg), b = el.getBoundingClientRect()
      if (!b.width) return
      const sx = a.width / b.width, sy = a.height / b.height
      el.animate(
        [
          { transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${sx}, ${sy})`, transformOrigin: '0 0', opacity: 0.6 },
          { transform: 'none', transformOrigin: '0 0', opacity: 1 },
        ],
        { duration: 720, easing: EASE },
      )
    }
    el.complete ? run() : el.addEventListener('load', run, { once: true })
  }, [])

  const close = useCallback(() => {
    if (closing) return
    setClosing(true)
    const el = imgRef.current
    // zoom back into the tile it came from (find the current piece's tile if it is on screen)
    const tile = [...document.querySelectorAll(`[data-key="${list[index].key}"] img`)].find((t) => {
      const r = t.getBoundingClientRect()
      return r.width > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth
    })
    const onScreen = !!tile
    const done = () => onClose()
    if (RM || !el) return done()
    root.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 520, easing: EASE, fill: 'forwards' })
    if (onScreen) {
      const a = contentRect(tile), b = el.getBoundingClientRect()
      el.animate(
        [{ transform: 'none', transformOrigin: '0 0' }, { transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})`, transformOrigin: '0 0' }],
        { duration: 520, easing: EASE, fill: 'forwards' },
      ).onfinish = done
    } else {
      el.animate([{ transform: 'none' }, { transform: 'scale(.94)' }], { duration: 420, easing: EASE, fill: 'forwards' }).onfinish = done
    }
  }, [closing, index, list, onClose])

  const go = useCallback(
    (d) => {
      const el = imgRef.current
      const next = (index + d + list.length) % list.length
      dir.current = d
      if (RM || !el) return setIndex(next)
      el.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateX(${-d * 50}px) scale(.97)` }], { duration: 230, easing: 'ease-in', fill: 'forwards' })
        .onfinish = () => setIndex(next)
    },
    [index, list.length],
  )

  // slide new image in
  useLayoutEffect(() => {
    const el = imgRef.current
    if (!el || !dir.current || RM) return
    const d = dir.current
    el.getAnimations().forEach((a) => a.cancel())
    el.animate([{ opacity: 0, transform: `translateX(${d * 60}px) scale(.97)` }, { opacity: 1, transform: 'none' }], { duration: 560, easing: EASE })
  }, [index])

  // keys + focus trap
  useEffect(() => {
    const key = (e) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === 'Tab') {
        const f = [...root.current.querySelectorAll('a[href],button:not([disabled])')]
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [close, go])

  const isPiece = col.kind === 'piece'

  return (
    <div
      ref={root}
      className="lb-enter fixed inset-0 z-[80] flex items-stretch justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lb-title"
      onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }}
      onTouchEnd={(e) => {
        if (!touch.current) return
        const dx = e.changedTouches[0].clientX - touch.current.x, dy = e.changedTouches[0].clientY - touch.current.y
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) go(dx < 0 ? 1 : -1)
        touch.current = null
      }}
    >
      <div className="absolute inset-0 bg-[#06110f]/[.95] backdrop-blur-xl" onClick={close} />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_45%,rgba(29,74,64,.55),transparent_60%)]" />

      <div className="relative z-10 grid h-full w-full max-w-[1240px] grid-rows-[1fr_auto] gap-0 px-4 pb-5 pt-16 sm:px-8 lg:grid-cols-[1fr_340px] lg:grid-rows-1 lg:items-center lg:gap-10 lg:py-10">
        {/* Stage */}
        <figure className="relative flex min-h-0 items-center justify-center" onClick={(e) => e.target === e.currentTarget && close()}>
          <div className={`relative flex max-h-full items-center justify-center rounded-[22px] ${isPiece ? 'spot border border-hair px-6 py-6 sm:px-12 sm:py-10' : ''}`}>
            <img
              ref={imgRef}
              key={piece.key}
              src={piece.src}
              alt={`${col.name}, Design ${n}${tag ? `, ${tag}` : ''}`}
              className={`block w-auto max-w-full select-none object-contain ${isPiece ? 'h-[46vh] lg:h-[68vh]' : 'h-[52vh] rounded-2xl border border-hair lg:h-[78vh]'} drop-shadow-[0_30px_40px_rgba(0,0,0,.5)]`}
              draggable="false"
            />
          </div>
        </figure>

        {/* Info */}
        <div className="relative mx-auto w-full max-w-md pt-5 text-center lg:pt-0 lg:text-left">
          <p className="eyebrow">Collection {col.roman} · {col.name}</p>
          <h3 id="lb-title" className="mt-2 font-serif text-4xl text-cream sm:text-5xl">
            Design <em className="text-gold">{n}</em>
          </h3>
          {tag && <p className="mt-2 text-sm font-medium tracking-[.16em] text-gold">{tag}</p>}
          <p className="mt-3 hidden text-sm leading-relaxed text-muted lg:block">{col.desc}</p>
          <a href={enquiry} target="_blank" rel="noopener" className="btn btn-gold mt-5 w-full sm:w-auto lg:mt-7">
            <Chat /> Enquire about this design on WhatsApp
          </a>
          <div className="mt-5 flex items-center justify-center gap-3 lg:justify-start">
            <button type="button" onClick={() => go(-1)} className="grid h-12 w-12 place-items-center rounded-full border border-hair text-gold transition hover:border-gold hover:bg-gold/10" aria-label="Previous design">
              <Arrow dir="left" />
            </button>
            <span className="min-w-[64px] text-center text-xs tabular-nums tracking-[.2em] text-muted" aria-live="polite">
              {String(index + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}
            </span>
            <button type="button" onClick={() => go(1)} className="grid h-12 w-12 place-items-center rounded-full border border-hair text-gold transition hover:border-gold hover:bg-gold/10" aria-label="Next design">
              <Arrow />
            </button>
          </div>
          <p className="mt-4 hidden text-[10px] uppercase tracking-label text-muted/60 lg:block">← → to browse · Esc to close</p>
        </div>
      </div>

      <button
        type="button"
        data-autofocus
        onClick={close}
        className="absolute right-4 top-4 z-20 grid h-12 w-12 place-items-center rounded-full border border-hair bg-ink/60 text-cream transition hover:rotate-90 hover:border-gold hover:text-gold sm:right-6 sm:top-6"
        style={{ transitionDuration: '.6s' }}
        aria-label="Close"
      >
        <Close />
      </button>
    </div>
  )
}
