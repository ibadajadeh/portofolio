import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export default function MouseGlow() {
  const reduced = usePrefersReducedMotion()
  const x = useMotionValue(-600)
  const y = useMotionValue(-600)
  const springX = useSpring(x, { stiffness: 120, damping: 22, mass: 0.6 })
  const springY = useSpring(y, { stiffness: 120, damping: 22, mass: 0.6 })

  useEffect(() => {
    if (reduced) return undefined

    const finePointer = window.matchMedia('(pointer: fine)').matches
    if (!finePointer) return undefined

    const move = (e) => {
      x.set(e.clientX - 320)
      y.set(e.clientY - 320)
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
      <div className="size-[640px] rounded-full bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.14),transparent_62%)]" />
    </motion.div>
  )
}
