import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Database,
  Download,
  Layout,
  MapPin,
  RotateCcw,
  Server,
  Wrench,
} from 'lucide-react'
import foto from '../assets/foto.svg'
import { profile } from '../data/profile'
import { skillCategories } from '../data/skills'
import { scrollToTarget } from '../utils/scroll'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import Button from '../components/ui/Button'
import SocialLinks from '../components/ui/SocialLinks'
import { EASE, staggerContainer, fadeUp } from '../utils/motion'

const categoryIcons = {
  layout: Layout,
  server: Server,
  database: Database,
  wrench: Wrench,
}

function QrCodeStamp() {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <div className="flex size-11 items-center justify-center rounded-xl border border-line-strong bg-surface p-1.5">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-full text-ink"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <path d="M7 7h.01M17 7h.01M7 17h.01M14 14h3v3h-3zM17 17h3v3h-3zM14 17h.01M17 14h3" />
        </svg>
      </div>
      <span className="font-mono text-[8px] tracking-wider text-faint uppercase">Scan</span>
    </div>
  )
}

function InteractiveArchProfile() {
  const [isFlipped, setIsFlipped] = useState(false)
  const reduced = usePrefersReducedMotion()
  const isDraggingRef = useRef(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 420, damping: 26 })
  const springY = useSpring(y, { stiffness: 420, damping: 26 })
  const rotateZ = useTransform(springX, [-100, 100], [-10, 10])

  const wireAnchorX = 160
  const wireAnchorY = 4
  const cordEndX = useTransform(springX, (val) => wireAnchorX + val)
  const cordEndY = useTransform(springY, (val) => 30 + val)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
      className="relative mx-auto flex w-full max-w-[min(90vw,24rem)] flex-col items-center select-none"
    >
      {/* 1. FLAT HANGING CORD & TOP ANCHOR BAR */}
      <div className="pointer-events-none relative z-20 h-8 w-full overflow-visible">
        <svg
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 overflow-visible"
          style={{ width: 320, height: 280 }}
          viewBox="0 0 320 280"
        >
          <line
            x1="40"
            y1={wireAnchorY}
            x2="280"
            y2={wireAnchorY}
            stroke="#cfcfc8"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <motion.line
            x1={wireAnchorX}
            y1={wireAnchorY}
            x2={cordEndX}
            y2={cordEndY}
            stroke="#5c5f58"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* 2. DRAGGABLE ARCH + CIRCLE COMPOSITE */}
      <motion.div
        drag={!reduced}
        dragSnapToOrigin
        dragElastic={0.4}
        dragConstraints={{ top: 0, bottom: 200, left: -80, right: 80 }}
        style={{
          x: springX,
          y: springY,
          rotate: rotateZ,
          transformOrigin: 'top center',
          perspective: 1200,
        }}
        onDragStart={() => {
          isDraggingRef.current = true
        }}
        onDragEnd={() => {
          window.setTimeout(() => {
            isDraggingRef.current = false
          }, 120)
        }}
        className="relative -mt-1 w-full cursor-grab active:cursor-grabbing"
      >
        {/* Flat solid pin positioned cleanly above the Arch apex */}
        <div className="pointer-events-none absolute -top-5 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center">
          <div className="flex size-4 items-center justify-center rounded-full border-2 border-ink bg-white shadow-sm">
            <div className="size-1.5 rounded-full bg-primary" />
          </div>
          <div className="h-2.5 w-1 rounded-b-sm bg-ink" />
        </div>

        {/* 3. 3D FLIPPABLE ARCH PROFILE CARD (Grid overlay ensures identical height, zero bottom clipping!) */}
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
          style={{ transformStyle: 'preserve-3d' }}
          className="group relative grid w-full"
          onClick={() => {
            if (!isDraggingRef.current) {
              setIsFlipped((prev) => !prev)
            }
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              setIsFlipped((prev) => !prev)
            }
          }}
          aria-label={isFlipped ? 'Klik untuk kembali ke foto profil' : 'Tarik atau klik profil untuk melihat skills'}
        >
          {/* ==================== FRONT SIDE: ARCH PORTRAIT ==================== */}
          <div
            style={{ backfaceVisibility: 'hidden' }}
            className="col-start-1 row-start-1 flex w-full flex-col justify-between overflow-hidden rounded-t-[192px] rounded-b-3xl border border-line-strong bg-surface-alt p-4 shadow-card transition-shadow duration-300 hover:shadow-card-hover"
          >
            {/* Portrait Image inside Arch */}
            <div className="relative flex-1 overflow-hidden rounded-t-[176px] rounded-b-2xl bg-surface-muted">
              <img
                src={foto}
                alt={`Portrait of ${profile.name}`}
                width={600}
                height={600}
                fetchPriority="high"
                className="pointer-events-none h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>

            {/* Bottom info & action row (padded left so overlapping circle never hides text!) */}
            <div className="mt-4 flex items-center justify-between gap-2 pr-1 pb-1 pl-24 sm:pl-26">
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-bold text-ink sm:text-base">
                  {profile.name}
                </p>
                <p className="font-mono text-[10px] tracking-wider text-muted uppercase">
                  Click to view skills
                </p>
              </div>
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-45">
                <ArrowUpRight className="size-4" />
              </span>
            </div>
          </div>

          {/* ==================== BACK SIDE: MATCHING ARCH SKILLS PASS (Zero Gradients) ==================== */}
          <div
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
            className="col-start-1 row-start-1 flex w-full flex-col justify-between overflow-hidden rounded-t-[192px] rounded-b-3xl border border-line-strong bg-white shadow-card-hover"
          >
            {/* TOP ARCH DOME HEADER (Solid Olive Green — fits smoothly inside 192px arch curve) */}
            <div className="relative flex flex-col items-center bg-primary px-6 pt-8 pb-5 text-center text-white">
              {/* Subtle arch punch slot */}
              <div className="mb-3 h-1.5 w-8 rounded-full bg-white/30" />

              {/* Centered Avatar */}
              <div className="size-14 overflow-hidden rounded-full border-2 border-white bg-surface-alt shadow-sm">
                <img
                  src={foto}
                  alt={`Avatar of ${profile.name}`}
                  width={120}
                  height={120}
                  className="pointer-events-none h-full w-full object-cover"
                />
              </div>

              <h4 className="mt-2.5 font-display text-base font-bold tracking-tight text-white">
                {profile.name}
              </h4>
              <div className="mt-0.5 flex items-center justify-center gap-1 text-[11px] text-white/85">
                <MapPin className="size-3 shrink-0" />
                <span>{profile.role} · {profile.location}</span>
              </div>
            </div>

            {/* MIDDLE BODY: Categorized 2x2 Tech Stack Cards */}
            <div className="flex flex-1 flex-col justify-between px-4 pt-3.5 pb-4">
              <div className="mb-2 flex items-center justify-between px-1">
                <span className="font-mono text-[10px] font-semibold tracking-widest text-primary uppercase">
                  Tech Stack &amp; Skills
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setIsFlipped(false)
                  }}
                  aria-label="Kembali ke foto profil"
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-line bg-surface px-2.5 py-1 text-[10px] font-medium text-ink transition-colors hover:border-primary hover:text-primary"
                >
                  <RotateCcw className="size-2.5" />
                  <span>Photo</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {skillCategories.map((cat) => {
                  const Icon = categoryIcons[cat.icon]
                  return (
                    <div
                      key={cat.id}
                      className="flex flex-col gap-1.5 rounded-2xl border border-line bg-surface p-2.5"
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="flex size-5 shrink-0 items-center justify-center rounded-md bg-white text-primary shadow-xs">
                          <Icon className="size-3" />
                        </span>
                        <span className="font-mono text-[10px] font-semibold tracking-wider text-ink uppercase">
                          {cat.title}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {cat.skills.map((s) => (
                          <span
                            key={s.name}
                            className="rounded-md border border-line bg-white px-1.5 py-0.5 text-[10px] font-medium text-ink/85"
                          >
                            {s.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* BOTTOM FOOTER: Email + Detail Skills CTA + QR (completely unobstructed!) */}
              <div className="mt-3 flex items-end justify-between border-t border-line pt-3">
                <div className="min-w-0 pr-2 text-left">
                  <p className="font-mono text-[9px] font-semibold tracking-wider text-faint uppercase">
                    GET IN TOUCH
                  </p>
                  <p className="mt-0.5 truncate text-[11px] font-medium text-ink">
                    {profile.email}
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      scrollToTarget('#skills')
                    }}
                    className="mt-2 inline-flex cursor-pointer items-center gap-1 rounded-full bg-primary px-3 py-1 text-[11px] font-medium text-white transition-colors hover:bg-primary-hover"
                  >
                    <span>Detail Skills</span>
                    <ArrowDown className="size-3" />
                  </button>
                </div>

                <QrCodeStamp />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Overlapping Circular Accent Badge — visible on front, smoothly retracts on flip so Back footer stays 100% clear! */}
        <AnimatePresence>
          {!isFlipped && (
            <motion.button
              key="exp-circle"
              type="button"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.75 }}
              transition={{ duration: 0.25, ease: EASE }}
              onClick={() => {
                if (!isDraggingRef.current) {
                  setIsFlipped(true)
                }
              }}
              aria-label="Open skills stack"
              className="absolute -bottom-4 -left-4 z-30 flex size-24 cursor-pointer flex-col items-center justify-center rounded-full border-4 border-white bg-surface text-center shadow-card transition-transform duration-300 hover:scale-105 sm:-left-6 sm:size-26"
            >
              <span className="font-display text-xl font-bold text-ink">
                {profile.yearsExperience}+
              </span>
              <span className="font-mono text-[9px] leading-tight tracking-wider text-muted uppercase">
                Years Exp.
              </span>
              <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-primary-tint px-2 py-0.5 text-[9px] font-semibold text-primary">
                <span className="size-1.5 rounded-full bg-primary" />
                Open
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>

      <p className="mt-7 font-mono text-[10px] tracking-widest text-faint uppercase">
        DRAG TO PULL &middot; CLICK / TAP TO FLIP
      </p>
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[88vh] items-center bg-background pt-28 pb-16 md:pt-32 md:pb-24">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <motion.div
          variants={staggerContainer(0.08, 0.08)}
          initial="hidden"
          animate="show"
          className="flex flex-col items-start"
        >
          {/* Subtle availability pill */}
          <motion.div
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-primary-tint px-3.5 py-1.5 text-xs font-medium text-primary"
          >
            <span className="size-2 rounded-full bg-primary" />
            <span>{profile.availability}</span>
          </motion.div>

          {/* Editorial Headline */}
          <motion.h1
            variants={fadeUp}
            className="font-display text-4xl leading-[1.08] font-bold tracking-tight text-ink sm:text-5xl xl:text-6xl"
          >
            Hi, I&apos;m{' '}
            <span className="block text-primary">{profile.name}</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-4 font-display text-xl font-medium text-ink/80 sm:text-2xl"
          >
            Software Engineer &amp; Frontend Developer
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-lg text-base leading-relaxed text-muted"
          >
            Specializing in modern web applications, responsive user interfaces, and scalable architectures with React, Laravel, and Tailwind CSS.
          </motion.p>

          {/* Solid Olive-Green Pill CTA + Outline Pill */}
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

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-4">
            <SocialLinks />
            <span className="font-mono text-xs tracking-wider text-faint">
              github.com/ibadajadeh
            </span>
          </motion.div>
        </motion.div>

        <InteractiveArchProfile />
      </div>
    </section>
  )
}
