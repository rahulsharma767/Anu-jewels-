import { useEffect, useRef, useState } from 'react'
import { COLLECTIONS, piecesOf } from '../data/site'
import { RM, Reveal, SplitHeading, useInView } from '../lib/motion'
import Tile from './Tile'

const GRID = {
  5: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5',
  4: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
  3: 'grid-cols-2 lg:grid-cols-3',
  2: 'grid-cols-1 sm:grid-cols-2',
}

export default function Collections() {
  const [active, setActive] = useState(COLLECTIONS[0].id)
  const [shown, setShown] = useState(COLLECTIONS[0].id)
  const [phase, setPhase] = useState('idle') // idle | in | out
  const [gridRef, inView] = useInView({ threshold: 0.05 })
  const timer = useRef(0)
  const tabs = useRef([])

  useEffect(() => { if (inView) setPhase('in') }, [inView])

  const select = (id) => {
    if (id === active) return
    setActive(id)
    clearTimeout(timer.current)
    if (RM) { setShown(id); setPhase('in'); return }
    setPhase('out')
    timer.current = setTimeout(() => {
      setShown(id)
      setPhase('idle')
      requestAnimationFrame(() => requestAnimationFrame(() => setPhase('in')))
    }, 300)
  }

  const onKey = (e, i) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const j = (i + d + COLLECTIONS.length) % COLLECTIONS.length
    tabs.current[j]?.focus()
    select(COLLECTIONS[j].id)
  }

  const col = COLLECTIONS.find((c) => c.id === shown)
  const list = piecesOf(shown)

  return (
    <section id="collections" className="relative overflow-hidden bg-ink py-24 sm:py-32" aria-labelledby="col-h">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(29,74,64,.55),transparent_65%)]" />
      <div className="wrap relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal as="p" className="eyebrow">Our Collections</Reveal>
            <SplitHeading id="col-h" a="Six collections." b="Custom designs welcome." className="h2 mt-4 max-w-2xl" />
          </div>
          <Reveal as="p" delay={0.1} className="text-xs uppercase tracking-label text-muted">43 designs · tap any piece to view</Reveal>
        </div>

        {/* Tabs */}
        <Reveal delay={0.1} className="-mx-5 mt-10 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0">
          <div role="tablist" aria-label="Collections" className="flex w-max gap-2 sm:flex-wrap">
            {COLLECTIONS.map((c, i) => {
              const on = c.id === active
              return (
                <button
                  key={c.id}
                  ref={(el) => (tabs.current[i] = el)}
                  role="tab"
                  type="button"
                  id={`tab-${c.id}`}
                  aria-selected={on}
                  aria-controls="col-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => select(c.id)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`relative overflow-hidden rounded-full border px-5 py-2.5 text-[13px] font-medium tracking-wide transition-all duration-500 ease-lux ${
                    on ? 'border-gold bg-gold text-ink shadow-[0_10px_30px_-12px_rgba(207,172,102,.8)]' : 'border-hair text-cream/80 hover:-translate-y-0.5 hover:border-gold/70 hover:text-cream'
                  }`}
                >
                  {c.tab} <span className={`ml-1 text-[11px] ${on ? 'text-ink/60' : 'text-gold/70'}`}>{c.count}</span>
                </button>
              )
            })}
          </div>
        </Reveal>

        <div id="col-panel" role="tabpanel" aria-labelledby={`tab-${shown}`} className="mt-8">
          <div className={`mb-7 flex flex-wrap items-baseline justify-between gap-3 transition-all duration-500 ease-lux ${phase === 'out' ? 'translate-y-2 opacity-0' : 'opacity-100'}`}>
            <h3 className="font-serif text-3xl text-cream sm:text-4xl">
              <span className="mr-3 align-middle font-sans text-[11px] font-semibold tracking-label text-gold">COLLECTION {col.roman}</span>
              {col.name}
            </h3>
            <p className="max-w-md text-sm leading-relaxed text-muted">{col.desc}</p>
          </div>
          <div ref={gridRef} className={`grid-tiles grid gap-3 sm:gap-4 lg:gap-5 ${GRID[col.cols]} ${phase === 'in' ? 'is-in' : phase === 'out' ? 'is-in is-out' : ''}`}>
            {list.map((p, i) => (
              <Tile key={p.key} piece={p} list={list} index={i} style={{ '--i': i }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
