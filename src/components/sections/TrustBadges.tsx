'use client'

import { useEffect, useRef } from 'react'
import { Shield, Zap, Leaf, Wrench } from 'lucide-react'

const badges = [
  {
    icon: Shield,
    title: 'Tuning-Garantie',
    text: 'Motorgarantie in Kooperation mit VDAT & ATDS Schweiz',
  },
  {
    icon: Zap,
    title: 'Bis zu +55% Leistung',
    text: 'Messbare Ergebnisse bei Turbomotoren — ohne Motoröffnung',
  },
  {
    icon: Leaf,
    title: 'ECO-Tuning',
    text: 'Bis zu 15% Kraftstoffersparnis bei gleichem Fahrverhalten',
  },
  {
    icon: Wrench,
    title: '12+ Jahre Expertise',
    text: 'Hunderte optimierte Fahrzeuge — alle Marken, alle Motortypen',
  },
]

export default function TrustBadges() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = el.querySelectorAll('[data-badge]')
            cards.forEach((card, i) => {
              setTimeout(() => {
                ;(card as HTMLElement).classList.add('visible')
              }, i * 80)
            })
            observer.disconnect()
          }
        })
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="bg-surface relative overflow-hidden">
      {/* Red top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />

      <div ref={ref} className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {badges.map((badge, i) => {
            const Icon = badge.icon
            return (
              <div
                key={i}
                data-badge
                className="reveal group flex items-start gap-4 p-5 rounded-3xl bg-surface-2 border border-border hover:border-accent/30 transition-all duration-300 hover:scale-[1.02] cursor-default"
                style={{
                  boxShadow:
                    'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.04) 0px 6px 6px -3px, rgba(14, 63, 126, 0.04) 0px 12px 12px -6px',
                }}
              >
                <div className="w-10 h-10 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors duration-300">
                  <Icon size={18} className="text-accent" />
                </div>
                <div>
                  <h3 className="font-body font-semibold text-text-primary text-sm mb-1">
                    {badge.title}
                  </h3>
                  <p className="font-body text-xs text-muted leading-relaxed">{badge.text}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
