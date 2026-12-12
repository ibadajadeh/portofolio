import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Database, Layout, Maximize2, Minimize2, Server, Wrench } from 'lucide-react'
import { skillCategories } from '../data/skills'
import { useProjects } from '../hooks/useProjects'
import { EASE } from '../utils/motion'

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

export default function Skills() {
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
    <section id="skills" className="relative scroll-mt-20 bg-surface py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="mb-10">
          <span className="font-mono text-xs tracking-widest text-primary uppercase">
            02 // Technical Stack
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Tools &amp; Technologies
          </h2>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
            Click any card below to expand and see where each technology is used.
          </p>
        </div>

        {/* Stable 12-column CSS grid — cards never unmount or disappear */}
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
                  className={`${gridSpan} rounded-3xl border-2 border-primary/45 bg-white p-6 shadow-card-hover transition-all duration-300 sm:p-9`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
                    <div className="flex items-center gap-4">
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
                        <Icon className="size-6" strokeWidth={1.8} />
                      </span>
                      <div>
                        <span className="font-mono text-xs font-semibold text-primary">
                          {String(idx + 1).padStart(2, '0')} // CATEGORY
                        </span>
                        <h3 className="mt-0.5 font-display text-2xl font-bold text-ink sm:text-3xl">
                          {category.title}
                        </h3>
                        <p className="mt-1 text-sm text-muted">
                          {category.description}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setExpandedId(null)}
                      aria-label={`Collapse ${category.title}`}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line-strong bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-primary hover:bg-primary hover:text-white"
                    >
                      <Minimize2 className="size-3.5" />
                      <span>Close</span>
                    </button>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3"
                  >
                    {category.skills.map((skill, sIdx) => {
                      const matchedProjects = skillUsage.get(skill.name) ?? []
                      return (
                        <div
                          key={skill.name}
                          className="flex flex-col justify-between gap-3 rounded-2xl border border-line bg-surface p-4 transition-colors duration-200 hover:border-primary/40 hover:bg-white"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-line bg-white font-mono text-xs font-bold text-primary">
                                {skill.code}
                              </span>
                              <div>
                                <p className="font-display text-base font-bold text-ink">
                                  {skill.name}
                                </p>
                                <p className="font-mono text-[10px] tracking-wider text-muted uppercase">
                                  {skill.role}
                                </p>
                              </div>
                            </div>

                            <span className="rounded-full bg-primary-tint px-2.5 py-0.5 font-mono text-xs font-semibold text-primary tabular-nums">
                              {skill.level}%
                            </span>
                          </div>

                          {/* Flat solid progress bar */}
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-alt">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${skill.level}%` }}
                              transition={{
                                duration: 0.6,
                                delay: sIdx * 0.05,
                                ease: EASE,
                              }}
                              className="h-full rounded-full bg-primary"
                            />
                          </div>

                          <div className="border-t border-line/80 pt-2">
                            {matchedProjects.length > 0 ? (
                              <p className="text-xs text-muted">
                                <span className="font-mono text-[10px] font-semibold text-primary uppercase">
                                  Used in:{' '}
                                </span>
                                <span className="font-medium text-ink">
                                  {matchedProjects.join(', ')}
                                </span>
                              </p>
                            ) : (
                              <p className="font-mono text-[10px] text-faint">
                                Core workflow &amp; daily toolkit
                              </p>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </motion.div>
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
                className={`${gridSpan} group flex cursor-pointer flex-col justify-between rounded-3xl border border-line bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-primary/50 hover:shadow-card-hover`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex size-10 items-center justify-center rounded-xl border border-line bg-surface text-primary transition-colors group-hover:border-primary/30 group-hover:bg-primary group-hover:text-white">
                      <Icon className="size-5" strokeWidth={1.8} />
                    </span>
                    <span className="flex items-center gap-2 font-mono text-xs text-faint">
                      <span>{String(idx + 1).padStart(2, '0')}</span>
                      <Maximize2 className="size-3.5 transition-transform duration-200 group-hover:scale-110 group-hover:text-primary" />
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-ink transition-colors group-hover:text-primary">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {category.description}
                  </p>

                  {/* Percentage progress bars inside each category card */}
                  <div className="mt-5 flex flex-col gap-3">
                    {category.skills.map((skill, sIdx) => (
                      <div key={skill.name}>
                        <div className="mb-1 flex items-center justify-between text-xs">
                          <span className="font-medium text-ink">
                            {skill.name}
                          </span>
                          <span className="font-mono text-[11px] font-medium text-primary tabular-nums">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-alt">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{
                              duration: 0.7,
                              delay: sIdx * 0.06,
                              ease: EASE,
                            }}
                            className="h-full rounded-full bg-primary"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-line pt-4 font-mono text-[10px] tracking-wider text-muted uppercase">
                  <span>{category.skills.length} tools</span>
                  <span className="text-primary transition-transform duration-200 group-hover:translate-x-0.5">
                    Expand &rarr;
                  </span>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
