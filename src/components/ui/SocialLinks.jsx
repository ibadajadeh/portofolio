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
      ? 'size-12 rounded-2xl'
      : size === 'sm'
        ? 'size-9 rounded-lg'
        : 'size-10 rounded-xl'

  return (
    <ul className={cn('flex flex-wrap items-center gap-3', className)}>
      {socials.map((s) => (
        <li key={s.name}>
          <motion.a
            href={s.href}
            target={s.name === 'whatsapp' || s.name === 'mail' ? '_self' : '_blank'}
            rel="noreferrer"
            aria-label={s.label}
            whileHover={{ y: -4, scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.25 }}
            className={cn(
              'glass flex items-center justify-center text-white/75 transition-colors duration-300 hover:border-primary-light/50 hover:text-white hover:shadow-glow',
              box,
            )}
          >
            <BrandIcon name={s.name} className={size === 'lg' ? 'size-5' : 'size-4'} />
          </motion.a>
        </li>
      ))}
    </ul>
  )
}
