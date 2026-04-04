import type { Metadata } from 'next'
import FilteredServices from '@/components/sections/FilteredServices'

export const metadata: Metadata = {
  title: 'Alle Leistungen | AE Performance Koblenz',
  description:
    'Alle Tuning-Leistungen von AE Performance in Koblenz: Chiptuning Stage 1–3, ECO-Tuning, DSG-Optimierung, Abgasanlagen, Codierungen und mehr.',
}

export default function LeistungenPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="pt-36 pb-16 bg-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <span className="font-mono text-xs text-accent uppercase tracking-widest mb-3 block">
            Leistungsübersicht
          </span>
          <h1
            className="font-display font-black text-text-primary leading-none mb-4"
            style={{ fontSize: 'clamp(2.8rem, 7vw, 6rem)', letterSpacing: '-0.03em' }}
          >
            ALLE LEISTUNGEN
          </h1>
          <p className="font-body text-muted text-lg max-w-xl">
            Professionelles Chiptuning & Fahrzeugoptimierung in Koblenz — 12 Leistungen für alle
            Marken und Motortypen.
          </p>
        </div>
      </section>

      <FilteredServices />

      <div className="py-24" />
    </>
  )
}
