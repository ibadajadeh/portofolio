import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Loader2, Mail, MessageCircle, Send } from 'lucide-react'
import { profile } from '../data/profile'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import BrandIcon from '../components/ui/BrandIcon'
import { staggerContainer, fadeUp, EASE } from '../utils/motion'

const channels = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
    accent: '#8b5cf6',
  },
  {
    label: 'WhatsApp',
    value: profile.phone,
    href: `https://wa.me/${profile.whatsapp}`,
    icon: MessageCircle,
    accent: '#34d399',
  },
  {
    label: 'GitHub',
    value: '@ ibadajadeh',
    href: profile.github,
    icon: BrandIcon,
    accent: '#cbd5e1',
    name: 'github',
  },
  {
    label: 'LinkedIn',
    value: 'in/rizqullah-ibad-423908383',
    href: profile.linkedin,
    icon: BrandIcon,
    accent: '#60a5fa',
    name: 'linkedin',
  },
  {
    label: 'Instagram',
    value: '@ibatul_mantul',
    href: profile.instagram,
    icon: BrandIcon,
    accent: '#f472b6',
    name: 'instagram',
  },
]

const inputClass =
  'w-full rounded-2xl border border-white/12 bg-white/6 px-4 py-3.5 text-sm text-white placeholder:text-white/35 transition-colors duration-300 focus:border-primary-light/60 focus:bg-white/8 focus:outline-none'

function ContactCard({ channel }) {
  const Icon = channel.icon
  return (
    <motion.a
      variants={fadeUp}
      href={channel.href}
      target={channel.href.startsWith('http') ? '_blank' : '_self'}
      rel="noreferrer"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: EASE }}
      className="glass group flex items-center gap-4 rounded-2xl p-4 shadow-card transition-shadow duration-400 hover:border-white/25 hover:shadow-card-hover"
    >
      <span
        className="flex size-11 shrink-0 items-center justify-center rounded-xl text-white transition-transform duration-300 group-hover:scale-110"
        style={{
          background: `linear-gradient(135deg, ${channel.accent}, rgba(255,255,255,0.12))`,
          boxShadow: `0 0 18px ${channel.accent}44`,
        }}
      >
        {channel.name ? (
          <Icon name={channel.name} className="size-5" />
        ) : (
          <Icon className="size-5" />
        )}
      </span>
      <div className="min-w-0">
        <p className="font-mono text-[10px] tracking-widest text-white/40 uppercase">
          {channel.label}
        </p>
        <p className="truncate text-sm font-medium text-white/85 transition-colors group-hover:text-white">
          {channel.value}
        </p>
      </div>
    </motion.a>
  )
}

function ContactForm() {
  const [status, setStatus] = useState('idle')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (status !== 'idle') return
    setStatus('sending')
    window.setTimeout(() => {
      setStatus('sent')
      window.setTimeout(() => setStatus('idle'), 3800)
    }, 1400)
  }

  return (
    <div className="glass relative overflow-hidden rounded-3xl p-7 shadow-card sm:p-10">
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 size-56 rounded-full bg-secondary/20 blur-[90px]"
      />
      <h3 className="font-display text-2xl font-semibold text-white">
        Let&apos;s work together
      </h3>
      <p className="mt-2 text-sm text-white/50">
        Tell me about your project — I usually reply within 24 hours.
      </p>

      <AnimatePresence mode="wait">
        {status === 'sent' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="flex flex-col items-center justify-center gap-5 py-16 text-center"
            role="status"
          >
            <motion.span
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.15 }}
              className="flex size-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 shadow-[0_0_40px_rgba(52,211,153,0.5)]"
            >
              <Check className="size-10 text-white" strokeWidth={3} />
            </motion.span>
            <div>
              <p className="font-display text-xl font-semibold text-white">
                Message sent!
              </p>
              <p className="mt-1 text-sm text-white/50">
                Thanks for reaching out — I&apos;ll get back to you soon.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="mt-8 flex flex-col gap-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-name" className="text-xs font-medium text-white/60">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className={inputClass}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-email" className="text-xs font-medium text-white/60">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-message" className="text-xs font-medium text-white/60">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={6}
                placeholder="Tell me about your project…"
                className={`${inputClass} resize-none`}
              />
            </div>
            <button
              type="submit"
              disabled={status === 'sending'}
              className="group relative inline-flex items-center justify-center gap-2 self-start overflow-hidden rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-3.5 text-sm font-medium text-white shadow-glow transition-all duration-300 hover:shadow-[0_0_34px_rgba(139,92,246,0.55)] hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-80"
            >
              <span className="relative z-10 flex items-center gap-2">
                {status === 'sending' ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </>
                )}
              </span>
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Get in"
          highlight="touch"
          description="Have a project in mind or just want to say hi? My inbox is always open."
        />

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <Reveal variant="left">
            <motion.div
              variants={staggerContainer(0.08)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1"
            >
              {channels.map((channel) => (
                <ContactCard key={channel.label} channel={channel} />
              ))}
            </motion.div>
          </Reveal>

          <Reveal variant="right">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
