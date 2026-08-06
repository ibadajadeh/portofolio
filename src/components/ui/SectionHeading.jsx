import Reveal from './Reveal'
import { cn } from '../../utils/cn'

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
  className,
}) {
  const isCenter = align === 'center'

  return (
    <Reveal
      variant="up"
      className={cn(
        'mb-14 flex flex-col gap-5 md:mb-20',
        isCenter && 'items-center text-center',
        className,
      )}
    >
      <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 font-mono text-xs tracking-widest text-primary-light uppercase">
        <span className="size-1.5 rounded-full bg-accent shadow-[0_0_10px_2px_rgba(245,158,11,0.8)]" />
        {eyebrow}
      </span>
      <h2 className="font-display text-4xl leading-tight font-semibold tracking-tight text-white md:text-5xl lg:text-6xl">
        {title}{' '}
        {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>
      {description && (
        <p className={cn('max-w-2xl text-base leading-relaxed md:text-lg', isCenter && 'mx-auto')}>
          {description}
        </p>
      )}
    </Reveal>
  )
}
