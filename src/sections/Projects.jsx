import { motion } from 'framer-motion'
import { ArrowUpRight, Folder } from 'lucide-react'
import { projects } from '../data/projects'
import SectionHeading from '../components/ui/SectionHeading'
import Chip from '../components/ui/Chip'
import BrandIcon from '../components/ui/BrandIcon'
import { staggerContainer, fadeUp, EASE } from '../utils/motion'

function ProjectCard({ project }) {
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="glass group relative flex flex-col overflow-hidden rounded-3xl shadow-card transition-shadow duration-500 hover:shadow-card-hover"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          width={800}
          height={500}
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-background-deep/80 via-transparent to-transparent"
        />
        <span className="glass absolute top-4 left-4 flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-white/90">
          <Folder className="size-3.5" />
          Case study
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
            className="glass flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-white/80 transition-colors duration-300 hover:border-white/30 hover:text-white"
          >
            <BrandIcon name="github" className="size-4" />
            Code
          </a>
          <a
            href={project.live}
            target={project.live.startsWith('http') ? '_blank' : '_self'}
            rel="noreferrer"
            aria-label={`${project.title} live demo`}
            className="group/demo flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-4 py-2 text-sm font-medium text-white shadow-glow transition-[filter] duration-300 hover:brightness-110"
          >
            Live Demo
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/demo:translate-x-0.5 group-hover/demo:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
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
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
