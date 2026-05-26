'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: "Veranda's", href: '/verandas' },
  { label: "Pergola's", href: '/pergolas' },
  { label: 'Lamellendaken', href: '/lamellendaken' },
  { label: 'Meer Producten', href: '#meer', hasDropdown: true },
  { label: 'Configurator', href: '/configurator' },
  { label: 'Over Ons', href: '/over-ah-system' },
  { label: 'Contact', href: '/contact' },
]

const dropdownLinks = [
  { label: 'Tuinkamer', href: '/tuinkamer' },
  { label: 'Binnendeuren', href: '/binnendeuren' },
  { label: 'Aluminium Kozijnen', href: '/aluminium-kozijnen' },
  { label: 'Glazen Schuifwanden', href: '/glazen-schuifwanden' },
  { label: 'Carport', href: '/carport' },
]

const mobileLinks = [
  { label: 'Home', href: '/' },
  { label: "Veranda's", href: '/verandas' },
  { label: "Pergola's", href: '/pergolas' },
  { label: 'Tuinkamer', href: '/tuinkamer' },
  { label: 'Lamellendaken', href: '/lamellendaken' },
  { label: 'Zonwering', href: '/zonwering' },
  { label: 'Binnendeuren', href: '/binnendeuren' },
  { label: 'Aluminium Kozijnen', href: '/aluminium-kozijnen' },
  { label: 'Glazen Schuifwanden', href: '/glazen-schuifwanden' },
  { label: 'Carport', href: '/carport' },
  { label: 'Over Ons', href: '/over-ah-system' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setDropdownOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-dark/95 backdrop-blur-md shadow-lg' : 'bg-dark'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="font-bold text-2xl text-white tracking-tight">
            AH<span className="text-gold">/</span>Systems
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button className="text-white/80 hover:text-white text-sm font-medium transition-colors relative group flex items-center gap-1">
                    {link.label}
                    <svg className="w-3 h-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
                  </button>
                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-2 w-52 bg-dark border border-gold/20 shadow-2xl"
                      >
                        {dropdownLinks.map((dl) => (
                          <Link
                            key={dl.href}
                            href={dl.href}
                            className="block px-5 py-3 text-white/80 hover:text-white hover:bg-white/5 text-sm transition-colors border-b border-white/5 last:border-0"
                          >
                            {dl.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-white/80 hover:text-white text-sm font-medium transition-colors relative group"
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300 ${
                      pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              )
            )}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="hidden lg:inline-flex items-center px-5 py-2.5 border border-gold text-gold text-sm font-semibold hover:bg-gold hover:text-dark transition-all duration-300"
            >
              Offerte Aanvragen
            </Link>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden flex flex-col gap-1.5 p-1"
              aria-label="Menu"
            >
              <motion.span
                animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 8 : 0 }}
                className="block w-6 h-0.5 bg-white origin-center transition-all"
              />
              <motion.span
                animate={{ opacity: menuOpen ? 0 : 1 }}
                className="block w-6 h-0.5 bg-white"
              />
              <motion.span
                animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -8 : 0 }}
                className="block w-6 h-0.5 bg-white origin-center transition-all"
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-dark flex flex-col justify-center px-8"
          >
            <nav className="flex flex-col gap-1">
              {mobileLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.04, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block text-3xl font-bold py-2 transition-colors ${
                      pathname === link.href ? 'text-gold' : 'text-white hover:text-gold'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-10 pt-8 border-t border-white/10"
            >
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center px-8 py-4 bg-gold text-dark font-bold text-lg"
              >
                Offerte Aanvragen
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
