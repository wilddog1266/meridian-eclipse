import { useState } from 'react'

export default function Waitlist() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  return (
    <section className="relative py-40 md:py-56">
      <div className="mx-auto max-w-xl px-6 text-center">
        <p className="eyebrow" data-reveal>
          07 — Private Waitlist
        </p>
        <h2
          className="font-serif mt-10 font-medium text-cream"
          style={{ fontSize: 'clamp(36px, 5vw, 68px)', lineHeight: 1.05 }}
          data-reveal
          data-reveal-delay="1"
        >
          Request a private allocation.
        </h2>

        {sent ? (
          <p className="mt-16 font-serif text-2xl italic text-gold" data-reveal data-reveal-delay="2">
            Noted. We will write once.
          </p>
        ) : (
          <form
            className="mt-16 flex items-end justify-center gap-6"
            data-reveal
            data-reveal-delay="2"
            onSubmit={(e) => {
              e.preventDefault()
              if (email.includes('@')) setSent(true)
            }}
          >
            <label className="flex-1 text-left">
              <span className="sr-only">Email</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full border-b border-line bg-transparent pb-3 text-base text-cream placeholder:text-cream-dim/60 focus:border-gold focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="cursor-pointer border border-gold/40 px-8 py-3 text-[11px] font-medium tracking-[0.3em] uppercase text-gold transition-colors duration-300 hover:bg-gold hover:text-void"
            >
              Request
            </button>
          </form>
        )}
      </div>

      <footer className="mt-40 flex items-center justify-between px-6 pb-10 text-[10px] tracking-[0.35em] uppercase text-cream-dim/70 md:px-12">
        <span>Meridian</span>
        <span>Genève · MMXXVI</span>
        <span>Eclipse N° 01–88</span>
      </footer>
    </section>
  )
}
