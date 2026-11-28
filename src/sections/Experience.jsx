import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Briefcase, Calendar } from 'lucide-react'
import { experience } from '../data/experience'
import SectionHeading from '../components/ui/SectionHeading'
import Chip from '../components/ui/Chip'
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
    <section id="experience" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Career path"
          title="Experience &"
          highlight="milestones"
          description="The journey so far — roles that shaped how I design, build and lead software."
        />

        <div ref={ref} className="relative">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[26px] w-px bg-white/10 md:left-1/2 md:-translate-x-1/2"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY }}
            className="absolute top-0 bottom-0 left-[26px] w-px origin-top bg-gradient-to-b from-primary to-primary-light md:left-1/2 md:-translate-x-1/2"
          />

          <ul className="flex flex-col gap-12 md:gap-16">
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
                    <span className="relative flex size-4 items-center justify-center">
                      <span className="relative inline-flex size-2.5 rounded-full bg-primary-light shadow-sm" />
                    </span>
                  </div>

                  <div className={left ? '' : 'md:order-2 md:text-right'}>
                    <span className="glass mb-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-xs text-slate-300">
                      <Calendar className="size-3.5" />
                      {item.period}
                    </span>
                  </div>

                  <div className={left ? 'md:order-2' : 'md:order-1'}>
                    <motion.div
                      initial={{ opacity: 0, x: left ? 32 : -32, y: 16 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: true, margin: '-80px' }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="glass group relative rounded-2xl p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-card-hover sm:p-7"
                    >
                      <h3 className="font-display text-lg font-semibold text-white">
                        {item.role}
                      </h3>
                      <p className="mt-1 flex items-center gap-2 font-medium text-xs text-slate-300">
                        <Briefcase className="size-3.5 shrink-0 text-slate-400" />
                        {item.company}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-400">
                        {item.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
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
    </section>
  )
}
