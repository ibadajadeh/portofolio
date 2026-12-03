import { useEffect, useRef, useState } from 'react'
import { useInView } from 'react-intersection-observer'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t))

export default function CountUp({
  end,
  suffix = '',
  duration = 1.4,
  className,
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })
  const [value, setValue] = useState(0)
  const reduced = usePrefersReducedMotion()
  const currentRef = useRef(0)

  useEffect(() => {
    if (!inView) return undefined

    if (reduced) {
      currentRef.current = end
      setValue(end)
      return undefined
    }

    let rafId
    const from = currentRef.current
    const start = performance.now()

    const tick = (now) => {
      const t = Math.min((now - start) / (duration * 1000), 1)
      const next = Math.round(from + (end - from) * easeOutExpo(t))
      currentRef.current = next
      setValue(next)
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
