import { useState } from 'react'
import { Crosshair } from '../Common/Crosshair'
import type { ServiceCapability } from '../../types/service'

const SERVICES: readonly ServiceCapability[] = [
  {
    id: 'creative-3d',
    number: '01',
    title: 'Creative Web & 3D WebGL',
    tagline: 'Immersive spatial environments built for browser performance.',
    description:
      'Transforming static pages into living, dynamic worlds using Three.js, React Three Fiber, and custom GLSL vertex/fragment shaders.',
    deliverables: ['Custom 3D Canvases', 'Shader Choreographies', 'Particle Simulations', 'Asset Optimization'],
    tools: ['Three.js', 'R3F', 'GLSL', 'Blender', 'Drei'],
  },
  {
    id: 'frontend-architecture',
    number: '02',
    title: 'Full-Stack & Clean Architecture',
    tagline: 'Enterprise-grade code structure built for modular scale.',
    description:
      'Designing strict, type-safe frontend ecosystems using modern patterns, file-based routers, and atomic components that stand the test of time.',
    deliverables: ['Modular Codebases', 'File-Based Routing', 'Strict TypeScript Systems', 'State Machines'],
    tools: ['TypeScript', 'TanStack Router', 'React 19', 'Tailwind CSS v4', 'Vite'],
  },
  {
    id: 'kinetic-motion',
    number: '03',
    title: 'Kinetic Motion & Interaction',
    tagline: 'Physics-informed storytelling that feels seamless and organic.',
    description:
      'Harmonizing smooth scroll physics with timeline animations to guide user focus through intuitive narrative pacing.',
    deliverables: ['ScrollTrigger Choreography', 'Inertia Smooth Scrolling', 'Micro-Interactions', 'Character Splitting'],
    tools: ['GSAP', 'Lenis Scroll', 'Framer Motion', 'SVG Morph'],
  },
  {
    id: 'performance-seo',
    number: '04',
    title: 'Performance & Optimization',
    tagline: 'Sub-second responsiveness and flawless core web vitals.',
    description:
      'Auditing and tuning every layer from asset bundling to frame rendering, ensuring butter-smooth 60fps across desktop and mobile.',
    deliverables: ['Lighthouse 100 Audits', '60 FPS Frame Budgeting', 'Automated SEO Structure', 'Bundle Minification'],
    tools: ['Vite', 'PostCSS', 'Chrome DevTools', 'Schema.org'],
  },
]

export function ServicesSection() {
  const [activeServiceId, setActiveServiceId] = useState<string>(SERVICES[0].id)

  return (
    <section
      id="services"
      className="relative min-h-screen w-full px-6 md:px-16 lg:px-24 py-32 bg-[#060608] border-b border-neutral-900"
    >
      <Crosshair className="absolute top-12 left-6 hidden md:block" size={14} />
      <Crosshair className="absolute top-12 right-6 hidden md:block" size={14} />

      <div className="max-w-6xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-neutral-800/80 pb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono-tech text-indigo-400 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              <span>03 / Capabilities & Services</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold text-neutral-100 uppercase tracking-tight">
              Craft & <span className="font-editorial lowercase font-normal text-purple-300">mastery.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm font-mono-tech text-neutral-400 max-w-xs">
            From technical architectural blueprints to immersive sensory micro-interactions.
          </p>
        </div>

        {/* Interactive Services Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Navigation Buttons */}
          <div className="lg:col-span-5 space-y-3">
            {SERVICES.map((service) => {
              const isActive = service.id === activeServiceId
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveServiceId(service.id)}
                  className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 flex items-center justify-between group ${
                    isActive
                      ? 'bg-neutral-900/90 border-indigo-500/80 shadow-lg shadow-indigo-950/40 text-white'
                      : 'bg-neutral-950/40 border-neutral-800/80 hover:border-neutral-700 text-neutral-400 hover:text-neutral-200'
                  }`}
                  data-cursor-text="SELECT"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-mono-tech text-indigo-400">
                      {service.number}
                    </span>
                    <span className="font-display font-bold text-base md:text-lg">
                      {service.title}
                    </span>
                  </div>
                  <span
                    className={`w-2 h-2 rounded-full transition-colors ${
                      isActive ? 'bg-indigo-400' : 'bg-neutral-800 group-hover:bg-neutral-600'
                    }`}
                  />
                </button>
              )
            })}
          </div>

          {/* Right Detailed Capability Card */}
          <div className="lg:col-span-7">
            {SERVICES.map((service) => {
              if (service.id !== activeServiceId) return null
              return (
                <div
                  key={`detail-${service.id}`}
                  className="relative p-8 md:p-12 rounded-3xl border border-neutral-800/90 bg-neutral-950/80 backdrop-blur-xl space-y-8 animate-fadeIn"
                >
                  <Crosshair className="absolute top-4 left-4" size={12} />
                  <Crosshair className="absolute top-4 right-4" size={12} />
                  <Crosshair className="absolute bottom-4 left-4" size={12} />
                  <Crosshair className="absolute bottom-4 right-4" size={12} />

                  <div className="space-y-3">
                    <span className="text-xs font-mono-tech text-indigo-400 uppercase tracking-widest">
                      SERVICE #{service.number}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-neutral-100">
                      {service.title}
                    </h3>
                    <p className="text-base font-editorial text-neutral-300">
                      {service.tagline}
                    </p>
                  </div>

                  <p className="text-sm text-neutral-300 font-light leading-relaxed border-t border-neutral-900 pt-6">
                    {service.description}
                  </p>

                  {/* Deliverables */}
                  <div className="space-y-3 pt-2">
                    <span className="text-xs font-mono-tech text-neutral-500 uppercase tracking-wider block">
                      Core Deliverables:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {service.deliverables.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 text-xs font-mono-tech text-neutral-300"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tools / Tech Stack */}
                  <div className="space-y-3 pt-4 border-t border-neutral-900">
                    <span className="text-xs font-mono-tech text-neutral-500 uppercase tracking-wider block">
                      Primary Technologies:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {service.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono-tech text-neutral-300"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
