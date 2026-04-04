import type { Metadata } from 'next'
import ServiceDetailHero from '@/components/sections/ServiceDetailHero'
import CTABanner from '@/components/sections/CTABanner'
import { Zap, Settings, BarChart2, Shield, Check } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Chiptuning in Koblenz | AE Performance — Stage 1, 2, 3',
  description:
    'Professionelles Chiptuning in Koblenz: Stage 1 ab 299€, Stage 2 ab 499€, Stage 3 auf Anfrage. Bis zu +30% Leistung, +35% Drehmoment. Tuning-Garantie inklusive.',
}

const stages = [
  {
    name: 'Stage 1',
    price: 'ab 299 €',
    desc: 'Softwareoptimierung ohne Hardware-Änderung. Maximale Leistung aus dem Serienzustand.',
    gains: ['+20–30% Leistung', '+25–35% Drehmoment', 'Bessere Gasannahme', 'Serienmäßige Hardware'],
    badge: 'BESTSELLER',
    color: '#E8181E',
  },
  {
    name: 'Stage 2',
    price: 'ab 499 €',
    desc: 'Kombiniert mit Ansaug- und Abgasoptimierung für maximale Effektivität.',
    gains: ['+30–45% Leistung', '+35–50% Drehmoment', 'Optimierter Luftmassenstrom', 'Downpipe empfohlen'],
    badge: 'EMPFOHLEN',
    color: '#FF6B00',
  },
  {
    name: 'Stage 3',
    price: 'Auf Anfrage',
    desc: 'Volloptimierung mit neuen Motorkomponenten für Hochleistungsanwendungen.',
    gains: ['+50% Leistung', 'Turbo-Upgrade', 'Vollständige Motoroptimierung', 'Motorsport-Anwendungen'],
    badge: 'PREMIUM',
    color: '#A855F7',
  },
]

const features = [
  { icon: Zap, title: 'Direkte ECU-Programmierung', text: 'Auslesen und Beschreiben des Original-Steuergeräts via OBD — kein Chip-Tausch.' },
  { icon: Settings, title: 'Individuelle Kennfeldoptimierung', text: 'Ladedruck, Zündzeitpunkt, Einspritzzeit — alle Parameter fahrzeugspezifisch.' },
  { icon: BarChart2, title: 'Leistungsmessung inkludiert', text: 'Vorher/Nachher-Messung auf unserem mobilen Leistungsprüfstand.' },
  { icon: Shield, title: 'Rückspielgarantie', text: 'Originaldaten gesichert — jederzeit reversibel auf Serienzustand.' },
]

export default function ChiptuningPage() {
  return (
    <>
      <ServiceDetailHero
        eyebrow="Chiptuning · Stage 1 / 2 / 3"
        title="CHIPTUNING KOBLENZ"
        subtitle="Direkte Softwareoptimierung am Steuergerät — messbar mehr Leistung und Drehmoment, ohne Eingriff in den Motor."
        price="ab 299 €"
        badge="BESTSELLER"
      />

      {/* Stage cards */}
      <section className="py-16 bg-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {stages.map((stage) => (
              <div
                key={stage.name}
                className="p-6 rounded-3xl bg-surface-2 border border-border"
                style={{
                  boxShadow: 'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(14, 63, 126, 0.04) 0px 24px 24px -12px',
                }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3
                    className="font-display font-black text-3xl"
                    style={{ color: stage.color, letterSpacing: '-0.03em' }}
                  >
                    {stage.name}
                  </h3>
                  <span
                    className="font-mono text-[10px] uppercase tracking-widest px-2 py-1 rounded-lg"
                    style={{ background: `${stage.color}15`, color: stage.color, border: `1px solid ${stage.color}25` }}
                  >
                    {stage.badge}
                  </span>
                </div>
                <p className="font-mono font-medium text-xl text-text-primary mb-3">{stage.price}</p>
                <p className="font-body text-sm text-muted mb-4 leading-relaxed">{stage.desc}</p>
                <ul className="space-y-2">
                  {stage.gains.map((gain) => (
                    <li key={gain} className="flex items-center gap-2">
                      <Check size={13} style={{ color: stage.color }} className="shrink-0" />
                      <span className="font-body text-xs text-text-primary">{gain}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <h2
            className="font-display font-black text-text-primary mb-10 leading-none"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '-0.03em' }}
          >
            WIE ES FUNKTIONIERT
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((f) => {
              const Icon = f.icon
              return (
                <div
                  key={f.title}
                  className="p-5 rounded-3xl bg-surface-2 border border-border"
                  style={{
                    boxShadow: 'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(14, 63, 126, 0.04) 0px 12px 12px -6px',
                  }}
                >
                  <div className="w-9 h-9 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-3">
                    <Icon size={16} className="text-accent" />
                  </div>
                  <h3 className="font-body font-semibold text-text-primary text-sm mb-2">{f.title}</h3>
                  <p className="font-body text-xs text-muted leading-relaxed">{f.text}</p>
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
