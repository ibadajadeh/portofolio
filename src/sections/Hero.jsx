import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Download, MapPin, RotateCcw } from 'lucide-react'
import foto from '../assets/foto.svg'
import { profile } from '../data/profile'
import { skillCategories } from '../data/skills'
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

function QrCodeStamp() {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="flex size-14 items-center justify-center rounded-xl border border-white/20 bg-white/10 p-1.5 shadow-sm backdrop-blur-md transition-transform duration-300 hover:scale-105">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-full text-white"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <path d="M7 7h.01M17 7h.01M7 17h.01M14 14h3v3h-3zM17 17h3v3h-3zM14 17h.01M17 14h3" />
        </svg>
      </div>
      <span className="font-mono text-[9px] tracking-wider text-white/50 uppercase">Scan Me</span>
    </div>
  )
}

function HangingBadge() {
  const [isFlipped, setIsFlipped] = useState(false)
  const reduced = usePrefersReducedMotion()
  const isDraggingRef = useRef(false)

  // Motion physics for dragging and spring release
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 450, damping: 25 })
  const springY = useSpring(y, { stiffness: 450, damping: 25 })

  // Dynamic tilt when card is pulled sideways
  const rotateZ = useTransform(springX, [-100, 100], [-12, 12])

  // Center coordinate of the horizontal wire anchor is 160 in an SVG viewBox of 320px
  const wireAnchorX = 160
  const wireAnchorY = 4
  const cordEndX = useTransform(springX, (val) => wireAnchorX + val)
  const cordEndY = useTransform(springY, (val) => 26 + val)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
      className="relative mx-auto flex w-full max-w-[min(88vw,23rem)] flex-col items-center select-none"
    >
      {/* Subtle ambient backglow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-[110%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[90px]"
      />

      {/* 1. DYNAMIC CORD & HANGING WIRE (Stretches when pulled!) */}
      <div className="pointer-events-none relative z-20 h-7 w-full overflow-visible">
        <svg
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 overflow-visible"
          style={{ width: 320, height: 260 }}
          viewBox="0 0 320 260"
        >
          {/* Horizontal hanging wire across top */}
          <line
            x1="20"
            y1={wireAnchorY}
            x2="300"
            y2={wireAnchorY}
            stroke="rgba(255, 255, 255, 0.25)"
            strokeWidth="1.2"
          />

          {/* Dynamic elastic drop cord that stretches down to the card */}
          <motion.line
            x1={wireAnchorX}
            y1={wireAnchorY}
            x2={cordEndX}
            y2={cordEndY}
            stroke="rgba(255, 255, 255, 0.75)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* 2. DRAGGABLE & SNAP-BACK BADGE CONTAINER */}
      <motion.div
        drag={!reduced}
        dragSnapToOrigin
        dragElastic={0.4}
        dragConstraints={{ top: 0, bottom: 220, left: -90, right: 90 }}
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
        className="relative -mt-1.5 w-full cursor-grab active:cursor-grabbing"
      >
        {/* Metallic clamp attached to the badge hole that moves with the badge */}
        <div className="pointer-events-none absolute -top-4 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center">
          <div className="flex size-4 items-center justify-center rounded-full border border-white/50 bg-gradient-to-b from-zinc-200 to-zinc-400 shadow-md">
            <div className="size-1.5 rounded-full border border-zinc-500 bg-zinc-800" />
          </div>
          <div className="h-3 w-1 rounded-sm bg-gradient-to-b from-zinc-300 to-zinc-500 shadow-sm" />
        </div>

        {/* 3. 3D FLIPPABLE BADGE CARD */}
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
          style={{ transformStyle: 'preserve-3d' }}
          className="group relative w-full"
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
          aria-label={isFlipped ? 'Klik untuk kembali ke foto profil' : 'Tarik atau klik kartu profil untuk melihat skills'}
        >
          {/* ==================== FRONT SIDE: ID PASS (Studio Card) ==================== */}
          <div
            style={{ backfaceVisibility: 'hidden' }}
            className="relative flex min-h-[480px] w-full flex-col justify-between overflow-hidden rounded-[30px] border border-white/15 bg-zinc-950/80 p-5 shadow-2xl backdrop-blur-2xl transition-all duration-300 hover:border-white/30 hover:shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
          >
            {/* Lanyard punch-hole slot cutout */}
            <div className="mx-auto -mt-1.5 mb-3 h-2 w-11 rounded-full border border-white/20 bg-zinc-900 shadow-inner" />

            {/* Badge top label */}
            <div className="flex items-center justify-between px-1 pb-2">
              <span className="font-mono text-[10px] tracking-widest text-slate-400 uppercase">
                PROFILE // STUDIO
              </span>
              <span className="font-mono text-[10px] tracking-widest text-slate-400">
                #01
              </span>
            </div>

            {/* Profile portrait photo */}
            <div className="relative aspect-[4/4.1] w-full overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/60 shadow-inner">
              <img
                src={foto}
                alt={`Portrait of ${profile.name}`}
                width={600}
                height={600}
                fetchPriority="high"
                className="pointer-events-none h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Status pill inside photo */}
              <div className="glass absolute bottom-3 left-3 flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-medium text-emerald-300 backdrop-blur-md">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
                </span>
                <span>Open to work</span>
              </div>
            </div>

            {/* Name & Role info */}
            <div className="mt-4 px-1">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-bold tracking-tight text-white">
                  {profile.name}
                </h3>
              </div>
              <p className="mt-0.5 text-xs text-slate-400">
                {profile.role}
              </p>
            </div>

            {/* Bottom action bar */}
            <div className="mt-4 flex items-center justify-between border-t border-white/10 px-1 pt-3">
              <span className="font-mono text-[10px] tracking-wider text-slate-400 uppercase transition-colors group-hover:text-white">
                VIEW PROFILE &amp; SKILLS
              </span>
              <span className="flex size-7 items-center justify-center rounded-full bg-white text-zinc-950 shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-45">
                <ArrowUpRight className="size-3.5" />
              </span>
            </div>
          </div>

          {/* ==================== BACK SIDE: HOLOGRAPHIC SKILLS PASS ==================== */}
          <div
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
            className="absolute inset-0 flex h-full min-h-[480px] w-full flex-col justify-between overflow-hidden rounded-[30px] border border-white/20 p-5 shadow-2xl backdrop-blur-2xl transition-all duration-300 hover:border-white/35"
          >
            {/* Holographic Iridescent Gradient Mesh Background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(165,180,252,0.22),transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(110,231,183,0.18),transparent_50%),radial-gradient(ellipse_at_center,rgba(216,180,254,0.15),transparent_60%)] bg-zinc-950/92"
            />

            {/* Top punch-hole slot cutout */}
            <div className="mx-auto -mt-1.5 mb-2 h-2 w-11 rounded-full border border-white/20 bg-zinc-900 shadow-inner" />

            {/* Header: PROFILE // 01 & Flip Icon */}
            <div className="flex items-center justify-between border-b border-white/10 px-1 pb-2">
              <span className="font-mono text-[10px] tracking-widest text-slate-300 uppercase">
                PROFILE // 01
              </span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] tracking-widest text-slate-400">
                  #DEV
                </span>
                <span className="flex size-5 items-center justify-center rounded-full bg-white/10 text-white shadow-sm transition-transform group-hover:rotate-180">
                  <RotateCcw className="size-3" />
                </span>
              </div>
            </div>

            {/* Author summary row */}
            <div className="flex items-center gap-3 px-1 pt-2">
              <div className="relative size-10 shrink-0 overflow-hidden rounded-full border border-white/25 bg-zinc-800">
                <img
                  src={foto}
                  alt={`Avatar of ${profile.name}`}
                  width={80}
                  height={80}
                  className="pointer-events-none h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="truncate font-display text-sm font-bold text-white">
                  {profile.name}
                </h4>
                <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
                  <MapPin className="size-3 text-sky-400" />
                  <span>{profile.location}</span>
                </div>
              </div>
            </div>

            {/* Bio quote */}
            <p className="px-1 text-[11px] leading-relaxed text-slate-300/90 italic">
              &ldquo;Building modern, reliable web applications with clean code and intuitive UI.&rdquo;
            </p>

            {/* SELECTED SKILLS // TECH STACK (Categorized) */}
            <div className="my-1 space-y-2 rounded-2xl border border-white/10 bg-white/[0.03] p-3 backdrop-blur-md">
              <span className="font-mono text-[9px] font-semibold tracking-wider text-slate-400 uppercase">
                SELECTED SKILLS // STACK
              </span>

              <div className="space-y-1.5">
                {skillCategories.map((cat) => (
                  <div key={cat.id} className="flex items-baseline gap-1.5 text-[11px]">
                    <span className="w-16 shrink-0 font-mono text-[10px] text-slate-400">
                      {cat.title}:
                    </span>
                    <span className="font-medium text-slate-200">
                      {cat.skills.map((s) => s.name).join(' · ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Row: Contact & QR Code Stamp */}
            <div className="flex items-end justify-between border-t border-white/10 px-1 pt-3">
              <div className="min-w-0 text-left">
                <p className="font-mono text-[9px] font-semibold tracking-wider text-slate-400 uppercase">
                  LET&apos;S CONNECT
                </p>
                <p className="mt-0.5 truncate text-[11px] font-medium text-white">
                  {profile.email}
                </p>
                <p className="font-mono text-[10px] text-slate-400">
                  github.com/ibadajadeh
                </p>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    scrollToTarget('#skills')
                  }}
                  className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-primary-light transition-colors hover:text-white"
                >
                  <span>Buka detail Skills lengkap</span>
                  <ArrowDown className="size-3" />
                </button>
              </div>

              <QrCodeStamp />
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* STUDIO CAPTION BELOW CARD */}
      <p className="mt-4 font-mono text-[10px] tracking-widest text-white/40 uppercase">
        DRAG TO PULL &middot; CLICK / TAP TO FLIP
      </p>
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

        <HangingBadge />
      </div>

      {!reduced && <ScrollIndicator />}
    </section>
  )
}
