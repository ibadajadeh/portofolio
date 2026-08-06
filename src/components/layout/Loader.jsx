import { motion } from 'framer-motion'
import { profile } from '../../data/profile'
import { EASE } from '../../utils/motion'

export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-8 bg-background-deep"
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.7, ease: EASE }}
      aria-label="Loading"
    >
      <div className="relative flex items-center justify-center">
        <motion.span
          className="absolute size-24 rounded-full border border-primary-light/40"
          animate={{ scale: [1, 1.5], opacity: [0.7, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
        />
        <motion.div
          initial={{ scale: 0.6, opacity: 0, rotate: -30 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="relative flex size-20 items-center justify-center rounded-3xl bg-gradient-to-br from-primary to-secondary shadow-glow"
        >
          <svg viewBox="0 0 64 64" className="size-10" aria-hidden="true">
            <path
              d="M24 20l-10 12 10 12M40 20l10 12-10 12M35 18l-6 28"
              fill="none"
              stroke="#fff"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.5, ease: EASE }}
        className="text-center"
      >
        <p className="font-display text-lg font-semibold tracking-wide text-white">
          {profile.name}
        </p>
        <p className="mt-1 font-mono text-xs tracking-[0.35em] text-white/45 uppercase">
          Loading experience
        </p>
      </motion.div>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.1, ease: EASE }}
        className="h-px w-48 origin-left overflow-hidden bg-white/10"
      >
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.1, ease: 'easeInOut' }}
          className="h-full origin-left bg-gradient-to-r from-primary via-secondary to-accent"
        />
      </motion.div>
    </motion.div>
  )
}
