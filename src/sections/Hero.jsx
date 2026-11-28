import { motion } from 'framer-motion'
import { ArrowRight, Download, MapPin } from 'lucide-react'
import foto from '../assets/foto.svg'
import { profile } from '../data/profile'
import { scrollToTarget } from '../utils/scroll'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import Button from '../components/ui/Button'
import SocialLinks from '../components/ui/SocialLinks'
import { EASE, staggerContainer, fadeUp } from '../utils/motion'

function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.8 }}
      className="pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      aria-hidden="true"
    >
      <span className="font-mono text-[10px] tracking-[0.25em] text-white/40 uppercase">
        Scroll
      </span>
      <div className="flex h-9 w-5 items-start justify-center rounded-full border border-white/20 p-1">
        <motion.span
          className="size-1 rounded-full bg-slate-200"
          animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  )
}

function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
      className="relative mx-auto w-full max-w-[min(84vw,26rem)] select-none"
    >
      {/* Subtle ambient backglow (soft, not neon) */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -z-10 size-[100%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[90px]"
      />

      {/* Modern, elegant portrait frame */}
      <div className="group relative overflow-hidden rounded-3xl border border-white/12 bg-white/[0.02] p-3 shadow-card backdrop-blur-md">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-zinc-900/60">
          <img
            src={foto}
            alt={`Portrait of ${profile.name}`}
            width={600}
            height={600}
            fetchPriority="high"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>

        {/* Bottom info strip */}
        <div className="mt-3 flex items-center justify-between px-2 py-1">
          <div className="flex items-center gap-1.5 text-xs text-white/70">
            <MapPin className="size-3.5 text-secondary-light" />
            <span>{profile.location}</span>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
            </span>
            <span>Open to work</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Hero() {
  const reduced = usePrefersReducedMotion()

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 sm:pb-20">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <motion.div
          variants={staggerContainer(0.08, 0.1)}
          initial="hidden"
          animate="show"
          className="flex flex-col items-start"
        >
          {/* Status badge */}
          <motion.div
            variants={fadeUp}
            className="glass mb-6 inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs text-slate-300"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-medium tracking-wide">
              {profile.availability}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            className="font-display text-4xl leading-[1.1] font-bold tracking-tight text-white sm:text-6xl xl:text-7xl"
          >
            Hi, I&apos;m
            <span className="text-gradient block font-extrabold tracking-tight">
              {profile.name}
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            className="mt-4 font-display text-xl font-medium text-slate-200 sm:text-2xl"
          >
            Software Engineer &amp; Frontend Developer
          </motion.p>

          {/* Bio tagline */}
          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 md:text-lg"
          >
            Specializing in modern web applications, responsive user interfaces, and scalable architectures with React, Laravel, and Tailwind CSS.
          </motion.p>

          {/* Actions */}
          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Button onClick={() => scrollToTarget('#projects')}>
              View Projects
              <ArrowRight className="size-4" />
            </Button>
            <Button variant="ghost" as="a" href={profile.resumeUrl} download>
              <Download className="size-4" />
              Download CV
            </Button>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <SocialLinks />
            <span className="font-mono text-xs tracking-wider text-white/35">
              github.com/ibadajadeh
            </span>
          </motion.div>
        </motion.div>

        <HeroVisual />
      </div>

      {!reduced && <ScrollIndicator />}
    </section>
  )
}
