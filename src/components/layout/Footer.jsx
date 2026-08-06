import { ArrowUp } from 'lucide-react'
import { profile } from '../../data/profile'
import { navLinks } from '../../data/navigation'
import SocialLinks from '../ui/SocialLinks'
import { scrollToTarget, scrollToTop } from '../../utils/scroll'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/10 bg-background-deep/40 backdrop-blur-xl">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-px mx-auto h-px w-2/3 bg-gradient-to-r from-transparent via-primary-light/60 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-10 md:flex-row md:items-start">
          <div className="flex max-w-sm flex-col items-center gap-4 text-center md:items-start md:text-left">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                scrollToTarget('#home')
              }}
              className="flex items-center gap-3"
              aria-label="Go to top"
            >
              <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary">
                <svg viewBox="0 0 64 64" className="size-4" aria-hidden="true">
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
              <span className="font-display text-lg font-semibold text-white">
                {profile.firstName}
                <span className="text-gradient">.dev</span>
              </span>
            </a>
            <p className="text-sm leading-relaxed text-white/50">
              {profile.role} crafting premium digital experiences with modern
              web technologies.
            </p>
            <SocialLinks size="sm" />
          </div>

          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-8 gap-y-3 md:justify-end">
            {navLinks.slice(1).map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToTarget(link.href)
                }}
                className="text-sm text-white/55 transition-colors duration-300 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-white/40">
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono text-xs text-white/30">
            Designed &amp; built with React, Tailwind &amp; Framer Motion
          </p>
          <button
            type="button"
            onClick={() => scrollToTop()}
            aria-label="Back to top"
            className="glass group flex size-10 items-center justify-center rounded-xl text-white/70 transition-colors duration-300 hover:border-primary-light/50 hover:text-white hover:shadow-glow"
          >
            <ArrowUp className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
