'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone, ChevronDown } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Start' },
  {
    label: 'Leistungen',
    children: [
      { href: '/leistungen', label: 'Alle Leistungen' },
      { href: '/chiptuning', label: 'Chiptuning' },
      { href: '/eco-tuning', label: 'ECO-Tuning' },
      { href: '/dsg-optimierung', label: 'DSG-Optimierung' },
      { href: '/abgasanlagen', label: 'Abgasanlagen' },
      { href: '/leistungsmessungen', label: 'Leistungsmessungen' },
      { href: '/codierungen', label: 'Codierungen' },
      { href: '/lkw-agrar', label: 'LKW & Agrar' },
    ],
  },
  { href: '/bewertungen', label: 'Bewertungen' },
  { href: '/kontakt', label: 'Kontakt' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setDropdownOpen(false)
  }, [pathname])

  return (
    <>
      <header
        className="fixed z-50 transition-all duration-500"
        style={{
          top: scrolled ? '8px' : '16px',
          left: '16px',
          right: '16px',
        }}
      >
        <div
          className="glass rounded-3xl px-5 py-3 flex items-center justify-between"
          style={{
            boxShadow:
              'rgba(14, 63, 126, 0.08) 0px 0px 0px 1px, rgba(42, 51, 69, 0.06) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.06) 0px 3px 3px -1.5px, rgba(42, 51, 70, 0.06) 0px 6px 6px -3px, rgba(14, 63, 126, 0.06) 0px 12px 12px -6px',
          }}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <span className="font-display font-black text-white text-xs tracking-tight">AE</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-black text-text-primary text-sm tracking-tight">
                AE PERFORMANCE
              </span>
              <span className="font-mono text-[10px] text-muted tracking-widest uppercase">
                Koblenz
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label} className="relative">
                  <button
                    className="flex items-center gap-1 px-3 py-2 rounded-xl text-sm font-body font-medium text-muted hover:text-text-primary transition-colors duration-200 cursor-pointer"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    {link.label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {dropdownOpen && (
                    <div
                      className="absolute top-full left-0 mt-2 w-52 glass rounded-2xl py-2 overflow-hidden"
                      onMouseEnter={() => setDropdownOpen(true)}
                      onMouseLeave={() => setDropdownOpen(false)}
                      style={{
                        boxShadow:
                          'rgba(14, 63, 126, 0.1) 0px 0px 0px 1px, rgba(42, 51, 70, 0.08) 0px 6px 6px -3px, rgba(14, 63, 126, 0.08) 0px 24px 24px -12px',
                      }}
                    >
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={`block px-4 py-2 text-sm transition-colors duration-150 ${
                            pathname === child.href
                              ? 'text-accent font-medium'
                              : 'text-muted hover:text-text-primary hover:bg-white/5'
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href!}
                  className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors duration-200 ${
                    pathname === link.href
                      ? 'text-text-primary bg-white/8'
                      : 'text-muted hover:text-text-primary'
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <a
              href="tel:+4917684076807"
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-mono text-muted hover:text-text-primary transition-colors duration-200"
            >
              <Phone size={14} className="text-accent" />
              <span className="hidden md:inline">0176 840 768 07</span>
            </a>
            <Link
              href="/kontakt"
              className="hidden sm:block px-4 py-2 bg-accent rounded-xl text-sm font-body font-semibold text-white hover:bg-red-600 transition-colors duration-200 cursor-pointer"
            >
              Anfragen
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-xl text-muted hover:text-text-primary transition-colors cursor-pointer"
              aria-label="Navigation öffnen"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div
            className="glass rounded-3xl mt-2 p-4 lg:hidden"
            style={{
              boxShadow:
                'rgba(14, 63, 126, 0.08) 0px 0px 0px 1px, rgba(14, 63, 126, 0.06) 0px 24px 24px -12px',
            }}
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) =>
                link.children ? (
                  <div key={link.label}>
                    <div className="px-3 py-1.5 text-xs font-mono text-muted uppercase tracking-widest mt-2 mb-1">
                      {link.label}
                    </div>
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={`block px-3 py-2 rounded-xl text-sm transition-colors ${
                          pathname === child.href
                            ? 'text-accent bg-accent/10'
                            : 'text-muted hover:text-text-primary hover:bg-white/5'
                        }`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href!}
                    className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                      pathname === link.href
                        ? 'text-text-primary bg-white/8'
                        : 'text-muted hover:text-text-primary hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              )}
              <div className="border-t border-border/50 mt-3 pt-3">
                <a
                  href="tel:+4917684076807"
                  className="flex items-center gap-2 px-3 py-2 text-sm font-mono text-muted"
                >
                  <Phone size={14} className="text-accent" />
                  0176 840 768 07
                </a>
                <Link
                  href="/kontakt"
                  className="block mt-2 px-4 py-3 bg-accent rounded-2xl text-center text-sm font-semibold text-white"
                >
                  Jetzt Anfragen
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
