import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const lenis = new Lenis({
  lerp: reduced ? 1 : 0.12,
  smoothWheel: !reduced,
})

lenis.on('scroll', ScrollTrigger.update)
gsap.ticker.add((time) => lenis.raf(time * 1000))
gsap.ticker.lagSmoothing(0)

if (import.meta.env.DEV) {
  const w = window as unknown as Record<string, unknown>
  w.__ST = ScrollTrigger
  w.__GSAP = gsap
  w.__LENIS = lenis
}

export { lenis, gsap, ScrollTrigger, reduced }
