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
      whileHover={hoverable ? { y: -4 } : undefined}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'flat-card relative rounded-2xl shadow-card',
        hoverable && 'transition-all duration-300 will-change-transform',
        hoverable && glow && 'hover:border-line-strong hover:shadow-card-hover',
        className,
      )}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
