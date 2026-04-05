'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { services, categoryColors, categoryLabels } from '@/data/services'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.65, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] },
  },
}

export default function ServicesGrid() {
  return (
    <section className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <motion.div
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] }}
        >
          <div>
            <span className="font-mono text-xs text-accent uppercase tracking-widest mb-3 block">
              12 Leistungen
            </span>
            <h2
              className="font-display font-black text-text-primary leading-none"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', letterSpacing: '-0.03em' }}
            >
              ALLES AUS EINER HAND.
            </h2>
          </div>
          <motion.div whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 400, damping: 20 }}>
            <Link
              href="/leistungen"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-text-primary transition-colors shrink-0 cursor-pointer"
            >
              Alle Leistungen
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
        >
          {services.map((service, i) => {
            const color = categoryColors[service.category]
            const label = categoryLabels[service.category]
            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                whileHover={{
                  y: -4,
                  borderColor: `${color}35`,
                  boxShadow: `0 8px 40px ${color}10, 0 0 0 1px ${color}20`,
                  transition: { type: 'spring', stiffness: 400, damping: 20 },
                }}
                className="group relative flex flex-col p-5 rounded-3xl bg-surface-2 border border-border cursor-pointer"
                style={{
                  boxShadow:
                    'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.04) 0px 3px 3px -1.5px, rgba(42, 51, 70, 0.04) 0px 6px 6px -3px, rgba(14, 63, 126, 0.04) 0px 12px 12px -6px, rgba(14, 63, 126, 0.04) 0px 24px 24px -12px',
                }}
              >
                {/* Top-edge glow on hover */}
                <div
                  className="absolute inset-x-0 top-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-t-3xl"
                  style={{
                    background: `linear-gradient(90deg, transparent 0%, ${color}70 50%, transparent 100%)`,
                  }}
                />

                {/* Radial glow overlay */}
                <div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(ellipse at 50% 0%, ${color}08 0%, transparent 70%)`,
                  }}
                />

                {/* Category + badge */}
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

                <div className="flex items-center justify-between pt-3 border-t border-border/50 mt-auto">
                  <span
                    className="font-mono font-medium text-sm"
                    style={{ color: service.price === 'Auf Anfrage' ? '#8A8A8A' : color }}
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
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
