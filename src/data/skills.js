export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Component architecture, responsive layouts, and interactive UI.',
    icon: 'layout',
    skills: [
      { name: 'HTML', code: 'HT', role: 'Markup', level: 95 },
      { name: 'CSS', code: 'CS', role: 'Styling', level: 92 },
      { name: 'JavaScript', code: 'JS', role: 'Core', level: 85 },
      { name: 'React', code: 'RE', role: 'UI Library', level: 82 },
      { name: 'Tailwind CSS', code: 'TW', role: 'Design System', level: 93 },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Server-side logic, authentication, and RESTful APIs.',
    icon: 'server',
    skills: [
      { name: 'Node.js', code: 'ND', role: 'Runtime', level: 86 },
      { name: 'Express', code: 'EX', role: 'API Framework', level: 84 },
      { name: 'PHP', code: 'PH', role: 'Core', level: 92 },
      { name: 'Laravel', code: 'LV', role: 'Full-Stack', level: 92 },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Schema design, queries, and relational data modeling.',
    icon: 'database',
    skills: [
      { name: 'MySQL', code: 'MY', role: 'Relational', level: 89 },
      { name: 'PostgreSQL', code: 'PG', role: 'Relational', level: 80 },
      { name: 'Neon', code: 'NE', role: 'Serverless DB', level: 80 },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Version control, UI prototyping, and API testing workflow.',
    icon: 'wrench',
    skills: [
      { name: 'Git', code: 'GT', role: 'VCS', level: 90 },
      { name: 'GitHub', code: 'GH', role: 'Collaboration', level: 91 },
      { name: 'VS Code', code: 'VS', role: 'Editor', level: 94 },
      { name: 'Figma', code: 'FG', role: 'UI/UX', level: 96 },
      { name: 'Postman', code: 'PM', role: 'API Testing', level: 80 },
    ],
  },
]
