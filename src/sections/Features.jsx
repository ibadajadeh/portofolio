import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ChevronDown,
  ChevronUp,
  Code2,
  Database,
  Layers,
  Layout,
  Maximize2,
  Minimize2,
  Server,
  Wrench,
  Zap,
} from 'lucide-react'
import { skillCategories } from '../data/skills'
import { useProjects } from '../hooks/useProjects'
import SectionHeading from '../components/ui/SectionHeading'
import { EASE, fadeUp, staggerContainer } from '../utils/motion'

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

const categoryIcons = {
  layout: Layout,
  server: Server,
  database: Database,
  wrench: Wrench,
}

function normalizeTech(str) {
  return str.trim().toLowerCase()
}

function matchesSkill(projectTech, skillName) {
  const a = normalizeTech(projectTech)
  const b = normalizeTech(skillName)
  if (a === b) return true
  if (b === 'php' && a.startsWith('php')) return true
  return false
}

export default function Features() {
  const [showStack, setShowStack] = useState(false)
  const [expandedId, setExpandedId] = useState(null)
  const { projects } = useProjects()

  const skillUsage = useMemo(() => {
    const map = new Map()
    skillCategories.forEach((cat) => {
      cat.skills.forEach((skill) => {
        const names = projects
          .filter((p) => p.tech?.some((t) => matchesSkill(t, skill.name)))
          .map((p) => p.title)
        map.set(skill.name, names)
      })
    })
    return map
  }, [projects])

  const hasExpanded = expandedId !== null

  return (
    <section id="features" className="relative scroll-mt-20 bg-surface py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Features"
          title="Why Work"
          highlight="With Me"
          description="Core engineering principles and technical capabilities behind every web application I design and ship."
        />

        {/* Wireframe: 3 side-by-side cards (icon, title, description) */}
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid gap-6 md:grid-cols-3"
        >
          {pillars.map((item) => {
            const Icon = item.icon
            return (
              <motion.article
                key={item.title}
                variants={fadeUp}
                className="flex flex-col items-center rounded-[12px] border border-line bg-background p-7 text-center transition-colors duration-200 hover:border-primary"
              >
                <span className="flex size-12 items-center justify-center rounded-xl border border-line-strong bg-surface text-primary">
                  <Icon className="size-6" strokeWidth={1.8} />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </motion.article>
            )
          })}
        </motion.div>

        {/* Preserved interactive Tools & Technologies explorer */}
        <div className="mt-10 flex flex-col items-center">
          <button
            type="button"
            onClick={() => setShowStack((prev) => !prev)}
            aria-expanded={showStack}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line-strong bg-background px-5 py-2.5 text-xs font-semibold tracking-wider text-ink uppercase transition-colors hover:border-primary hover:text-primary"
          >
            <span>{showStack ? 'Hide Tools & Technologies' : 'Explore Tools & Technologies'}</span>
            {showStack ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
          </button>

          {showStack && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="mt-8 w-full"
            >
              <div className="mb-6 text-center">
                <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
                  Tools &amp; Technologies
                </h3>
                <p className="mt-1 text-sm text-muted">
                  Click any category below to expand and see where each technology is used.
                </p>
              </div>

              <div className="grid grid-cols-12 gap-5">
                {skillCategories.map((category, idx) => {
                  const Icon = categoryIcons[category.icon]
                  const isExpanded = expandedId === category.id

                  const gridSpan = isExpanded
                    ? 'order-first col-span-12'
                    : hasExpanded
                      ? 'col-span-12 sm:col-span-4'
                      : 'col-span-12 sm:col-span-6 lg:col-span-3'

                  if (isExpanded) {
                    return (
                      <article
                        key={category.id}
                        className={`${gridSpan} rounded-[12px] border border-primary bg-background p-6 transition-colors duration-200 sm:p-8`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
                          <div className="flex items-center gap-4">
                            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-on-primary">
                              <Icon className="size-5" strokeWidth={1.8} />
                            </span>
                            <div>
                              <span className="text-xs font-semibold tracking-wider text-primary uppercase">
                                {String(idx + 1).padStart(2, '0')} // Category
                              </span>
                              <h4 className="mt-0.5 font-display text-xl font-bold text-ink sm:text-2xl">
                                {category.title}
                              </h4>
                              <p className="mt-1 text-sm text-muted">
                                {category.description}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => setExpandedId(null)}
                            aria-label={`Collapse ${category.title}`}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line-strong bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-primary hover:bg-primary hover:text-on-primary"
                          >
                            <Minimize2 className="size-3.5" />
                            <span>Close</span>
                          </button>
                        </div>

                        <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                          {category.skills.map((skill) => {
                            const matchedProjects = skillUsage.get(skill.name) ?? []
                            return (
                              <div
                                key={skill.name}
                                className="flex flex-col justify-between gap-3 rounded-[12px] border border-line bg-surface p-4 transition-colors duration-200 hover:border-primary"
                              >
                                <div className="flex items-center gap-3">
                                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-background text-xs font-bold text-primary">
                                    {skill.code}
                                  </span>
                                  <div>
                                    <p className="font-display text-base font-bold text-ink">
                                      {skill.name}
                                    </p>
                                    <p className="text-[11px] font-medium tracking-wider text-muted uppercase">
                                      {skill.role}
                                    </p>
                                  </div>
                                </div>

                                <div className="border-t border-line pt-2.5">
                                  {matchedProjects.length > 0 ? (
                                    <p className="text-xs text-muted">
                                      <span className="text-[11px] font-semibold text-primary uppercase">
                                        Used in:{' '}
                                      </span>
                                      <span className="font-medium text-ink">
                                        {matchedProjects.join(', ')}
                                      </span>
                                    </p>
                                  ) : (
                                    <p className="text-[11px] text-faint">
                                      Core workflow &amp; daily toolkit
                                    </p>
                                  )}
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </article>
                    )
                  }

                  return (
                    <article
                      key={category.id}
                      onClick={() => setExpandedId(category.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          setExpandedId(category.id)
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-expanded={false}
                      aria-label={`Expand ${category.title} skills`}
                      className={`${gridSpan} group flex cursor-pointer flex-col justify-between rounded-[12px] border border-line bg-background p-6 transition-colors duration-200 hover:border-primary`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="flex size-10 items-center justify-center rounded-xl border border-line bg-surface text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-on-primary">
                            <Icon className="size-5" strokeWidth={1.8} />
                          </span>
                          <span className="flex items-center gap-2 text-xs font-medium text-faint">
                            <span>{String(idx + 1).padStart(2, '0')}</span>
                            <Maximize2 className="size-3.5 transition-transform duration-200 group-hover:scale-110 group-hover:text-primary" />
                          </span>
                        </div>

                        <h4 className="mt-5 font-display text-lg font-bold text-ink transition-colors group-hover:text-primary">
                          {category.title}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted">
                          {category.description}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {category.skills.map((skill) => (
                            <span
                              key={skill.name}
                              className="rounded-md border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink"
                            >
                              {skill.name}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-[11px] font-medium tracking-wider text-muted uppercase">
                        <span>{category.skills.length} tools</span>
                        <span className="text-primary">Expand &rarr;</span>
                      </div>
                    </article>
                  )
                })}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}
