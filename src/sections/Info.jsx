import { useMemo } from 'react'
import { motion } from 'framer-motion'
import foto from '../assets/foto.svg'
import { profile } from '../data/profile'
import { skillCategories } from '../data/skills'
import { certificates } from '../data/certificates'
import { useProjects } from '../hooks/useProjects'
import Reveal from '../components/ui/Reveal'
import CountUp from '../components/ui/CountUp'
import { staggerContainer, fadeUp } from '../utils/motion'

export default function Info() {
  const { projects } = useProjects()

  const liveStats = useMemo(() => {
    const uniqueTech = new Set()
    skillCategories.forEach((cat) => {
      cat.skills.forEach((s) => uniqueTech.add(s.name.trim().toLowerCase()))
    })
    projects.forEach((p) => {
      p.tech?.forEach((t) => uniqueTech.add(t.trim().toLowerCase()))
    })

    return [
      { label: 'Projects Built', value: projects.length, suffix: '' },
      { label: 'Years Coding', value: profile.yearsExperience, suffix: '+' },
      { label: 'Technologies', value: uniqueTech.size, suffix: '' },
      { label: 'Certificates', value: certificates.length, suffix: '' },
    ]
  }, [projects])

  return (
    <section id="info" className="relative scroll-mt-20">
      {/* Wireframe: 50/50 split — Large visual left, text (title + 2 paragraphs) right */}
      <div className="grid lg:grid-cols-2">
        {/* Left 50%: Large image/visual block */}
        <div className="flex flex-col items-center justify-center bg-background px-5 py-16 lg:px-12 lg:py-24">
          <Reveal variant="left" className="w-full max-w-md">
            <div className="overflow-hidden rounded-[12px] border border-line bg-surface p-6">
              <div className="aspect-[4/3] overflow-hidden rounded-lg bg-band">
                <img
                  src={foto}
                  alt={`${profile.name} workspace portrait`}
                  width={600}
                  height={450}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Realtime stats computed from portfolio data */}
              <motion.div
                variants={staggerContainer(0.06)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-40px' }}
                className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4"
              >
                {liveStats.map((s) => (
                  <motion.div
                    key={s.label}
                    variants={fadeUp}
                    className="rounded-lg border border-line bg-background px-2.5 py-3 text-center"
                  >
                    <span className="block font-display text-xl font-bold text-primary tabular-nums">
                      <CountUp end={s.value} suffix={s.suffix} duration={1.1} />
                    </span>
                    <span className="mt-1 block text-[10px] font-medium tracking-wider text-muted uppercase">
                      {s.label}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </Reveal>
        </div>

        {/* Right 50%: Title + 2 biography paragraphs */}
        <div className="flex flex-col justify-center bg-surface px-5 py-16 lg:px-14 lg:py-24">
          <Reveal variant="right" className="mx-auto w-full max-w-xl">
            <span className="text-xs font-semibold tracking-widest text-primary uppercase">
              Information // {profile.firstName}.dev
            </span>

            <h2 className="mt-3 font-display text-3xl leading-tight font-bold text-ink sm:text-4xl">
              Turning real problems into dependable software.
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-ink/90 sm:text-base">
              {profile.biography[0]}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              {profile.biography[1]}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
