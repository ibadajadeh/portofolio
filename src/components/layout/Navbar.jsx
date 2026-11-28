import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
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
      className="group flex items-center gap-3"
      aria-label="Go to top"
    >
      <span className="relative flex size-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
        <svg viewBox="0 0 64 64" className="size-4" aria-hidden="true">
          <path
            d="M24 20l-10 12 10 12M40 20l10 12-10 12M35 18l-6 28"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="font-display text-base font-semibold tracking-tight text-white">
        {profile.firstName}
        <span className="text-slate-400">.dev</span>
      </span>
    </a>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(navLinks.map((l) => l.href.slice(1)))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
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
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-300',
          scrolled
            ? 'border-b border-white/8 bg-background/80 shadow-card backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <nav
          className={cn(
            'mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-300 lg:px-8',
            scrolled ? 'py-3' : 'py-5',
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
                      'group relative block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200',
                      isActive ? 'text-white' : 'text-slate-400 hover:text-white',
                    )}
                  >
                    <span className="relative z-10">{link.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        transition={{ duration: 0.35, ease: EASE }}
                        className="absolute inset-0 rounded-full bg-white/[0.08] ring-1 ring-white/10"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="glass flex size-10 items-center justify-center rounded-xl text-white transition-colors hover:border-white/20 lg:hidden"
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
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-2 bg-background-deep/95 backdrop-blur-2xl lg:hidden"
          >
            <ul className="flex w-full max-w-sm flex-col items-center gap-2 px-6">
              {navLinks.map((link, i) => {
                const isActive = active === link.href.slice(1)
                return (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ delay: 0.04 * i, duration: 0.3, ease: EASE }}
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
                          ? 'bg-white/10 text-white'
                          : 'text-slate-400 hover:text-white',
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
