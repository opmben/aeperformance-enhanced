'use client'

import { motion } from 'framer-motion'
import { Shield, Zap, Leaf, Wrench } from 'lucide-react'

const badges = [
  {
    icon: Shield,
    title: 'Tuning-Garantie',
    text: 'Motorgarantie in Kooperation mit VDAT & ATDS Schweiz',
    color: '#E8181E',
  },
  {
    icon: Zap,
    title: 'Bis zu +55% Leistung',
    text: 'Messbare Ergebnisse bei Turbomotoren — ohne Motoröffnung',
    color: '#FF6B00',
  },
  {
    icon: Leaf,
    title: 'ECO-Tuning',
    text: 'Bis zu 15% Kraftstoffersparnis bei gleichem Fahrverhalten',
    color: '#22C55E',
  },
  {
    icon: Wrench,
    title: '12+ Jahre Expertise',
    text: 'Hunderte optimierte Fahrzeuge — alle Marken, alle Motortypen',
    color: '#3B82F6',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] },
  },
}

export default function TrustBadges() {
  return (
    <section className="bg-surface relative overflow-hidden">
      {/* Red top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />

      <motion.div
        className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {badges.map((badge, i) => {
            const Icon = badge.icon
            return (
              <motion.div
                key={i}
                variants={cardVariants}
                whileHover={{
                  scale: 1.03,
                  borderColor: `${badge.color}40`,
                  transition: { type: 'spring', stiffness: 400, damping: 20 },
                }}
                className="group flex items-start gap-4 p-5 rounded-3xl bg-surface-2 border border-border cursor-default"
                style={{
                  boxShadow:
                    'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.04) 0px 6px 6px -3px, rgba(14, 63, 126, 0.04) 0px 12px 12px -6px',
                }}
              >
                <motion.div
                  className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0"
                  style={{
                    background: `${badge.color}15`,
                    border: `1px solid ${badge.color}30`,
                  }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                >
                  <Icon size={18} style={{ color: badge.color }} />
                </motion.div>
                <div>
                  <h3 className="font-body font-semibold text-text-primary text-sm mb-1">
                    {badge.title}
                  </h3>
                  <p className="font-body text-xs text-muted leading-relaxed">{badge.text}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}
