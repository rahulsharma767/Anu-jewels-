import { useEffect, useRef } from 'react'
import { img, waLink } from '../data/site'
import { FX, RM, useMagnetic, useScrollFrame } from '../lib/motion'
import GoldDust from './GoldDust'
import { Arrow, Chat } from './Icons'

const WA_HERO = waLink('Hi Anu Jewels, I would like to enquire about customised gold jewellery.')

export default function Hero({ live }) {
  const art = useRef(null)
  const depth = useRef(null)
  const copy = useRef(null)
  const glow = useRef(null)
  const mag = useMagnetic(0.28)

  // scroll parallax
  useScrollFrame(() => {
    if (RM) return
    const y = window.scrollY
    if (y > innerHeight * 1.2) return
    if (art.current) art.current.style.transform = `translate3d(0, ${y * 0.22}px, 0)`
    if (copy.current) {
      copy.current.style.transform = `translate3d(0, ${y * 0.1}px, 0)`
      copy.current.style.opacity = String(Math.max(0, 1 - y / (innerHeight * 0.85)))
    }
  })

  // mouse-move depth (desktop only)
  useEffect(() => {
    if (!FX) return
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0
    const loop = () => {
      x += (tx - x) * 0.07; y += (ty - y) * 0.07
      if (depth.current) depth.current.style.transform = `translate3d(${x * 26}px, ${y * 18}px, 0) rotateY(${x * 5}deg) rotateX(${-y * 4}deg)`
      if (glow.current) glow.current.style.transform = `translate3d(${-x * 40}px, ${-y * 30}px, 0)`
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(loop) : 0
    }
    const move = (e) => {
      tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5
      if (!raf) raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(raf) }
  }, [])

  return (
    <section
      id="home"
      className={`relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-20 ${live ? 'hero-in' : ''}`}
      style={{ background: 'radial-gradient(circle at 70% 40%, #1d4a40 0%, #0b1f1b 65%)' }}
      aria-label="Anu Jewels, Your design. Our craftsmanship."
    >
      <GoldDust className="absolute inset-0 h-full w-full" />
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-gold/5 blur-3xl" />

      <div className="wrap relative grid items-center gap-8 lg:grid-cols-[1.12fr_1fr] lg:gap-4">
        {/* Art */}
        <div className="relative order-1 lg:order-2" ref={art}>
          <div className="hero-art relative mx-auto aspect-[1191/930] w-full max-w-[560px] lg:max-w-none" style={{ perspective: '1200px' }}>
            <div ref={glow} className="absolute inset-[8%] -z-0">
              <div className="glow-pulse h-full w-full rounded-full bg-[radial-gradient(circle,rgba(207,172,102,.38),rgba(207,172,102,.08)_45%,transparent_70%)] blur-2xl" />
            </div>
            <div className="float relative h-full w-full">
              <div ref={depth} className="h-full w-full will-change-transform">
                <img
                  src={img('hero')}
                  alt="Three sets of Anu Jewels gold bangles: two-tone CNC bangles, a Bombay bangle pair and oval cut-work bangles"
                  className="h-full w-full object-contain drop-shadow-[0_34px_40px_rgba(0,0,0,.55)]"
                  width="1191"
                  height="930"
                  fetchpriority="high"
                />
              </div>
            </div>
            <svg className="spin-slow pointer-events-none absolute -inset-[6%] h-[112%] w-[112%] opacity-40" viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="97" fill="none" stroke="#cfac66" strokeWidth=".25" strokeDasharray="1 5" />
            </svg>
          </div>
        </div>

        {/* Copy */}
        <div ref={copy} className="order-2 text-center lg:order-1 lg:text-left">
          <p className="hero-fade eyebrow mb-5 sm:mb-7" style={{ transitionDelay: '.1s' }}>Manufacturer &amp; Retailer of Gold Jewellery</p>
          <h1 className="font-serif text-[2.85rem] font-medium leading-[.98] text-cream sm:text-7xl lg:text-[4.3rem] xl:text-[4.8rem]">
            <span className="hero-line block overflow-hidden pb-1"><span style={{ transitionDelay: '.2s' }}>Your design.</span></span>
            <span className="hero-line block overflow-hidden whitespace-nowrap pb-3">
              <em className="text-gold">
                <span style={{ transitionDelay: '.38s' }}>Our</span>{' '}
                <span style={{ transitionDelay: '.5s' }}>craftsmanship.</span>
              </em>
            </span>
          </h1>
          <p className="hero-fade mt-4 font-serif text-xl italic text-cream/85 sm:text-2xl" style={{ transitionDelay: '.7s' }}>
            “We believe only in customised jewellery.”
          </p>
          <p className="hero-fade mt-4 text-[11px] font-semibold uppercase tracking-wide2 text-gold/90" style={{ transitionDelay: '.8s' }}>
            Quality · Precision · Trust
          </p>

          <div className="hero-fade mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start" style={{ transitionDelay: '.92s' }}>
            <a href="#collections" ref={mag} className="btn btn-gold">Explore collections <Arrow /></a>
            <a href="#process" className="btn btn-line">Customise your jewellery</a>
          </div>
          <div className="hero-fade mt-4 flex justify-center lg:justify-start" style={{ transitionDelay: '1.02s' }}>
            <a href={WA_HERO} target="_blank" rel="noopener" className="group inline-flex items-center gap-2 py-2 text-[13px] font-medium text-cream/80 transition-colors hover:text-gold">
              <span className="grid h-8 w-8 place-items-center rounded-full border border-hair transition-colors group-hover:border-gold"><Chat /></span>
              <span className="border-b border-transparent group-hover:border-gold/60">WhatsApp enquiry</span>
            </a>
          </div>
          <p className="hero-fade mt-10 text-[11px] uppercase tracking-label text-muted" style={{ transitionDelay: '1.1s' }}>
            Est. 2008 · Mumbai
          </p>
        </div>
      </div>

      <a href="#showcase" className="hero-fade absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-label text-muted md:flex" style={{ transitionDelay: '1.3s' }} aria-label="Scroll to showcase">
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-gold/20">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2.2s_cubic-bezier(.22,1,.36,1)_infinite] bg-gold" />
        </span>
      </a>
    </section>
  )
}
