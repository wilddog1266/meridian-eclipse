import { useEffect } from 'react'
import { ScrollTrigger } from './lenis'
import Hero from './components/Hero'
import Crafted from './components/Crafted'
import Macro from './components/Macro'
import Engineering from './components/Engineering'
import Specs from './components/Specs'
import Edition from './components/Edition'
import Price from './components/Price'
import Waitlist from './components/Waitlist'

export default function App() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    els.forEach((el) => {
      const delay = Number(el.dataset.revealDelay ?? 0)
      el.style.setProperty('--reveal-delay', `${delay * 0.12}s`)
    })
    const triggers = els.map((el) =>
      ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        once: true,
        onEnter: () => el.classList.add('is-revealed'),
      }),
    )
    return () => triggers.forEach((t) => t.kill())
  }, [])

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-6 mix-blend-difference md:px-12">
        <span className="text-[13px] font-medium tracking-[0.5em] uppercase text-cream">
          Meridian
        </span>
        <span className="hidden text-[10px] tracking-[0.35em] uppercase text-cream-dim md:block">
          Eclipse — Edition of 88
        </span>
      </header>

      <main>
        <Hero />
        <Crafted />
        <Macro />
        <Engineering />
        <Specs />
        <Edition />
        <Price />
        <Waitlist />
      </main>
    </>
  )
}
