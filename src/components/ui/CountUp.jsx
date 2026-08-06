import { useEffect, useRef, useState } from 'react'
import { useInView } from 'react-intersection-observer'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t))

export default function CountUp({
  end,
  suffix = '',
  duration = 2,
  className,
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 })
  const [value, setValue] = useState(0)
  const reduced = usePrefersReducedMotion()
  const started = useRef(false)

  useEffect(() => {
    if (!inView || started.current) return undefined
    started.current = true

    if (reduced) {
      setValue(end)
      return undefined
    }

    let rafId
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min((now - start) / (duration * 1000), 1)
      setValue(Math.round(easeOutExpo(t) * end))
      if (t < 1) rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(rafId)
  }, [inView, end, duration, reduced])

  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
  )
}
