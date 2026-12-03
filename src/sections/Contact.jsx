import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Loader2, Mail, MapPin, MessageCircle, Send } from 'lucide-react'
import { profile } from '../data/profile'
import Reveal from '../components/ui/Reveal'
import SocialLinks from '../components/ui/SocialLinks'
import { EASE } from '../utils/motion'

const inputClass =
  'w-full rounded-xl border border-line-strong bg-white px-4 py-3 text-sm text-ink placeholder:text-faint transition-colors duration-200 focus:border-primary focus:outline-none'

function ContactForm() {
  const [status, setStatus] = useState('idle')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (status !== 'idle') return
    setStatus('sending')
    window.setTimeout(() => {
      setStatus('sent')
      window.setTimeout(() => setStatus('idle'), 3800)
    }, 1200)
  }

  return (
    <div className="rounded-3xl border border-line bg-surface-alt p-7 shadow-card sm:p-10">
      <h3 className="font-display text-2xl font-bold text-ink">
        Send a Message
      </h3>
      <p className="mt-1.5 text-sm text-muted">
        Tell me about your project or idea — I usually reply within 24 hours.
      </p>

      <AnimatePresence mode="wait">
        {status === 'sent' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="flex flex-col items-center justify-center gap-4 py-16 text-center"
            role="status"
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 16 }}
              className="flex size-16 items-center justify-center rounded-full bg-primary text-white"
            >
              <Check className="size-8" strokeWidth={2.5} />
            </motion.span>
            <div>
              <p className="font-display text-xl font-bold text-ink">
                Message sent!
              </p>
              <p className="mt-1 text-sm text-muted">
                Thanks for reaching out — I&apos;ll get back to you soon.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-6 flex flex-col gap-4"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-name" className="text-xs font-medium text-ink">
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
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-email" className="text-xs font-medium text-ink">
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
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-message" className="text-xs font-medium text-ink">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                placeholder="Tell me about your project…"
                className={`${inputClass} resize-none`}
              />
            </div>
            <button
              type="submit"
              disabled={status === 'sending'}
              className="group inline-flex cursor-pointer items-center justify-center gap-2 self-start rounded-full bg-primary px-7 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === 'sending' ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Sending…
                </>
              ) : (
                <>
                  Send Message
                  <Send className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Contact() {
  return (
    /* BAND 8 (Wireframe): White Band — Contact Info Left + Large Flat Container Right */
    <section id="contact" className="relative scroll-mt-20 border-t border-line bg-background py-20 md:py-24">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 lg:grid-cols-[0.75fr_1.25fr] lg:px-8">
        <Reveal variant="left">
          <div className="flex flex-col gap-6">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1 font-mono text-[11px] tracking-widest text-primary uppercase">
                <span className="size-1.5 rounded-full bg-primary" />
                Contact
              </span>
              <h2 className="mt-3 font-display text-3xl leading-tight font-bold text-ink sm:text-4xl">
                Always glad to connect
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Have a project in mind or want to collaborate? Reach out through any channel below.
              </p>
            </div>

            <div className="flex flex-col gap-4 border-t border-line pt-6 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                <div>
                  <p className="font-mono text-[10px] tracking-widest text-faint uppercase">
                    Location
                  </p>
                  <p className="font-medium text-ink">{profile.location}</p>
                </div>
              </div>

              <a
                href={`mailto:${profile.email}`}
                className="flex items-start gap-3 transition-colors hover:text-primary"
              >
                <Mail className="mt-0.5 size-4 shrink-0 text-primary" />
                <div>
                  <p className="font-mono text-[10px] tracking-widest text-faint uppercase">
                    Email
                  </p>
                  <p className="font-medium text-ink">{profile.email}</p>
                </div>
              </a>

              <a
                href={`https://wa.me/${profile.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 transition-colors hover:text-primary"
              >
                <MessageCircle className="mt-0.5 size-4 shrink-0 text-primary" />
                <div>
                  <p className="font-mono text-[10px] tracking-widest text-faint uppercase">
                    WhatsApp
                  </p>
                  <p className="font-medium text-ink">{profile.phone}</p>
                </div>
              </a>
            </div>

            <div className="border-t border-line pt-5">
              <p className="mb-3 font-mono text-[10px] tracking-widest text-faint uppercase">
                Socials
              </p>
              <SocialLinks />
            </div>
          </div>
        </Reveal>

        <Reveal variant="right">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
