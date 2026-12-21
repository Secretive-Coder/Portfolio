export type TechCategory =
  | 'Frontend'
  | 'Backend'
  | 'Database'
  | 'Mobile & Design'
  | 'Cloud & DevOps'

export interface TechStackItem {
  readonly id: string
  readonly name: string
  readonly category: TechCategory
  readonly accent: string
  readonly iconUrl: string
  readonly fallbackBadge: string
}

export const TECH_CATEGORIES: readonly ('All' | TechCategory)[] = [
  'All',
  'Frontend',
  'Backend',
  'Database',
  'Mobile & Design',
  'Cloud & DevOps',
]

export const TECH_STACK: readonly TechStackItem[] = [
  // Frontend
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Frontend',
    accent: 'hover:border-sky-400/60 hover:shadow-[0_0_28px_rgba(56,189,248,0.18)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/typescript/typescript-original.svg',
    fallbackBadge: 'TS',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Frontend',
    accent: 'hover:border-yellow-400/60 hover:shadow-[0_0_28px_rgba(250,204,21,0.18)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/javascript/javascript-original.svg',
    fallbackBadge: 'JS',
  },
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    accent: 'hover:border-cyan-400/60 hover:shadow-[0_0_28px_rgba(34,211,238,0.18)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/react/react-original.svg',
    fallbackBadge: 'Re',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'Frontend',
    accent: 'hover:border-neutral-400/60 hover:shadow-[0_0_28px_rgba(255,255,255,0.14)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/nextjs/nextjs-original.svg',
    fallbackBadge: 'Nx',
  },
  {
    id: 'html5',
    name: 'HTML5',
    category: 'Frontend',
    accent: 'hover:border-orange-400/60 hover:shadow-[0_0_28px_rgba(251,146,60,0.18)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/html5/html5-original.svg',
    fallbackBadge: 'H5',
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'Frontend',
    accent: 'hover:border-blue-400/60 hover:shadow-[0_0_28px_rgba(96,165,250,0.18)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/css3/css3-original.svg',
    fallbackBadge: 'C3',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Frontend',
    accent: 'hover:border-teal-400/60 hover:shadow-[0_0_28px_rgba(45,212,191,0.18)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/tailwindcss/tailwindcss-original.svg',
    fallbackBadge: 'Tw',
  },
  {
    id: 'bootstrap',
    name: 'Bootstrap',
    category: 'Frontend',
    accent: 'hover:border-purple-400/60 hover:shadow-[0_0_28px_rgba(192,132,252,0.18)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/bootstrap/bootstrap-original.svg',
    fallbackBadge: 'Bs',
  },
  {
    id: 'threejs',
    name: 'Three.js',
    category: 'Frontend',
    accent: 'hover:border-indigo-400/60 hover:shadow-[0_0_28px_rgba(129,140,248,0.18)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/threejs/threejs-original.svg',
    fallbackBadge: '3D',
  },

  // Backend
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend',
    accent: 'hover:border-emerald-400/60 hover:shadow-[0_0_28px_rgba(52,211,153,0.18)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/nodejs/nodejs-original.svg',
    fallbackBadge: 'Nd',
  },
  {
    id: 'express',
    name: 'Express.js',
    category: 'Backend',
    accent: 'hover:border-neutral-400/60 hover:shadow-[0_0_28px_rgba(255,255,255,0.14)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/express/express-original.svg',
    fallbackBadge: 'Ex',
  },
  {
    id: 'hono',
    name: 'Hono',
    category: 'Backend',
    accent: 'hover:border-orange-400/60 hover:shadow-[0_0_28px_rgba(251,146,60,0.18)]',
    iconUrl: 'https://cdn.simpleicons.org/hono/E36002',
    fallbackBadge: 'Hn',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Backend',
    accent: 'hover:border-orange-400/60 hover:shadow-[0_0_28px_rgba(251,146,60,0.18)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/java/java-original.svg',
    fallbackBadge: 'Jv',
  },
  {
    id: 'spring',
    name: 'Spring Boot',
    category: 'Backend',
    accent: 'hover:border-lime-400/60 hover:shadow-[0_0_28px_rgba(163,230,53,0.18)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/spring/spring-original.svg',
    fallbackBadge: 'Sp',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Backend',
    accent: 'hover:border-amber-400/60 hover:shadow-[0_0_28px_rgba(251,191,36,0.18)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/python/python-original.svg',
    fallbackBadge: 'Py',
  },
  {
    id: 'php',
    name: 'PHP',
    category: 'Backend',
    accent: 'hover:border-indigo-400/60 hover:shadow-[0_0_28px_rgba(129,140,248,0.18)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/php/php-original.svg',
    fallbackBadge: 'PHP',
  },

  // Database
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'Database',
    accent: 'hover:border-blue-400/60 hover:shadow-[0_0_28px_rgba(96,165,250,0.18)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/postgresql/postgresql-original.svg',
    fallbackBadge: 'PG',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database',
    accent: 'hover:border-sky-400/60 hover:shadow-[0_0_28px_rgba(56,189,248,0.18)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/mysql/mysql-original.svg',
    fallbackBadge: 'SQL',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Database',
    accent: 'hover:border-emerald-400/60 hover:shadow-[0_0_28px_rgba(52,211,153,0.18)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/mongodb/mongodb-original.svg',
    fallbackBadge: 'MDB',
  },
  {
    id: 'drizzle',
    name: 'Drizzle ORM',
    category: 'Database',
    accent: 'hover:border-lime-400/60 hover:shadow-[0_0_28px_rgba(163,230,53,0.18)]',
    iconUrl: 'https://cdn.simpleicons.org/drizzle/C5F74F',
    fallbackBadge: 'Drz',
  },
  {
    id: 'prisma',
    name: 'Prisma',
    category: 'Database',
    accent: 'hover:border-indigo-400/60 hover:shadow-[0_0_28px_rgba(129,140,248,0.18)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/prisma/prisma-original.svg',
    fallbackBadge: 'Pr',
  },
  {
    id: 'redis',
    name: 'Redis',
    category: 'Database',
    accent: 'hover:border-rose-400/60 hover:shadow-[0_0_28px_rgba(251,113,133,0.18)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/redis/redis-original.svg',
    fallbackBadge: 'Rd',
  },

  // Mobile & Design
  {
    id: 'react-native',
    name: 'React Native',
    category: 'Mobile & Design',
    accent: 'hover:border-cyan-400/60 hover:shadow-[0_0_28px_rgba(34,211,238,0.18)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/react/react-original.svg',
    fallbackBadge: 'RN',
  },
  {
    id: 'expo',
    name: 'Expo',
    category: 'Mobile & Design',
    accent: 'hover:border-neutral-400/60 hover:shadow-[0_0_28px_rgba(255,255,255,0.14)]',
    iconUrl: 'https://cdn.simpleicons.org/expo/FFFFFF',
    fallbackBadge: 'Exp',
  },
  {
    id: 'figma',
    name: 'Figma',
    category: 'Mobile & Design',
    accent: 'hover:border-pink-400/60 hover:shadow-[0_0_28px_rgba(244,114,182,0.18)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/figma/figma-original.svg',
    fallbackBadge: 'Fg',
  },

  // Cloud & DevOps
  {
    id: 'aws',
    name: 'AWS',
    category: 'Cloud & DevOps',
    accent: 'hover:border-amber-400/60 hover:shadow-[0_0_28px_rgba(251,191,36,0.18)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg',
    fallbackBadge: 'AWS',
  },
  {
    id: 'nginx',
    name: 'Nginx',
    category: 'Cloud & DevOps',
    accent: 'hover:border-emerald-400/60 hover:shadow-[0_0_28px_rgba(52,211,153,0.18)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/nginx/nginx-original.svg',
    fallbackBadge: 'Ng',
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'Cloud & DevOps',
    accent: 'hover:border-sky-400/60 hover:shadow-[0_0_28px_rgba(56,189,248,0.18)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/docker/docker-original.svg',
    fallbackBadge: 'Dk',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Cloud & DevOps',
    accent: 'hover:border-orange-400/60 hover:shadow-[0_0_28px_rgba(251,146,60,0.18)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/git/git-original.svg',
    fallbackBadge: 'Git',
  },
  {
    id: 'linux',
    name: 'Linux',
    category: 'Cloud & DevOps',
    accent: 'hover:border-yellow-400/60 hover:shadow-[0_0_28px_rgba(250,204,21,0.18)]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/linux/linux-original.svg',
    fallbackBadge: 'Lx',
  },
]
