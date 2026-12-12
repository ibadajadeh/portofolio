import { useEffect, useState } from 'react'
import { animate, motion } from 'framer-motion'
import { profile } from '../../data/profile'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { EASE } from '../../utils/motion'

const STATUS_STEPS = [
  { threshold: 0, label: 'Unzipping workspace' },
  { threshold: 45, label: 'Opening portfolio' },
  { threshold: 90, label: 'Ready' },
]

export default function Loader({ onFinish }) {
  const [progress, setProgress] = useState(0)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const duration = reduced ? 0.35 : 1.65
    let doneTimer

    const controls = animate(0, 100, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setProgress(latest)
      },
      onComplete: () => {
        doneTimer = window.setTimeout(() => {
          onFinish?.()
        }, reduced ? 60 : 120)
      },
    })

    return () => {
      controls.stop()
      if (doneTimer) window.clearTimeout(doneTimer)
    }
  }, [onFinish, reduced])

  const pct = Math.round(progress)
  const z = Math.min(100, Math.max(0, progress))
  const topLeftY = 50 - z * 0.5
  const bottomLeftY = 50 + z * 0.5

  const statusLabel =
    [...STATUS_STEPS].reverse().find((s) => pct >= s.threshold)?.label ??
    'Unzipping workspace'

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 1, transition: { duration: reduced ? 0.2 : 0.5 } }}
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden select-none"
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      {/* ==================== TOP FLAP (Clips open as zipper moves right, then slides up) ==================== */}
      <motion.div
        initial={{ y: 0 }}
        exit={
          reduced
            ? { opacity: 0, transition: { duration: 0.2 } }
            : { y: '-100%', transition: { duration: 0.5, ease: EASE } }
        }
        style={{
          clipPath: `polygon(0% 0%, 100% 0%, 100% 50%, ${z}% 50%, 0% ${topLeftY}%)`,
        }}
        className="pointer-events-auto absolute inset-0 bg-surface"
      >
        {/* Subtle flat geometric circle accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-28 size-80 rounded-full bg-surface-alt"
        />

        {/* Top studio bar */}
        <div className="relative z-10 flex items-center justify-between px-6 pt-8 font-mono text-[11px] tracking-[0.2em] text-muted uppercase sm:px-10 sm:pt-10">
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-primary" />
            {profile.firstName}.dev // portfolio
          </span>
          <span className="hidden sm:inline">{profile.location}</span>
        </div>

        {/* Logo + Name positioned cleanly above the horizontal zipper */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="absolute inset-x-0 bottom-[56%] z-10 mx-auto flex flex-col items-center px-6 text-center"
        >
          <div className="flex size-16 items-center justify-center overflow-hidden rounded-2xl shadow-card sm:size-20">
            <img
              src="/logo.png?v=5"
              alt={`${profile.firstName} logo`}
              className="size-full object-contain"
            />
          </div>

          <p className="mt-3.5 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
            {profile.name}
          </p>
          <p className="mt-0.5 text-xs font-medium text-muted">
            {profile.title}
          </p>
        </motion.div>
      </motion.div>

      {/* ==================== BOTTOM FLAP (Clips open as zipper moves right, then slides down) ==================== */}
      <motion.div
        initial={{ y: 0 }}
        exit={
          reduced
            ? { opacity: 0, transition: { duration: 0.2 } }
            : { y: '100%', transition: { duration: 0.5, ease: EASE } }
        }
        style={{
          clipPath: `polygon(0% ${bottomLeftY}%, ${z}% 50%, 100% 50%, 100% 100%, 0% 100%)`,
        }}
        className="pointer-events-auto absolute inset-0 bg-surface"
      >
        {/* Subtle flat geometric circle accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-24 size-72 rounded-full bg-surface-alt"
        />

        {/* Percentage & Status below the zipper */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4, ease: EASE }}
          className="absolute inset-x-0 top-[56%] z-10 mx-auto flex flex-col items-center gap-2 px-6 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 font-mono text-xs font-bold text-primary shadow-xs tabular-nums">
            {String(pct).padStart(2, '0')}%
          </span>
          <span className="font-mono text-[10px] tracking-[0.22em] text-muted uppercase">
            {statusLabel}
          </span>
        </motion.div>

        {/* Bottom minimal bar */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between px-6 pb-8 font-mono text-[10px] tracking-[0.2em] text-faint uppercase sm:px-10 sm:pb-10">
          <span>PROFILE // STUDIO</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </motion.div>

      {/* ==================== PARTING ZIPPER TEETH & MOVING SLIDER ==================== */}
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.22 } }}
        className="pointer-events-none absolute inset-0 z-20"
      >
        {/* SVG Zipper Tracks (upper parted edge, lower parted edge, and closed seam) */}
        <svg
          className="size-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* Upper unzipped edge fabric tape + teeth */}
          {z > 0.5 && (
            <>
              <line
                x1="0"
                y1={topLeftY}
                x2={z}
                y2="50"
                stroke="#ffffff"
                strokeWidth="12"
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1="0"
                y1={topLeftY}
                x2={z}
                y2="50"
                stroke="#cfcfc8"
                strokeWidth="7"
                strokeDasharray="4 4"
                vectorEffect="non-scaling-stroke"
              />
            </>
          )}

          {/* Lower unzipped edge fabric tape + teeth */}
          {z > 0.5 && (
            <>
              <line
                x1="0"
                y1={bottomLeftY}
                x2={z}
                y2="50"
                stroke="#ffffff"
                strokeWidth="12"
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1="0"
                y1={bottomLeftY}
                x2={z}
                y2="50"
                stroke="#cfcfc8"
                strokeWidth="7"
                strokeDasharray="4 4"
                vectorEffect="non-scaling-stroke"
              />
            </>
          )}

          {/* Closed horizontal zipper seam to the right of slider */}
          {z < 99.5 && (
            <>
              <line
                x1={z}
                y1="50"
                x2="100"
                y2="50"
                stroke="#ffffff"
                strokeWidth="14"
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1={z}
                y1="50"
                x2="100"
                y2="50"
                stroke="#b8b8b0"
                strokeWidth="8"
                strokeDasharray="4 4"
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1={z}
                y1="50"
                x2="100"
                y2="50"
                stroke="#5c5f58"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            </>
          )}
        </svg>

        {/* Moving Zipper Slider Head + Pull Tab at vertex (z%, 50%) */}
        <div
          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${Math.min(98, Math.max(2, z))}%` }}
        >
          <div className="relative flex flex-col items-center">
            <div className="flex h-7 w-5 items-center justify-center rounded-md border-2 border-ink bg-primary shadow-card">
              <span className="h-3 w-1 rounded-full bg-white" />
            </div>
            {/* Dangling zipper pull tab tilted while unzipping */}
            <div
              className="-mt-0.5 flex h-7 w-4 origin-top items-end justify-center rounded-b-full border-2 border-ink bg-white pb-1 shadow-sm transition-transform duration-150"
              style={{
                transform: z > 2 && z < 98 ? 'rotate(-18deg)' : 'rotate(0deg)',
              }}
            >
              <span className="size-1.5 rounded-full bg-primary" />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
