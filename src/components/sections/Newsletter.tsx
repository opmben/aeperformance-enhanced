'use client'

import { useState, useEffect, useRef } from 'react'
import { ArrowRight, Check } from 'lucide-react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('visible')
            observer.disconnect()
          }
        })
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setStatus('loading')
    // Placeholder — wire to API
    await new Promise((r) => setTimeout(r, 1000))
    setStatus('success')
  }

  return (
    <section className="py-24 bg-surface relative overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          opacity: 0.03,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div ref={ref} className="reveal px-5 sm:px-8 lg:px-10">
      <div className="max-w-2xl mx-auto w-full text-center">
        <span className="font-mono text-xs text-accent uppercase tracking-widest mb-3 block">
          Newsletter
        </span>
        <h2
          className="font-display font-black text-text-primary mb-4 leading-none"
          style={{
            fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
            letterSpacing: '-0.03em',
          }}
        >
          TUNING-NEWS &amp; ANGEBOTE
        </h2>
        <p className="font-body text-muted mb-8 leading-relaxed max-w-md mx-auto">
          Erhalte exklusive Angebote, neue Fahrzeug-Projekte und Tipps direkt in dein Postfach.
          Kein Spam — nur echte Performance-News.
        </p>

        {status === 'success' ? (
          <div className="flex items-center justify-center gap-3 py-4">
            <div className="w-8 h-8 rounded-xl bg-green-500/20 border border-green-500/30 flex items-center justify-center">
              <Check size={16} className="text-green-400" />
            </div>
            <p className="font-body font-medium text-text-primary">
              Du bist dabei! Danke für deine Anmeldung.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Deine E-Mail-Adresse"
              required
              className="flex-1 px-4 py-3.5 rounded-2xl bg-surface-2 border border-border text-text-primary placeholder:text-muted text-sm font-body focus:outline-none focus:border-accent/50 transition-colors"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="group flex items-center justify-center gap-2 px-6 py-3.5 bg-accent rounded-2xl text-sm font-semibold text-white hover:bg-red-600 transition-all duration-300 disabled:opacity-60 cursor-pointer shrink-0"
            >
              {status === 'loading' ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  ANMELDEN
                  <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>
        )}

        <p className="font-mono text-[10px] text-muted/50 mt-4">
          Mit der Anmeldung stimmst du unserer{' '}
          <a href="/datenschutz" className="underline hover:text-muted transition-colors">
            Datenschutzerklärung
          </a>{' '}
          zu. Du kannst dich jederzeit abmelden.
        </p>
      </div>
      </div>
    </section>
  )
}
