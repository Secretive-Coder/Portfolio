import { CharacterRoll } from '../Common/CharacterRoll'
import { Crosshair } from '../Common/Crosshair'
import type { Project } from '../../types/project'

const PROJECTS: readonly Project[] = [
  {
    id: '01',
    slug: 'spatial-canvas-engine',
    title: 'Spatial Canvas Engine',
    subtitle: 'High-Performance 3D Environment',
    editorialPhrase: 'fluid dimensional depth',
    description:
      'Engineered an immersive real-time WebGL canvas dashboard with custom vertex shaders, particle simulations, and dynamic audio-reactive physics.',
    year: '2024',
    client: 'Spatial Labs Inc.',
    role: 'Lead Creative Developer',
    tags: ['React Three Fiber', 'WebGL / GLSL', 'GSAP', 'TypeScript'],
    metrics: [
      { label: 'Framerate', value: '60 FPS' },
      { label: 'Interaction Latency', value: '< 8ms' },
    ],
    accentColor: 'from-indigo-500/20 to-purple-600/10',
    liveUrl: '#',
    githubUrl: '#',
    previewImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '02',
    slug: 'tanstack-reactive-suite',
    title: 'Reactive Enterprise Suite',
    subtitle: 'File-Based Modern Dashboard',
    editorialPhrase: 'architectural precision',
    description:
      'Built a next-generation enterprise frontend architecture with TanStack Router, strict modular state machines, and micro-second route transitions.',
    year: '2024',
    client: 'Vanguard Systems',
    role: 'Principal Frontend Architect',
    tags: ['TanStack Router', 'Tailwind CSS v4', 'React 19', 'Zustand'],
    metrics: [
      { label: 'Lighthouse Score', value: '100 / 100' },
      { label: 'Bundle Reduction', value: '-42%' },
    ],
    accentColor: 'from-blue-500/20 to-cyan-600/10',
    liveUrl: '#',
    githubUrl: '#',
    previewImage: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '03',
    slug: 'algorithmic-motion-choreography',
    title: 'Kinetic Motion Lab',
    subtitle: 'Micro-Interaction Design System',
    editorialPhrase: 'frictionless choreography',
    description:
      'Pioneered an open-source animation ecosystem harmonizing Lenis inertia scrolling, GSAP ScrollTrigger timeline scrubbing, and spring physics.',
    year: '2023',
    client: 'Open Source',
    role: 'Creator & Maintainer',
    tags: ['Lenis Scroll', 'GSAP ScrollTrigger', 'Tailwind CSS', 'Vite'],
    metrics: [
      { label: 'GitHub Stars', value: '1.8k+' },
      { label: 'Weekly NPM', value: '25k+' },
    ],
    accentColor: 'from-purple-500/20 to-pink-600/10',
    liveUrl: '#',
    githubUrl: '#',
    previewImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
  },
]

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative min-h-screen w-full px-6 md:px-16 lg:px-24 py-32 bg-[#050507] border-b border-neutral-900"
    >
      <Crosshair className="absolute top-12 left-6 hidden md:block" size={14} />
      <Crosshair className="absolute top-12 right-6 hidden md:block" size={14} />

      <div className="max-w-6xl mx-auto space-y-20">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-neutral-800/80 pb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono-tech text-indigo-400 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              <span>02 / Selected Works & Case Studies</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold text-neutral-100 uppercase tracking-tight">
              Featured <span className="font-editorial lowercase font-normal text-indigo-300">artifacts.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm font-mono-tech text-neutral-400 max-w-xs">
            A curated index of creative web applications, 3D engines, and scalable architectures.
          </p>
        </div>

        {/* Project Showcase List */}
        <div className="space-y-24">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="relative p-6 sm:p-10 rounded-3xl border border-neutral-800/80 bg-neutral-950/60 backdrop-blur-md hover:border-neutral-700 transition-all duration-500 group overflow-hidden"
              data-cursor-text="VIEW CASE"
            >
              <Crosshair className="absolute top-4 left-4" size={12} />
              <Crosshair className="absolute top-4 right-4" size={12} />
              <Crosshair className="absolute bottom-4 left-4" size={12} />
              <Crosshair className="absolute bottom-4 right-4" size={12} />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Visual Preview Window */}
                <div className="lg:col-span-6 relative aspect-[16/10] rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900 group-hover:border-indigo-500/50 transition-colors">
                  <div className={`absolute inset-0 bg-gradient-to-tr ${project.accentColor} opacity-50 z-10`} />
                  <img
                    src={project.previewImage}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-90 group-hover:brightness-100"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-neutral-700 text-[10px] font-mono-tech text-neutral-300">
                    {project.client} · {project.year}
                  </div>
                </div>

                {/* Information & Narrative */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="space-y-2">
                    <span className="text-xs font-mono-tech text-indigo-400 font-semibold">
                      INDEX #{project.id}
                    </span>
                    <h3 className="text-2xl sm:text-4xl font-display font-bold text-neutral-100 group-hover:text-white transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm font-editorial text-neutral-400">
                      &mdash; {project.subtitle} with{' '}
                      <span className="text-indigo-300">{project.editorialPhrase}</span>
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
                    {project.description}
                  </p>

                  {/* Impact Metrics */}
                  <div className="grid grid-cols-2 gap-4 py-4 border-y border-neutral-900">
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <span className="block text-[10px] font-mono-tech text-neutral-500 uppercase">
                          {metric.label}
                        </span>
                        <span className="text-base sm:text-lg font-mono-tech font-bold text-neutral-200">
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Pills & Action Link */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md bg-neutral-900 border border-neutral-800 text-[11px] font-mono-tech text-neutral-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={project.liveUrl}
                      className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                      <CharacterRoll text="Live Demo ↗" isUppercase />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
