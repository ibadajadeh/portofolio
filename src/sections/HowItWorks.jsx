import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Award, Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { certificates } from '../data/certificates'
import SectionHeading from '../components/ui/SectionHeading'
import { EASE } from '../utils/motion'
import { startLenis, stopLenis } from '../utils/scroll'

function CertificateModal({ cert, onClose }) {
  useEffect(() => {
    if (cert) {
      stopLenis()
      document.body.style.overflow = 'hidden'
    }
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      startLenis()
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [cert, onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-background/85 p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${cert.title} certificate preview`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.3, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl overflow-hidden rounded-[12px] border border-line-strong bg-surface"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="absolute top-4 right-4 z-10 flex size-9 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-background text-ink transition-colors hover:border-primary hover:text-primary"
        >
          <X className="size-4" />
        </button>

        <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-band">
          <img
            src={cert.image}
            alt={cert.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
          <div>
            <h3 className="font-display text-2xl font-bold text-ink">
              {cert.title}
            </h3>
            <p className="mt-1.5 flex items-center gap-2 text-sm font-medium text-primary">
              <Award className="size-4" />
              {cert.issuer}
            </p>
            <p className="mt-1 text-xs text-muted">{cert.date}</p>
          </div>
          <a
            href={cert.credential}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-hover"
          >
            Verify credential
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function HowItWorks() {
  const [active, setActive] = useState(null)
  const [index, setIndex] = useState(0)
  const total = certificates.length

  const prev = () => setIndex((i) => (i - 1 + total) % total)
  const next = () => setIndex((i) => (i + 1) % total)

  const leftCert = certificates[(index - 1 + total) % total]
  const centerCert = certificates[index]
  const rightCert = certificates[(index + 1) % total]

  return (
    <section id="how-it-works" className="relative scroll-mt-20 bg-background py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="Continuous"
          highlight="Learning"
          description="Verified credentials and certifications earned through structured hands-on engineering practice."
        />

        {/* Wireframe: Carousel with centered image, left-right arrows, dot indicators, and description below */}
        <div className="relative flex items-center justify-center gap-4 md:gap-6">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous certificate"
            className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-surface text-ink transition-colors hover:border-primary hover:bg-primary hover:text-on-primary active:scale-95"
          >
            <ChevronLeft className="size-5" />
          </button>

          <div className="grid flex-1 items-center gap-4 md:grid-cols-[0.7fr_1.3fr_0.7fr]">
            {/* Left background preview */}
            <button
              type="button"
              onClick={prev}
              aria-label={`Show ${leftCert.title}`}
              className="hidden cursor-pointer overflow-hidden rounded-[12px] border border-line bg-surface opacity-55 transition-opacity hover:opacity-80 md:block"
            >
              <div className="aspect-[16/10] bg-band">
                <img
                  src={leftCert.image}
                  alt={leftCert.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </button>

            {/* Center featured image */}
            <button
              type="button"
              onClick={() => setActive(centerCert)}
              aria-label={`Inspect ${centerCert.title} certificate`}
              className="group relative cursor-pointer overflow-hidden rounded-[12px] border-2 border-line-strong bg-surface transition-colors hover:border-primary"
            >
              <div className="aspect-[16/10] bg-band">
                <img
                  src={centerCert.image}
                  alt={centerCert.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <span className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full border border-line-strong bg-background text-ink transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-on-primary">
                <ArrowUpRight className="size-4" />
              </span>
            </button>

            {/* Right background preview */}
            <button
              type="button"
              onClick={next}
              aria-label={`Show ${rightCert.title}`}
              className="hidden cursor-pointer overflow-hidden rounded-[12px] border border-line bg-surface opacity-55 transition-opacity hover:opacity-80 md:block"
            >
              <div className="aspect-[16/10] bg-band">
                <img
                  src={rightCert.image}
                  alt={rightCert.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </button>
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next certificate"
            className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-surface text-ink transition-colors hover:border-primary hover:bg-primary hover:text-on-primary active:scale-95"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>

        {/* Dot indicators */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {certificates.map((c, i) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show ${c.title}`}
              aria-current={i === index ? 'true' : undefined}
              className={`h-2 cursor-pointer rounded-full transition-all duration-200 ${
                i === index ? 'w-6 bg-primary' : 'w-2 bg-line-strong hover:bg-muted'
              }`}
            />
          ))}
        </div>

        {/* Active slide caption & description below dots */}
        <div className="mx-auto mt-6 max-w-xl text-center">
          <h3 className="font-display text-xl font-bold text-ink">
            {centerCert.title}
          </h3>
          <p className="mt-1.5 flex items-center justify-center gap-3 text-xs font-medium text-primary">
            <span className="inline-flex items-center gap-1">
              <Award className="size-3.5" />
              {centerCert.issuer}
            </span>
            <span className="text-faint">·</span>
            <span className="inline-flex items-center gap-1 text-muted">
              <Calendar className="size-3.5" />
              {centerCert.date}
            </span>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Click the certificate preview above to inspect full details and verify the official credential.
          </p>
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <CertificateModal cert={active} onClose={() => setActive(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
