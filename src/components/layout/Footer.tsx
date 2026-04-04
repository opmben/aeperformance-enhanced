import Link from 'next/link'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

function InstagramIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  )
}

function FacebookIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

const serviceLinks = [
  { href: '/chiptuning', label: 'Chiptuning' },
  { href: '/eco-tuning', label: 'ECO-Tuning' },
  { href: '/dsg-optimierung', label: 'DSG-Optimierung' },
  { href: '/abgasanlagen', label: 'Abgasanlagen & Downpipes' },
  { href: '/leistungsmessungen', label: 'Leistungsmessungen' },
  { href: '/codierungen', label: 'BMW & VAG Codierungen' },
  { href: '/lkw-agrar', label: 'LKW & Agrar' },
]

const companyLinks = [
  { href: '/bewertungen', label: 'Bewertungen' },
  { href: '/leistungen', label: 'Alle Leistungen' },
  { href: '/kontakt', label: 'Über uns' },
]

const supportLinks = [
  { href: '/kontakt', label: 'Kontakt' },
  { href: '/kontakt', label: 'Terminanfrage' },
  { href: '/impressum', label: 'Impressum' },
  { href: '/datenschutz', label: 'Datenschutz' },
]

export default function Footer() {
  return (
    <footer className="relative bg-[#050505] overflow-hidden">
      {/* Giant watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        style={{ zIndex: 0 }}
        aria-hidden="true"
      >
        <span
          className="font-display font-black whitespace-nowrap leading-none select-none"
          style={{ fontSize: 'clamp(6rem,18vw,18rem)', letterSpacing: '-0.05em', color: 'rgba(255,255,255,0.025)' }}
        >
          AE PERFORMANCE
        </span>
      </div>

      {/* Red top border */}
      <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-20 pb-10" style={{ zIndex: 1 }}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* Column 1 — Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-6 group">
              <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
                <span className="font-display font-black text-white text-sm tracking-tight">AE</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display font-black text-text-primary text-base tracking-tight">
                  AE PERFORMANCE
                </span>
                <span className="font-mono text-[10px] text-muted tracking-widest uppercase">
                  Koblenz
                </span>
              </div>
            </Link>

            <p className="font-body text-sm text-muted leading-relaxed mb-6">
              Dein Tuner in Koblenz —<br />seit über 12 Jahren.
            </p>

            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <MapPin size={14} className="text-accent mt-0.5 shrink-0" />
                <span className="font-mono text-xs text-muted leading-relaxed">
                  Im Sinderfeld 11<br />56072 Koblenz
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={14} className="text-accent shrink-0" />
                <a href="tel:+4917684076807" className="font-mono text-xs text-muted hover:text-text-primary transition-colors">
                  0176 840 768 07
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={14} className="text-accent shrink-0" />
                <a href="mailto:info@ae-performance.de" className="font-mono text-xs text-muted hover:text-text-primary transition-colors">
                  info@ae-performance.de
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock size={14} className="text-accent shrink-0" />
                <span className="font-mono text-xs text-muted">Mo–Sa, 10:00–15:00 Uhr</span>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <a
                href="https://www.instagram.com/aeperformance_/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-surface-2 border border-border flex items-center justify-center text-muted hover:text-text-primary hover:border-accent/50 transition-all duration-200 cursor-pointer"
                aria-label="Instagram"
              >
                <InstagramIcon size={15} />
              </a>
              <a
                href="https://www.facebook.com/AEPerformance.de"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-surface-2 border border-border flex items-center justify-center text-muted hover:text-text-primary hover:border-accent/50 transition-all duration-200 cursor-pointer"
                aria-label="Facebook"
              >
                <FacebookIcon size={15} />
              </a>
            </div>
          </div>

          {/* Column 2 — Leistungen */}
          <div>
            <h4 className="font-mono text-xs text-muted uppercase tracking-widest mb-5">
              Leistungen
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted hover:text-text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Unternehmen */}
          <div>
            <h4 className="font-mono text-xs text-muted uppercase tracking-widest mb-5">
              Unternehmen
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted hover:text-text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Support */}
          <div>
            <h4 className="font-mono text-xs text-muted uppercase tracking-widest mb-5">
              Support
            </h4>
            <ul className="space-y-2.5">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted hover:text-text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 p-4 bg-surface-2 rounded-2xl border border-border">
              <p className="font-mono text-xs text-muted mb-1">Kostenlose Beratung</p>
              <a
                href="tel:+4917684076807"
                className="font-display font-bold text-lg text-text-primary hover:text-accent transition-colors"
              >
                0176 840 768 07
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border/40 mt-16 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-muted/60">
            © 2026 AE Performance · Im Sinderfeld 11, 56072 Koblenz
          </p>
          <div className="flex gap-4">
            <Link href="/impressum" className="font-mono text-xs text-muted/60 hover:text-muted transition-colors">
              Impressum
            </Link>
            <Link href="/datenschutz" className="font-mono text-xs text-muted/60 hover:text-muted transition-colors">
              Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
