'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { Check, Zap, Shield, ArrowRight } from 'lucide-react'

const valueProps = [
  {
    icon: Check,
    title: 'Kostenlose Beratung',
    text: 'Unverbindlich und persönlich — vor Ort oder telefonisch.',
  },
  {
    icon: Zap,
    title: 'Schnelle Umsetzung',
    text: 'Software-Optimierung in 2–3 Stunden abgeschlossen.',
  },
  {
    icon: Shield,
    title: 'Tuning-Garantie',
    text: 'Motor- und Antriebsstranggarantie als optionaler Schutz.',
  },
]

export default function CTABanner() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = el.querySelectorAll('[data-cta]')
            items.forEach((item, i) => {
              setTimeout(() => {
                ;(item as HTMLElement).classList.add('visible')
              }, i * 100)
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
    <section
      className="relative overflow-hidden py-24"
      style={{
        background: 'linear-gradient(135deg, #C0121B 0%, #E8181E 40%, #D01418 100%)',
        paddingTop: '6rem',
        paddingBottom: '6rem',
      }}
    >
      {/* Pattern overlay */}
      <div
        className="absolute inset-0"
        style={{
          opacity: 0.06,
          backgroundImage:
            'repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,0.3) 20px, rgba(255,255,255,0.3) 21px)',
        }}
        aria-hidden="true"
      />

      {/* Noise texture */}
      <div
        className="absolute inset-0"
        style={{
          opacity: 0.04,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      {/* Large decorative text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-display font-black whitespace-nowrap select-none"
          style={{ fontSize: 'clamp(8rem, 20vw, 20rem)', letterSpacing: '-0.05em', color: 'rgba(255,255,255,0.06)' }}
        >
          LEISTUNG
        </span>
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="text-center mb-12">
          <h2
            data-cta
            className="reveal font-display font-black text-white leading-none mb-4"
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 5.5rem)',
              letterSpacing: '-0.03em',
            }}
          >
            BEREIT FÜR MEHR LEISTUNG?
          </h2>
          <p
            data-cta
            className="reveal font-body text-lg max-w-xl mx-auto leading-relaxed" style={{ color: 'rgba(255,255,255,0.85)' }}
          >
            Kostenlose Erstberatung — kein Risiko, keine versteckten Kosten.
          </p>
        </div>

        {/* Value props */}
        <div data-cta className="reveal grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12 max-w-3xl mx-auto">
          {valueProps.map((prop, i) => {
            const Icon = prop.icon
            return (
              <div key={i} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon size={15} className="text-white" />
                </div>
                <div>
                  <p className="font-body font-semibold text-white text-sm">{prop.title}</p>
                  <p className="font-body text-xs leading-relaxed mt-0.5" style={{ color: 'rgba(255,255,255,0.7)' }}>{prop.text}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* CTA Button */}
        <div data-cta className="reveal flex justify-center">
          <Link
            href="/kontakt"
            className="group flex items-center gap-3 px-8 py-4 bg-white rounded-2xl font-body font-bold text-accent hover:bg-white/95 transition-all duration-300 hover:scale-[1.04] cursor-pointer"
            style={{
              boxShadow: '0 8px 40px rgba(0,0,0,0.25)',
            }}
          >
            JETZT TERMIN ANFRAGEN
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
