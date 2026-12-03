import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Award, Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { certificates } from '../data/certificates'
import SectionHeading from '../components/ui/SectionHeading'
import { EASE } from '../utils/motion'
import { startLenis, stopLenis } from '../utils/scroll'

function CertificateCard({ cert, featured = false, onOpen }) {
  return (
    <motion.article
      layout
      onClick={() => onOpen(cert)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpen(cert)}
      aria-label={`View ${cert.title} certificate`}
      className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
        featured
          ? 'border-line-strong shadow-card-hover md:scale-[1.03]'
          : 'border-line opacity-85 shadow-card hover:opacity-100 hover:border-line-strong'
      }`}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-surface-alt">
        <img
          src={cert.image}
          alt={cert.title}
          loading="lazy"
          width={800}
          height={500}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full border border-line bg-white text-ink opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
          <ArrowUpRight className="size-4" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 text-center">
        <h3 className="font-display text-base font-bold text-ink transition-colors group-hover:text-primary">
          {cert.title}
        </h3>
        <p className="mt-1.5 flex items-center justify-center gap-1.5 text-xs font-medium text-primary">
          <Award className="size-3.5 shrink-0" />
          {cert.issuer}
        </p>
        <p className="mt-2 flex items-center justify-center gap-1.5 font-mono text-[11px] text-faint">
          <Calendar className="size-3" />
          {cert.date}
        </p>
      </div>
    </motion.article>
  )
}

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
      transition={{ duration: 0.25 }}
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/50 p-4 backdrop-blur-sm sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${cert.title} certificate preview`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 12 }}
        transition={{ duration: 0.35, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-line-strong bg-white shadow-card-hover"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="absolute top-4 right-4 z-10 flex size-9 cursor-pointer items-center justify-center rounded-full border border-line bg-white text-ink shadow-sm transition-colors hover:border-ink"
        >
          <X className="size-4" />
        </button>

        <div className="relative aspect-[16/9] overflow-hidden bg-surface-alt">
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
            <p className="mt-1 font-mono text-xs text-muted">{cert.date}</p>
          </div>
          <a
            href={cert.credential}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
          >
            Verify credential
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Certificates() {
  const [active, setActive] = useState(null)
  const [index, setIndex] = useState(1)
  const total = certificates.length

  const prev = () => setIndex((i) => (i - 1 + total) % total)
  const next = () => setIndex((i) => (i + 1) % total)

  const visibleCerts = [
    certificates[(index - 1 + total) % total],
    certificates[index],
    certificates[(index + 1) % total],
  ]

  return (
    /* BAND 7 (Wireframe): White Band — 3-Card Carousel with Side Arrows & Pagination Dots */
    <section id="certificates" className="relative scroll-mt-20 bg-background py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Certificates"
          title="Continuous"
          highlight="Learning"
          description="Verified credentials and certifications earned along the way."
        />

        <div className="relative flex items-center gap-4">
          {/* Prev arrow */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous certificate"
            className="hidden size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-white text-ink shadow-sm transition-colors hover:border-primary hover:bg-primary hover:text-white md:flex"
          >
            <ChevronLeft className="size-5" />
          </button>

          {/* 3-card showcase matching wireframe testimonials/reviews band */}
          <div className="grid flex-1 gap-5 md:grid-cols-3 md:items-center">
            {visibleCerts.map((cert, idx) => (
              <CertificateCard
                key={`${cert.id}-${idx}`}
                cert={cert}
                featured={idx === 1}
                onOpen={setActive}
              />
            ))}
          </div>

          {/* Next arrow */}
          <button
            type="button"
            onClick={next}
            aria-label="Next certificate"
            className="hidden size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-white text-ink shadow-sm transition-colors hover:border-primary hover:bg-primary hover:text-white md:flex"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>

        {/* Pagination dots + mobile controls */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous certificate"
            className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-white text-ink md:hidden"
          >
            <ChevronLeft className="size-4" />
          </button>

          <div className="flex items-center gap-2">
            {certificates.map((c, i) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show ${c.title}`}
                className={`h-2 cursor-pointer rounded-full transition-all duration-200 ${
                  i === index ? 'w-6 bg-primary' : 'w-2 bg-line-strong hover:bg-muted'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next certificate"
            className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-white text-ink md:hidden"
          >
            <ChevronRight className="size-4" />
          </button>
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
