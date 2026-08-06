import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Outlet, useLocation } from 'react-router-dom'
import { useSmoothScroll } from '../hooks/useSmoothScroll'
import { EASE } from '../utils/motion'
import Loader from '../components/layout/Loader'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import BackToTop from '../components/layout/BackToTop'
import ScrollProgress from '../components/layout/ScrollProgress'
import AnimatedBackground from '../components/effects/AnimatedBackground'
import MouseGlow from '../components/effects/MouseGlow'

export default function MainLayout() {
  useSmoothScroll(true)
  const location = useLocation()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1900)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (loading) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [loading])

  return (
    <div className="relative min-h-screen">
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>

      <AnimatedBackground />
      <MouseGlow />
      <ScrollProgress />
      <Navbar />

      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="relative"
      >
        <Outlet />
      </motion.main>

      <Footer />
      <BackToTop />
    </div>
  )
}
