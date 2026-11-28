import { motion } from 'framer-motion'
import { Layout, Server, Database, Wrench } from 'lucide-react'
import { skillCategories } from '../data/skills'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import { staggerContainer, fadeUp, EASE } from '../utils/motion'

const categoryIcons = {
  layout: Layout,
  server: Server,
  database: Database,
  wrench: Wrench,
}

function CategoryCard({ category }) {
  const Icon = categoryIcons[category.icon]

  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: EASE }}
      className="glass group relative flex flex-col gap-5 overflow-hidden rounded-2xl p-6 shadow-card transition-all duration-300 hover:border-white/20 hover:shadow-card-hover"
    >
      <div className="flex items-center gap-3.5">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 shadow-sm transition-colors duration-300 group-hover:border-primary-light/40 group-hover:text-white">
          <Icon className="size-5" />
        </span>
        <div>
          <h3 className="font-display text-base font-semibold text-white">
            {category.title}
          </h3>
          <p className="text-xs text-slate-400">{category.description}</p>
        </div>
      </div>

      {/* Clean modern skill badges instead of arbitrary percentage bars */}
      <div className="flex flex-wrap gap-2 pt-1">
        {category.skills.map((skill) => (
          <span
            key={skill.name}
            className="inline-flex items-center rounded-lg border border-white/8 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors duration-200 hover:border-white/20 hover:bg-white/[0.07] hover:text-white"
          >
            {skill.name}
          </span>
        ))}
      </div>
    </motion.article>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Skills &"
          highlight="Technologies"
          description="A solid foundation across modern frontend, backend architectures, databases, and tooling."
        />

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
        >
          {skillCategories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </motion.div>

        <Reveal variant="up" delay={0.15} className="mt-8">
          <div className="glass overflow-hidden rounded-2xl px-6 py-4">
            <div className="flex w-max items-center gap-8 animate-marquee">
              {[...Array(2)].map((_, dup) => (
                <div
                  key={dup}
                  className="flex items-center gap-8"
                  aria-hidden={dup === 1}
                >
                  {[
                    'React',
                    'JavaScript',
                    'Tailwind CSS',
                    'Laravel',
                    'PHP',
                    'Node.js',
                    'MySQL',
                    'PostgreSQL',
                    'Git',
                    'REST APIs',
                    'Figma',
                  ].map((tech) => (
                    <span
                      key={`${dup}-${tech}`}
                      className="flex items-center gap-2.5 font-mono text-xs whitespace-nowrap text-slate-400 transition-colors hover:text-slate-200"
                    >
                      <span className="size-1 rounded-full bg-slate-500" />
                      {tech}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
