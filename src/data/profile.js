import { experience } from './experience'

const earliestYear = experience.reduce((min, item) => {
  const y = Number.parseInt(item.year, 10)
  return Number.isFinite(y) && y < min ? y : min
}, new Date().getFullYear())

const yearsActive = Math.max(1, new Date().getFullYear() - earliestYear)

export const profile = {
  name: 'M. Rizqullah Ibad',
  fullName: 'M. Rizqullah Izzatul Ibad',
  firstName: 'Ibad',
  role: 'Software Engineer',
  title: 'Full Stack & Frontend Developer',
  tagline:
    'Building modern, reliable web applications with clean code and intuitive user interfaces.',
  biography: [
    'I am a software engineering student at SMK Telkom Sidoarjo (SIJA) focused on building modern web applications and intuitive user interfaces. Since 2024, I have been turning real-world ideas into functional products like Ternakku, Bengkelin, and JobSeek.',
    'My core toolkit revolves around React, Tailwind CSS, Laravel, PHP Native, Node.js, and relational databases like MySQL and PostgreSQL. I care deeply about clean UI/UX design, maintainable code, and smooth end-user experiences.',
  ],
  email: 'rizqullahibad119@gmail.com',
  phone: '+62 881-036-149-343',
  whatsapp: '0881036149343',
  location: 'Sidoarjo, Indonesia',
  github: 'https://github.com/ibadajadeh',
  linkedin: 'https://www.linkedin.com/in/rizqullah-ibad-423908383',
  instagram: 'https://www.instagram.com/ibatul_mantul',
  resumeUrl: '/resume.pdf',
  availability: 'Available for new opportunities',
  startYear: earliestYear,
  yearsExperience: yearsActive,
}
