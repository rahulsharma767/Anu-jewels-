import { useRef, useState } from 'react'
import { ABOUT_POINTS, STATS, STEPS, WHY } from '../data/site'
import { CountUp, Reveal, SplitHeading, Stagger, clamp, useParallax, useScrollFrame } from '../lib/motion'
import { WhyIcon } from './Icons'

export function About() {
  const glow = useParallax(0.12)
  return (
    <section id="about" className="relative overflow-hidden bg-ink py-24 sm:py-32" aria-labelledby="about-h">
      <div ref={glow} className="pointer-events-none absolute -right-48 top-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(29,74,64,.7),transparent_65%)]" />
      <div className="wrap relative">
        <Reveal as="p" className="eyebrow">About Anu Jewels</Reveal>
        <SplitHeading id="about-h" a="Eighteen years of crafting jewellery" b="that is entirely yours." br className="h2 mt-4 max-w-3xl" />

        <Stagger className="mt-12 grid gap-4 md:grid-cols-3 md:gap-5" delay={0.1}>
          {ABOUT_POINTS.map((p) => (
            <article key={p.n} className="card group p-6 transition-colors duration-500 hover:border-gold/60 sm:p-7">
              <p className="font-serif text-2xl text-gold">{p.n}</p>
              <h3 className="mt-3 text-[1.45rem] leading-snug text-cream">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.body}</p>
              <span className="mt-6 block h-px w-10 bg-gold/50 transition-all duration-700 ease-lux group-hover:w-full" />
            </article>
          ))}
        </Stagger>

        <Stagger className="mt-14 grid grid-cols-2 gap-y-8 sm:grid-cols-3 lg:grid-cols-5" delay={0.05}>
          {STATS.map((s, i) => (
            <div key={s.label} className={`border-l border-hair pl-5 ${i === 4 ? 'col-span-2 sm:col-span-1' : ''}`}>
              <p className="font-serif text-[2.6rem] leading-none text-gold sm:text-5xl">
                {s.text ? <span className="whitespace-nowrap text-[2.1rem] sm:text-[2.6rem]">{s.text.replace('-', '\u2011')}</span> : <CountUp to={s.value} from={s.from || 0} suffix={s.suffix} plain={s.plain} />}
              </p>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-[.2em] text-cream/75">{s.label}</p>
            </div>
          ))}
        </Stagger>

        <Reveal className="card relative mt-14 overflow-hidden px-6 py-10 text-center sm:px-10">
          <span aria-hidden="true" className="absolute left-6 top-0 font-serif text-[7rem] leading-none text-gold/15">“</span>
          <blockquote className="relative font-serif text-2xl italic leading-snug text-gold sm:text-3xl">
            Customer satisfaction is at the heart of everything we create.
          </blockquote>
        </Reveal>
      </div>
    </section>
  )
}

export function Process() {
  const area = useRef(null)
  const [p, setP] = useState(0)
  useScrollFrame(() => {
    const el = area.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const v = clamp((innerHeight * 0.78 - r.top) / (r.height * 0.95))
    setP(Math.round(v * 200) / 200)
  })
  return (
    <section id="process" className="relative overflow-hidden bg-ink-3 py-24 sm:py-32" aria-labelledby="process-h">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal as="p" className="eyebrow">How we work</Reveal>
            <SplitHeading id="process-h" a="From an idea" b="to an heirloom." className="h2 mt-4" />
          </div>
          <Reveal as="p" delay={0.15} className="lede max-w-sm">Share a reference, a sketch or a Pinterest inspiration. We bring your chosen design to life.</Reveal>
        </div>

        <div ref={area} className="relative mt-14 md:mt-20">
          {/* connector */}
          <div className="absolute bottom-6 left-[22px] top-6 w-px bg-gold/15 md:bottom-auto md:left-[6%] md:right-[6%] md:top-[22px] md:h-px md:w-auto">
            <div className="pline h-full w-full bg-gradient-to-b from-gold to-gold-light md:bg-gradient-to-r" style={{ '--p': p }} />
          </div>
          <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
            {STEPS.map((s, i) => (
              <li key={s.n} className={`relative pl-16 md:pl-0 md:text-center ${p >= (i + 0.2) / STEPS.length ? 'step-on' : ''}`}>
                <span className="step-dot absolute left-0 top-0 grid h-11 w-11 place-items-center rounded-full border border-hair bg-ink-3 font-serif text-xl text-gold md:relative md:mx-auto">
                  {s.n}
                </span>
                <Reveal delay={i * 0.08} className="md:mt-7">
                  <h3 className="text-2xl text-cream">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted md:mx-auto md:max-w-[230px]">{s.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export function Why() {
  return (
    <section id="why" className="relative bg-ink-2 py-24 sm:py-32" aria-labelledby="why-h">
      <div className="wrap">
        <Reveal as="p" className="eyebrow">Why Anu Jewels</Reveal>
        <SplitHeading id="why-h" a="Exclusive deals," b="best market prices." className="h2 mt-4" />
        <Reveal kind="rule" className="mt-10 h-px w-full bg-gradient-to-r from-gold/70 via-gold/25 to-transparent" />
        <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {WHY.map((w) => (
            <div key={w.title} data-tilt="7" style={{ perspective: '900px' }} className="group">
              <article
                data-tilt-card
                className="card relative h-full overflow-hidden p-7 transition-[transform,border-color,box-shadow] duration-700 ease-lux group-hover:border-gold/70 group-hover:shadow-[0_24px_60px_-28px_rgba(207,172,102,.55)]"
              >
                <span className="tile-spot" />
                <span className="grid h-12 w-12 place-items-center rounded-full border border-hair text-gold transition-colors duration-500 group-hover:border-gold group-hover:bg-gold/10">
                  <WhyIcon name={w.icon} />
                </span>
                <h3 className="mt-6 text-[1.6rem] leading-tight text-cream">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{w.body}</p>
              </article>
            </div>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
