import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Datenschutzerklärung | AE Performance Koblenz',
  description: 'Datenschutzerklärung von AE Performance gemäß DSGVO.',
}

export default function DatenschutzPage() {
  return (
    <section className="pt-36 pb-24 bg-bg">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 lg:px-10">
        <span className="font-mono text-xs text-accent uppercase tracking-widest mb-3 block">
          DSGVO
        </span>
        <h1
          className="font-display font-black text-text-primary leading-none mb-10"
          style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', letterSpacing: '-0.03em' }}
        >
          DATENSCHUTZ­ERKLÄRUNG
        </h1>

        <div className="space-y-8 font-body text-sm text-muted leading-relaxed">
          <div>
            <h2 className="font-body font-semibold text-text-primary text-base mb-2">1. Datenschutz auf einen Blick</h2>
            <p>
              Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren
              personenbezogenen Daten passiert, wenn Sie diese Website besuchen.
            </p>
          </div>

          <div>
            <h2 className="font-body font-semibold text-text-primary text-base mb-2">2. Verantwortlicher</h2>
            <p>
              Verantwortlich für die Datenverarbeitung auf dieser Website ist:<br /><br />
              AE Performance · Eduard Model<br />
              Im Sinderfeld 11 · 56072 Koblenz<br />
              E-Mail: <a href="mailto:info@ae-performance.de" className="text-accent hover:underline">info@ae-performance.de</a><br />
              Telefon: 0176 840 768 07
            </p>
          </div>

          <div>
            <h2 className="font-body font-semibold text-text-primary text-base mb-2">3. Kontaktformular</h2>
            <p>
              Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem
              Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung
              der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben
              wir nicht ohne Ihre Einwilligung weiter.
            </p>
          </div>

          <div>
            <h2 className="font-body font-semibold text-text-primary text-base mb-2">4. Ihre Rechte</h2>
            <p>
              Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der
              Verarbeitung Ihrer personenbezogenen Daten. Wenden Sie sich hierfür an die oben
              genannte Kontaktadresse.
            </p>
          </div>

          <div>
            <h2 className="font-body font-semibold text-text-primary text-base mb-2">5. Cookies</h2>
            <p>
              Diese Website verwendet technisch notwendige Cookies, die für den Betrieb der Website
              erforderlich sind. Analytische oder Marketing-Cookies werden nur nach Ihrer ausdrücklichen
              Einwilligung gesetzt.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
