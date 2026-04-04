import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface ServiceDetailHeroProps {
  eyebrow: string
  title: string
  subtitle: string
  price?: string
  badge?: string
  color?: string
}

export default function ServiceDetailHero({
  eyebrow,
  title,
  subtitle,
  price,
  badge,
  color = '#E8181E',
}: ServiceDetailHeroProps) {
  return (
    <section className="relative pt-36 pb-16 bg-bg overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at 10% 80%, ${color}08 0%, transparent 60%)`,
        }}
        aria-hidden="true"
      />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-4">
          <span className="font-mono text-xs text-accent uppercase tracking-widest">{eyebrow}</span>
          {badge && (
            <span
              className="font-mono text-[10px] uppercase tracking-widest px-2 py-1 rounded-lg self-start"
              style={{ background: `${color}15`, color, border: `1px solid ${color}25` }}
            >
              {badge}
            </span>
          )}
        </div>
        <h1
          className="font-display font-black text-text-primary leading-none mb-4"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', letterSpacing: '-0.03em' }}
        >
          {title}
        </h1>
        <p className="font-body text-muted text-lg max-w-xl leading-relaxed mb-6">{subtitle}</p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/kontakt"
            className="group inline-flex items-center gap-2 px-6 py-3.5 bg-accent rounded-2xl font-body font-semibold text-white hover:bg-red-600 transition-all duration-300 hover:scale-[1.02] cursor-pointer"
          >
            JETZT ANFRAGEN
            <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          {price && (
            <div className="inline-flex items-center px-5 py-3.5 rounded-2xl border border-border bg-surface-2">
              <span className="font-mono text-sm text-muted mr-2">ab</span>
              <span className="font-mono font-medium text-text-primary" style={{ color }}>
                {price.replace('ab ', '')}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
