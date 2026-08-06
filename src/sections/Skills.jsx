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

function SkillRow({ skill, index, accent }) {
  return (
    <motion.div variants={fadeUp} className="group">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-medium text-white/85 transition-colors duration-300 group-hover:text-white">
          {skill.name}
        </span>
        <span className="font-mono text-xs text-white/40">{skill.level}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1.1, delay: index * 0.08, ease: EASE }}
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${accent}, rgba(255,255,255,0.85))`,
            boxShadow: `0 0 12px ${accent}66`,
          }}
        />
      </div>
    </motion.div>
  )
}

function CategoryCard({ category }) {
  const Icon = categoryIcons[category.icon]

  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="glass group relative flex flex-col gap-6 overflow-hidden rounded-3xl p-7 shadow-card transition-shadow duration-500 hover:shadow-card-hover sm:p-8"
      style={{ borderColor: 'var(--color-line)' }}
    >
      <div
        aria-hidden="true"
        className="absolute -top-16 -right-16 size-40 rounded-full opacity-0 blur-[70px] transition-opacity duration-700 group-hover:opacity-30"
        style={{ background: category.accent }}
      />
      <div className="flex items-center gap-4">
        <span
          className="flex size-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-card transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
          style={{
            background: `linear-gradient(135deg, ${category.accent}, #4c1d95)`,
            boxShadow: `0 0 22px ${category.accent}44`,
          }}
        >
          <Icon className="size-6" />
        </span>
        <div>
          <h3 className="font-display text-lg font-semibold text-white">
            {category.title}
          </h3>
          <p className="text-xs text-white/45">{category.description}</p>
        </div>
      </div>

      <div className="flex flex-col gap-5">
        {category.skills.map((skill, i) => (
          <SkillRow
            key={skill.name}
            skill={skill}
            index={i}
            accent={category.accent}
          />
        ))}
      </div>
    </motion.article>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="My technical"
          highlight="arsenal"
          description="The languages, frameworks and tools I reach for to turn ambitious ideas into dependable products."
        />

        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
        >
          {skillCategories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </motion.div>

        <Reveal variant="up" delay={0.15} className="mt-10">
          <div className="glass overflow-hidden rounded-3xl px-6 py-5">
            <div className="flex w-max items-center gap-10 animate-marquee">
              {[...Array(2)].map((_, dup) => (
                <div
                  key={dup}
                  className="flex items-center gap-10"
                  aria-hidden={dup === 1}
                >
                  {[
                    'React',
                    'TypeScript',
                    'Node.js',
                    'Tailwind CSS',
                    'PostgreSQL',
                    'Laravel',
                    'Framer Motion',
                    'Vite',
                    'Docker',
                    'REST APIs',
                  ].map((tech) => (
                    <span
                      key={`${dup}-${tech}`}
                      className="flex items-center gap-3 font-mono text-sm whitespace-nowrap text-white/45 transition-colors hover:text-white/80"
                    >
                      <span className="size-1.5 rounded-full bg-primary-light/70" />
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
