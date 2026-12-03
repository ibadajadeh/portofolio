import { useEffect, useState } from 'react'
import { animate, motion } from 'framer-motion'
import { profile } from '../../data/profile'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { EASE } from '../../utils/motion'

const STATUS_STEPS = [
  { threshold: 0, label: 'Initializing' },
  { threshold: 45, label: 'Preparing layout' },
  { threshold: 85, label: 'Ready' },
]

export default function Loader({ onFinish }) {
  const [progress, setProgress] = useState(0)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const duration = reduced ? 0.35 : 1.3
    let doneTimer

    const controls = animate(0, 100, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setProgress(Math.round(latest))
      },
      onComplete: () => {
        doneTimer = window.setTimeout(() => {
          onFinish?.()
        }, reduced ? 80 : 200)
      },
    })

    return () => {
      controls.stop()
      if (doneTimer) window.clearTimeout(doneTimer)
    }
  }, [onFinish, reduced])

  const statusLabel =
    [...STATUS_STEPS].reverse().find((s) => progress >= s.threshold)?.label ??
    'Initializing'

  return (
    <motion.div
      initial={{ y: 0, opacity: 1 }}
      exit={
        reduced
          ? { opacity: 0 }
          : {
              y: '-100%',
              transition: { duration: 0.65, ease: EASE },
            }
      }
      transition={{ duration: 0.4, ease: EASE }}
      className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-surface px-6 py-8 select-none sm:px-10 sm:py-10"
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      {/* Flat geometric shapes matching the prototype aesthetic (no gradients) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 size-96 rounded-full bg-surface-alt"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 h-72 w-56 rounded-t-full bg-surface-alt"
      />

      {/* Top studio bar */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="relative z-10 flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-muted uppercase"
      >
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-primary" />
          {profile.firstName}.dev // portfolio
        </span>
        <span className="hidden sm:inline">{profile.location}</span>
      </motion.div>

      {/* Center Arch/Card Brand Core */}
      <div className="relative z-10 mx-auto flex w-full max-w-xs flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="relative flex flex-col items-center"
        >
          {/* Decorative flat arch outline behind logo */}
          <div className="relative flex size-20 items-center justify-center overflow-hidden rounded-2xl shadow-card">
            <img
              src="/logo.png?v=4"
              alt={`${profile.firstName} logo`}
              className="size-full object-contain"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.45, ease: EASE }}
          className="mt-5 text-center"
        >
          <p className="font-display text-lg font-bold tracking-tight text-ink">
            {profile.name}
          </p>
          <p className="mt-0.5 text-xs text-muted">{profile.role}</p>
        </motion.div>

        {/* Flat solid progress bar */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.45, ease: EASE }}
          className="mt-7 w-full"
        >
          <div className="mb-2 flex items-center justify-between font-mono text-[11px]">
            <span className="tracking-wider text-muted uppercase">
              {statusLabel}
            </span>
            <span className="font-semibold text-ink tabular-nums">
              {String(progress).padStart(2, '0')}%
            </span>
          </div>

          <div className="h-1 w-full overflow-hidden rounded-full bg-surface-alt">
            <div
              className="h-full rounded-full bg-primary transition-[width] duration-75 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      </div>

      {/* Bottom minimal bar */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="relative z-10 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-faint uppercase"
      >
        <span>PROFILE // STUDIO</span>
        <span>© {new Date().getFullYear()}</span>
      </motion.div>
    </motion.div>
  )
}
