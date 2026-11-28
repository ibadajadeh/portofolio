import { motion } from 'framer-motion'
import { Outlet, useLocation } from 'react-router-dom'
import { useSmoothScroll } from '../hooks/useSmoothScroll'
import { EASE } from '../utils/motion'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import BackToTop from '../components/layout/BackToTop'
import ScrollProgress from '../components/layout/ScrollProgress'
import AnimatedBackground from '../components/effects/AnimatedBackground'
import MouseGlow from '../components/effects/MouseGlow'

export default function MainLayout() {
  useSmoothScroll(true)
  const location = useLocation()

  return (
    <div className="relative min-h-screen text-slate-100">
      <AnimatedBackground />
      <MouseGlow />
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
