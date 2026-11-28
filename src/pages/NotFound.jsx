import { motion } from 'framer-motion'
import { ArrowLeft, Compass } from 'lucide-react'
import { scrollToTarget } from '../utils/scroll'
import Button from '../components/ui/Button'
import { EASE } from '../utils/motion'

export default function NotFound() {
  return (
    <section className="flex min-h-screen items-center justify-center px-5 pt-28 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="glass flex max-w-lg flex-col items-center gap-6 rounded-3xl p-12 text-center shadow-card-hover"
      >
        <span className="flex size-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white shadow-sm">
          <Compass className="size-9 text-white" />
        </span>
        <div>
          <p className="font-mono text-7xl font-bold text-gradient">404</p>
          <h1 className="mt-3 font-display text-2xl font-semibold text-white">
            This page drifted off
          </h1>
          <p className="mt-2 text-sm text-white/50">
            The page you&apos;re looking for doesn&apos;t exist — let&apos;s get
            you back home.
          </p>
        </div>
        <Button onClick={() => scrollToTarget('#home')}>
          <ArrowLeft className="size-4" />
          Back to Home
        </Button>
      </motion.div>
    </section>
  )
}
