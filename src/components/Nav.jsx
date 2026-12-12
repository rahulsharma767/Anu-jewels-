import { useEffect, useRef, useState } from 'react'
import { NAV, img, waLink } from '../data/site'
import { useScrollFrame } from '../lib/motion'
import { Chat } from './Icons'

const WA_NAV = waLink('Hi Anu Jewels, I would like to enquire about your jewellery.')

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState('#home')
  const bar = useRef(null)

  useScrollFrame(() => {
    const y = window.scrollY
    setScrolled(y > 40)
    const max = document.documentElement.scrollHeight - innerHeight
    if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`
  })

  // highlight the section in view
  useEffect(() => {
    const ids = NAV.map((n) => n.href.slice(1))
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setActive('#' + e.target.id) }),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = menu ? 'hidden' : ''
    const esc = (e) => e.key === 'Escape' && setMenu(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [menu])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-lux ${
          scrolled ? 'border-b border-hair/50 bg-ink/70 py-2.5 shadow-[0_10px_40px_-20px_rgba(0,0,0,.8)] backdrop-blur-xl' : 'py-4 sm:py-5'
        }`}
      >
        <nav className="wrap flex items-center justify-between gap-4" aria-label="Main">
          <a href="#home" className="group flex items-center gap-3" aria-label="Anu Jewels, back to top">
            <img
              src={img('logo')}
              alt=""
              width="44"
              height="44"
              className={`rounded-full ring-1 ring-gold/40 transition-all duration-700 ease-lux group-hover:ring-gold ${scrolled ? 'h-9 w-9' : 'h-11 w-11'}`}
            />
            <span className="font-serif text-[17px] font-medium tracking-[.28em] text-cream sm:text-lg">ANU JEWELS</span>
          </a>
          <ul className="hidden items-center gap-7 lg:flex">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="navlink" aria-current={active === n.href ? 'true' : undefined}>{n.label}</a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <a href={WA_NAV} target="_blank" rel="noopener" className="btn btn-gold !px-3.5 !py-3 sm:!px-6" aria-label="WhatsApp Anu Jewels">
              <Chat /> <span className="hidden sm:inline">WhatsApp</span>
            </a>
            <button
              type="button"
              className="relative z-[70] grid h-11 w-11 place-items-center rounded-full border border-hair lg:hidden"
              aria-label={menu ? 'Close menu' : 'Open menu'}
              aria-expanded={menu}
              aria-controls="mobile-menu"
              onClick={() => setMenu((m) => !m)}
            >
              <span className={`absolute h-px w-5 bg-gold transition-transform duration-500 ease-lux ${menu ? 'rotate-45' : '-translate-y-[4px]'}`} />
              <span className={`absolute h-px w-5 bg-gold transition-transform duration-500 ease-lux ${menu ? '-rotate-45' : 'translate-y-[4px]'}`} />
            </button>
          </div>
        </nav>
        <div className="absolute inset-x-0 bottom-0 h-px">
          <div ref={bar} className="h-full origin-left bg-gradient-to-r from-gold/40 via-gold to-gold-light" style={{ transform: 'scaleX(0)' }} />
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[45] flex flex-col bg-ink/95 backdrop-blur-2xl transition-[clip-path] duration-[900ms] ease-lux lg:hidden ${menu ? 'mm-open' : 'pointer-events-none'}`}
        style={{ clipPath: menu ? 'circle(150% at calc(100% - 44px) 40px)' : 'circle(0% at calc(100% - 44px) 40px)' }}
        aria-hidden={!menu}
        inert={!menu ? '' : undefined}
      >
        <div className="wrap flex flex-1 flex-col justify-center gap-1 pt-20">
          {NAV.map((n, i) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => { document.documentElement.style.overflow = ''; setMenu(false) }}
              className="mm-link group flex items-baseline gap-4 border-b border-hair/40 py-4 font-serif text-[2.1rem] leading-none text-cream"
              style={{ '--i': i }}
            >
              <span className="font-sans text-[11px] tracking-label text-gold">0{i + 1}</span>
              <span className="transition-colors group-hover:text-gold">{n.label}</span>
            </a>
          ))}
          <p className="mm-link mt-8 text-[11px] uppercase tracking-label text-muted" style={{ '--i': NAV.length }}>
            Est. 2008 · J.P. Road, Andheri West, Mumbai
          </p>
        </div>
      </div>
    </>
  )
}
