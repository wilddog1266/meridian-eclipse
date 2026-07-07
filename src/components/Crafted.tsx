import { useEffect, useRef } from 'react'
import { gsap } from '../lenis'

export default function Crafted() {
  const sectionRef = useRef<HTMLElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const tween = gsap.fromTo(
      imgRef.current,
      { yPercent: -10 },
      {
        yPercent: 10,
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
    <section ref={sectionRef} className="relative overflow-hidden py-40 md:py-56">
      <img
        ref={imgRef}
        src="/assets/hero-watch.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-[120%] w-full scale-110 object-cover opacity-[0.16]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-void via-transparent to-void" />

      <div className="relative mx-auto max-w-2xl px-6">
        <p className="eyebrow" data-reveal>
          01 — Origin
        </p>
        <h2
          className="font-serif mt-10 font-medium text-cream"
          style={{ fontSize: 'clamp(40px, 6vw, 84px)', lineHeight: 1.02 }}
          data-reveal
          data-reveal-delay="1"
        >
          Crafted in darkness.
        </h2>
        <p
          className="mt-12 text-lg leading-relaxed font-normal text-cream-dim md:text-xl"
          data-reveal
          data-reveal-delay="2"
        >
          Grade-5 titanium, blackened by hand. A tourbillon that turns in
          silence beneath nine layers of sapphire.
        </p>
        <p
          className="mt-6 text-lg leading-relaxed font-normal text-cream-dim md:text-xl"
          data-reveal
          data-reveal-delay="3"
        >
          Eclipse is not worn to be seen.
          <span className="text-cream"> It is worn to be known.</span>
        </p>
      </div>
    </section>
  )
}
