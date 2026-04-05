'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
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

const EASE_OUT = [0.19, 1, 0.22, 1] as [number, number, number, number]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.13, delayChildren: 0.05 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease: EASE_OUT },
  },
}

/* 3D tilt card hook */
function TiltCard({ children, className, style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 150, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 150, damping: 20 })
  const rotateX = useTransform(springY, [-0.5, 0.5], [4, -4])
  const rotateY = useTransform(springX, [-0.5, 0.5], [-4, 4])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', ...style }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function BentoFeatures() {
  return (
    <section className="py-24 bg-bg overflow-hidden">
      <motion.div
        className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {/* Section header */}
        <div className="mb-12">
          <motion.span
            variants={itemVariants}
            className="font-mono text-xs text-accent uppercase tracking-widest mb-3 block"
          >
            Warum AE Performance
          </motion.span>
          <motion.h2
            variants={itemVariants}
            className="font-display font-black text-text-primary leading-none"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', letterSpacing: '-0.03em' }}
          >
            PRÄZISION, DIE MAN SPÜRT.
          </motion.h2>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          {/* Main visual panel — left, 3 cols */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-3 relative rounded-3xl overflow-hidden min-h-[400px] bg-surface-2 border border-border"
            style={{
              boxShadow:
                'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.04) 0px 6px 6px -3px, rgba(42, 51, 70, 0.04) 0px 12px 12px -6px, rgba(14, 63, 126, 0.04) 0px 24px 24px -12px',
            }}
          >
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-br from-surface-2 via-[#131313] to-[#0e0e0e]" />
            <motion.div
              className="absolute inset-0"
              animate={{
                background: [
                  'radial-gradient(ellipse at 30% 70%, rgba(232,24,30,0.08) 0%, transparent 60%)',
                  'radial-gradient(ellipse at 50% 50%, rgba(232,24,30,0.10) 0%, transparent 60%)',
                  'radial-gradient(ellipse at 30% 70%, rgba(232,24,30,0.08) 0%, transparent 60%)',
                ],
              }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Animated ECU visualization */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.svg
                viewBox="0 0 400 300"
                className="w-3/4 opacity-[0.12]"
                fill="none"
                aria-hidden="true"
              >
                <rect x="60" y="60" width="280" height="180" rx="12" stroke="white" strokeWidth="1.5" />
                <rect x="80" y="80" width="240" height="140" rx="8" stroke="white" strokeWidth="0.8" />
                {[100, 140, 180, 220, 260, 300].map((x) => (
                  <line key={`cx${x}`} x1={x} y1="80" x2={x} y2="220" stroke="white" strokeWidth="0.4" />
                ))}
                {[100, 130, 160, 190, 220].map((y) => (
                  <line key={`cy${y}`} x1="80" y1={y} x2="320" y2={y} stroke="white" strokeWidth="0.4" />
                ))}
                <rect x="160" y="120" width="80" height="60" rx="6" stroke="white" strokeWidth="1.5" fill="rgba(232,24,30,0.25)" />
                <text x="200" y="152" textAnchor="middle" fill="white" fontSize="10" fontFamily="monospace">ECU</text>
                {[70, 90, 110, 130, 150, 170, 190, 210].map((y) => (
                  <rect key={`pl${y}`} x="45" y={y} width="14" height="6" rx="2" stroke="white" strokeWidth="0.6" fill="none" />
                ))}
                {[70, 90, 110, 130, 150, 170, 190, 210].map((y) => (
                  <rect key={`pr${y}`} x="341" y={y} width="14" height="6" rx="2" stroke="white" strokeWidth="0.6" fill="none" />
                ))}

                {/* Animated pulse rings on ECU */}
                <motion.circle
                  cx="200" cy="150" r="50"
                  stroke="rgba(232,24,30,0.4)"
                  strokeWidth="0.6"
                  fill="none"
                  animate={{ r: [50, 70, 50], opacity: [0.4, 0, 0.4] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeOut' }}
                />
                <motion.circle
                  cx="200" cy="150" r="50"
                  stroke="rgba(232,24,30,0.3)"
                  strokeWidth="0.4"
                  fill="none"
                  animate={{ r: [50, 90, 50], opacity: [0.3, 0, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeOut', delay: 0.8 }}
                />
              </motion.svg>
            </div>

            {/* Glass overlay card */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div
                className="glass rounded-2xl p-5"
                style={{ boxShadow: 'rgba(14, 63, 126, 0.06) 0px 0px 0px 1px' }}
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
                  <ArrowRight
                    size={14}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Right column — 3 feature cards */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {featureCards.map((card, i) => {
              const Icon = card.icon
              return (
                <TiltCard
                  key={i}
                  className="flex-1"
                >
                  <motion.div
                    variants={itemVariants}
                    whileHover={{
                      borderColor: `${card.color}35`,
                      boxShadow: `0 0 30px ${card.color}12, rgba(14, 63, 126, 0.04) 0px 0px 0px 1px`,
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="h-full group p-5 rounded-3xl bg-surface-2 border border-border cursor-default relative overflow-hidden"
                    style={{
                      boxShadow:
                        'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.04) 0px 6px 6px -3px, rgba(14, 63, 126, 0.04) 0px 12px 12px -6px',
                    }}
                  >
                    {/* Top glow on hover */}
                    <motion.div
                      className="absolute inset-x-0 top-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${card.color}60, transparent)`,
                      }}
                    />

                    <div className="flex items-start justify-between mb-3">
                      <motion.div
                        className="w-9 h-9 rounded-xl flex items-center justify-center"
                        style={{ background: `${card.color}15`, border: `1px solid ${card.color}30` }}
                        whileHover={{ scale: 1.12, rotate: 8 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                      >
                        <Icon size={16} style={{ color: card.color }} />
                      </motion.div>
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
                  </motion.div>
                </TiltCard>
              )
            })}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
