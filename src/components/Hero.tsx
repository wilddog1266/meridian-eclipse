import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, reduced } from '../lenis'

const FRAME_COUNT = 161
const frameSrc = (i: number) => `/assets/seq/${String(i + 1).padStart(4, '0')}.webp`

export default function Hero() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const midRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current!
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!

    const images: HTMLImageElement[] = []
    const isLoaded: boolean[] = new Array(FRAME_COUNT).fill(false)
    const poster = new Image()
    poster.src = '/assets/hero-watch.png'
    let current = 0
    let target = 0
    let drawnFrame = -2

    const nearestLoaded = (i: number) => {
      const c = Math.max(0, Math.min(FRAME_COUNT - 1, i))
      if (isLoaded[c]) return c
      for (let d = 1; d < FRAME_COUNT; d++) {
        if (c - d >= 0 && isLoaded[c - d]) return c - d
        if (c + d < FRAME_COUNT && isLoaded[c + d]) return c + d
      }
      return -1
    }

    const paint = (img: HTMLImageElement) => {
      const cw = canvas.width
      const ch = canvas.height
      const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight)
      const w = img.naturalWidth * s
      const h = img.naturalHeight * s
      ctx.fillStyle = '#070707'
      ctx.fillRect(0, 0, cw, ch)
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h)
    }

    const draw = (frameFloat: number, force = false) => {
      const idx = nearestLoaded(Math.round(frameFloat))
      if (idx === -1) {
        if (poster.complete && poster.naturalWidth > 0 && drawnFrame !== -1) {
          drawnFrame = -1
          paint(poster)
        }
        return
      }
      if (!force && idx === drawnFrame) return
      drawnFrame = idx
      paint(images[idx])
    }

    poster.onload = () => draw(current)
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image()
      img.src = frameSrc(i)
      img.onload = () => {
        isLoaded[i] = true
        if (Math.abs(i - Math.round(current)) < 4 || drawnFrame < 0) draw(current, true)
      }
      images.push(img)
    }

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = canvas.clientWidth * dpr
      canvas.height = canvas.clientHeight * dpr
      draw(current, true)
    }

    const tick = () => {
      current += (target - current) * (reduced ? 1 : 0.14)
      draw(current)
    }
    gsap.ticker.add(tick)

    const st = ScrollTrigger.create({
      trigger: wrap,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        target = self.progress * (FRAME_COUNT - 1)
        const t = Math.min(self.progress / 0.16, 1)
        if (overlayRef.current) overlayRef.current.style.opacity = String((1 - t) ** 1.5)
        if (titleRef.current) titleRef.current.style.letterSpacing = `${0.01 + t * 0.14}em`
        midRef.current?.classList.toggle(
          'is-active',
          self.progress > 0.4 && self.progress < 0.82,
        )
      },
    })

    size()
    window.addEventListener('resize', size)
    return () => {
      st.kill()
      gsap.ticker.remove(tick)
      window.removeEventListener('resize', size)
    }
  }, [])

  return (
    <div ref={wrapRef} className="relative h-[420vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <canvas ref={canvasRef} className="h-full w-full" aria-label="MERIDIAN Eclipse rotating in darkness" role="img" />

        <div ref={overlayRef} className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <p className="eyebrow">Meridian · Genève</p>
          <h1
            ref={titleRef}
            className="font-serif mt-6 text-center font-medium text-cream"
            style={{ fontSize: 'clamp(64px, 12vw, 176px)', lineHeight: 0.9, letterSpacing: '0.01em' }}
          >
            Eclipse
          </h1>
          <p className="mt-8 text-[13px] font-normal tracking-[0.3em] uppercase text-cream-dim">
            Tourbillon Chronograph
          </p>
          <div className="absolute bottom-10 flex flex-col items-center gap-3">
            <span className="text-[10px] tracking-[0.4em] uppercase text-cream-dim">Scroll</span>
            <span className="h-10 w-px bg-gradient-to-b from-gold to-transparent" />
          </div>
        </div>

        <p
          ref={midRef}
          className="caption-step bottom-[12vh] text-center font-serif text-2xl font-medium italic text-cream/80 md:text-3xl"
        >
          Time, held in shadow.
        </p>
      </div>
    </div>
  )
}
