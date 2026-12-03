import { motion } from 'framer-motion'
import BrandIcon from './BrandIcon'
import { profile } from '../../data/profile'
import { cn } from '../../utils/cn'

const socials = [
  { name: 'github', label: 'GitHub', href: profile.github },
  { name: 'linkedin', label: 'LinkedIn', href: profile.linkedin },
  { name: 'instagram', label: 'Instagram', href: profile.instagram },
  { name: 'whatsapp', label: 'WhatsApp', href: `https://wa.me/${profile.whatsapp}` },
  { name: 'mail', label: 'Email', href: `mailto:${profile.email}` },
]

export default function SocialLinks({ className, size = 'md' }) {
  const box =
    size === 'lg'
      ? 'size-11 rounded-full'
      : size === 'sm'
        ? 'size-8 rounded-full'
        : 'size-9 rounded-full'

  return (
    <ul className={cn('flex flex-wrap items-center gap-2.5', className)}>
      {socials.map((s) => (
        <li key={s.name}>
          <motion.a
            href={s.href}
            target={s.name === 'whatsapp' || s.name === 'mail' ? '_self' : '_blank'}
            rel="noreferrer"
            aria-label={s.label}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={cn(
              'flex items-center justify-center border border-line-strong bg-white text-muted transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-white',
              box,
            )}
          >
            <BrandIcon name={s.name} className={size === 'lg' ? 'size-4' : 'size-3.5'} />
          </motion.a>
        </li>
      ))}
    </ul>
  )
}
