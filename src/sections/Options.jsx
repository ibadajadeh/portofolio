import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, FolderKanban } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useProjects } from '../hooks/useProjects'
import SectionHeading from '../components/ui/SectionHeading'
import ProjectModal from '../components/ui/ProjectModal'
import { fadeUp, staggerContainer } from '../utils/motion'

export default function Options() {
  const { projects } = useProjects()
  const [selected, setSelected] = useState(null)
  const [showAll, setShowAll] = useState(false)

  const displayed = showAll ? projects : projects.slice(0, 3)

  return (
    <section id="options" className="relative scroll-mt-20 bg-background py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Options"
          title="Projects I&apos;ve"
          highlight="Built"
          description="A selection of web applications and platforms I've designed and engineered."
        />

        {projects.length === 0 ? (
          <p className="py-12 text-center text-sm text-muted">
            No projects added yet.
          </p>
        ) : (
          <>
            {/* Wireframe: 3 circular images with title and small link underneath */}
            <motion.div
              variants={staggerContainer(0.08)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              className="grid gap-10 md:grid-cols-3"
            >
              {displayed.map((project) => (
                <motion.article
                  key={project.id}
                  variants={fadeUp}
                  className="group flex flex-col items-center text-center"
                >
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    aria-label={`Open ${project.title} details`}
                    className="relative size-48 cursor-pointer overflow-hidden rounded-full border-2 border-line-strong bg-surface transition-colors duration-200 hover:border-primary focus-visible:outline-primary sm:size-52"
                  >
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      loading="lazy"
                      width={400}
                      height={400}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </button>

                  <h3 className="mt-6 font-display text-xl font-bold text-ink">
                    {project.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 max-w-xs text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>

                  <div className="mt-4 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold tracking-wider text-primary uppercase underline-offset-4 transition-colors hover:text-primary-light hover:underline"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="size-3.5" />
                    </button>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-medium text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
                    >
                      GitHub
                    </a>
                  </div>
                </motion.article>
              ))}
            </motion.div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              {projects.length > 3 && (
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line-strong bg-surface px-5 py-2 text-xs font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
                >
                  {showAll ? 'Show Top 3 Projects' : `View All Projects (${projects.length})`}
                </button>
              )}
              <Link
                to="/admin/projects"
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-ink"
              >
                <FolderKanban className="size-3.5 text-primary" />
                <span>Manage Projects</span>
              </Link>
            </div>
          </>
        )}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
