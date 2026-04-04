import type { Metadata } from 'next'
import ServiceDetailHero from '@/components/sections/ServiceDetailHero'
import CTABanner from '@/components/sections/CTABanner'
import { Check } from 'lucide-react'

export const metadata: Metadata = {
  title: 'DSG & Getriebeoptimierung Koblenz | AE Performance',
  description:
    'DSG-Optimierung ab 199€ in Koblenz. Mercedes 7G/9G-Tronic und BMW ZF-Automatik. Schnellere Schaltvorgänge, direktere Response, sportlicheres Fahrgefühl.',
}

const variants = [
  {
    name: 'DSG-Optimierung',
    subtitle: 'VAG Spezialist',
    price: 'ab 199 €',
    color: '#3B82F6',
    badge: 'VAG SPEZIAL',
    brands: ['Audi', 'VW', 'Seat', 'Skoda'],
    features: ['Schnellere Schaltvorgänge', 'Direktere Gasannahme', 'Launch Control Optimierung', 'Schaltpunkt-Anpassung'],
  },
  {
    name: 'Mercedes Getriebe',
    subtitle: '7G-Tronic & 9G-Tronic',
    price: 'ab 249 €',
    color: '#6B7280',
    badge: 'MERCEDES',
    brands: ['Mercedes-Benz', 'AMG'],
    features: ['7G-Tronic Optimierung', '9G-Tronic Abstimmung', 'Sportliches Schaltprogramm', 'Individuelle Anpassung'],
  },
  {
    name: 'BMW Getriebe',
    subtitle: 'ZF-Automatik',
    price: 'ab 249 €',
    color: '#3B82F6',
    badge: 'BMW',
    brands: ['BMW', 'MINI'],
    features: ['ZF8-Getriebe Tuning', 'Sportplus-Programm', 'Weniger Kriechverlust', 'M-Sport Schaltcharakteristik'],
  },
]

export default function DSGPage() {
  return (
    <>
      <ServiceDetailHero
        eyebrow="Getriebeoptimierung"
        title="DSG & GETRIEBE­OPTIMIERUNG"
        subtitle="Perfektes Schaltverhalten für alle Automatik-Getriebe. Schneller, direkter, sportlicher — ohne Hardware-Eingriff."
        price="ab 199 €"
        badge="VAG SPEZIAL"
        color="#3B82F6"
      />

      <section className="py-16 bg-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {variants.map((v) => (
              <div
                key={v.name}
                className="p-6 rounded-3xl bg-surface-2 border border-border"
                style={{ boxShadow: 'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(14, 63, 126, 0.04) 0px 24px 24px -12px' }}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="font-mono text-[10px] uppercase tracking-widest px-2 py-1 rounded-lg"
                    style={{ background: `${v.color}15`, color: v.color, border: `1px solid ${v.color}25` }}
                  >
                    {v.badge}
                  </span>
                </div>
                <h3 className="font-display font-black text-2xl text-text-primary mb-1" style={{ letterSpacing: '-0.03em' }}>{v.name}</h3>
                <p className="font-mono text-xs text-muted mb-2">{v.subtitle}</p>
                <p className="font-mono font-medium text-lg mb-4" style={{ color: v.color }}>{v.price}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {v.brands.map((b) => (
                    <span key={b} className="font-mono text-[10px] px-2 py-1 rounded-lg bg-white/5 border border-border text-muted">
                      {b}
                    </span>
                  ))}
                </div>
                <ul className="space-y-2">
                  {v.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <Check size={12} style={{ color: v.color }} className="shrink-0" />
                      <span className="font-body text-xs text-text-primary">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
