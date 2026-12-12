import { BRIDAL_TAGS, INSTAGRAM, MAPS, MENS, PHONE_DISPLAY, PHONE_TEL, RANGE_STRIP, WOMENS, img, pieceByKey, waLink } from '../data/site'
import { Reveal, SplitHeading, Stagger, useMagnetic, useParallax } from '../lib/motion'
import { Arrow, Chat, Insta, Phone, Pin, Spark } from './Icons'
import Tile from './Tile'

/* ---------------- Manufacturing & B2B ---------------- */
const B2B_ROWS = [
  { title: 'Wholesale & B2B', body: 'B2B manufacturing for jewellers and businesses across India.' },
  { title: 'Bulk Orders Welcome', body: 'Planning a larger order? Connect with us for bulk enquiries.' },
  { title: 'Precision CAD design', body: 'Your piece is first designed in CAD, with exact dimensions and gold weight, so you see it before it is made.' },
  { title: 'Delivered across India', body: 'Individual orders and bulk orders, delivered pan-India.' },
]
const B2B_ART = ['bombay-06', 'cnc-08', 'sada-06'].map(pieceByKey)

export function B2B() {
  const p1 = useParallax(0.06)
  const p2 = useParallax(-0.05)
  const p3 = useParallax(0.1)
  const refs = [p1, p2, p3]
  return (
    <section id="b2b" className="relative overflow-hidden bg-ink-3 py-24 sm:py-32" aria-labelledby="b2b-h">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <Reveal as="p" className="eyebrow">Manufacturing &amp; B2B</Reveal>
          <SplitHeading id="b2b-h" a="Mumbai Based." b="Connected Across India." br className="h2 mt-4" />
          <Reveal as="p" delay={0.1} className="lede mt-6 max-w-lg">
            From our main office in Mumbai, we specialise in B2B jewellery manufacturing for clients and businesses across India.
          </Reveal>
          <Stagger as="ul" className="mt-10 divide-y divide-hair/60 border-y border-hair/60" delay={0.1}>
            {B2B_ROWS.map((r, i) => (
              <li key={r.title} className="group flex gap-5 py-5">
                <span className="mt-1 font-serif text-lg text-gold/80">0{i + 1}</span>
                <div>
                  <h3 className="text-[1.45rem] leading-tight text-cream transition-colors duration-500 group-hover:text-gold">{r.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{r.body}</p>
                </div>
              </li>
            ))}
          </Stagger>
          <Reveal delay={0.2} className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#contact" className="btn btn-line">Discuss a bulk order <Arrow /></a>
            <span className="text-[11px] uppercase tracking-label text-muted">Est. 2008 · 18 Years of Trust</span>
          </Reveal>
        </div>

        <div className="relative mx-auto grid w-full max-w-[520px] grid-cols-2 gap-4">
          {B2B_ART.map((p, i) => (
            <div key={p.key} className={`relative ${i === 0 ? 'row-span-2 self-center' : ''}`}>
              <div ref={refs[i]}>
                <Reveal kind="curtain" delay={i * 0.15}>
                  <div className="overflow-hidden rounded-[18px]">
                    <div className="curtain-img">
                      <Tile piece={p} list={B2B_ART} index={i} size="strip" />
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          ))}
          <div className="pointer-events-none absolute -inset-10 -z-0 rounded-full bg-[radial-gradient(circle,rgba(207,172,102,.12),transparent_60%)]" />
        </div>
      </div>
    </section>
  )
}

/* ---------------- Bridal & Custom ---------------- */
export function Bridal() {
  const par = useParallax(0.08)
  return (
    <section
      id="bridal"
      className="relative overflow-hidden py-24 sm:py-32"
      style={{ background: 'radial-gradient(circle at 30% 30%, #2a200f 0%, #17120a 55%, #0f0c07 100%)' }}
      aria-labelledby="bridal-h"
    >
      <div className="pointer-events-none absolute inset-0 opacity-[.07] [background-image:radial-gradient(#cfac66_1px,transparent_1px)] [background-size:22px_22px]" />
      <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <div className="relative">
          <div ref={par}>
            <Reveal kind="curtain">
              <div className="overflow-hidden rounded-[22px] border border-gold/25 bg-[#120e07]">
              <img
                src={img('bridal')}
                alt="Bridal gold bangle sets by Anu Jewels: two-tone patterned bangles and a set of four ornate yellow-gold bangles"
                loading="lazy"
                decoding="async"
                className="curtain-img block w-full"
                width="1112"
                height="839"
              />
              </div>
            </Reveal>
          </div>
          <div className="pointer-events-none absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-gold/10 blur-3xl" />
        </div>
        <div>
          <Reveal as="p" className="eyebrow">The Bridal Collection</Reveal>
          <SplitHeading id="bridal-h" a="Make your special day" b="even more beautiful." className="h2 mt-4" />
          <Reveal as="p" delay={0.1} className="mt-6 text-[15px] leading-relaxed text-[#cfc3a8] sm:text-base">
            From timeless traditional pieces to statement bridal designs, Anu Jewels creates customised jewellery to complement your vision for the big day.
            Share your bridal inspiration and we will create a look made for you.
          </Reveal>
          <Stagger as="ul" className="mt-8 flex flex-wrap gap-2.5" delay={0.15}>
            {BRIDAL_TAGS.map((t) => (
              <li key={t} className="pill border-gold/35 bg-gold/[.04]">{t}</li>
            ))}
          </Stagger>
          <Reveal as="p" delay={0.25} className="mt-9 font-serif text-3xl italic text-gold">Your dream design, made for you.</Reveal>
          <Reveal delay={0.3} className="mt-8">
            <a href="#contact" className="btn btn-line">Start your bridal design <Arrow /></a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Complete range ---------------- */
export function Range() {
  return (
    <section id="range" className="relative bg-ink-2 py-24 sm:py-32" aria-labelledby="range-h">
      <div className="wrap">
        <Reveal as="p" className="eyebrow">Jewellery for every style</Reveal>
        <SplitHeading id="range-h" a="A complete range," b="every piece made to order." className="h2 mt-4 max-w-3xl" />
        <Reveal as="p" delay={0.1} className="lede mt-5 max-w-2xl">
          From everyday elegance to traditional statement pieces. Share a design reference or Pinterest inspiration and we will customise it for you.
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {[
            ['Women’s Collection', WOMENS],
            ['Men’s Collection', MENS],
          ].map(([title, items], k) => (
            <Reveal key={title} delay={k * 0.12} className="card p-6 sm:p-8">
              <h3 className="flex items-center gap-3 text-3xl text-cream"><Spark className="text-gold" /> {title}</h3>
              <Stagger as="ul" className="mt-6 flex flex-wrap gap-2.5" delay={0.1}>
                {items.map((t) => <li key={t} className="pill">{t}</li>)}
              </Stagger>
            </Reveal>
          ))}
        </div>
        <Stagger className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-5 sm:gap-4">
          {RANGE_STRIP.map((p, i) => (
            <div key={p.key} className={i > 2 ? 'hidden sm:block' : ''}>
              <Tile piece={p} list={RANGE_STRIP} index={i} size="strip" />
            </div>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

/* ---------------- Final CTA ---------------- */
const WA_CTA = waLink('Hi Anu Jewels, I would like to start a custom jewellery design. I will share my reference.')

export function FinalCTA() {
  const mag = useMagnetic(0.3)
  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 sm:py-32"
      style={{ background: 'radial-gradient(circle at 50% 0%, #1d4a40 0%, #0b1f1b 60%)' }}
      aria-labelledby="cta-h"
    >
      <div className="wrap relative text-center">
        <Reveal className="mx-auto w-fit">
          <div className="relative mx-auto h-28 w-28">
            <svg className="spin-slow absolute -inset-3 h-[calc(100%+24px)] w-[calc(100%+24px)]" viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="48" fill="none" stroke="#cfac66" strokeWidth=".4" strokeDasharray="2 4" />
            </svg>
            <img src={img('logo')} alt="Anu Jewels logo" className="h-28 w-28 rounded-full ring-1 ring-gold/50" loading="lazy" />
          </div>
        </Reveal>
        <Reveal as="p" delay={0.05} className="eyebrow mt-8">Have a design in mind?</Reveal>
        <SplitHeading id="cta-h" a="Your idea. Our craft." b="Made for you." br className="mx-auto mt-4 font-serif text-[2.35rem] leading-[1.04] text-cream sm:text-6xl lg:text-7xl" />
        <Reveal as="p" delay={0.15} className="lede mx-auto mt-6 max-w-lg">
          Send us your reference or your own design, and we will bring your jewellery idea to life.
        </Reveal>
        <Reveal delay={0.25} className="mt-10">
          <a ref={mag} href={WA_CTA} target="_blank" rel="noopener" className="btn btn-gold !px-8 !py-[18px] text-[12.5px]">
            <Chat /> Start your custom design on WhatsApp
          </a>
        </Reveal>

        <Stagger className="mx-auto mt-16 grid max-w-site gap-4 text-left md:grid-cols-3" delay={0.1}>
          <a href={PHONE_TEL} className="card group flex items-start gap-4 p-6 transition-colors duration-500 hover:border-gold/70">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-hair text-gold group-hover:border-gold"><Phone /></span>
            <span>
              <span className="eyebrow block !text-[10px] !tracking-[.2em]">Call · Ramesh Jain</span>
              <span className="mt-2 block font-serif text-2xl text-cream">{PHONE_DISPLAY}</span>
            </span>
          </a>
          <a href={INSTAGRAM} target="_blank" rel="noopener" className="card group flex items-start gap-4 p-6 transition-colors duration-500 hover:border-gold/70">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-hair text-gold group-hover:border-gold"><Insta /></span>
            <span>
              <span className="eyebrow block !text-[10px] !tracking-[.2em]">Instagram · DM to connect</span>
              <span className="mt-2 block font-serif text-2xl text-cream">@anujewels_2008</span>
            </span>
          </a>
          <a href={MAPS} target="_blank" rel="noopener" className="card group flex items-start gap-4 p-6 transition-colors duration-500 hover:border-gold/70">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-hair text-gold group-hover:border-gold"><Pin /></span>
            <span>
              <span className="eyebrow block !text-[10px] !tracking-[.2em]">Visit</span>
              <span className="mt-2 block font-serif text-2xl leading-tight text-cream">J.P. Road, Andheri West, Mumbai</span>
            </span>
          </a>
        </Stagger>
        <Reveal as="p" delay={0.2} className="mt-8 text-xs tracking-[.16em] text-muted">
          Pan-India delivery · Bulk orders welcome · GSTIN 27AAAPJ6528L1ZI
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------- Footer ---------------- */
const WA_FOOT = waLink('Hi Anu Jewels')

export function Footer() {
  return (
    <footer className="relative border-t border-hair/50 bg-ink-deep pb-10 pt-16" aria-label="Footer">
      <div className="wrap">
        <Reveal kind="rule" className="mb-12 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <img src={img('logo')} alt="" className="h-14 w-14 rounded-full ring-1 ring-gold/40" loading="lazy" />
              <div>
                <p className="font-serif text-xl tracking-[.26em] text-cream">ANU JEWELS</p>
                <p className="text-[10px] uppercase tracking-label text-gold/80">Est. 2008 · Mumbai</p>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">Manufacturer &amp; Retailer of Gold Jewellery. We believe only in customised jewellery.</p>
          </div>
          <div>
            <p className="eyebrow !text-[10px]">Visit</p>
            <address className="mt-3 text-sm not-italic leading-relaxed text-cream/85">J.P. Road, Andheri West,<br />Mumbai</address>
            <p className="mt-3 text-xs text-muted">Pan-India delivery</p>
          </div>
          <div>
            <p className="eyebrow !text-[10px]">Contact</p>
            <p className="mt-3 text-sm text-cream/85">Ramesh Jain</p>
            <a href={WA_FOOT} target="_blank" rel="noopener" className="navlink mt-1 inline-block !py-0.5 !text-sm !text-cream" aria-label="WhatsApp Ramesh Jain on +91 98200 33570">
              {PHONE_DISPLAY}
            </a>
            <p className="mt-3 text-xs text-muted">Bulk orders welcome</p>
          </div>
          <div>
            <p className="eyebrow !text-[10px]">Follow</p>
            <a href={INSTAGRAM} target="_blank" rel="noopener" className="navlink mt-3 inline-flex items-center gap-2 !py-0.5 !text-sm !text-cream">
              <Insta width="15" height="15" /> @anujewels_2008
            </a>
            <p className="mt-3 text-xs text-muted">GSTIN 27AAAPJ6528L1ZI</p>
          </div>
        </div>
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-hair/40 pt-6 text-[11px] uppercase tracking-[.2em] text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Anu Jewels · Customised Jewellery</p>
          <a href="#home" className="navlink !text-[11px] !text-muted">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
