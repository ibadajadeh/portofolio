import { motion } from 'framer-motion'
import { Briefcase, Code2, GraduationCap } from 'lucide-react'
import { experience } from '../data/experience'
import SectionHeading from '../components/ui/SectionHeading'
import Chip from '../components/ui/Chip'
import { fadeUp, staggerContainer } from '../utils/motion'

const itemIcons = [Briefcase, Code2, GraduationCap]

export default function Advantages() {
  return (
    <section id="advantages" className="relative scroll-mt-20 bg-surface py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Experience &amp; Milestones"
          title="Our Advantages"
          highlight="&amp; Specials"
          description="Roles, programs, and milestones that shaped how I design, architect, and ship software."
        />

        {/* Wireframe: 3 side-by-side items, each with small icon + title + short text */}
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid gap-6 md:grid-cols-3"
        >
          {experience.map((item, idx) => {
            const Icon = itemIcons[idx % itemIcons.length]
            return (
              <motion.article
                key={item.role}
                variants={fadeUp}
                className="flex flex-col justify-between rounded-[12px] border border-line bg-background p-6 transition-colors duration-200 hover:border-primary"
              >
                <div>
                  <div className="flex items-start gap-3.5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-line-strong bg-surface text-primary">
                      <Icon className="size-5" strokeWidth={1.8} />
                    </span>
                    <div>
                      <span className="text-xs font-semibold tracking-wider text-primary uppercase">
                        {item.period}
                      </span>
                      <h3 className="mt-1 font-display text-lg leading-snug font-bold text-ink">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-faint">
                        {item.company}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>

                {item.tags?.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4">
                    {item.tags.slice(0, 4).map((tag) => (
                      <Chip key={tag}>{tag}</Chip>
                    ))}
                  </div>
                )}
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
