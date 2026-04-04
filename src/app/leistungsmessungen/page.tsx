import type { Metadata } from 'next'
import ServiceDetailHero from '@/components/sections/ServiceDetailHero'
import CTABanner from '@/components/sections/CTABanner'
import { BarChart2, FileText, MapPin, Check } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Leistungsmessungen Koblenz | AE Performance — Leistungsprüfstand',
  description:
    'Mobiler Leistungsprüfstand in Koblenz ab 99€. Genaue Ermittlung von PS und Nm vor und nach dem Tuning. Transparent und dokumentiert.',
}

const steps = [
  { n: '01', title: 'Vorher-Messung', text: 'Genaue Erfassung der aktuellen Leistung und des Drehmoments.' },
  { n: '02', title: 'Analyse & Tuning', text: 'Individuelle Optimierung der Motorsteuerung basierend auf den Messwerten.' },
  { n: '03', title: 'Nachher-Messung', text: 'Dokumentierter Nachweis aller Leistungsgewinne nach dem Tuning.' },
  { n: '04', title: 'Protokoll & Report', text: 'Du erhältst ein vollständiges Leistungsprotokoll als Dokument.' },
]

export default function LeistungsmessungenPage() {
  return (
    <>
      <ServiceDetailHero
        eyebrow="Leistungsprüfstand · Messtechnik"
        title="LEISTUNGS­MESSUNGEN"
        subtitle="Mobiler Leistungsprüfstand — genaue Ermittlung von PS und Nm vor und nach dem Tuning. Transparent, nachvollziehbar, dokumentiert."
        price="ab 99 €"
        badge="MESSTECHNIK"
        color="#EAB308"
      />

      <section className="py-16 bg-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((step) => (
              <div
                key={step.n}
                className="p-5 rounded-3xl bg-surface-2 border border-border"
                style={{ boxShadow: 'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(14, 63, 126, 0.04) 0px 12px 12px -6px' }}
              >
                <span className="font-display font-black text-4xl text-accent/20 mb-3 block" style={{ letterSpacing: '-0.05em' }}>{step.n}</span>
                <h3 className="font-body font-semibold text-text-primary text-sm mb-2">{step.title}</h3>
                <p className="font-body text-xs text-muted leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: BarChart2, title: 'Präzise Messung', text: 'Hochgenaue Leistungs- und Drehmomentkurven auf unserem mobilen Rollenprüfstand.' },
              { icon: FileText, title: 'Vollständige Dokumentation', text: 'Du erhältst ein detailliertes Protokoll mit Vorher/Nachher-Vergleich.' },
              { icon: MapPin, title: 'Mobil & flexibel', text: 'Messungen direkt bei dir oder in unserem Betrieb in Koblenz.' },
            ].map((f) => {
              const Icon = f.icon
              return (
                <div key={f.title} className="flex items-start gap-4 p-5 rounded-3xl bg-surface-2 border border-border" style={{ boxShadow: 'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px' }}>
                  <div className="w-9 h-9 rounded-xl bg-[#EAB308]/10 border border-[#EAB308]/20 flex items-center justify-center shrink-0">
                    <Icon size={16} className="text-[#EAB308]" />
                  </div>
                  <div>
                    <h3 className="font-body font-semibold text-text-primary text-sm mb-1">{f.title}</h3>
                    <p className="font-body text-xs text-muted leading-relaxed">{f.text}</p>
                  </div>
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
