import type { Metadata } from 'next'
import ServiceDetailHero from '@/components/sections/ServiceDetailHero'
import CTABanner from '@/components/sections/CTABanner'
import { Check } from 'lucide-react'

export const metadata: Metadata = {
  title: 'BMW & VAG Codierungen Koblenz | AE Performance',
  description:
    'BMW und VAG Codierungen in Koblenz ab 79€. Komfortblinker, Sitzheizung, Video in Motion und mehr. Freischaltung werksseitig gesperrter Funktionen.',
}

const codingOptions = [
  { cat: 'BMW Codierungen', color: '#3B82F6', items: ['Komfortblinker (3-fach)', 'Video in Motion', 'Codierungen Sitzheizung', 'Türen automatisch verriegeln', 'Startanimation anpassen', 'Scheinwerfer-Einstellungen'] },
  { cat: 'VAG Codierungen', color: '#E8181E', items: ['Komfortblinker', 'Sitzheizung aktivieren', 'Geschwindigkeitswarner deaktivieren', 'Regensensor kalibrieren', 'Fahrlicht dauerhaft an', 'Menü-Anpassungen'] },
]

export default function CodierungenPage() {
  return (
    <>
      <ServiceDetailHero
        eyebrow="Codierungen · Software"
        title="BMW & VAG CODIERUNGEN"
        subtitle="Freischaltung werksseitig gesperrter Funktionen. Komfortblinker, Sitzheizung, Video in Motion und vieles mehr."
        price="ab 79 €"
        badge="SOFTWARE"
        color="#A855F7"
      />

      <section className="py-16 bg-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {codingOptions.map((opt) => (
              <div
                key={opt.cat}
                className="p-6 rounded-3xl bg-surface-2 border border-border"
                style={{ boxShadow: 'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(14, 63, 126, 0.04) 0px 24px 24px -12px' }}
              >
                <h3
                  className="font-display font-black text-2xl mb-5 leading-none"
                  style={{ color: opt.color, letterSpacing: '-0.03em' }}
                >
                  {opt.cat}
                </h3>
                <ul className="space-y-3">
                  {opt.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <Check size={13} style={{ color: opt.color }} className="shrink-0" />
                      <span className="font-body text-sm text-text-primary">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="font-mono text-xs text-muted mt-5 pt-4 border-t border-border/50">
                  + viele weitere Codierungen auf Anfrage
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
