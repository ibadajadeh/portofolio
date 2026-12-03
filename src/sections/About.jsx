import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Code2, Layers, Zap } from 'lucide-react'
import { profile } from '../data/profile'
import { skillCategories } from '../data/skills'
import { certificates } from '../data/certificates'
import { useProjects } from '../hooks/useProjects'
import Reveal from '../components/ui/Reveal'
import CountUp from '../components/ui/CountUp'
import { staggerContainer, fadeUp } from '../utils/motion'

const pillars = [
  {
    icon: Code2,
    title: 'Clean Architecture',
    description:
      'Modular, readable, and maintainable codebases built for long-term scalability.',
  },
  {
    icon: Zap,
    title: 'Fast & Responsive UI',
    description:
      'Accessible interfaces crafted with careful attention to speed and interaction.',
  },
  {
    icon: Layers,
    title: 'Full-Stack Delivery',
    description:
      'End-to-end engineering from UI layout and state management to REST APIs and databases.',
  },
]

export default function About() {
  const { projects } = useProjects()

  const liveStats = useMemo(() => {
    const uniqueTech = new Set()
    skillCategories.forEach((cat) => {
      cat.skills.forEach((s) => uniqueTech.add(s.name.trim().toLowerCase()))
    })
    projects.forEach((p) => {
      p.tech?.forEach((t) => uniqueTech.add(t.trim().toLowerCase()))
    })

    return [
      { label: 'Projects Built', value: projects.length, suffix: '' },
      { label: 'Years Coding', value: profile.yearsExperience, suffix: '+' },
      { label: 'Technologies', value: uniqueTech.size, suffix: '' },
      { label: 'Certificates', value: certificates.length, suffix: '' },
    ]
  }, [projects])

  return (
    <section id="about" className="relative scroll-mt-20">
      {/* BAND 2 (Wireframe): Medium-Light Gray Band with geometric circle cutouts on left */}
      <div className="relative overflow-hidden bg-surface-alt py-20 md:py-24">
        {/* Flat solid decorative geometric circle cutouts on the left (zero gradients) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 size-[24rem] rounded-full bg-surface md:size-[30rem]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 left-24 size-64 rounded-full bg-surface-muted/70 md:left-40 md:size-80"
        />

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <Reveal variant="left" className="hidden lg:block">
            <div className="flex flex-col gap-3">
              <span className="font-mono text-xs tracking-widest text-primary uppercase">
                ABOUT ME // {profile.firstName.toUpperCase()}
              </span>
              <h2 className="font-display text-4xl leading-tight font-bold text-ink">
                Turning real problems into dependable software.
              </h2>
            </div>
          </Reveal>

          <Reveal variant="right">
            <div className="rounded-3xl border border-line-strong/50 bg-white p-7 shadow-card sm:p-10">
              <span className="font-mono text-[11px] tracking-widest text-primary uppercase lg:hidden">
                ABOUT ME // {profile.firstName.toUpperCase()}
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-ink lg:mt-0">
                {profile.firstName}.dev
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-ink/85 sm:text-base">
                {profile.biography[0]}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {profile.biography[1]}
              </p>

              {/* 4 Live Realtime Stat Tiles computed from portfolio data */}
              <motion.div
                variants={staggerContainer(0.06)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-40px' }}
                className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4"
              >
                {liveStats.map((s) => (
                  <motion.div
                    key={s.label}
                    variants={fadeUp}
                    className="rounded-2xl border border-line bg-surface px-3 py-4 text-center"
                  >
                    <span className="block font-display text-2xl font-bold text-ink tabular-nums">
                      <CountUp end={s.value} suffix={s.suffix} duration={1.2} />
                    </span>
                    <span className="mt-1 block text-[10px] font-medium tracking-wider text-muted uppercase">
                      {s.label}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* BAND 3 (Wireframe): White Band — "Why work with me?" 3 centered icon pillars */}
      <div className="bg-background py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <Reveal variant="up" className="mb-14 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1 font-mono text-[11px] tracking-widest text-primary uppercase">
              <span className="size-1.5 rounded-full bg-primary" />
              Principles
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Why work with me?
            </h2>
          </Reveal>

          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            className="grid gap-10 md:grid-cols-3"
          >
            {pillars.map((item) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  className="flex flex-col items-center text-center"
                >
                  <span className="flex size-16 items-center justify-center rounded-full border border-line-strong bg-surface text-primary">
                    <Icon className="size-7" strokeWidth={1.7} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
