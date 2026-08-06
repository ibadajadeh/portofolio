import { cn } from '../../utils/cn'

export default function Chip({ children, className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-white/12 bg-white/6 px-3 py-1 text-xs font-medium text-white/85 backdrop-blur-sm',
        className,
      )}
    >
      {children}
    </span>
  )
}
