import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Plus } from 'lucide-react'
import { useProjects } from '../hooks/useProjects'
import SectionHeading from '../components/ui/SectionHeading'
import Chip from '../components/ui/Chip'
import BrandIcon from '../components/ui/BrandIcon'
import Button from '../components/ui/Button'
import ProjectModal from '../components/ui/ProjectModal'
import ProjectsManagerModal from '../components/ui/ProjectsManagerModal'
import { fadeUp, EASE } from '../utils/motion'

function ProjectRow({ project, index, onSelect }) {
  const isReversed = index % 2 === 1

  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, ease: EASE }}
      className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
    >
      {/* Image frame — flat solid background container */}
      <div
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
        className={`group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-2xl border border-line bg-surface-alt shadow-card transition-shadow duration-300 hover:shadow-card-hover ${
          isReversed ? 'lg:order-2' : ''
        }`}
      >
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          width={800}
          height={500}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>

      {/* Text & Olive Pill CTA side */}
      <div className={`flex flex-col items-start ${isReversed ? 'lg:order-1' : ''}`}>
        <span className="font-mono text-[11px] tracking-widest text-primary uppercase">
          {String(index + 1).padStart(2, '0')} // Project
        </span>

        <h3 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          {project.description}
        </p>

        {project.tech?.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
        )}

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Button onClick={() => onSelect(project)}>
            View Details
            <ArrowUpRight className="size-4" />
          </Button>

          <Button
            variant="ghost"
            as="a"
            href={project.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.title} on GitHub`}
          >
            <BrandIcon name="github" className="size-4" />
            Code
          </Button>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const { projects } = useProjects()
  const [selected, setSelected] = useState(null)
  const [managerOpen, setManagerOpen] = useState(false)

  // Keyboard shortcut Alt + P to toggle hidden project manager
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.altKey && e.key.toLowerCase() === 'p') {
        e.preventDefault()
        setManagerOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    /* BAND 5 (Wireframe): White Band — Alternating Zig-Zag 2-Column Rows */
    <section id="projects" className="relative scroll-mt-20 bg-background py-20 md:py-28">
      <div className="relative mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Featured work"
          title="Projects I've"
          highlight="Built"
          description="A selection of web applications and platforms I've designed and engineered."
        />

        <div className="flex flex-col gap-16 md:gap-24">
          {projects.length === 0 ? (
            <p className="py-12 text-center text-sm text-muted">
              No projects added yet.
            </p>
          ) : (
            projects.map((project, index) => (
              <ProjectRow
                key={project.id}
                project={project}
                index={index}
                onSelect={setSelected}
              />
            ))
          )}
        </div>

        {/* Discreet hidden trigger in bottom-right of Projects section (nearly invisible until hovered) */}
        <div className="mt-10 flex justify-end">
          <button
            type="button"
            onClick={() => setManagerOpen(true)}
            aria-label="Manage projects"
            title="Quick Project Manager (Alt + P)"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-transparent px-3 py-1.5 font-mono text-[11px] text-muted opacity-15 transition-all duration-300 hover:border-line-strong hover:bg-surface hover:text-ink hover:opacity-100 focus:border-line-strong focus:bg-surface focus:text-ink focus:opacity-100"
          >
            <Plus className="size-3.5" />
            <span>Manage</span>
          </button>
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
      <ProjectsManagerModal
        open={managerOpen}
        onClose={() => setManagerOpen(false)}
      />
    </section>
  )
}
