import type { Metadata } from 'next'
import ServiceDetailHero from '@/components/sections/ServiceDetailHero'
import CTABanner from '@/components/sections/CTABanner'
import { Truck, Tractor, Check } from 'lucide-react'

export const metadata: Metadata = {
  title: 'LKW & Agrar Chiptuning Koblenz | AE Performance',
  description:
    'LKW und Agrar Chiptuning in Koblenz. Professionelle Softwareoptimierung für Nutzfahrzeuge, Traktoren und Landmaschinen. Auf Anfrage.',
}

const segments = [
  {
    icon: Truck,
    title: 'LKW & Nutzfahrzeuge',
    color: '#78716C',
    brands: ['MAN', 'Mercedes Actros', 'Volvo', 'DAF', 'Scania', 'Iveco'],
    benefits: ['Mehr Zugkraft und Drehmoment', 'Bis zu 15% Kraftstoffersparnis', 'Bessere Bergfahrt-Performance', 'Reduzierte Motorbelastung'],
  },
  {
    icon: Tractor,
    title: 'Agrar & Landmaschinen',
    color: '#22C55E',
    brands: ['John Deere', 'Fendt', 'Claas', 'New Holland', 'Deutz-Fahr', 'Case IH'],
    benefits: ['Mehr Leistung für Zapfwelle', 'Verbesserte Zugleistung', 'Kraftstoffoptimierung', 'Alle gängigen Traktoren'],
  },
]

export default function LkwAgrarPage() {
  return (
    <>
      <ServiceDetailHero
        eyebrow="LKW & Agrar"
        title="LKW & AGRAR TUNING"
        subtitle="Professionelles Chiptuning für LKW, Nutzfahrzeuge und Landmaschinen. Mehr Kraft, weniger Verbrauch — auf Anfrage."
        color="#78716C"
      />

      <section className="py-16 bg-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {segments.map((seg) => {
              const Icon = seg.icon
              return (
                <div
                  key={seg.title}
                  className="p-6 rounded-3xl bg-surface-2 border border-border"
                  style={{ boxShadow: 'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(14, 63, 126, 0.04) 0px 24px 24px -12px' }}
                >
                  <div className="w-10 h-10 rounded-2xl flex items-center justify-center mb-4" style={{ background: `${seg.color}15`, border: `1px solid ${seg.color}25` }}>
                    <Icon size={18} style={{ color: seg.color }} />
                  </div>
                  <h3 className="font-display font-black text-2xl text-text-primary mb-4" style={{ letterSpacing: '-0.03em' }}>{seg.title}</h3>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {seg.brands.map((b) => (
                      <span key={b} className="font-mono text-[10px] px-2 py-1 rounded-lg bg-white/5 border border-border text-muted">{b}</span>
                    ))}
                  </div>
                  <ul className="space-y-2.5">
                    {seg.benefits.map((b) => (
                      <li key={b} className="flex items-center gap-2.5">
                        <Check size={13} style={{ color: seg.color }} className="shrink-0" />
                        <span className="font-body text-sm text-text-primary">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
