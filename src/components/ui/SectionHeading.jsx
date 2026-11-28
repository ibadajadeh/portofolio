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
        'mb-12 flex flex-col gap-4 md:mb-16',
        isCenter && 'items-center text-center',
        className,
      )}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 text-xs font-mono tracking-wider text-slate-300 uppercase backdrop-blur-sm">
          <span className="size-1.5 rounded-full bg-primary-light" />
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}{' '}
        {highlight && <span className="text-gradient-primary">{highlight}</span>}
      </h2>
      {description && (
        <p className={cn('max-w-2xl text-base leading-relaxed text-slate-400', isCenter && 'mx-auto')}>
          {description}
        </p>
      )}
    </Reveal>
  )
}
