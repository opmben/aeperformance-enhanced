'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { Cpu, BarChart2, Car, ArrowRight } from 'lucide-react'

const featureCards = [
  {
    icon: Cpu,
    title: 'Softwareoptimierung direkt am ECU',
    text: 'Alle relevanten Kennfelder — Ladedruck, Einspritzzeit, Zündzeitpunkt — werden präzise auf Ihr Fahrzeug abgestimmt. Kein Chip-Tausch. Keine Hardware-Modifikation.',
    badge: 'STAGE 1 / 2 / 3',
    color: '#E8181E',
  },
  {
    icon: BarChart2,
    title: 'Mobiler Leistungsprüfstand',
    text: 'Vor und nach der Optimierung messen wir die tatsächliche Motorleistung — transparent, nachvollziehbar, dokumentiert.',
    badge: 'MESSTECHNIK',
    color: '#FF6B00',
  },
  {
    icon: Car,
    title: '50+ unterstützte Marken',
    text: 'Von Audi über BMW und Mercedes bis VW — AE Performance kennt die Eigenheiten jedes Steuergeräts. Für PKW, LKW und Landmaschinen.',
    badge: 'ALLE MARKEN',
    color: '#3B82F6',
  },
]

export default function BentoFeatures() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = el.querySelectorAll('[data-bento]')
            items.forEach((item, i) => {
              setTimeout(() => {
                ;(item as HTMLElement).classList.add('visible')
              }, i * 120)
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
    <section className="py-24 bg-bg">
      <div ref={ref} className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section header */}
        <div className="mb-12">
          <span
            className="reveal-blur font-mono text-xs text-accent uppercase tracking-widest mb-3 block"
            data-bento
          >
            Warum AE Performance
          </span>
          <h2
            data-bento
            className="reveal-blur font-display font-black text-text-primary leading-none"
            style={{
              fontSize: 'clamp(2.4rem, 5vw, 4.5rem)',
              letterSpacing: '-0.03em',
            }}
          >
            PRÄZISION, DIE MAN SPÜRT.
          </h2>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          {/* Main visual panel — left, spans 3 cols */}
          <div
            data-bento
            className="reveal lg:col-span-3 relative rounded-3xl overflow-hidden min-h-[400px] bg-surface-2 border border-border"
            style={{
              boxShadow:
                'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.04) 0px 6px 6px -3px, rgba(42, 51, 70, 0.04) 0px 12px 12px -6px, rgba(14, 63, 126, 0.04) 0px 24px 24px -12px',
            }}
          >
            {/* Background abstract */}
            <div className="absolute inset-0 bg-gradient-to-br from-surface-2 via-[#131313] to-[#0e0e0e]" />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse at 30% 70%, rgba(232,24,30,0.08) 0%, transparent 60%)',
              }}
            />

            {/* ECU visualization */}
            <div className="absolute inset-0 flex items-center justify-center opacity-10">
              <svg viewBox="0 0 400 300" className="w-3/4" fill="none" aria-hidden="true">
                <rect x="60" y="60" width="280" height="180" rx="12" stroke="white" strokeWidth="1.5" />
                <rect x="80" y="80" width="240" height="140" rx="8" stroke="white" strokeWidth="0.8" />
                {/* CPU grid */}
                {[100, 140, 180, 220, 260, 300].map((x) => (
                  <line key={`cx${x}`} x1={x} y1="80" x2={x} y2="220" stroke="white" strokeWidth="0.4" />
                ))}
                {[100, 130, 160, 190, 220].map((y) => (
                  <line key={`cy${y}`} x1="80" y1={y} x2="320" y2={y} stroke="white" strokeWidth="0.4" />
                ))}
                {/* Center chip */}
                <rect x="160" y="120" width="80" height="60" rx="6" stroke="white" strokeWidth="1.5" fill="rgba(232,24,30,0.2)" />
                <text x="200" y="152" textAnchor="middle" fill="white" fontSize="10" fontFamily="monospace">ECU</text>
                {/* Connector pins */}
                {[70, 90, 110, 130, 150, 170, 190, 210].map((y) => (
                  <rect key={`pin-l${y}`} x="45" y={y} width="14" height="6" rx="2" stroke="white" strokeWidth="0.6" fill="none" />
                ))}
                {[70, 90, 110, 130, 150, 170, 190, 210].map((y) => (
                  <rect key={`pin-r${y}`} x="341" y={y} width="14" height="6" rx="2" stroke="white" strokeWidth="0.6" fill="none" />
                ))}
              </svg>
            </div>

            {/* Glassmorphism overlay card */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div
                className="glass rounded-2xl p-5"
                style={{
                  boxShadow: 'rgba(14, 63, 126, 0.06) 0px 0px 0px 1px',
                }}
              >
                <span className="font-mono text-xs text-accent uppercase tracking-widest">
                  Dein Tuner in Koblenz
                </span>
                <h3 className="font-body font-bold text-text-primary text-lg mt-1 mb-2">
                  Über AE Performance
                </h3>
                <p className="font-body text-sm text-muted leading-relaxed mb-4">
                  Eduard Model und sein Team optimieren seit über 12 Jahren die Software-DNA von
                  Fahrzeugen aller Klassen. Vom täglichen Pendlerauto bis zum Sportwagen —
                  individuelle Kennfeldoptimierung direkt am Steuergerät, ohne Hardware-Eingriff.
                </p>
                <Link
                  href="/kontakt"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent/80 transition-colors cursor-pointer"
                >
                  Kontakt aufnehmen
                  <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right column — 3 feature cards */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {featureCards.map((card, i) => {
              const Icon = card.icon
              return (
                <div
                  key={i}
                  data-bento
                  className="reveal flex-1 group p-5 rounded-3xl bg-surface-2 border border-border hover:border-accent/20 transition-all duration-300 hover:scale-[1.02] cursor-default"
                  style={{
                    boxShadow:
                      'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.04) 0px 6px 6px -3px, rgba(14, 63, 126, 0.04) 0px 12px 12px -6px',
                  }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center"
                      style={{ background: `${card.color}15`, border: `1px solid ${card.color}30` }}
                    >
                      <Icon size={16} style={{ color: card.color }} />
                    </div>
                    <span
                      className="font-mono text-[10px] uppercase tracking-widest px-2 py-1 rounded-lg"
                      style={{
                        background: `${card.color}12`,
                        color: card.color,
                        border: `1px solid ${card.color}25`,
                      }}
                    >
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="font-body font-semibold text-text-primary text-sm mb-2 leading-snug">
                    {card.title}
                  </h3>
                  <p className="font-body text-xs text-muted leading-relaxed line-clamp-3">
                    {card.text}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
