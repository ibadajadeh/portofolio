export const EASE = [0.22, 1, 0.36, 1]

export const fadeUp = {
  hidden: { opacity: 0, y: 42 },
  show: { opacity: 1, y: 0 },
}

export const fadeDown = {
  hidden: { opacity: 0, y: -32 },
  show: { opacity: 1, y: 0 },
}

export const fadeLeft = {
  hidden: { opacity: 0, x: -56 },
  show: { opacity: 1, x: 0 },
}

export const fadeRight = {
  hidden: { opacity: 0, x: 56 },
  show: { opacity: 1, x: 0 },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1 },
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1 },
}

export const staggerContainer = (stagger = 0.12, delayChildren = 0) => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren },
  },
})

export const viewport = { once: true, margin: '-80px' }
