import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

const sizes = {
  sm: 'px-3.5 py-1.5 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3 text-sm',
}

const styles = {
  primary:
    'bg-white text-zinc-950 font-semibold hover:bg-slate-100 border border-white/20 shadow-sm transition-all',
  accent:
    'bg-emerald-600/20 text-emerald-300 font-semibold border border-emerald-500/30 hover:bg-emerald-600/30 transition-all',
  ghost:
    'border border-white/10 bg-white/[0.03] text-white/90 hover:bg-white/[0.08] hover:border-white/25 transition-all',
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
          'relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium tracking-wide select-none',
          'transition-all duration-200',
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
            className="pointer-events-none absolute rounded-full bg-white/20"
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
