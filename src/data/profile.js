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
  role: 'Website Development & UI/UX Design',
  title: 'Website Development & UI/UX Design',
  tagline:
    'Building modern, reliable web applications with clean code and intuitive user interfaces.',
  biography: [
    'Saya adalah siswa jurusan Sistem Informatika, Jaringan, dan Aplikasi (SIJA) di SMK Telkom Sidoarjo yang berfokus pada pengembangan produk digital secara menyeluruh (end-to-end). Dengan menggabungkan keahlian sebagai Web Developer dan UI/UX Designer, saya merancang antarmuka yang intuitif dan berpusat pada pengguna—mulai dari riset hingga prototyping—lalu membangunnya menjadi aplikasi web dinamis yang cepat dan skalabel menggunakan Laravel, React, Next.js, serta Tailwind CSS.'  ],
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
