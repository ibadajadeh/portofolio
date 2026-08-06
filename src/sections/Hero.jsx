import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { ArrowRight, Atom, Download, Server, Sparkles } from 'lucide-react'
import foto from '../assets/foto.svg'
import { profile } from '../data/profile'
import { scrollToTarget } from '../utils/scroll'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import Button from '../components/ui/Button'
import SocialLinks from '../components/ui/SocialLinks'
import { EASE, staggerContainer, fadeUp } from '../utils/motion'

const typedRoles = [
  'Full Stack Developer',
  1800,
  'Frontend Developer',
  1800,
  'UI/UX Designer',
  1800,
]

function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.6, duration: 0.8 }}
      className="pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      aria-hidden="true"
    >
      <span className="font-mono text-[10px] tracking-[0.35em] text-white/35 uppercase">
        Scroll
      </span>
      <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/25 p-1.5">
        <motion.span
          className="size-1.5 rounded-full bg-primary-light"
          animate={{ y: [0, 16, 0], opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  )
}

function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1, ease: EASE, delay: 0.35 }}
      className="relative mx-auto w-full max-w-[min(84vw,30rem)] select-none"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -z-10 size-[115%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/30 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="ring-gradient animate-spin-slow absolute inset-[-9%] rounded-full opacity-70 blur-[2px]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-[-2%] rounded-full border border-dashed border-white/15"
      />

      <div className="animate-float overflow-hidden rounded-full border border-white/15 bg-gradient-to-b from-white/12 to-white/4 p-2 shadow-card backdrop-blur-xl">
        <img
          src={foto}
          alt="Portrait of Rizky Pratama"
          width={600}
          height={600}
          fetchPriority="high"
          className="aspect-square w-full rounded-full object-cover"
        />
      </div>

      <motion.div
        aria-hidden="true"
        className="animate-float-slow absolute -top-2 -right-4 sm:-right-8"
        style={{ animationDelay: '0.6s' }}
      >
        <div className="glass flex items-center gap-2.5 rounded-2xl px-4 py-3 shadow-card">
          <Atom className="size-5 text-primary-light" />
          <div className="text-left">
            <p className="text-xs font-semibold text-white">React</p>
            <p className="font-mono text-[10px] text-white/45">Component-driven</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="animate-float absolute -bottom-3 -left-4 sm:-left-8"
        style={{ animationDelay: '1.4s' }}
      >
        <div className="glass flex items-center gap-2.5 rounded-2xl px-4 py-3 shadow-card">
          <Server className="size-5 text-secondary-light" />
          <div className="text-left">
            <p className="text-xs font-semibold text-white">Node.js</p>
            <p className="font-mono text-[10px] text-white/45">APIs at scale</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="absolute top-1/4 -left-6 size-3.5 rounded-full bg-accent shadow-[0_0_16px_4px_rgba(245,158,11,0.6)]"
        animate={{ y: [0, -14, 0], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-1/4 -right-5 size-2.5 rotate-45 bg-secondary-light shadow-[0_0_14px_4px_rgba(168,85,247,0.55)]"
        animate={{ y: [0, 12, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6, ease: EASE }}
        className="glass absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2.5 rounded-full px-5 py-2.5 shadow-card"
      >
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
          <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
        </span>
        <span className="text-xs font-medium whitespace-nowrap text-white/90">
          Open to work
        </span>
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  const reduced = usePrefersReducedMotion()

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-24 sm:pb-20">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <motion.div
          variants={staggerContainer(0.12, 0.2)}
          initial="hidden"
          animate="show"
          className="flex flex-col items-start"
        >
          <motion.span
            variants={fadeUp}
            className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs tracking-wider text-primary-light uppercase"
          >
            <Sparkles className="size-3.5 text-accent" />
            {profile.availability}
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="font-display text-5xl leading-[1.05] font-bold tracking-tight text-white sm:text-6xl xl:text-7xl"
          >
            Hi, I&apos;m
            <span className="text-gradient block"> {profile.name}</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-5 font-display text-2xl font-medium text-white/85 sm:text-3xl"
          >
            Software Engineer
            <span className="text-white/40"> · </span>
            <span className="text-secondary-light">
              <TypeAnimation
                sequence={typedRoles}
                wrapper="span"
                speed={40}
                repeat={Infinity}
                cursor
                style={{ display: 'inline-block' }}
              />
            </span>
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/55 md:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap items-center gap-4"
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

          <motion.div variants={fadeUp} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <SocialLinks />
            <span className="hidden font-mono text-xs tracking-widest text-white/30 uppercase sm:inline">
              @rizkypratama
            </span>
          </motion.div>
        </motion.div>

        <HeroVisual />
      </div>

      {!reduced && <ScrollIndicator />}
    </section>
  )
}
