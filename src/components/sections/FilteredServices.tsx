'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { services, categoryColors, categoryLabels, type ServiceCategory } from '@/data/services'

const ALL = 'all'
type FilterKey = ServiceCategory | typeof ALL

const filterTabs: { key: FilterKey; label: string }[] = [
  { key: ALL, label: 'Alle' },
  { key: 'chiptuning', label: 'Chiptuning' },
  { key: 'eco', label: 'ECO' },
  { key: 'getriebe', label: 'Getriebe' },
  { key: 'abgasanlage', label: 'Abgasanlage' },
  { key: 'codierung', label: 'Codierung' },
  { key: 'diagnose', label: 'Diagnose' },
  { key: 'deaktivierung', label: 'Deaktivierung' },
]

export default function FilteredServices() {
  const [active, setActive] = useState<FilterKey>(ALL)
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 })
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const gridRef = useRef<HTMLDivElement>(null)

  const filtered = active === ALL ? services : services.filter((s) => s.category === active)

  useEffect(() => {
    const activeIndex = filterTabs.findIndex((t) => t.key === active)
    const el = tabRefs.current[activeIndex]
    if (el) {
      setIndicatorStyle({ left: el.offsetLeft, width: el.offsetWidth })
    }
  }, [active])

  useEffect(() => {
    const el = gridRef.current
    if (!el) return
    const cards = el.querySelectorAll('[data-fcard]')
    cards.forEach((card, i) => {
      const c = card as HTMLElement
      c.style.opacity = '0'
      c.style.transform = 'scale(0.95) translateY(12px)'
      setTimeout(() => {
        c.style.transition = 'opacity 500ms ease-out, transform 500ms ease-out'
        c.style.opacity = '1'
        c.style.transform = 'scale(1) translateY(0)'
      }, i * 60)
    })
  }, [active])

  return (
    <div>
      {/* Filter tabs */}
      <div className="sticky top-20 z-30 bg-bg/90 backdrop-blur-xl border-b border-border py-3 mb-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="relative flex items-center gap-1 overflow-x-auto scrollbar-hide">
            {/* Sliding indicator */}
            <div
              className="absolute h-[34px] bg-surface-2 border border-border rounded-xl transition-all duration-300 ease-out pointer-events-none"
              style={{
                left: `${indicatorStyle.left}px`,
                width: `${indicatorStyle.width}px`,
              }}
            />
            {filterTabs.map((tab, i) => (
              <button
                key={tab.key}
                ref={(el) => { tabRefs.current[i] = el }}
                onClick={() => setActive(tab.key)}
                className={`relative z-10 shrink-0 px-4 py-1.5 rounded-xl text-xs font-mono font-medium uppercase tracking-wide transition-colors duration-200 cursor-pointer ${
                  active === tab.key ? 'text-text-primary' : 'text-muted hover:text-text-primary'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div
        ref={gridRef}
        className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
      >
        {filtered.map((service) => {
          const color = categoryColors[service.category]
          const label = categoryLabels[service.category]
          return (
            <div
              key={service.id}
              data-fcard
              className="group flex flex-col p-5 rounded-3xl bg-surface-2 border border-border hover:border-accent/20 transition-all duration-300 hover:scale-[1.02] cursor-pointer relative overflow-hidden"
              style={{
                boxShadow:
                  'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.04) 0px 3px 3px -1.5px, rgba(42, 51, 70, 0.04) 0px 6px 6px -3px, rgba(14, 63, 126, 0.04) 0px 12px 12px -6px, rgba(14, 63, 126, 0.04) 0px 24px 24px -12px',
              }}
            >
              <div
                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(ellipse at 50% 0%, ${color}08 0%, transparent 70%)`,
                }}
              />
              <div className="flex items-center justify-between mb-4">
                <span
                  className="font-mono text-[10px] uppercase tracking-widest px-2 py-1 rounded-lg"
                  style={{ background: `${color}15`, color, border: `1px solid ${color}25` }}
                >
                  {label}
                </span>
                {service.badge && (
                  <span className="font-mono text-[9px] uppercase tracking-widest px-2 py-1 rounded-lg bg-white/5 text-muted border border-border">
                    {service.badge}
                  </span>
                )}
              </div>
              <h3 className="font-body font-semibold text-text-primary text-sm mb-2 leading-snug flex-1">
                {service.name}
              </h3>
              <p className="font-body text-xs text-muted leading-relaxed mb-4 line-clamp-3">
                {service.description}
              </p>
              <div className="flex items-center justify-between gap-2 pt-3 border-t border-border/50 mt-auto">
                <span
                  className="font-mono font-medium text-sm"
                  style={{ color: service.price === 'Auf Anfrage' ? 'var(--color-muted)' : color }}
                >
                  {service.price}
                </span>
                <div className="flex gap-2">
                  <Link
                    href={`/${service.slug}`}
                    className="group/a flex items-center gap-1 text-xs font-semibold text-muted hover:text-text-primary transition-colors cursor-pointer"
                  >
                    Details
                    <ArrowRight size={11} className="transition-transform duration-300 group-hover/a:translate-x-1" />
                  </Link>
                  <Link
                    href={`/kontakt?service=${encodeURIComponent(service.name)}`}
                    className="px-3 py-1 rounded-lg bg-accent/15 border border-accent/25 text-xs font-semibold text-accent hover:bg-accent/25 transition-colors cursor-pointer"
                  >
                    Anfragen
                  </Link>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Bottom CTA */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 mt-16 py-10 rounded-3xl bg-surface-2 border border-border text-center mx-6">
        <p className="font-body text-muted mb-4">
          Deinen Service nicht gefunden? Ruf uns einfach an.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="tel:+4917684076807"
            className="flex items-center gap-2 px-5 py-3 rounded-2xl border border-border text-text-primary font-mono text-sm hover:border-muted/50 transition-colors cursor-pointer"
          >
            0176 840 768 07
          </a>
          <Link
            href="/kontakt"
            className="group flex items-center gap-2 px-5 py-3 bg-accent rounded-2xl text-sm font-semibold text-white hover:bg-red-600 transition-colors cursor-pointer"
          >
            Kontakt
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  )
}
