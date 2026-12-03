import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, X } from 'lucide-react'
import { navLinks } from '../../data/navigation'
import { profile } from '../../data/profile'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import { scrollToTarget, startLenis, stopLenis } from '../../utils/scroll'
import { cn } from '../../utils/cn'
import { EASE } from '../../utils/motion'

function Logo({ onClick }) {
  return (
    <a
      href="#home"
      onClick={(e) => {
        e.preventDefault()
        onClick?.()
      }}
      className="group flex items-center gap-2.5"
      aria-label="Go to top"
    >
      <span className="relative flex size-9 items-center justify-center overflow-hidden rounded-xl transition-transform duration-300 group-hover:scale-105">
        <img src="/logo.png?v=4" alt="Ibad logo" className="size-full object-contain" />
      </span>
      <span className="font-display text-base font-bold tracking-tight text-ink">
        {profile.firstName}
        <span className="text-primary">.dev</span>
      </span>
    </a>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(navLinks.map((l) => l.href.slice(1)))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (open) {
      stopLenis()
      document.body.style.overflow = 'hidden'
    } else {
      startLenis()
      document.body.style.overflow = ''
    }
    return () => {
      startLenis()
      document.body.style.overflow = ''
    }
  }, [open])

  const handleNav = (href) => {
    setOpen(false)
    window.setTimeout(() => scrollToTarget(href), open ? 80 : 0)
  }

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: EASE }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 bg-white transition-all duration-300',
          scrolled
            ? 'border-b border-line shadow-card'
            : 'border-b border-line/60',
        )}
      >
        <nav
          className={cn(
            'mx-auto flex max-w-6xl items-center justify-between px-5 transition-all duration-300 lg:px-8',
            scrolled ? 'py-3' : 'py-4',
          )}
          aria-label="Primary"
        >
          <Logo onClick={() => scrollToTarget('#home')} />

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = active === link.href.slice(1)
              return (
                <li key={link.href} className="relative">
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNav(link.href)
                    }}
                    className={cn(
                      'relative block rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200',
                      isActive
                        ? 'bg-primary-tint text-primary'
                        : 'text-muted hover:text-ink',
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Right contact shortcut matching wireframe top-right */}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              handleNav('#contact')
            }}
            className="hidden items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-primary hover:text-primary lg:inline-flex"
          >
            <Phone className="size-3.5 text-primary" />
            <span>{profile.phone}</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="flex size-10 items-center justify-center rounded-xl border border-line bg-surface text-ink transition-colors hover:border-line-strong lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-2 bg-white lg:hidden"
          >
            <ul className="flex w-full max-w-sm flex-col items-center gap-2 px-6">
              {navLinks.map((link, i) => {
                const isActive = active === link.href.slice(1)
                return (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ delay: 0.04 * i, duration: 0.25, ease: EASE }}
                    className="w-full text-center"
                  >
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault()
                        handleNav(link.href)
                      }}
                      className={cn(
                        'block rounded-xl px-4 py-3 font-display text-lg font-medium transition-colors',
                        isActive
                          ? 'bg-primary-tint text-primary'
                          : 'text-muted hover:text-ink',
                      )}
                    >
                      {link.label}
                    </a>
                  </motion.li>
                )
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
