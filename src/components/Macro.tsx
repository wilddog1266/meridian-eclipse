import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, reduced } from '../lenis'

const STEPS = [
  'Applied gold indices. Set by hand.',
  'Brushed Grade-5 titanium, blackened over hours.',
  'A domed sapphire, invisible until it catches light.',
  'The tourbillon. One revolution, every sixty seconds.',
]

export default function Macro() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const stepsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const video = videoRef.current!
    let target = 0
    let current = 0
    let objectUrl: string | null = null
    let cancelled = false

    fetch('/assets/macro.mp4')
      .then((r) => r.blob())
      .then((blob) => {
        if (cancelled) return
        objectUrl = URL.createObjectURL(blob)
        video.src = objectUrl
        video.load()
      })

    const tick = () => {
      if (!video.duration || video.readyState < 1) return
      current += (target - current) * (reduced ? 1 : 0.1)
      const t = current * video.duration
      if (Math.abs(video.currentTime - t) > 0.01) video.currentTime = t
    }
    gsap.ticker.add(tick)

    const st = ScrollTrigger.create({
      trigger: wrapRef.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        target = self.progress
        const idx = Math.min(STEPS.length - 1, Math.floor(self.progress * STEPS.length))
        stepsRef.current
          ?.querySelectorAll('.caption-step')
          .forEach((el, i) => el.classList.toggle('is-active', i === idx))
      },
    })

    return () => {
      cancelled = true
      st.kill()
      gsap.ticker.remove(tick)
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [])

  return (
    <div ref={wrapRef} className="relative h-[380vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <video
          ref={videoRef}
          poster="/assets/macro-poster.jpg"
          className="h-full w-full object-cover"
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-gradient-to-b from-void/70 via-transparent to-void/80" />

        <p className="eyebrow absolute top-12 left-1/2 -translate-x-1/2">02 — Details</p>

        <div ref={stepsRef} className="absolute inset-x-6 bottom-[10vh] md:inset-x-0">
          {STEPS.map((s) => (
            <p
              key={s}
              className="caption-step mx-auto max-w-xl text-center font-serif text-2xl font-medium text-cream md:text-3xl"
            >
              {s}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}
