import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Impressum | AE Performance Koblenz',
  description: 'Impressum und rechtliche Angaben von AE Performance, Im Sinderfeld 11, 56072 Koblenz.',
}

export default function ImpressumPage() {
  return (
    <section className="pt-36 pb-24 bg-bg">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 lg:px-10">
        <span className="font-mono text-xs text-accent uppercase tracking-widest mb-3 block">
          Rechtliches
        </span>
        <h1
          className="font-display font-black text-text-primary leading-none mb-10"
          style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', letterSpacing: '-0.03em' }}
        >
          IMPRESSUM
        </h1>

        <div className="space-y-8 font-body text-sm text-muted leading-relaxed">
          <div>
            <h2 className="font-body font-semibold text-text-primary text-base mb-2">Angaben gemäß § 5 TMG</h2>
            <p>AE Performance<br />
            Eduard Model<br />
            Im Sinderfeld 11<br />
            56072 Koblenz</p>
          </div>

          <div>
            <h2 className="font-body font-semibold text-text-primary text-base mb-2">Kontakt</h2>
            <p>Telefon: 0176 840 768 07<br />
            E-Mail: <a href="mailto:info@ae-performance.de" className="text-accent hover:underline">info@ae-performance.de</a></p>
          </div>

          <div>
            <h2 className="font-body font-semibold text-text-primary text-base mb-2">Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
            <p>Eduard Model<br />
            Im Sinderfeld 11<br />
            56072 Koblenz</p>
          </div>

          <div>
            <h2 className="font-body font-semibold text-text-primary text-base mb-2">Haftungsausschluss</h2>
            <p>
              Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit,
              Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
