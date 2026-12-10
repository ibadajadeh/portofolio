import { motion } from 'framer-motion'
import { Code2, Layers, Zap } from 'lucide-react'
import Reveal from '../components/ui/Reveal'
import { fadeUp, staggerContainer } from '../utils/motion'

const pillars = [
  {
    icon: Code2,
    title: 'CLEAN ARCHITECTURE',
    meta: 'React · TypeScript · Laravel',
    description:
      'Modular, readable, and maintainable codebases built for long-term scalability and team collaboration.',
  },
  {
    icon: Zap,
    title: 'FAST & RESPONSIVE UI',
    meta: 'Tailwind CSS · Accessibility',
    description:
      'Accessible interfaces crafted with careful attention to speed, layout structure, and keyboard interaction.',
  },
  {
    icon: Layers,
    title: 'FULL-STACK DELIVERY',
    meta: 'REST APIs · MySQL · PostgreSQL',
    description:
      'End-to-end engineering from UI layout and state management to REST APIs, authentication, and relational databases.',
  },
]

export default function WhatIDo() {
  return (
    <section id="what-i-do" className="relative scroll-mt-20 bg-surface py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal variant="up" className="mb-12 text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            What I Do
          </h2>
          <div className="mx-auto mt-3 h-0.5 w-16 bg-primary" />
        </Reveal>

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid gap-8 md:grid-cols-3"
        >
          {pillars.map((item) => {
            const Icon = item.icon
            return (
              <motion.article
                key={item.title}
                variants={fadeUp}
                className="flex flex-col items-center text-center"
              >
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 border border-line-strong bg-background p-6 transition-colors duration-200 hover:border-primary">
                  <span className="flex size-14 items-center justify-center border border-line-strong bg-surface text-primary">
                    <Icon className="size-7" strokeWidth={1.7} />
                  </span>
                  <span className="text-xs font-medium tracking-wider text-muted uppercase">
                    {item.meta}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-base font-bold tracking-wider text-ink uppercase">
                  {item.title}
                </h3>

                <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
