import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

export default function GlassCard({
  children,
  className,
  glow = false,
  hoverable = false,
  ...rest
}) {
  return (
    <motion.div
      whileHover={hoverable ? { y: -6 } : undefined}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'glass relative rounded-3xl shadow-card',
        hoverable && 'transition-shadow duration-500 will-change-transform',
        hoverable &&
          glow &&
          'hover:shadow-card-hover hover:border-primary-light/40',
        className,
      )}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
