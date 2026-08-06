import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const PARTICLES = 46
const COLORS = ['139, 92, 246', '168, 85, 247', '245, 158, 11']

export default function Particles() {
  const canvasRef = useRef(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')

    let rafId
    let width
    let height
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const dots = Array.from({ length: PARTICLES }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 0.8 + Math.random() * 2,
      speed: 0.006 + Math.random() * 0.02,
      drift: (Math.random() - 0.5) * 0.3,
      opacity: 0.12 + Math.random() * 0.45,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      phase: Math.random() * Math.PI * 2,
    }))

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      for (const dot of dots) {
        dot.y -= dot.speed * 0.004
        dot.x += dot.drift * 0.003 * Math.sin(dot.phase)
        if (dot.y < -0.02) {
          dot.y = 1.02
          dot.x = Math.random()
        }

        const px = dot.x * width
        const py = dot.y * height
        const alpha = dot.opacity * (0.6 + 0.4 * Math.sin(dot.phase))

        ctx.beginPath()
        ctx.arc(px, py, dot.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${dot.color}, ${alpha})`
        ctx.shadowColor = `rgba(${dot.color}, 0.9)`
        ctx.shadowBlur = 8
        ctx.fill()
        ctx.shadowBlur = 0

        dot.phase += 0.01
      }
      rafId = requestAnimationFrame(draw)
    }

    resize()
    if (!reduced) {
      draw()
    }

    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [reduced])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-[5] opacity-70"
    />
  )
}
