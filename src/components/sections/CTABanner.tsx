'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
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

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] },
  },
}

export default function CTABanner() {
  return (
    <section className="relative overflow-hidden py-24">
      {/* ── Live animated background ── */}
      <div className="absolute inset-0">
        {/* Base — deep red */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, #B0101A 0%, #D41418 40%, #C0121B 100%)' }}
        />

        {/* Aurora blob 1 */}
        <motion.div
          className="absolute animate-aurora-1"
          style={{
            width: '80%',
            height: '150%',
            top: '-25%',
            left: '-10%',
            background:
              'radial-gradient(ellipse, rgba(255,80,0,0.30) 0%, rgba(255,60,0,0.12) 40%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />

        {/* Aurora blob 2 */}
        <motion.div
          className="absolute animate-aurora-2"
          style={{
            width: '70%',
            height: '120%',
            bottom: '-20%',
            right: '-10%',
            background:
              'radial-gradient(ellipse, rgba(255,0,30,0.25) 0%, rgba(220,0,20,0.10) 40%, transparent 70%)',
            filter: 'blur(70px)',
          }}
        />

        {/* Aurora blob 3 — white highlight center */}
        <motion.div
          className="absolute animate-aurora-3"
          style={{
            width: '50%',
            height: '80%',
            top: '10%',
            left: '25%',
            background:
              'radial-gradient(ellipse, rgba(255,200,150,0.08) 0%, transparent 65%)',
            filter: 'blur(50px)',
          }}
        />

        {/* Diagonal stripe pattern */}
        <div
          className="absolute inset-0"
          style={{
            opacity: 0.05,
            backgroundImage:
              'repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,0.4) 20px, rgba(255,255,255,0.4) 21px)',
          }}
          aria-hidden="true"
        />

        {/* Speed streaks */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="animate-streak-1 absolute h-[1px] w-[40vw]"
            style={{ top: '20%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)' }}
          />
          <div
            className="animate-streak-2 absolute h-[1px] w-[30vw]"
            style={{ top: '50%', animationDelay: '1s', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.10), transparent)' }}
          />
          <div
            className="animate-streak-3 absolute h-[1px] w-[25vw]"
            style={{ top: '75%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)' }}
          />
        </div>

        {/* Noise texture */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
          aria-hidden="true"
        />
      </div>

      {/* Large decorative watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <motion.span
          className="font-display font-black whitespace-nowrap select-none"
          style={{
            fontSize: 'clamp(8rem, 20vw, 20rem)',
            letterSpacing: '-0.05em',
            color: 'rgba(255,255,255,0.05)',
          }}
          animate={{ x: [0, -10, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        >
          LEISTUNG
        </motion.span>
      </div>

      {/* ── Content ── */}
      <motion.div
        className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="text-center mb-12">
          <motion.h2
            variants={itemVariants}
            className="font-display font-black text-white leading-none mb-4"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', letterSpacing: '-0.03em' }}
          >
            BEREIT FÜR MEHR LEISTUNG?
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="font-body text-lg max-w-xl mx-auto leading-relaxed"
            style={{ color: 'rgba(255,255,255,0.85)' }}
          >
            Kostenlose Erstberatung — kein Risiko, keine versteckten Kosten.
          </motion.p>
        </div>

        {/* Value props */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12 max-w-3xl mx-auto"
        >
          {valueProps.map((prop, i) => {
            const Icon = prop.icon
            return (
              <motion.div
                key={i}
                className="flex items-start gap-3"
                whileHover={{ y: -2 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              >
                <motion.div
                  className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center shrink-0 mt-0.5"
                  whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.25)' }}
                >
                  <Icon size={15} className="text-white" />
                </motion.div>
                <div>
                  <p className="font-body font-semibold text-white text-sm">{prop.title}</p>
                  <p
                    className="font-body text-xs leading-relaxed mt-0.5"
                    style={{ color: 'rgba(255,255,255,0.7)' }}
                  >
                    {prop.text}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* CTA Button */}
        <motion.div variants={itemVariants} className="flex justify-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 18 }}
          >
            <Link
              href="/kontakt"
              className="group flex items-center gap-3 px-8 py-4 bg-white rounded-2xl font-body font-bold text-accent hover:bg-white/95 transition-colors duration-300 cursor-pointer"
              style={{ boxShadow: '0 8px 40px rgba(0,0,0,0.30), 0 2px 8px rgba(0,0,0,0.15)' }}
            >
              JETZT TERMIN ANFRAGEN
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowRight size={18} />
              </motion.span>
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
