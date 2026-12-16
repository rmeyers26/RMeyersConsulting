'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import GlowButton from '@/components/ui/GlowButton'
import { site } from '@/data/site'

// Real pages, not home-page anchors: visitors can find About/Services/Process
// from anywhere, and the current page can be highlighted.
const navLinks = [
  { href: '/services', label: 'Services' },
  { href: '/process', label: 'Process' },
  { href: '/about', label: 'About' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on route change
  useEffect(() => { setMenuOpen(false) }, [pathname])

  // Let keyboard users close the mobile menu with Escape
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-canvas/95 backdrop-blur-md border-b border-border py-3'
            : 'bg-transparent py-5'
        )}
      >
        <div className="section-container flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1 group">
            <span className="text-ink font-sans font-semibold text-lg tracking-tight group-hover:text-ink transition-colors">
              RMeyers
            </span>
            <span className="font-sans text-ink-2 text-sm ml-1">
              Consulting
            </span>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main" className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  // aria-current tells screen readers which page you're on (the underline only tells sighted users)
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative px-3 py-2 text-sm font-sans transition-colors',
                    active ? 'text-amber' : 'text-ink-2 hover:text-ink'
                  )}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-3 right-3 h-px bg-amber"
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <GlowButton href="/contact" variant="outline" size="sm">
              {site.ctaLabel}
            </GlowButton>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden text-ink-2 hover:text-ink p-2 -mr-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <div className="space-y-1.5" aria-hidden="true">
              <motion.span
                animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 8 : 0 }}
                className="block w-5 h-0.5 bg-current"
              />
              <motion.span
                animate={{ opacity: menuOpen ? 0 : 1 }}
                className="block w-5 h-0.5 bg-current"
              />
              <motion.span
                animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -8 : 0 }}
                className="block w-5 h-0.5 bg-current"
              />
            </div>
          </button>
        </div>
      </header>

      {/* Mobile menu drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 md:hidden bg-canvas pt-20 px-6 flex flex-col"
          >
            <nav aria-label="Main" className="flex flex-col gap-1 mt-4">
              {[{ href: '/', label: 'Home' }, ...navLinks].map((link) => {
                const active = link.href === '/' ? pathname === '/' : isActive(link.href)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'px-4 py-3.5 font-sans text-base sm:text-lg border-b border-border',
                      active ? 'text-amber' : 'text-ink-2 hover:text-ink'
                    )}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </nav>
            <div className="mt-8">
              <GlowButton href="/contact" variant="primary" size="lg" className="w-full justify-center">
                {site.ctaLabel}
              </GlowButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
