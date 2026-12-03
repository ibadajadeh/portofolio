import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { scrollToTop } from '../../utils/scroll'
import { EASE } from '../../utils/motion'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={() => scrollToTop()}
          aria-label="Back to top"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.3, ease: EASE }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.95 }}
          className="fixed right-5 bottom-5 z-50 flex size-11 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-white text-ink shadow-card transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-white sm:right-8 sm:bottom-8"
        >
          <ArrowUp className="size-4" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
