import type { Metadata } from 'next'
import ServiceDetailHero from '@/components/sections/ServiceDetailHero'
import CTABanner from '@/components/sections/CTABanner'
import { Volume2, Zap, ArrowUpRight, Check } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Abgasanlagen & Downpipes Koblenz | AE Performance',
  description:
    'Performance-Abgasanlagen und Downpipes in Koblenz. Mehr Durchfluss, besserer Sound, spürbare Mehrleistung. Auf Anfrage — persönliche Beratung.',
}

const products = [
  {
    icon: Volume2,
    name: 'Performance-Abgasanlage',
    price: 'Auf Anfrage',
    color: '#F97316',
    desc: 'Umbau auf Performance-Auspuff mit mehr Durchfluss und besserem Sound. Optionales Soundmodul nachrüstbar.',
    features: ['Mehr Abgasdurchfluss', 'Performance-Sound', 'Soundmodul optional', 'Alle gängigen Marken'],
  },
  {
    icon: Zap,
    name: 'Downpipe-Upgrade',
    price: 'Auf Anfrage',
    color: '#E8181E',
    desc: 'Downpipe-Upgrade für spürbare Mehrleistung, verbesserten Turbo-Response und satten Klang.',
    features: ['Verbesserte Turbo-Response', 'Spürbare Mehrleistung', 'High-Flow Katalysator', 'Stage 2 Vorbereitung'],
  },
  {
    icon: ArrowUpRight,
    name: 'Komplettpaket',
    price: 'Auf Anfrage',
    color: '#FF6B00',
    desc: 'Downpipe + Sportauspuff + Softwareoptimierung für maximale Gesamtleistung.',
    features: ['Downpipe + Auspuff', 'Stage 2 Tuning inklusive', 'Maximale Effizienz', 'Preis-Leistungs-Sieger'],
  },
]

export default function AbgasanlagenPage() {
  return (
    <>
      <ServiceDetailHero
        eyebrow="Abgasanlagen · Downpipes"
        title="ABGAS­ANLAGEN & DOWNPIPES"
        subtitle="Performance-Auspuff und Downpipe-Upgrades für mehr Durchfluss, besseren Sound und spürbare Mehrleistung."
        badge="SOUND"
        color="#F97316"
      />

      <section className="py-16 bg-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {products.map((p) => {
              const Icon = p.icon
              return (
                <div
                  key={p.name}
                  className="p-6 rounded-3xl bg-surface-2 border border-border"
                  style={{ boxShadow: 'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(14, 63, 126, 0.04) 0px 24px 24px -12px' }}
                >
                  <div className="w-10 h-10 rounded-2xl flex items-center justify-center mb-4" style={{ background: `${p.color}15`, border: `1px solid ${p.color}25` }}>
                    <Icon size={18} style={{ color: p.color }} />
                  </div>
                  <h3 className="font-display font-black text-2xl text-text-primary mb-1" style={{ letterSpacing: '-0.03em' }}>{p.name}</h3>
                  <p className="font-mono font-medium text-lg mb-3" style={{ color: p.color }}>{p.price}</p>
                  <p className="font-body text-sm text-muted mb-4 leading-relaxed">{p.desc}</p>
                  <ul className="space-y-2">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <Check size={12} style={{ color: p.color }} className="shrink-0" />
                        <span className="font-body text-xs text-text-primary">{f}</span>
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
