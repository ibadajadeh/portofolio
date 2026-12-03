import { ArrowUp } from 'lucide-react'
import { profile } from '../../data/profile'
import { navLinks } from '../../data/navigation'
import SocialLinks from '../ui/SocialLinks'
import { scrollToTarget, scrollToTop } from '../../utils/scroll'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-line bg-surface-alt">
      <div className="mx-auto max-w-6xl px-5 py-12 lg:px-8">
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
              <span className="flex size-8 items-center justify-center overflow-hidden rounded-lg">
                <img src="/logo.png?v=4" alt="Ibad logo" className="size-full object-contain" />
              </span>
              <span className="font-display text-base font-bold text-ink">
                {profile.firstName}
                <span className="text-primary">.dev</span>
              </span>
            </a>
            <p className="text-xs leading-relaxed text-muted">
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
                className="text-xs font-medium text-muted transition-colors duration-200 hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-line-strong/60 pt-6 sm:flex-row">
          <p className="text-xs text-muted">
            © {year} {profile.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-muted">{profile.email}</span>
            <button
              type="button"
              onClick={() => scrollToTop()}
              aria-label="Back to top"
              className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-white text-ink transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-white"
            >
              <ArrowUp className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
