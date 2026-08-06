import { motion } from 'framer-motion'
import { EASE, viewport } from '../../utils/motion'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const variants = {
  fade: { hidden: { opacity: 0 }, show: { opacity: 1 } },
  up: { hidden: { opacity: 0, y: 42 }, show: { opacity: 1, y: 0 } },
  down: { hidden: { opacity: 0, y: -32 }, show: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -56 }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 56 }, show: { opacity: 1, x: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1 } },
}

export default function Reveal({
  children,
  variant = 'up',
  delay = 0,
  duration = 0.75,
  className,
  once = true,
  ...rest
}) {
  const reduced = usePrefersReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduced ? 'show' : 'hidden'}
      whileInView="show"
      viewport={once ? viewport : { margin: '-80px' }}
      variants={variants[variant]}
      transition={{ duration: reduced ? 0 : duration, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
