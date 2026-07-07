import { useEffect, useRef } from 'react'
import { gsap } from '../lenis'

export default function Edition() {
  const sectionRef = useRef<HTMLElement>(null)
  const numRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const tween = gsap.fromTo(
      numRef.current,
      { yPercent: 12, opacity: 0.04 },
      {
        yPercent: -12,
        opacity: 0.1,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      },
    )
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-48 md:py-64">
      <span
        ref={numRef}
        aria-hidden="true"
        className="font-serif pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-medium text-cream"
        style={{ fontSize: 'clamp(280px, 46vw, 720px)', lineHeight: 1, opacity: 0.06 }}
      >
        88
      </span>
      <div className="relative mx-auto max-w-2xl px-6 text-center">
        <p className="eyebrow" data-reveal>
          05 — Edition
        </p>
        <h2
          className="font-serif mt-10 font-medium text-cream"
          style={{ fontSize: 'clamp(40px, 6vw, 84px)', lineHeight: 1.02 }}
          data-reveal
          data-reveal-delay="1"
        >
          Edition of 88.
        </h2>
        <p className="mt-10 text-lg font-normal text-cream-dim md:text-xl" data-reveal data-reveal-delay="2">
          Eighty-eight pieces. Numbered. Never repeated.
        </p>
      </div>
    </section>
  )
}
