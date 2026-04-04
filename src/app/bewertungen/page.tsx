import type { Metadata } from 'next'
import { Star, ArrowRight } from 'lucide-react'
import { testimonials } from '@/data/testimonials'

export const metadata: Metadata = {
  title: 'Bewertungen | AE Performance Koblenz — 90+ echte Reviews',
  description:
    '90+ echte Kundenbewertungen für AE Performance in Koblenz. Chiptuning, ECO-Tuning, DSG-Optimierung — lies was unsere Kunden sagen.',
}

export default function BewertungenPage() {
  return (
    <>
      <section className="pt-36 pb-12 bg-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <span className="font-mono text-xs text-accent uppercase tracking-widest mb-3 block">
            Kundenstimmen
          </span>
          <h1
            className="font-display font-black text-text-primary leading-none mb-4"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', letterSpacing: '-0.03em' }}
          >
            90+ ECHTE BEWERTUNGEN
          </h1>
          <p className="font-body text-muted text-lg max-w-xl mb-6">
            Was unsere Kunden über AE Performance sagen — ungefiltert, echt, direkt.
          </p>
          <a
            href="https://maps.app.goo.gl/fvRQa7KPJofkpjpi8"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent/80 transition-colors cursor-pointer"
          >
            Alle Bewertungen auf Google lesen
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </section>

      <section className="pb-24 bg-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="p-5 rounded-3xl bg-surface-2 border border-border relative overflow-hidden"
                style={{
                  boxShadow: 'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(14, 63, 126, 0.04) 0px 24px 24px -12px',
                }}
              >
                <div className="absolute left-0 top-4 bottom-4 w-[3px] bg-gradient-to-b from-accent/80 via-accent to-accent/30 rounded-r-full" />
                <div className="pl-4">
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={13} className="text-accent-2 fill-accent-2" />
                    ))}
                  </div>
                  <blockquote className="font-body text-sm text-text-primary leading-relaxed mb-4">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <div className="flex items-center gap-3 pt-3 border-t border-border/40">
                    <div className="w-8 h-8 rounded-xl bg-accent/15 border border-accent/25 flex items-center justify-center shrink-0">
                      <span className="font-mono text-[10px] font-medium text-accent">{t.initials}</span>
                    </div>
                    <div>
                      <p className="font-body font-semibold text-text-primary text-xs">{t.name}</p>
                      <p className="font-mono text-[10px] text-muted">{t.city} · {t.service}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
