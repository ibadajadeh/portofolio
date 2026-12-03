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
        'mb-12 flex flex-col gap-3 md:mb-14',
        isCenter && 'items-center text-center',
        className,
      )}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1 font-mono text-[11px] tracking-widest text-primary uppercase">
          <span className="size-1.5 rounded-full bg-primary" />
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl leading-tight font-bold tracking-tight text-ink sm:text-4xl">
        {title}{' '}
        {highlight && <span className="text-primary">{highlight}</span>}
      </h2>
      {description && (
        <p className={cn('max-w-2xl text-sm leading-relaxed text-muted sm:text-base', isCenter && 'mx-auto')}>
          {description}
        </p>
      )}
    </Reveal>
  )
}
