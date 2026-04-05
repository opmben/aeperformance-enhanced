'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import Link from 'next/link'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  animate,
  useInView,
} from 'framer-motion'
import { ArrowRight, MapPin } from 'lucide-react'

/* ── Animated counter ── */
function AnimatedStat({
  value,
  suffix,
  label,
}: {
  value: number
  suffix: string
  label: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const controls = animate(0, value, {
      duration: 2.2,
      ease: 'easeOut',
      onUpdate: (v) => setCount(Math.floor(v)),
    })
    return controls.stop
  }, [isInView, value])

  return (
    <div ref={ref} className="flex flex-col">
      <span
        className="font-display font-black text-text-primary"
        style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', letterSpacing: '-0.03em' }}
      >
        {count}
        {suffix}
      </span>
      <span className="font-mono text-xs text-muted uppercase tracking-widest">{label}</span>
    </div>
  )
}

const stats = [
  { value: 12, suffix: '+', label: 'Jahre Erfahrung' },
  { value: 90, suffix: '+', label: 'Bewertungen' },
  { value: 100, suffix: '%', label: 'Marken' },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.13, delayChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] },
  },
}

export default function Hero() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springX = useSpring(mouseX, { stiffness: 25, damping: 35 })
  const springY = useSpring(mouseY, { stiffness: 25, damping: 35 })

  const blob1X = useTransform(springX, [-1, 1], [-40, 40])
  const blob1Y = useTransform(springY, [-1, 1], [-25, 25])
  const blob2X = useTransform(springX, [-1, 1], [30, -30])
  const blob2Y = useTransform(springY, [-1, 1], [20, -20])
  const blob3X = useTransform(springX, [-1, 1], [-15, 15])
  const blob3Y = useTransform(springY, [-1, 1], [-10, 10])

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const rect = e.currentTarget.getBoundingClientRect()
      mouseX.set(((e.clientX - rect.left) / rect.width) * 2 - 1)
      mouseY.set(((e.clientY - rect.top) / rect.height) * 2 - 1)
    },
    [mouseX, mouseY]
  )

  return (
    <section
      className="relative w-full min-h-[calc(100svh-88px)] pt-[120px] overflow-hidden"
      style={{ background: '#060606' }}
      onMouseMove={handleMouseMove}
    >
      {/* ══════════════════════════════════════
          LIVE ANIMATED BACKGROUND
      ══════════════════════════════════════ */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        {/* Blob 1 — Large red aurora, bottom-left */}
        <motion.div
          className="absolute"
          style={{
            width: '90vw',
            height: '90vh',
            bottom: '-30%',
            left: '-20%',
            x: blob1X,
            y: blob1Y,
          }}
        >
          <div
            className="w-full h-full animate-aurora-1"
            style={{
              background:
                'radial-gradient(ellipse, rgba(232,24,30,0.20) 0%, rgba(232,24,30,0.07) 40%, transparent 70%)',
              filter: 'blur(50px)',
            }}
          />
        </motion.div>

        {/* Blob 2 — Orange accent, top-right */}
        <motion.div
          className="absolute"
          style={{
            width: '65vw',
            height: '65vh',
            top: '-15%',
            right: '-15%',
            x: blob2X,
            y: blob2Y,
          }}
        >
          <div
            className="w-full h-full animate-aurora-2"
            style={{
              background:
                'radial-gradient(ellipse, rgba(255,107,0,0.10) 0%, rgba(255,80,0,0.04) 40%, transparent 70%)',
              filter: 'blur(60px)',
            }}
          />
        </motion.div>

        {/* Blob 3 — Deep crimson, center */}
        <motion.div
          className="absolute"
          style={{
            width: '55vw',
            height: '55vh',
            top: '20%',
            left: '25%',
            x: blob3X,
            y: blob3Y,
          }}
        >
          <div
            className="w-full h-full animate-aurora-3"
            style={{
              background:
                'radial-gradient(ellipse, rgba(160,8,12,0.08) 0%, transparent 65%)',
              filter: 'blur(70px)',
            }}
          />
        </motion.div>

        {/* Speed streaks — automotive feel */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="animate-streak-1 absolute h-[1px] w-[30vw]"
            style={{ top: '28%', background: 'linear-gradient(90deg, transparent, rgba(232,24,30,0.25), transparent)' }}
          />
          <div
            className="animate-streak-2 absolute h-[1px] w-[20vw]"
            style={{ top: '45%', background: 'linear-gradient(90deg, transparent, rgba(255,107,0,0.18), transparent)' }}
          />
          <div
            className="animate-streak-3 absolute h-px w-[25vw]"
            style={{ top: '62%', background: 'linear-gradient(90deg, transparent, rgba(232,24,30,0.12), transparent)' }}
          />
          <div
            className="animate-streak-1 absolute h-px w-[15vw]"
            style={{ top: '15%', animationDelay: '1.2s', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)' }}
          />
        </div>

        {/* Scan line */}
        <div className="animate-scan-line" aria-hidden="true" />

        {/* Abstract engine / circuit SVG overlay */}
        <svg
          className="absolute inset-0 w-full h-full"
          style={{ opacity: 0.028 }}
          viewBox="0 0 1440 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {Array.from({ length: 22 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 70} y1="0" x2={i * 70} y2="900" stroke="white" strokeWidth="0.4" />
          ))}
          {Array.from({ length: 15 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 64} x2="1440" y2={i * 64} stroke="white" strokeWidth="0.4" />
          ))}
          {/* Engine block */}
          <rect x="700" y="180" width="500" height="340" rx="20" stroke="white" strokeWidth="1" fill="none" />
          <rect x="745" y="225" width="165" height="108" rx="8" stroke="white" strokeWidth="0.8" fill="none" />
          <rect x="930" y="225" width="165" height="108" rx="8" stroke="white" strokeWidth="0.8" fill="none" />
          <rect x="745" y="355" width="165" height="108" rx="8" stroke="white" strokeWidth="0.8" fill="none" />
          <rect x="930" y="355" width="165" height="108" rx="8" stroke="white" strokeWidth="0.8" fill="none" />
          <circle cx="827" cy="279" r="32" stroke="white" strokeWidth="0.8" fill="none" />
          <circle cx="1012" cy="279" r="32" stroke="white" strokeWidth="0.8" fill="none" />
          <circle cx="827" cy="409" r="32" stroke="white" strokeWidth="0.8" fill="none" />
          <circle cx="1012" cy="409" r="32" stroke="white" strokeWidth="0.8" fill="none" />
          <line x1="827" y1="180" x2="827" y2="130" stroke="white" strokeWidth="0.8" />
          <line x1="1012" y1="180" x2="1012" y2="130" stroke="white" strokeWidth="0.8" />
          <line x1="700" y1="350" x2="620" y2="350" stroke="white" strokeWidth="0.8" />
          <line x1="1200" y1="350" x2="1280" y2="350" stroke="white" strokeWidth="0.8" />
          {/* Turbo */}
          <circle cx="950" cy="590" r="82" stroke="white" strokeWidth="1" fill="none" />
          <circle cx="950" cy="590" r="52" stroke="white" strokeWidth="0.5" fill="none" />
          <circle cx="950" cy="590" r="22" stroke="white" strokeWidth="0.8" fill="none" />
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i * Math.PI * 2) / 8
            return (
              <line
                key={`b${i}`}
                x1={950 + Math.cos(angle) * 24}
                y1={590 + Math.sin(angle) * 24}
                x2={950 + Math.cos(angle) * 50}
                y2={590 + Math.sin(angle) * 50}
                stroke="white"
                strokeWidth="0.8"
              />
            )
          })}
        </svg>

        {/* Noise grain overlay */}
        <div
          className="absolute inset-0 opacity-[0.022]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Bottom fade to bg */}
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[#060606] to-transparent" />
        {/* Top fade */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#060606] to-transparent" />
      </div>

      {/* ══════════════════════════════════════
          CONTENT
      ══════════════════════════════════════ */}
      <motion.div
        className="relative min-h-full flex flex-col justify-end pb-12 sm:pb-16 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Eyebrow label */}
        <motion.div variants={itemVariants} className="mb-4">
          <span className="inline-flex items-center gap-2 font-mono text-xs text-muted uppercase tracking-widest">
            <motion.span
              className="inline-block w-4 h-px bg-accent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.6, duration: 0.6, ease: 'easeOut' }}
              style={{ transformOrigin: 'left' }}
            />
            Chiptuning &amp; Fahrzeugoptimierung · Koblenz
          </span>
        </motion.div>

        {/* Main row — headline left, CTA right */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 lg:gap-16">
          {/* Headline block */}
          <div className="flex-1 max-w-3xl">
            <motion.h1
              variants={itemVariants}
              className="font-display font-black text-text-primary leading-[0.92] tracking-tight mb-5"
              style={{
                fontSize: 'clamp(3.2rem, 8.5vw, 8rem)',
                letterSpacing: '-0.03em',
              }}
            >
              MEHR LEISTUNG.
              <br />
              <span className="text-gradient-animated">WENIGER VERBRAUCH.</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="font-body text-muted leading-relaxed max-w-xl"
              style={{ fontSize: 'clamp(0.95rem, 1.4vw, 1.15rem)' }}
            >
              Professionelles Chiptuning &amp; Kennfeldoptimierung in Koblenz —
              <br className="hidden sm:block" />
              über 12 Jahre Erfahrung, 90+ Bewertungen, Tuning-Garantie inklusive.
            </motion.p>

            <motion.div variants={itemVariants} className="flex items-center gap-1.5 mt-4">
              <MapPin size={12} className="text-accent" />
              <span className="font-mono text-xs text-muted/70">
                Im Sinderfeld 11 · 56072 Koblenz · 0176 840 768 07
              </span>
            </motion.div>
          </div>

          {/* CTA block */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3"
          >
            <motion.div
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >
              <Link
                href="/kontakt"
                className="group flex items-center gap-2 px-6 py-3.5 bg-accent rounded-2xl font-body font-semibold text-white transition-colors duration-300 hover:bg-red-600 cursor-pointer animate-pulse-glow"
              >
                JETZT ANFRAGEN
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >
              <Link
                href="/leistungen"
                className="flex items-center gap-2 px-6 py-3.5 rounded-2xl border border-border font-body font-medium text-sm text-muted hover:text-text-primary hover:border-muted/50 transition-all duration-300 cursor-pointer"
              >
                LEISTUNGEN ENTDECKEN
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Stat bar with animated counters */}
        <motion.div
          variants={itemVariants}
          className="mt-12 pt-6 border-t border-border/40 flex flex-row gap-8 sm:gap-12"
        >
          {stats.map((stat, i) => (
            <AnimatedStat key={i} value={stat.value} suffix={stat.suffix} label={stat.label} />
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 right-6 lg:right-8 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.35 }}
        transition={{ delay: 1.8, duration: 1 }}
      >
        <motion.div
          className="w-px bg-gradient-to-b from-transparent to-muted"
          initial={{ height: 0 }}
          animate={{ height: 48 }}
          transition={{ delay: 2, duration: 0.8, ease: 'easeOut' }}
        />
        <span className="font-mono text-[9px] text-muted uppercase tracking-widest rotate-90 origin-center translate-y-4">
          Scroll
        </span>
      </motion.div>
    </section>
  )
}
