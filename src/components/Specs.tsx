const SPECS = [
  { value: '42', unit: 'mm', label: 'Grade-5 Titanium' },
  { value: '72', unit: 'h', label: 'Power Reserve' },
  { value: '217', unit: '', label: 'Components' },
]

export default function Specs() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-40 md:py-56">
      <p className="eyebrow" data-reveal>
        04 — Specifications
      </p>
      <div className="mt-20 grid gap-16 md:grid-cols-3 md:gap-8">
        {SPECS.map((s, i) => (
          <div
            key={s.label}
            className="border-t border-line pt-8"
            data-reveal
            data-reveal-delay={String(i + 1)}
          >
            <p className="font-serif font-medium text-cream" style={{ fontSize: 'clamp(56px, 6vw, 96px)', lineHeight: 1 }}>
              {s.value}
              {s.unit && <span className="ml-1 text-[0.4em] text-gold">{s.unit}</span>}
            </p>
            <p className="mt-4 text-sm tracking-[0.2em] uppercase text-cream-dim">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
