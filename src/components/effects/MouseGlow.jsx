import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export default function MouseGlow() {
  const reduced = usePrefersReducedMotion()
  const x = useMotionValue(-500)
  const y = useMotionValue(-500)
  const springX = useSpring(x, { stiffness: 90, damping: 24, mass: 0.5 })
  const springY = useSpring(y, { stiffness: 90, damping: 24, mass: 0.5 })

  useEffect(() => {
    if (reduced) return undefined

    const finePointer = window.matchMedia('(pointer: fine)').matches
    if (!finePointer) return undefined

    const move = (e) => {
      x.set(e.clientX - 225)
      y.set(e.clientY - 225)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [reduced, x, y])

  if (reduced) return null

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-[4]"
      style={{ x: springX, y: springY }}
    >
      {/* Subtle, soft ambient highlight instead of a harsh purple spotlight */}
      <div className="size-[450px] rounded-full bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.05),transparent_65%)]" />
    </motion.div>
  )
}
