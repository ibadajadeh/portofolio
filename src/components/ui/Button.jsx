import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
}

const styles = {
  primary:
    'bg-gradient-to-r from-primary to-secondary text-white shadow-glow hover:shadow-[0_0_34px_rgba(139,92,246,0.55)] hover:brightness-110',
  accent:
    'bg-accent text-background-deep font-semibold shadow-glow-accent hover:brightness-110',
  ghost:
    'glass text-white hover:border-white/30 hover:bg-white/12 hover:shadow-card-hover',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  as,
  onClick,
  ...rest
}) {
  const [ripples, setRipples] = useState([])
  const ref = useRef(null)

  const handlePointerDown = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height) * 2
    const ripple = {
      id: Date.now() + Math.random(),
      x: e.clientX - rect.left - size / 2,
      y: e.clientY - rect.top - size / 2,
      size,
    }
    setRipples((prev) => [...prev, ripple])
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== ripple.id))
    }, 650)
  }

  const Comp = as ?? 'button'

  return (
    <motion.div
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={cn('inline-block', className)}
      transition={{ duration: 0.25 }}
    >
      <Comp
        ref={ref}
        onPointerDown={handlePointerDown}
        onClick={onClick}
        className={cn(
          'relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium tracking-wide select-none',
          'transition-[filter,box-shadow,background-color,border-color] duration-300',
          sizes[size],
          styles[variant],
        )}
        {...rest}
      >
        <span className="relative z-10 inline-flex items-center gap-2">
          {children}
        </span>
        {ripples.map((r) => (
          <span
            key={r.id}
            className="pointer-events-none absolute rounded-full bg-white/30"
            style={{
              left: r.x,
              top: r.y,
              width: r.size,
              height: r.size,
              animation: 'ripple 0.65s ease-out forwards',
            }}
          />
        ))}
      </Comp>
    </motion.div>
  )
}
