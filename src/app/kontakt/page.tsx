import type { Metadata } from 'next'
import ContactForm from '@/components/sections/ContactForm'

export const metadata: Metadata = {
  title: 'Termin anfragen | AE Performance Koblenz — Kontakt',
  description:
    'Kostenlose Erstberatung bei AE Performance in Koblenz. Termin für Chiptuning, ECO-Tuning, DSG-Optimierung und mehr anfragen. Unverbindlich, persönlich, schnell.',
}

export default function KontaktPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-12 bg-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <span className="font-mono text-xs text-accent uppercase tracking-widest mb-3 block">
            Kostenlose Erstberatung
          </span>
          <h1
            className="font-display font-black text-text-primary leading-none mb-4"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', letterSpacing: '-0.03em' }}
          >
            TERMIN ANFRAGEN
          </h1>
          <p className="font-body text-muted max-w-lg">
            Kostenlose Erstberatung — unverbindlich, persönlich, schnell.
          </p>
        </div>
      </section>

      <section className="pb-24 bg-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <ContactForm />
        </div>
      </section>
    </>
  )
}
