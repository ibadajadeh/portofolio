import { motion } from 'framer-motion'
import { ArrowLeft, RotateCcw, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useProjects } from '../hooks/useProjects'
import ProjectForm from '../components/ui/ProjectForm'
import SectionHeading from '../components/ui/SectionHeading'
import Chip from '../components/ui/Chip'
import Button from '../components/ui/Button'
import { fadeUp, staggerContainer, EASE } from '../utils/motion'

export default function AdminProjects() {
  const { projects: items, addProject, removeProject, resetProjects } = useProjects()

  return (
    <section className="relative scroll-mt-24 bg-background py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Button variant="ghost" size="sm" as={Link} to="/">
            <ArrowLeft className="size-3.5" />
            Back to Portfolio
          </Button>
          <Button variant="ghost" size="sm" onClick={resetProjects}>
            <RotateCcw className="size-3.5" />
            Reset Default Projects
          </Button>
        </div>

        <SectionHeading
          eyebrow="Project manager"
          title="Manage"
          highlight="Projects"
          description="Changes here update the Projects section and portfolio statistics in real time."
        />

        <div className="relative overflow-hidden rounded-3xl border border-line bg-surface-alt p-7 shadow-card sm:p-10">
          <ProjectForm onAdd={addProject} />
        </div>

        <div className="mt-16">
          <h2 className="font-display text-xl font-bold text-ink">
            My projects ({items.length})
          </h2>

          <motion.div
            variants={staggerContainer(0.05)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {items.map((project) => (
              <motion.article
                key={project.id}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="group relative overflow-hidden rounded-2xl border border-line bg-white shadow-card transition-shadow duration-200 hover:border-line-strong hover:shadow-card-hover"
              >
                <button
                  type="button"
                  onClick={() => removeProject(project.id)}
                  aria-label={`Delete ${project.title}`}
                  className="absolute top-3 right-3 z-10 flex size-8 cursor-pointer items-center justify-center rounded-full border border-line bg-white text-muted transition-colors hover:border-red-600 hover:bg-red-600 hover:text-white"
                >
                  <Trash2 className="size-4" />
                </button>

                <div className="relative aspect-[16/9] overflow-hidden bg-surface-alt">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-ink">
                    {project.title}
                  </h3>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-block max-w-full truncate text-xs text-muted transition-colors hover:text-primary"
                  >
                    {project.github}
                  </a>
                  {project.tech?.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <Chip key={t}>{t}</Chip>
                      ))}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
