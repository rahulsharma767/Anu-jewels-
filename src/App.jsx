import { useState } from 'react'
import Collections from './components/Collections'
import CursorGlow from './components/CursorGlow'
import Hero from './components/Hero'
import { LightboxProvider } from './components/Lightbox'
import Marquee from './components/Marquee'
import Nav from './components/Nav'
import Preloader from './components/Preloader'
import { B2B, Bridal, FinalCTA, Footer, Range } from './components/Sections'
import { About, Process, Why } from './components/Story'
import { useGlobalEffects } from './lib/motion'

export default function App() {
  const [live, setLive] = useState(false)
  useGlobalEffects()
  return (
    <LightboxProvider>
      <a href="#main" className="sr-only z-[90] rounded-full bg-gold px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Preloader onDone={() => setLive(true)} />
      <CursorGlow />
      <Nav />
      <main id="main">
        <Hero live={live} />
        <Marquee />
        <About />
        <Process />
        <Why />
        <Collections />
        <B2B />
        <Bridal />
        <Range />
        <FinalCTA />
      </main>
      <Footer />
    </LightboxProvider>
  )
}
