export const projectIds = ['souvenirControl', 'marthaMassage', 'sitec', 'mudeco'] as const

export type ProjectId = (typeof projectIds)[number]

export type ProjectStatus = 'live' | 'online' | 'thesis' | 'internship'

export type ProjectLinkKind = 'demo' | 'code' | 'live'

export type ProjectLink = {
  kind: ProjectLinkKind
  href: string
}

export type Project = {
  id: ProjectId
  status: ProjectStatus
  image: string
  featured?: boolean
  stack: string[]
  // Screenshots shown in the project dialog, as paths under /public. Empty until the files exist.
  gallery: string[]
  links: ProjectLink[]
}

// Copy for each project lives in locales/es.json and locales/en.json under projects.items.
export const projects: Project[] = [
  {
    id: 'souvenirControl',
    status: 'live',
    image: '/images/project-souvenir.webp',
    featured: true,
    stack: ['Next.js', 'Supabase', 'Vercel'],
    gallery: [
      '/images/gallery/souvenir-mi-dia.webp',
      '/images/gallery/souvenir-nueva-venta.webp',
      '/images/gallery/souvenir-mercaderia.webp',
      '/images/gallery/souvenir-apertura.webp',
      '/images/gallery/souvenir-cierre-resumen.webp',
    ],
    links: [],
  },
  {
    id: 'marthaMassage',
    status: 'online',
    image: '/images/project-martha.webp',
    stack: ['React', 'Supabase', 'Cloudflare', 'GitHub Actions'],
    gallery: [
      '/images/gallery/martha-panel-inicio.webp',
      '/images/gallery/martha-panel-servicios.webp',
      '/images/gallery/martha-panel-galeria.webp',
      '/images/gallery/martha-panel-resenas.webp',
      '/images/gallery/martha-panel-portada.webp',
      '/images/gallery/martha-panel-configuracion.webp',
    ],
    links: [{ kind: 'live', href: 'https://marthamassage.com' }],
  },
  {
    id: 'sitec',
    status: 'thesis',
    image: '/images/project-sitec.webp',
    stack: ['React', 'TypeScript', 'FastAPI', 'Python', 'MySQL'],
    gallery: [
      '/images/gallery/sitec-playas.webp',
      '/images/gallery/sitec-playa-grande.webp',
      '/images/gallery/sitec-calculadora.webp',
      '/images/gallery/sitec-funcionalidades.webp',
    ],
    links: [],
  },
  {
    id: 'mudeco',
    status: 'internship',
    image: '/images/project-mudeco.webp',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'NestJS', 'MySQL'],
    gallery: [
      '/images/gallery/mudeco-panel-inicio.webp',
      '/images/gallery/mudeco-panel-menu.webp',
      '/images/gallery/mudeco-panel-reservas.webp',
      '/images/gallery/mudeco-panel-biografia.webp',
      '/images/gallery/mudeco-panel-galeria.webp',
      '/images/gallery/mudeco-panel-chatbot.webp',
    ],
    links: [{ kind: 'live', href: 'https://restaurante-manzanillo.vercel.app' }],
  },
]

export const techStack = [
  { id: 'react', name: 'React', category: 'frontend' },
  { id: 'nextjs', name: 'Next.js', category: 'frontend' },
  { id: 'typescript', name: 'TypeScript', category: 'language' },
  { id: 'javascript', name: 'JavaScript', category: 'language' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'frontend' },
  { id: 'node', name: 'Node.js', category: 'backend' },
  { id: 'nestjs', name: 'NestJS', category: 'backend' },
  { id: 'python', name: 'Python', category: 'language' },
  { id: 'fastapi', name: 'FastAPI', category: 'backend' },
  { id: 'java', name: 'Java', category: 'language' },
  { id: 'springboot', name: 'Spring Boot', category: 'backend' },
  { id: 'postgresql', name: 'PostgreSQL', category: 'database' },
  { id: 'mysql', name: 'MySQL', category: 'database' },
  { id: 'mongodb', name: 'MongoDB', category: 'database' },
  { id: 'supabase', name: 'Supabase', category: 'backendAuth' },
  { id: 'git', name: 'Git', category: 'tooling' },
  { id: 'githubactions', name: 'GitHub Actions', category: 'tooling' },
  { id: 'docker', name: 'Docker', category: 'tooling' },
  { id: 'cloudflare', name: 'Cloudflare', category: 'tooling' },
  { id: 'figma', name: 'Figma', category: 'tooling' },
] as const

export type Tech = (typeof techStack)[number]

export type TechId = Tech['id']

export type TechCategory = Tech['category']

export const inventorySlots = 24
