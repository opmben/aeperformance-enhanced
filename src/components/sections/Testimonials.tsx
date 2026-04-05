'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Star, ArrowRight } from 'lucide-react'
import { testimonials } from '@/data/testimonials'

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.06, type: 'spring', stiffness: 400, damping: 15 }}
        >
          <Star
            size={12}
            className={i < rating ? 'text-accent-2 fill-accent-2' : 'text-border'}
          />
        </motion.span>
      ))}
    </div>
  )
}

function TestimonialCard({ t }: { t: (typeof testimonials)[0] }) {
  return (
    <motion.div
      whileHover={{
        scale: 1.02,
        borderColor: 'rgba(232,24,30,0.25)',
        y: -3,
        transition: { type: 'spring', stiffness: 400, damping: 20 },
      }}
      className="group shrink-0 w-[320px] sm:w-[360px] p-5 rounded-3xl bg-surface-2 border border-border cursor-default relative overflow-hidden"
      style={{
        boxShadow:
          'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.04) 0px 6px 6px -3px, rgba(14, 63, 126, 0.04) 0px 12px 12px -6px',
      }}
    >
      {/* Red left accent */}
      <div className="absolute left-0 top-4 bottom-4 w-[3px] bg-gradient-to-b from-accent/80 via-accent to-accent/30 rounded-r-full" />

      {/* Top glow on hover */}
      <div className="absolute inset-x-0 top-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-t-3xl bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

      <div className="pl-4">
        <StarRating rating={t.rating} />
        <blockquote className="font-body text-sm text-text-primary leading-relaxed mt-3 mb-4 line-clamp-3">
          &ldquo;{t.quote}&rdquo;
        </blockquote>
        <div className="flex items-center gap-3 pt-3 border-t border-border/40">
          <div className="w-8 h-8 rounded-xl bg-accent/15 border border-accent/25 flex items-center justify-center shrink-0">
            <span className="font-mono text-[10px] font-medium text-accent">{t.initials}</span>
          </div>
          <div>
            <p className="font-body font-semibold text-text-primary text-xs">{t.name}</p>
            <p className="font-mono text-[10px] text-muted">
              {t.city} · {t.service}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Testimonials() {
  const row1Ref = useRef<HTMLDivElement>(null)
  const row2Ref = useRef<HTMLDivElement>(null)

  const handleMouseEnter = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) ref.current.style.animationPlayState = 'paused'
  }
  const handleMouseLeave = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) ref.current.style.animationPlayState = 'running'
  }

  const row1 = testimonials.slice(0, 5)
  const row2 = [...testimonials].reverse().slice(0, 5)

  return (
    <section className="py-24 bg-bg overflow-hidden">
      {/* Header */}
      <motion.div
        className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 mb-12"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] }}
      >
        <span className="font-mono text-xs text-accent uppercase tracking-widest mb-3 block">
          Was Kunden sagen
        </span>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <h2
            className="font-display font-black text-text-primary leading-none"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', letterSpacing: '-0.03em' }}
          >
            90+ ECHTE BEWERTUNGEN.
          </h2>
          <motion.div whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 400, damping: 20 }}>
            <Link
              href="/bewertungen"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-text-primary transition-colors shrink-0 cursor-pointer"
            >
              Alle Bewertungen
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Row 1 — scroll left */}
      <div
        className="relative mb-4"
        onMouseEnter={() => handleMouseEnter(row1Ref)}
        onMouseLeave={() => handleMouseLeave(row1Ref)}
      >
        <div
          ref={row1Ref}
          className="flex gap-4 animate-scroll-left"
          style={{ width: 'max-content' }}
        >
          {[...row1, ...row1].map((t, i) => (
            <TestimonialCard key={`r1-${i}`} t={t} />
          ))}
        </div>
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-bg to-transparent pointer-events-none z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-bg to-transparent pointer-events-none z-10" />
      </div>

      {/* Row 2 — scroll right */}
      <div
        className="relative"
        onMouseEnter={() => handleMouseEnter(row2Ref)}
        onMouseLeave={() => handleMouseLeave(row2Ref)}
      >
        <div
          ref={row2Ref}
          className="flex gap-4 animate-scroll-right"
          style={{ width: 'max-content' }}
        >
          {[...row2, ...row2].map((t, i) => (
            <TestimonialCard key={`r2-${i}`} t={t} />
          ))}
        </div>
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-bg to-transparent pointer-events-none z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-bg to-transparent pointer-events-none z-10" />
      </div>

      {/* Google CTA */}
      <motion.div
        className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 mt-10 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
      >
        <motion.a
          href="https://maps.app.goo.gl/fvRQa7KPJofkpjpi8"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-text-primary transition-colors cursor-pointer"
          whileHover={{ x: 4 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        >
          Alle Bewertungen auf Google lesen
          <ArrowRight
            size={14}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </motion.a>
      </motion.div>
    </section>
  )
}
