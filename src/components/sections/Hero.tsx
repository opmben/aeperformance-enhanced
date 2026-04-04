'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'

const stats = [
  { value: '12+', label: 'Jahre Erfahrung' },
  { value: '90+', label: 'Bewertungen' },
  { value: '100%', label: 'Marken' },
]

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Staggered entrance
    const el = containerRef.current
    if (!el) return
    const children = el.querySelectorAll('[data-hero]')
    children.forEach((child, i) => {
      const el = child as HTMLElement
      el.style.opacity = '0'
      el.style.transform = 'translateY(20px)'
      setTimeout(() => {
        el.style.transition = 'opacity 0.9s cubic-bezier(0.19, 1, 0.22, 1), transform 0.9s cubic-bezier(0.19, 1, 0.22, 1)'
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      }, 200 + i * 120)
    })
  }, [])

  return (
    <section className="relative w-full h-screen min-h-[640px] overflow-hidden bg-bg">
      {/* Background — dark gradient with engine abstract */}
      <div className="absolute inset-0">
        {/* Ambient gradient layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#0d0d0d] to-[#0A0A0A]" />

        {/* Red glow — bottom left, like dramatic lighting */}
        <div
          className="absolute bottom-0 left-0 w-[70vw] h-[70vh]"
          style={{
            background:
              'radial-gradient(ellipse at 20% 100%, rgba(232,24,30,0.12) 0%, rgba(232,24,30,0.04) 40%, transparent 70%)',
          }}
        />
        {/* Subtle right glow */}
        <div
          className="absolute top-0 right-0 w-[50vw] h-[60vh]"
          style={{
            background:
              'radial-gradient(ellipse at 80% 10%, rgba(255,107,0,0.05) 0%, transparent 60%)',
          }}
        />

        {/* Abstract engine/circuit pattern */}
        <svg
          className="absolute inset-0 w-full h-full"
          style={{ opacity: 0.025 }}
          viewBox="0 0 1440 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {/* Grid lines */}
          {Array.from({ length: 20 }).map((_, i) => (
            <line
              key={`v${i}`}
              x1={i * 76}
              y1="0"
              x2={i * 76}
              y2="900"
              stroke="white"
              strokeWidth="0.5"
            />
          ))}
          {Array.from({ length: 14 }).map((_, i) => (
            <line
              key={`h${i}`}
              x1="0"
              y1={i * 68}
              x2="1440"
              y2={i * 68}
              stroke="white"
              strokeWidth="0.5"
            />
          ))}
          {/* Engine block abstract */}
          <rect x="700" y="200" width="480" height="320" rx="20" stroke="white" strokeWidth="1" fill="none" />
          <rect x="740" y="240" width="160" height="100" rx="8" stroke="white" strokeWidth="0.8" fill="none" />
          <rect x="920" y="240" width="160" height="100" rx="8" stroke="white" strokeWidth="0.8" fill="none" />
          <rect x="740" y="360" width="160" height="100" rx="8" stroke="white" strokeWidth="0.8" fill="none" />
          <rect x="920" y="360" width="160" height="100" rx="8" stroke="white" strokeWidth="0.8" fill="none" />
          <circle cx="820" cy="290" r="30" stroke="white" strokeWidth="0.8" fill="none" />
          <circle cx="1000" cy="290" r="30" stroke="white" strokeWidth="0.8" fill="none" />
          <circle cx="820" cy="410" r="30" stroke="white" strokeWidth="0.8" fill="none" />
          <circle cx="1000" cy="410" r="30" stroke="white" strokeWidth="0.8" fill="none" />
          {/* Connecting lines */}
          <line x1="820" y1="200" x2="820" y2="150" stroke="white" strokeWidth="0.8" />
          <line x1="1000" y1="200" x2="1000" y2="150" stroke="white" strokeWidth="0.8" />
          <line x1="700" y1="360" x2="620" y2="360" stroke="white" strokeWidth="0.8" />
          <line x1="1180" y1="360" x2="1260" y2="360" stroke="white" strokeWidth="0.8" />
          {/* Turbo circle */}
          <circle cx="940" cy="570" r="80" stroke="white" strokeWidth="1" fill="none" />
          <circle cx="940" cy="570" r="50" stroke="white" strokeWidth="0.5" fill="none" />
          <circle cx="940" cy="570" r="20" stroke="white" strokeWidth="0.8" fill="none" />
          {/* Turbo blades */}
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i * Math.PI * 2) / 8
            const x1 = 940 + Math.cos(angle) * 22
            const y1 = 570 + Math.sin(angle) * 22
            const x2 = 940 + Math.cos(angle) * 48
            const y2 = 570 + Math.sin(angle) * 48
            return (
              <line
                key={`blade${i}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="white"
                strokeWidth="0.8"
              />
            )
          })}
        </svg>

        {/* Bottom fade to black — like Apple */}
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-bg to-transparent" />
      </div>

      {/* Content — Apple layout: text bottom-left, CTA bottom-right */}
      <div
        ref={containerRef}
        className="relative h-full flex flex-col justify-end pb-12 sm:pb-16 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10"
      >
        {/* Eyebrow */}
        <div data-hero className="mb-4">
          <span className="inline-flex items-center gap-2 font-mono text-xs text-muted uppercase tracking-widest">
            <span className="w-4 h-px bg-accent" />
            Chiptuning &amp; Fahrzeugoptimierung · Koblenz
          </span>
        </div>

        {/* Main layout row — headline left, CTA right */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 lg:gap-16">
          {/* Left — Headline block */}
          <div className="flex-1 max-w-3xl">
            <h1
              data-hero
              className="font-display font-black text-text-primary leading-[0.92] tracking-tight mb-5"
              style={{
                fontSize: 'clamp(3.2rem, 8.5vw, 8rem)',
                letterSpacing: '-0.03em',
              }}
            >
              MEHR LEISTUNG.
              <br />
              <span className="text-gradient-red">WENIGER VERBRAUCH.</span>
            </h1>
            <p
              data-hero
              className="font-body text-muted leading-relaxed max-w-xl"
              style={{ fontSize: 'clamp(0.95rem, 1.4vw, 1.15rem)' }}
            >
              Professionelles Chiptuning &amp; Kennfeldoptimierung in Koblenz —<br className="hidden sm:block" />
              über 12 Jahre Erfahrung, 90+ Bewertungen, Tuning-Garantie inklusive.
            </p>

            {/* Location meta */}
            <div data-hero className="flex items-center gap-1.5 mt-4">
              <MapPin size={12} className="text-accent" />
              <span className="font-mono text-xs text-muted/70">
                Im Sinderfeld 11 · 56072 Koblenz · 0176 840 768 07
              </span>
            </div>
          </div>

          {/* Right — CTA block (Apple style: price pill + button) */}
          <div data-hero className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3">
            <Link
              href="/kontakt"
              className="group flex items-center gap-2 px-6 py-3.5 bg-accent rounded-2xl font-body font-semibold text-white hover:bg-red-600 transition-all duration-300 hover:scale-[1.02] cursor-pointer"
              style={{ animateGlow: 'pulse-glow' } as React.CSSProperties}
            >
              JETZT ANFRAGEN
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/leistungen"
              className="flex items-center gap-2 px-6 py-3.5 rounded-2xl border border-border font-body font-medium text-sm text-muted hover:text-text-primary hover:border-muted/50 transition-all duration-300 cursor-pointer"
            >
              LEISTUNGEN ENTDECKEN
            </Link>
          </div>
        </div>

        {/* Stat bar */}
        <div
          data-hero
          className="mt-12 pt-6 border-t border-border/40 flex flex-row gap-8 sm:gap-12"
        >
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col">
              <span
                className="font-display font-black text-text-primary"
                style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', letterSpacing: '-0.03em' }}
              >
                {stat.value}
              </span>
              <span className="font-mono text-xs text-muted uppercase tracking-widest">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 right-6 lg:right-8 flex flex-col items-center gap-2 opacity-30">
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-muted" />
        <span className="font-mono text-[9px] text-muted uppercase tracking-widest rotate-90 origin-center translate-y-4">
          Scroll
        </span>
      </div>
    </section>
  )
}
