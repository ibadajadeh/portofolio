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
      <span className="relative flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary shadow-glow transition-transform duration-300 group-hover:scale-105">
        <svg viewBox="0 0 64 64" className="size-5" aria-hidden="true">
          <path
            d="M24 20l-10 12 10 12M40 20l10 12-10 12M35 18l-6 28"
            fill="none"
            stroke="#fff"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="font-display text-lg font-semibold tracking-tight text-white">
        {profile.firstName}
        <span className="text-gradient">.dev</span>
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
        transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled
            ? 'border-b border-white/10 bg-background/75 shadow-card backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <nav
          className={cn(
            'mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-500 lg:px-8',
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
                      'group relative block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300',
                      isActive ? 'text-white' : 'text-white/60 hover:text-white',
                    )}
                  >
                    <span className="relative z-10">{link.label}</span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-gradient-to-r from-primary-light to-secondary transition-transform duration-300 group-hover:scale-x-100"
                    />
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        transition={{ duration: 0.45, ease: EASE }}
                        className="absolute inset-0 rounded-full bg-white/10 ring-1 ring-white/15"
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
            className="glass flex size-11 items-center justify-center rounded-xl text-white transition-colors hover:border-white/30 lg:hidden"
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
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-2 bg-background-deep/85 backdrop-blur-2xl lg:hidden"
          >
            <ul className="flex w-full max-w-sm flex-col items-center gap-1 px-6">
              {navLinks.map((link, i) => {
                const isActive = active === link.href.slice(1)
                return (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ delay: 0.06 * i, duration: 0.4, ease: EASE }}
                    className="w-full"
                  >
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault()
                        handleNav(link.href)
                      }}
                      className={cn(
                        'flex items-center justify-between rounded-2xl px-6 py-3.5 font-display text-2xl font-semibold tracking-tight transition-colors',
                        isActive
                          ? 'bg-white/10 text-white'
                          : 'text-white/60 hover:text-white',
                      )}
                    >
                      <span>{link.label}</span>
                      <span
                        className={cn(
                          'font-mono text-xs text-white/30',
                          isActive && 'text-primary-light',
                        )}
                      >
                        0{i + 1}
                      </span>
                    </a>
                  </motion.li>
                )
              })}
            </ul>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-8 font-mono text-xs tracking-[0.3em] text-white/35 uppercase"
            >
              {profile.role}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
