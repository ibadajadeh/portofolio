export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Component architecture, responsive layouts, and interactive UI.',
    icon: 'layout',
    skills: [
      { name: 'HTML', code: 'HT', role: 'Markup' },
      { name: 'CSS', code: 'CS', role: 'Styling' },
      { name: 'JavaScript', code: 'JS', role: 'Core' },
      { name: 'React', code: 'RE', role: 'UI Library' },
      { name: 'Tailwind CSS', code: 'TW', role: 'Design System' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Server-side logic, authentication, and RESTful APIs.',
    icon: 'server',
    skills: [
      { name: 'Node.js', code: 'ND', role: 'Runtime' },
      { name: 'Express', code: 'EX', role: 'API Framework' },
      { name: 'PHP', code: 'PH', role: 'Core' },
      { name: 'Laravel', code: 'LV', role: 'Full-Stack' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Schema design, queries, and relational data modeling.',
    icon: 'database',
    skills: [
      { name: 'MySQL', code: 'MY', role: 'Relational' },
      { name: 'PostgreSQL', code: 'PG', role: 'Relational' },
      { name: 'Neon', code: 'NE', role: 'Serverless DB' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Version control, UI prototyping, and API testing workflow.',
    icon: 'wrench',
    skills: [
      { name: 'Git', code: 'GT', role: 'VCS' },
      { name: 'GitHub', code: 'GH', role: 'Collaboration' },
      { name: 'VS Code', code: 'VS', role: 'Editor' },
      { name: 'Figma', code: 'FG', role: 'UI/UX' },
      { name: 'Postman', code: 'PM', role: 'API Testing' },
    ],
  },
]
