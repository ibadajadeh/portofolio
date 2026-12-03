import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowRight, Briefcase, Calendar } from 'lucide-react'
import { experience } from '../data/experience'
import SectionHeading from '../components/ui/SectionHeading'
import Chip from '../components/ui/Chip'
import Reveal from '../components/ui/Reveal'
import { scrollToTarget } from '../utils/scroll'
import { EASE } from '../utils/motion'

export default function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.55'],
  })
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 22,
    mass: 0.6,
  })

  return (
    <section id="experience" className="relative scroll-mt-20">
      {/* BAND 6 (Wireframe): Full-width Gray Callout Banner with flat geometric quarter-circles */}
      <div className="relative overflow-hidden bg-surface-alt py-16 md:py-20">
        {/* Flat solid quarter-circle geometric accents (zero gradients) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-20 size-72 rounded-full bg-surface md:size-96"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-20 size-64 rounded-full bg-surface md:size-80"
        />

        <Reveal variant="up" className="relative z-10 mx-auto max-w-3xl px-5 text-center">
          <p className="font-mono text-[11px] tracking-widest text-primary uppercase">
            Open for Collaboration
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
            Have a project or team role in mind? Let&apos;s build something dependable together.
          </h2>
          <div className="mt-6">
            <button
              type="button"
              onClick={() => scrollToTarget('#contact')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line-strong bg-white px-7 py-2.5 text-sm font-semibold text-ink shadow-sm transition-colors hover:border-primary hover:bg-primary hover:text-white"
            >
              Get in Touch
              <ArrowRight className="size-4" />
            </button>
          </div>
        </Reveal>
      </div>

      {/* Career Milestones Timeline */}
      <div className="bg-surface py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="Career path"
            title="Experience &"
            highlight="Milestones"
            description="Roles and teams that shaped how I design, architect, and ship software."
          />

          <div ref={ref} className="relative">
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-[26px] w-px bg-line-strong md:left-1/2 md:-translate-x-1/2"
            />
            <motion.div
              aria-hidden="true"
              style={{ scaleY }}
              className="absolute top-0 bottom-0 left-[26px] w-px origin-top bg-primary md:left-1/2 md:-translate-x-1/2"
            />

            <ul className="flex flex-col gap-10 md:gap-14">
              {experience.map((item, i) => {
                const left = i % 2 === 0
                return (
                  <li
                    key={item.role}
                    className="relative pl-14 md:grid md:grid-cols-2 md:gap-12 md:pl-0"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute top-7 left-[26px] -translate-x-1/2 md:left-1/2"
                    >
                      <span className="flex size-4 items-center justify-center rounded-full border-2 border-white bg-primary shadow-sm" />
                    </div>

                    <div className={left ? '' : 'md:order-2 md:text-right'}>
                      <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1 font-mono text-xs font-medium text-ink">
                        <Calendar className="size-3.5 text-primary" />
                        {item.period}
                      </span>
                    </div>

                    <div className={left ? 'md:order-2' : 'md:order-1'}>
                      <motion.div
                        initial={{ opacity: 0, x: left ? 24 : -24, y: 12 }}
                        whileInView={{ opacity: 1, x: 0, y: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className="rounded-2xl border border-line bg-white p-6 shadow-card transition-shadow duration-200 hover:border-line-strong hover:shadow-card-hover sm:p-7"
                      >
                        <h3 className="font-display text-lg font-bold text-ink">
                          {item.role}
                        </h3>
                        <p className="mt-1 flex items-center gap-2 text-xs font-medium text-primary">
                          <Briefcase className="size-3.5 shrink-0" />
                          {item.company}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-muted">
                          {item.description}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <Chip key={tag}>{tag}</Chip>
                          ))}
                        </div>
                      </motion.div>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
