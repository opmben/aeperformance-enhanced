'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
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

const EASE_OUT = [0.19, 1, 0.22, 1] as [number, number, number, number]

const mobileMenuVariants = {
  hidden: { opacity: 0, y: -8, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.25, ease: EASE_OUT },
  },
  exit: {
    opacity: 0,
    y: -8,
    scale: 0.98,
    transition: { duration: 0.18, ease: 'easeIn' as const },
  },
}

const dropdownVariants = {
  hidden: { opacity: 0, y: -6, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.2, ease: EASE_OUT },
  },
  exit: {
    opacity: 0,
    y: -6,
    scale: 0.97,
    transition: { duration: 0.15, ease: 'easeIn' as const },
  },
}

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
      <motion.header
        className="fixed z-50"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1], delay: 0.1 }}
        style={{
          top: scrolled ? '8px' : '16px',
          left: '16px',
          right: '16px',
          transition: 'top 0.4s cubic-bezier(0.19, 1, 0.22, 1)',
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
          <Link href="/" className="flex items-center">
            <img
              src="https://ae-performance.de/wp-content/uploads/2019/06/logo_ae_w@2x.png"
              alt="AE Performance"
              className="h-8 w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button className="flex items-center gap-1 px-3 py-2 rounded-xl text-sm font-body font-medium text-muted hover:text-text-primary transition-colors duration-200 cursor-pointer">
                    {link.label}
                    <motion.span
                      animate={{ rotate: dropdownOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      style={{ display: 'flex' }}
                    >
                      <ChevronDown size={14} />
                    </motion.span>
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        variants={dropdownVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="absolute top-full left-0 mt-2 w-52 glass rounded-2xl py-2 overflow-hidden"
                        style={{
                          boxShadow:
                            'rgba(14, 63, 126, 0.1) 0px 0px 0px 1px, rgba(42, 51, 70, 0.08) 0px 6px 6px -3px, rgba(14, 63, 126, 0.08) 0px 24px 24px -12px',
                        }}
                      >
                        {link.children.map((child, i) => (
                          <motion.div
                            key={child.href}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.04, duration: 0.2 }}
                          >
                            <Link
                              href={child.href}
                              className={`block px-4 py-2 text-sm transition-colors duration-150 ${
                                pathname === child.href
                                  ? 'text-accent font-medium'
                                  : 'text-muted hover:text-text-primary hover:bg-white/5'
                              }`}
                            >
                              {child.label}
                            </Link>
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href!}
                  className={`relative px-3 py-2 rounded-xl text-sm font-medium transition-colors duration-200 ${
                    pathname === link.href
                      ? 'text-text-primary'
                      : 'text-muted hover:text-text-primary'
                  }`}
                >
                  {pathname === link.href && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-xl bg-white/8"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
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

            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              <Link
                href="/kontakt"
                className="hidden sm:block px-4 py-2 bg-accent rounded-xl text-sm font-body font-semibold text-white hover:bg-red-600 transition-colors duration-200 cursor-pointer"
              >
                Anfragen
              </Link>
            </motion.div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-xl text-muted hover:text-text-primary transition-colors cursor-pointer"
              aria-label="Navigation öffnen"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    style={{ display: 'block' }}
                  >
                    <X size={20} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    style={{ display: 'block' }}
                  >
                    <Menu size={20} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="glass rounded-3xl mt-2 p-4 lg:hidden"
              style={{
                boxShadow:
                  'rgba(14, 63, 126, 0.08) 0px 0px 0px 1px, rgba(14, 63, 126, 0.06) 0px 24px 24px -12px',
              }}
            >
              <nav className="flex flex-col gap-1">
                {navLinks.map((link, groupIdx) =>
                  link.children ? (
                    <div key={link.label}>
                      <div className="px-3 py-1.5 text-xs font-mono text-muted uppercase tracking-widest mt-2 mb-1">
                        {link.label}
                      </div>
                      {link.children.map((child, i) => (
                        <motion.div
                          key={child.href}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: groupIdx * 0.05 + i * 0.04 }}
                        >
                          <Link
                            href={child.href}
                            className={`block px-3 py-2 rounded-xl text-sm transition-colors ${
                              pathname === child.href
                                ? 'text-accent bg-accent/10'
                                : 'text-muted hover:text-text-primary hover:bg-white/5'
                            }`}
                          >
                            {child.label}
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: groupIdx * 0.06 }}
                    >
                      <Link
                        href={link.href!}
                        className={`block px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                          pathname === link.href
                            ? 'text-text-primary bg-white/8'
                            : 'text-muted hover:text-text-primary hover:bg-white/5'
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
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
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="mt-2"
                  >
                    <Link
                      href="/kontakt"
                      className="block px-4 py-3 bg-accent rounded-2xl text-center text-sm font-semibold text-white animate-pulse-glow"
                    >
                      Jetzt Anfragen
                    </Link>
                  </motion.div>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  )
}
