'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { services, categoryColors, categoryLabels } from '@/data/services'

export default function ServicesGrid() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = el.querySelectorAll('[data-service]')
            cards.forEach((card, i) => {
              setTimeout(() => {
                ;(card as HTMLElement).classList.add('visible')
              }, i * 80)
            })
            observer.disconnect()
          }
        })
      },
      { threshold: 0.05 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <span className="font-mono text-xs text-accent uppercase tracking-widest mb-3 block">
              12 Leistungen
            </span>
            <h2
              className="font-display font-black text-text-primary leading-none"
              style={{
                fontSize: 'clamp(2.2rem, 5vw, 4rem)',
                letterSpacing: '-0.03em',
              }}
            >
              ALLES AUS EINER HAND.
            </h2>
          </div>
          <Link
            href="/leistungen"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-text-primary transition-colors shrink-0 cursor-pointer"
          >
            Alle Leistungen
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Grid */}
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {services.map((service, i) => {
            const color = categoryColors[service.category]
            const label = categoryLabels[service.category]
            return (
              <div
                key={service.id}
                data-service
                className="reveal group relative flex flex-col p-5 rounded-3xl bg-surface-2 border border-border hover:border-accent/20 transition-all duration-300 hover:scale-[1.02] cursor-pointer"
                style={{
                  boxShadow:
                    'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.04) 0px 3px 3px -1.5px, rgba(42, 51, 70, 0.04) 0px 6px 6px -3px, rgba(14, 63, 126, 0.04) 0px 12px 12px -6px, rgba(14, 63, 126, 0.04) 0px 24px 24px -12px',
                  '--card-glow': `${color}15`,
                } as React.CSSProperties}
              >
                {/* Red hover glow overlay */}
                <div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(ellipse at 50% 0%, ${color}08 0%, transparent 70%)`,
                  }}
                />

                {/* Top row: category + badge */}
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="font-mono text-[10px] uppercase tracking-widest px-2 py-1 rounded-lg"
                    style={{
                      background: `${color}15`,
                      color,
                      border: `1px solid ${color}25`,
                    }}
                  >
                    {label}
                  </span>
                  {service.badge && (
                    <span className="font-mono text-[9px] uppercase tracking-widest px-2 py-1 rounded-lg bg-white/5 text-muted border border-border">
                      {service.badge}
                    </span>
                  )}
                </div>

                {/* Service name */}
                <h3 className="font-body font-semibold text-text-primary text-sm mb-2 leading-snug flex-1">
                  {service.name}
                </h3>

                {/* Description */}
                <p className="font-body text-xs text-muted leading-relaxed mb-4 line-clamp-3">
                  {service.description}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-border/50 mt-auto">
                  <span
                    className="font-mono font-medium text-sm"
                    style={{ color: service.price === 'Auf Anfrage' ? 'var(--color-muted)' : color }}
                  >
                    {service.price}
                  </span>
                  <Link
                    href={`/${service.slug}`}
                    className="group/btn flex items-center gap-1 text-xs font-semibold text-muted hover:text-text-primary transition-colors cursor-pointer"
                  >
                    Mehr
                    <ArrowRight
                      size={12}
                      className="transition-transform duration-300 group-hover/btn:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
