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
      className="glass flex flex-col items-center justify-center gap-1 rounded-2xl px-4 py-5 text-center transition-all duration-300 hover:border-white/20"
    >
      <span className="font-display text-2xl font-bold text-white tabular-nums sm:text-3xl">
        <CountUp end={value} suffix={suffix} duration={1.8} />
      </span>
      <span className="text-[11px] font-medium tracking-wider text-slate-400 uppercase">
        {label}
      </span>
    </motion.div>
  )
}

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Background &"
          highlight="Philosophy"
          description="A quick overview of my engineering journey, work principles, and the craft behind the code."
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal variant="left" className="h-full">
            <GlassCard className="relative flex h-full flex-col items-center overflow-hidden p-7">
              <div className="relative w-36 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/40 p-1 sm:w-44">
                <img
                  src={foto}
                  alt={`Portrait of ${profile.name}`}
                  width={600}
                  height={600}
                  loading="lazy"
                  className="aspect-square w-full rounded-xl object-cover"
                />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-white">
                {profile.name}
              </h3>
              <p className="mt-0.5 font-mono text-xs tracking-wider text-slate-400">
                {profile.role}
              </p>

              <div className="mt-6 flex w-full flex-col gap-2.5">
                <div className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.02] px-3.5 py-2.5">
                  <BadgeCheck className="size-4 shrink-0 text-emerald-400" />
                  <span className="text-xs text-slate-300">
                    {profile.yearsExperience}+ years of experience
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.02] px-3.5 py-2.5">
                  <MapPin className="size-4 shrink-0 text-sky-400" />
                  <span className="text-xs text-slate-300">{profile.location}</span>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.02] px-3.5 py-2.5">
                  <Send className="size-4 shrink-0 text-indigo-400" />
                  <span className="text-xs text-slate-300 truncate">{profile.email}</span>
                </div>
              </div>
            </GlassCard>
          </Reveal>

          <div className="flex flex-col gap-6">
            <Reveal variant="right" className="h-full">
              <GlassCard className="h-full p-7 sm:p-8">
                <p className="font-display text-base font-medium text-slate-200 sm:text-lg">
                  {profile.biography[0]}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                  {profile.biography[1]}
                </p>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {[
                    'Clean & maintainable code',
                    'Responsive & accessible interfaces',
                    'Performance optimization',
                    'Component-driven architecture',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2.5">
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-white/5 border border-white/10">
                        <BadgeCheck className="size-3 text-emerald-400" />
                      </span>
                      <span className="text-xs text-slate-300">{item}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </Reveal>

            <motion.div
              variants={staggerContainer(0.08)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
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
