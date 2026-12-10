import Reveal from '../components/ui/Reveal'
import { scrollToTarget } from '../utils/scroll'

export default function Benefits() {
  const handleHireMe = () => {
    scrollToTarget('#contact')
    window.dispatchEvent(new Event('open-contact-form'))
  }

  return (
    <section id="cta" className="relative scroll-mt-20 bg-band py-16 md:py-20">
      <Reveal variant="up" className="mx-auto max-w-4xl px-5 text-center lg:px-8">
        <h2 className="font-display text-2xl leading-snug font-bold tracking-wide text-ink uppercase sm:text-3xl">
          HAVE A PROJECT IN MIND? LET&apos;S BUILD SOMETHING GREAT TOGETHER.
        </h2>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={handleHireMe}
            className="cursor-pointer border border-primary bg-primary px-7 py-2.5 text-xs font-semibold tracking-widest text-on-primary uppercase transition-colors hover:bg-primary-hover active:scale-[0.98]"
          >
            HIRE ME
          </button>

          <button
            type="button"
            onClick={() => scrollToTarget('#work')}
            className="cursor-pointer border border-line-strong bg-surface px-7 py-2.5 text-xs font-semibold tracking-widest text-ink uppercase transition-colors hover:border-primary hover:text-primary active:scale-[0.98]"
          >
            VIEW MY WORK
          </button>
        </div>
      </Reveal>
    </section>
  )
}
