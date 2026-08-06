let lenisInstance = null

export const NAV_OFFSET = 96

export const setLenis = (lenis) => {
  lenisInstance = lenis
}

export const scrollToTarget = (target) => {
  const el = typeof target === 'string' ? document.querySelector(target) : target
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET

  if (lenisInstance) {
    lenisInstance.scrollTo(Math.max(top, 0), { duration: 1.4 })
  } else {
    window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' })
  }
}

export const scrollToTop = (immediate = false) => {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { duration: immediate ? 0 : 1.2 })
  } else {
    window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' })
  }
}

export const stopLenis = () => {
  lenisInstance?.stop()
}

export const startLenis = () => {
  lenisInstance?.start()
}
