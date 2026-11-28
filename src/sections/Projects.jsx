import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Folder } from 'lucide-react'
import { projects } from '../data/projects'
import SectionHeading from '../components/ui/SectionHeading'
import Chip from '../components/ui/Chip'
import BrandIcon from '../components/ui/BrandIcon'
import ProjectModal from '../components/ui/ProjectModal'
import { staggerContainer, fadeUp, EASE } from '../utils/motion'

function ProjectCard({ project, onSelect }) {
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4, ease: EASE }}
      onClick={() => onSelect(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(project)
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Open ${project.title} details`}
      className="glass group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl shadow-card transition-shadow duration-500 hover:shadow-card-hover"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          width={800}
          height={500}
          className="h-full w-full object-cover transition-transform duration-[700ms] ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-background-deep/80 via-transparent to-transparent"
        />
        <span className="glass absolute top-3.5 left-3.5 flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-white/90">
          <Folder className="size-3.5" />
          Project
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-display text-xl font-semibold text-white transition-colors duration-300 group-hover:text-primary-light">
          {project.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-white/55">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.title} on GitHub`}
            onClick={(e) => e.stopPropagation()}
            className="glass flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-white/80 transition-colors duration-300 hover:border-white/30 hover:text-white"
          >
            <BrandIcon name="github" className="size-4" />
            Code
          </a>

          <span className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-white/50 transition-colors duration-300 group-hover:text-primary-light">
            Details
            <ArrowUpRight className="size-4" />
          </span>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="projects" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Featured work"
          title="Projects I'm"
          highlight="proud of"
          description="A selection of products I've designed and engineered — from e-commerce platforms to realtime IoT dashboards."
        />

        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelected}
            />
          ))}
        </motion.div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
