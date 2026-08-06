import { motion } from 'framer-motion'
import { BadgeCheck, MapPin, Send } from 'lucide-react'
import foto from '../assets/foto.svg'
import { profile, stats } from '../data/profile'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import GlassCard from '../components/ui/GlassCard'
import CountUp from '../components/ui/CountUp'
import { staggerContainer, fadeUp } from '../utils/motion'

function Stat({ value, suffix, label }) {
  return (
    <motion.div
      variants={fadeUp}
      className="glass flex flex-col items-center justify-center gap-1 rounded-2xl px-4 py-6 text-center transition-colors duration-300 hover:border-primary-light/40"
    >
      <span className="font-display text-3xl font-bold text-white tabular-nums sm:text-4xl">
        <CountUp end={value} suffix={suffix} duration={2.2} />
      </span>
      <span className="text-xs font-medium tracking-wide text-white/50 uppercase">
        {label}
      </span>
    </motion.div>
  )
}

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="About me"
          title="Turning ideas into"
          highlight="reality"
          description="A quick look at who I am, what I value, and the numbers behind the work I've shipped."
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal variant="left" className="h-full">
            <GlassCard className="relative flex h-full flex-col items-center overflow-hidden p-8">
              <div
                aria-hidden="true"
                className="absolute -top-20 -right-20 size-52 rounded-full bg-secondary/20 blur-[80px]"
              />
              <div className="relative w-40 overflow-hidden rounded-full border border-white/15 p-1 shadow-glow sm:w-48">
                <img
                  src={foto}
                  alt="Portrait of Rizky Pratama"
                  width={600}
                  height={600}
                  loading="lazy"
                  className="aspect-square w-full rounded-full object-cover"
                />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold text-white">
                {profile.name}
              </h3>
              <p className="mt-1 font-mono text-xs tracking-widest text-primary-light uppercase">
                {profile.role}
              </p>

              <div className="mt-6 flex w-full flex-col gap-3">
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <BadgeCheck className="size-4 shrink-0 text-accent" />
                  <span className="text-sm text-white/70">
                    {profile.yearsExperience}+ years of hands-on experience
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <MapPin className="size-4 shrink-0 text-secondary-light" />
                  <span className="text-sm text-white/70">{profile.location}</span>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <Send className="size-4 shrink-0 text-primary-light" />
                  <span className="text-sm text-white/70">{profile.email}</span>
                </div>
              </div>
            </GlassCard>
          </Reveal>

          <div className="flex flex-col gap-6">
            <Reveal variant="right" className="h-full">
              <GlassCard className="h-full p-8 sm:p-10">
                <p className="font-display text-lg font-medium text-white/90">
                  {profile.biography[0]}
                </p>
                <p className="mt-4 leading-relaxed text-white/55">
                  {profile.biography[1]}
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {[
                    'Clean, scalable architecture',
                    'Pixel-perfect, accessible UI',
                    'Performance as a feature',
                    'Detail-obsessed product thinking',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/25 ring-1 ring-primary-light/40">
                        <BadgeCheck className="size-3.5 text-primary-light" />
                      </span>
                      <span className="text-sm text-white/70">{item}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </Reveal>

            <motion.div
              variants={staggerContainer(0.1)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
            >
              {stats.map((s) => (
                <Stat key={s.label} {...s} />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
