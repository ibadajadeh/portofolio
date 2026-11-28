import { ArrowUp } from 'lucide-react'
import { profile } from '../../data/profile'
import { navLinks } from '../../data/navigation'
import SocialLinks from '../ui/SocialLinks'
import { scrollToTarget, scrollToTop } from '../../utils/scroll'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/8 bg-background-deep/60 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          <div className="flex max-w-sm flex-col items-center gap-3 text-center md:items-start md:text-left">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                scrollToTarget('#home')
              }}
              className="flex items-center gap-2.5"
              aria-label="Go to top"
            >
              <span className="flex size-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-white">
                <svg viewBox="0 0 64 64" className="size-3.5" aria-hidden="true">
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
              <span className="font-display text-base font-semibold text-white">
                {profile.firstName}
                <span className="text-slate-400">.dev</span>
              </span>
            </a>
            <p className="text-xs leading-relaxed text-slate-400">
              Software Engineer building clean, dependable web applications.
            </p>
            <SocialLinks size="sm" />
          </div>

          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2 md:justify-end">
            {navLinks.slice(1).map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToTarget(link.href)
                }}
                className="text-xs text-slate-400 transition-colors duration-200 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-6 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {year} {profile.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => scrollToTop()}
            aria-label="Back to top"
            className="glass group flex size-9 items-center justify-center rounded-xl text-slate-400 transition-colors duration-200 hover:border-white/20 hover:text-white"
          >
            <ArrowUp className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
