'use client'

import { useState } from 'react'
import Link from 'next/link'
import { MapPin, Phone, Mail, Clock, ArrowRight, Check } from 'lucide-react'
import { services } from '@/data/services'

const contactInfo = [
  {
    icon: MapPin,
    label: 'Adresse',
    value: 'Im Sinderfeld 11, 56072 Koblenz',
    href: 'https://maps.app.goo.gl/fvRQa7KPJofkpjpi8',
  },
  { icon: Phone, label: 'Telefon', value: '0176 840 768 07', href: 'tel:+4917684076807' },
  { icon: Mail, label: 'E-Mail', value: 'info@ae-performance.de', href: 'mailto:info@ae-performance.de' },
  { icon: Clock, label: 'Öffnungszeiten', value: 'Mo–Sa, 10:00–15:00 Uhr', href: null },
]

export default function ContactForm() {
  const [form, setForm] = useState({
    vorname: '',
    nachname: '',
    email: '',
    telefon: '',
    fahrzeug: '',
    service: '',
    nachricht: '',
    dsgvo: false,
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.dsgvo) {
      setErrorMsg('Bitte stimme der Datenschutzerklärung zu.')
      return
    }
    setStatus('loading')
    setErrorMsg('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
      } else {
        setStatus('error')
        setErrorMsg('Etwas ist schiefgelaufen. Bitte versuche es erneut.')
      }
    } catch {
      setStatus('error')
      setErrorMsg('Verbindungsfehler. Bitte versuche es erneut.')
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
      {/* Contact Form */}
      <div className="lg:col-span-3">
        {status === 'success' ? (
          <div
            className="p-8 rounded-3xl bg-surface-2 border border-green-500/30 text-center"
            style={{ boxShadow: 'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(14, 63, 126, 0.04) 0px 24px 24px -12px' }}
          >
            <div className="w-14 h-14 rounded-2xl bg-green-500/20 border border-green-500/30 flex items-center justify-center mx-auto mb-4">
              <Check size={24} className="text-green-400" />
            </div>
            <h2 className="font-display font-black text-2xl text-text-primary mb-2" style={{ letterSpacing: '-0.03em' }}>
              ANFRAGE ERHALTEN!
            </h2>
            <p className="font-body text-muted">
              Wir melden uns so schnell wie möglich bei dir — in der Regel innerhalb von 24 Stunden.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="p-6 sm:p-8 rounded-3xl bg-surface-2 border border-border"
            style={{ boxShadow: 'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 6px 6px -3px, rgba(14, 63, 126, 0.04) 0px 24px 24px -12px' }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="vorname" className="block font-mono text-xs text-muted uppercase tracking-widest mb-2">Vorname *</label>
                <input id="vorname" name="vorname" type="text" required value={form.vorname} onChange={handleChange}
                  className="w-full px-4 py-3 rounded-2xl bg-surface border border-border text-text-primary placeholder:text-muted/50 text-sm focus:outline-none focus:border-accent/50 transition-colors"
                  placeholder="Max" />
              </div>
              <div>
                <label htmlFor="nachname" className="block font-mono text-xs text-muted uppercase tracking-widest mb-2">Nachname *</label>
                <input id="nachname" name="nachname" type="text" required value={form.nachname} onChange={handleChange}
                  className="w-full px-4 py-3 rounded-2xl bg-surface border border-border text-text-primary placeholder:text-muted/50 text-sm focus:outline-none focus:border-accent/50 transition-colors"
                  placeholder="Mustermann" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="email" className="block font-mono text-xs text-muted uppercase tracking-widest mb-2">E-Mail *</label>
                <input id="email" name="email" type="email" required value={form.email} onChange={handleChange}
                  className="w-full px-4 py-3 rounded-2xl bg-surface border border-border text-text-primary placeholder:text-muted/50 text-sm focus:outline-none focus:border-accent/50 transition-colors"
                  placeholder="max@beispiel.de" />
              </div>
              <div>
                <label htmlFor="telefon" className="block font-mono text-xs text-muted uppercase tracking-widest mb-2">Telefon</label>
                <input id="telefon" name="telefon" type="tel" value={form.telefon} onChange={handleChange}
                  className="w-full px-4 py-3 rounded-2xl bg-surface border border-border text-text-primary placeholder:text-muted/50 text-sm focus:outline-none focus:border-accent/50 transition-colors"
                  placeholder="0176 ..." />
              </div>
            </div>
            <div className="mb-4">
              <label htmlFor="fahrzeug" className="block font-mono text-xs text-muted uppercase tracking-widest mb-2">Fahrzeug (Marke, Modell, Baujahr, Motor)</label>
              <input id="fahrzeug" name="fahrzeug" type="text" value={form.fahrzeug} onChange={handleChange}
                className="w-full px-4 py-3 rounded-2xl bg-surface border border-border text-text-primary placeholder:text-muted/50 text-sm focus:outline-none focus:border-accent/50 transition-colors"
                placeholder="z.B. VW Golf 7, 2016, 2.0 TDI 150PS" />
            </div>
            <div className="mb-4">
              <label htmlFor="service" className="block font-mono text-xs text-muted uppercase tracking-widest mb-2">Gewünschte Leistung</label>
              <select id="service" name="service" value={form.service} onChange={handleChange}
                className="w-full px-4 py-3 rounded-2xl bg-surface border border-border text-text-primary text-sm focus:outline-none focus:border-accent/50 transition-colors cursor-pointer">
                <option value="">Bitte auswählen...</option>
                {services.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
              </select>
            </div>
            <div className="mb-6">
              <label htmlFor="nachricht" className="block font-mono text-xs text-muted uppercase tracking-widest mb-2">Nachricht / Beschreibung</label>
              <textarea id="nachricht" name="nachricht" value={form.nachricht} onChange={handleChange} rows={4}
                className="w-full px-4 py-3 rounded-2xl bg-surface border border-border text-text-primary placeholder:text-muted/50 text-sm focus:outline-none focus:border-accent/50 transition-colors resize-none"
                placeholder="Beschreibe dein Fahrzeug und deine Wünsche..." />
            </div>
            <div className="mb-6">
              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative mt-0.5">
                  <input type="checkbox" name="dsgvo" checked={form.dsgvo} onChange={handleChange} required className="sr-only" />
                  <div className={`w-5 h-5 rounded-lg border transition-all duration-200 flex items-center justify-center ${form.dsgvo ? 'bg-accent border-accent' : 'bg-surface border-border group-hover:border-muted/50'}`}>
                    {form.dsgvo && <Check size={11} className="text-white" />}
                  </div>
                </div>
                <span className="font-body text-xs text-muted leading-relaxed">
                  Ich habe die{' '}
                  <Link href="/datenschutz" className="text-accent hover:underline">Datenschutzerklärung</Link>{' '}
                  gelesen und stimme der Verarbeitung meiner Daten zur Bearbeitung meiner Anfrage zu. *
                </span>
              </label>
            </div>
            {errorMsg && <p className="text-xs text-accent mb-4 font-mono">{errorMsg}</p>}
            <button type="submit" disabled={status === 'loading'}
              className="group w-full flex items-center justify-center gap-2 px-6 py-4 bg-accent rounded-2xl font-body font-semibold text-white hover:bg-red-600 transition-all duration-300 disabled:opacity-60 cursor-pointer">
              {status === 'loading' ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  ANFRAGE ABSENDEN
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>
        )}
      </div>

      {/* Contact info */}
      <div className="lg:col-span-2 space-y-4">
        <div
          className="p-6 rounded-3xl bg-surface-2 border border-border"
          style={{ boxShadow: 'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(14, 63, 126, 0.04) 0px 24px 24px -12px' }}
        >
          <h3 className="font-mono text-xs text-muted uppercase tracking-widest mb-5">Kontaktdaten</h3>
          <div className="space-y-4">
            {contactInfo.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                    <Icon size={14} className="text-accent" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] text-muted uppercase tracking-widest mb-0.5">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="font-body text-sm text-text-primary hover:text-accent transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <p className="font-body text-sm text-text-primary">{item.value}</p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="rounded-3xl overflow-hidden border border-border bg-surface-2 aspect-video flex items-center justify-center"
          style={{ boxShadow: 'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px' }}>
          <a href="https://maps.app.goo.gl/fvRQa7KPJofkpjpi8" target="_blank" rel="noopener noreferrer"
            className="group flex flex-col items-center gap-3 p-8 text-center cursor-pointer">
            <MapPin size={28} className="text-accent" />
            <div>
              <p className="font-body font-semibold text-text-primary text-sm mb-1">Im Sinderfeld 11</p>
              <p className="font-mono text-xs text-muted">56072 Koblenz</p>
            </div>
            <span className="flex items-center gap-1.5 mt-2 text-xs font-semibold text-accent">
              In Google Maps öffnen
              <ArrowRight size={12} />
            </span>
          </a>
        </div>
      </div>
    </div>
  )
}
