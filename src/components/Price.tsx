export default function Price() {
  return (
    <section className="border-y border-line py-40 text-center md:py-56">
      <p className="eyebrow" data-reveal>
        06 — Acquisition
      </p>
      <p
        className="font-serif mt-12 font-medium text-cream"
        style={{ fontSize: 'clamp(64px, 11vw, 160px)', lineHeight: 0.95 }}
        data-reveal
        data-reveal-delay="1"
      >
        $48,000
      </p>
      <p className="mt-10 text-sm tracking-[0.3em] uppercase text-cream-dim" data-reveal data-reveal-delay="2">
        By allocation only
      </p>
    </section>
  )
}
