import { useEffect, useState } from 'react'
import { img } from '../data/site'
import { RM } from '../lib/motion'

// Play the full intro once per browser session (read once, so StrictMode re-runs don't change it)
let SEEN = false
try { SEEN = sessionStorage.getItem('aj-intro') === '1'; sessionStorage.setItem('aj-intro', '1') } catch { /* storage blocked */ }

/** Logo draws in with a gold ring sweep, then the screen splits open. Max ~1.8 s, click / key skips. */
export default function Preloader({ onDone }) {
  const [open, setOpen] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    let finished = false
    const finish = () => {
      if (finished) return
      finished = true
      setOpen(true)
      onDone()
      setTimeout(() => setGone(true), RM ? 50 : 1000)
    }
    const t = setTimeout(finish, RM || SEEN ? 0 : 1100)
    window.addEventListener('keydown', finish, { once: true })
    return () => { clearTimeout(t); window.removeEventListener('keydown', finish) }
  }, [])

  if (gone) return null
  return (
    <div
      className={`loader ${open ? 'open' : ''}`}
      onClick={() => window.dispatchEvent(new KeyboardEvent('keydown'))}
      role="presentation"
      aria-hidden="true"
    >
      <div className="loader-half top" />
      <div className="loader-half bot" />
      <div className="loader-core absolute inset-0 flex flex-col items-center justify-center">
        <div className="relative h-[132px] w-[132px]">
          <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full -rotate-90">
            <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(207,172,102,.15)" strokeWidth="1" />
            <circle className="ring" cx="60" cy="60" r="54" fill="none" stroke="#cfac66" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          <img src={img('logo')} alt="" className="loader-logo absolute inset-[10px] h-[112px] w-[112px] rounded-full" />
        </div>
        <div className="loader-line mt-7 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
        <p className="loader-line mt-4 text-[10px] font-semibold uppercase tracking-wide2 text-gold/80">Est. 2008 · Mumbai</p>
        <p className="absolute bottom-8 text-[10px] uppercase tracking-label text-muted/60">Click to skip</p>
      </div>
    </div>
  )
}
