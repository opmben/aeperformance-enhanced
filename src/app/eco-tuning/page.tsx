import type { Metadata } from 'next'
import ServiceDetailHero from '@/components/sections/ServiceDetailHero'
import CTABanner from '@/components/sections/CTABanner'
import { Leaf, TrendingDown, Gauge, Check } from 'lucide-react'

export const metadata: Metadata = {
  title: 'ECO-Tuning in Koblenz | AE Performance — bis 15% weniger Verbrauch',
  description:
    'ECO-Tuning in Koblenz ab 249€. Bis zu 15% Kraftstoffersparnis ohne Leistungseinbußen. Professionelle Kennfeldoptimierung für mehr Effizienz.',
}

const benefits = [
  { icon: Leaf, title: 'Bis zu 15% Kraftstoffersparnis', text: 'Messbare Einsparung auf der Langstrecke und im Stadtverkehr.' },
  { icon: TrendingDown, title: 'CO₂-Reduktion', text: 'Weniger Verbrauch bedeutet automatisch weniger Emissionen.' },
  { icon: Gauge, title: 'Kein Leistungsverlust', text: 'Volle Motorleistung bleibt erhalten — nur effizienter.' },
]

const points = [
  'Optimierung der Einspritzmengen und -zeitpunkte',
  'Anpassung des Ladedrucks für optimale Effizienz',
  'Reduzierung unnötiger Kraftstoffmengen im Teillastbereich',
  'Verbesserter Wirkungsgrad des gesamten Antriebsstrangs',
  'Individuell auf dein Fahrzeug und deinen Fahrstil abgestimmt',
  'Reversibel — Original-Kennfelder gesichert',
]

export default function EcoTuningPage() {
  return (
    <>
      <ServiceDetailHero
        eyebrow="ECO-Tuning · Effizienzoptimierung"
        title="ECO-TUNING KOBLENZ"
        subtitle="Mehr Effizienz, weniger Verbrauch. Bis zu 15% Kraftstoffersparnis ohne Leistungseinbußen — für Diesel und Benziner."
        price="ab 249 €"
        badge="UMWELT"
        color="#22C55E"
      />

      <section className="py-16 bg-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <h2
                className="font-display font-black text-text-primary mb-6 leading-none"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '-0.03em' }}
              >
                SPAREN OHNE KOMPROMISSE
              </h2>
              <p className="font-body text-muted leading-relaxed mb-6">
                Das ECO-Tuning von AE Performance optimiert die Motorsteuerung gezielt auf maximale
                Kraftstoffeffizienz. Das Ergebnis: spürbar weniger Verbrauch bei gleichem oder sogar
                verbessertem Fahrgefühl.
              </p>
              <ul className="space-y-3">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check size={14} className="text-[#22C55E] shrink-0 mt-0.5" />
                    <span className="font-body text-sm text-text-primary">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {benefits.map((b) => {
                const Icon = b.icon
                return (
                  <div
                    key={b.title}
                    className="flex items-start gap-4 p-5 rounded-3xl bg-surface-2 border border-border"
                    style={{ boxShadow: 'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(14, 63, 126, 0.04) 0px 12px 12px -6px' }}
                  >
                    <div className="w-10 h-10 rounded-2xl bg-[#22C55E]/10 border border-[#22C55E]/20 flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-[#22C55E]" />
                    </div>
                    <div>
                      <h3 className="font-body font-semibold text-text-primary text-sm mb-1">{b.title}</h3>
                      <p className="font-body text-xs text-muted leading-relaxed">{b.text}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
