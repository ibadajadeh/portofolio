import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Award, Calendar, X } from 'lucide-react'
import { certificates } from '../data/certificates'
import SectionHeading from '../components/ui/SectionHeading'
import { staggerContainer, fadeUp, EASE } from '../utils/motion'
import { startLenis, stopLenis } from '../utils/scroll'

function CertificateCard({ cert, onOpen }) {
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: EASE }}
      onClick={() => onOpen(cert)}
      className="glass group flex cursor-pointer flex-col overflow-hidden rounded-3xl shadow-card transition-shadow duration-500 hover:border-primary-light/40 hover:shadow-card-hover"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpen(cert)}
      aria-label={`View ${cert.title} certificate`}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={cert.image}
          alt={cert.title}
          loading="lazy"
          width={800}
          height={500}
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-background-deep/85 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90"
        />
        <span className="glass absolute top-4 right-4 flex size-9 items-center justify-center rounded-full text-white/0 transition-all duration-500 group-hover:text-white">
          <ArrowUpRight className="size-4" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold text-white transition-colors duration-300 group-hover:text-primary-light">
          {cert.title}
        </h3>
        <p className="mt-2 flex items-center gap-2 text-sm text-secondary-light">
          <Award className="size-4 shrink-0" />
          {cert.issuer}
        </p>
        <p className="mt-3 flex items-center gap-2 font-mono text-xs text-white/40">
          <Calendar className="size-3.5" />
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
      transition={{ duration: 0.3 }}
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-background-deep/80 p-4 backdrop-blur-xl sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${cert.title} certificate preview`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 16 }}
        transition={{ duration: 0.4, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        className="glass-strong relative w-full max-w-2xl overflow-hidden rounded-3xl shadow-card-hover"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="glass absolute top-4 right-4 z-10 flex size-10 items-center justify-center rounded-full text-white/80 transition-colors hover:text-white hover:shadow-glow"
        >
          <X className="size-5" />
        </button>

        <div className="relative aspect-[16/9] overflow-hidden">
          <img
            src={cert.image}
            alt={cert.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
          <div>
            <h3 className="font-display text-2xl font-semibold text-white">
              {cert.title}
            </h3>
            <p className="mt-2 flex items-center gap-2 text-secondary-light">
              <Award className="size-4" />
              {cert.issuer}
            </p>
            <p className="mt-1.5 font-mono text-xs text-white/40">{cert.date}</p>
          </div>
          <a
            href={cert.credential}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-5 py-2.5 text-sm font-medium text-white shadow-glow transition-[filter] duration-300 hover:brightness-110"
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

  return (
    <section id="certificates" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Certificates"
          title="Continuous"
          highlight="learning"
          description="Credentials that back up the craft — certifications earned along the way."
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {certificates.map((cert) => (
            <CertificateCard key={cert.id} cert={cert} onOpen={setActive} />
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {active && (
          <CertificateModal cert={active} onClose={() => setActive(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
