import { useState } from 'react'
import { motion } from 'framer-motion'
import { Trash2 } from 'lucide-react'
import { projects } from '../data/projects'
import ProjectForm from '../components/ui/ProjectForm'
import SectionHeading from '../components/ui/SectionHeading'
import Chip from '../components/ui/Chip'
import { fadeUp, staggerContainer, EASE } from '../utils/motion'

export default function AdminProjects() {
  const [items, setItems] = useState(projects)

  const addProject = (project) => {
    setItems((prev) => [project, ...prev])
  }

  const removeProject = (id) => {
    setItems((prev) => prev.filter((p) => p.id !== id))
  }

  return (
    <section className="relative scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Project manager"
          title="Add a"
          highlight="project"
          description="Fill in the details below — GitHub link, tech stack and photo. No live demo needed."
        />

        <div className="glass relative overflow-hidden rounded-3xl p-7 shadow-card sm:p-10">
          <ProjectForm onAdd={addProject} />
        </div>

        <div className="mt-16">
          <h2 className="font-display text-xl font-semibold text-white">
            My projects ({items.length})
          </h2>

          <motion.div
            variants={staggerContainer(0.05)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {items.map((project) => (
              <motion.article
                key={project.id}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="glass group relative overflow-hidden rounded-3xl shadow-card transition-shadow duration-500 hover:shadow-card-hover"
              >
                <button
                  type="button"
                  onClick={() => removeProject(project.id)}
                  aria-label={`Delete ${project.title}`}
                  className="absolute top-3 right-3 z-10 flex size-9 items-center justify-center rounded-full bg-black/40 text-white/60 backdrop-blur transition-colors hover:bg-red-500/80 hover:text-white"
                >
                  <Trash2 className="size-4" />
                </button>

                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold text-white">
                    {project.title}
                  </h3>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-block truncate text-xs text-white/45 transition-colors hover:text-primary-light"
                  >
                    {project.github}
                  </a>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <Chip key={t}>{t}</Chip>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
