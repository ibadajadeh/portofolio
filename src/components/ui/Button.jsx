import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

const sizes = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-2.5 text-sm',
  lg: 'px-7 py-3 text-sm',
}

const styles = {
  primary:
    'bg-primary text-white font-medium hover:bg-primary-hover border border-primary shadow-sm transition-colors',
  accent:
    'bg-ink text-white font-medium hover:bg-ink/90 border border-ink transition-colors',
  ghost:
    'bg-white text-ink font-medium border border-line-strong hover:border-ink hover:bg-surface transition-colors',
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
    const sizeVal = Math.max(rect.width, rect.height) * 2
    const ripple = {
      id: Date.now() + Math.random(),
      x: e.clientX - rect.left - sizeVal / 2,
      y: e.clientY - rect.top - sizeVal / 2,
      size: sizeVal,
    }
    setRipples((prev) => [...prev, ripple])
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== ripple.id))
    }, 650)
  }

  const Comp = as ?? 'button'

  return (
    <motion.div
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={cn('inline-block', className)}
      transition={{ duration: 0.2 }}
    >
      <Comp
        ref={ref}
        onPointerDown={handlePointerDown}
        onClick={onClick}
        className={cn(
          'relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full tracking-wide select-none',
          'transition-colors duration-200',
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
            className="pointer-events-none absolute rounded-full bg-black/10"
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
