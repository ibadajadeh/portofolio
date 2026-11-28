import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, X } from 'lucide-react'
import BrandIcon from './BrandIcon'
import Chip from './Chip'
import { EASE } from '../../utils/motion'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background-deep/75 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} project details`}
        >
          <motion.div
            key="dialog"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="glass-strong relative w-full max-w-2xl overflow-hidden rounded-4xl shadow-card-hover"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="glass absolute top-4 right-4 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors duration-300 hover:bg-white/15 hover:text-white"
            >
              <X className="size-5" />
            </button>

            <div className="relative aspect-[16/9] overflow-hidden">
              <img
                src={project.image}
                alt={`${project.title} preview`}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(ellipse at 70% 25%, ${project.accent}55, transparent 62%)`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background-deep via-background-deep/25 to-transparent" />
            </div>

            <div className="p-6 sm:p-8">
              <span
                className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase"
                style={{ color: project.accent }}
              >
                <span
                  className="size-1.5 rounded-full"
                  style={{
                    background: project.accent,
                    boxShadow: `0 0 10px 2px ${project.accent}`,
                  }}
                />
                Case study
              </span>

              <h3 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
                {project.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-white/65 sm:text-base">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} source code on GitHub`}
                  className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white/85 transition-colors duration-300 hover:border-white/30 hover:text-white"
                >
                  <BrandIcon name="github" className="size-4" />
                  View code
                  <ArrowUpRight className="size-4" />
                </a>

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} live preview`}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-sm transition-colors duration-200 hover:bg-slate-100"
                  >
                    <ExternalLink className="size-4" />
                    Live preview
                    <ArrowUpRight className="size-4" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
