import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Outlet, useLocation } from 'react-router-dom'
import { useSmoothScroll } from '../hooks/useSmoothScroll'
import { stopLenis, startLenis } from '../utils/scroll'
import { EASE } from '../utils/motion'
import Loader from '../components/layout/Loader'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import BackToTop from '../components/layout/BackToTop'
import ScrollProgress from '../components/layout/ScrollProgress'
import AnimatedBackground from '../components/effects/AnimatedBackground'

export default function MainLayout() {
  useSmoothScroll(true)
  const location = useLocation()
  const [loading, setLoading] = useState(true)

  const handleFinish = useCallback(() => {
    setLoading(false)
  }, [])

  useEffect(() => {
    if (loading) {
      stopLenis()
      document.body.style.overflow = 'hidden'
    } else {
      startLenis()
      document.body.style.overflow = ''
    }
    return () => {
      startLenis()
      document.body.style.overflow = ''
    }
  }, [loading])

  return (
    <div className="relative min-h-screen bg-background text-ink">
      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" onFinish={handleFinish} />}
      </AnimatePresence>

      <AnimatedBackground />
      <ScrollProgress />
      <Navbar />

      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="relative"
      >
        <Outlet />
      </motion.main>

      <Footer />
      <BackToTop />
    </div>
  )
}
