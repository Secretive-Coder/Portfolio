import type { Project } from '../types/project'

export const PROJECTS: readonly Project[] = [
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
    accentColor: 'from-indigo-500/25 via-purple-500/15 to-transparent',
    liveUrl: '#',
    githubUrl: '#',
    previewImage:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=85',
    caseStudy: {
      overview:
        'Spatial Labs needed a browser-native spatial interface capable of rendering thousands of interactive data nodes without sacrificing frame pacing or battery efficiency on ultraportable laptops.',
      challenge:
        'Traditional DOM + SVG visualizations collapsed below 18 FPS once particle counts exceeded 1,500 nodes, while naive Three.js setups caused shader compilation stalls on first paint.',
      solution:
        'Designed an instanced WebGL pipeline in React Three Fiber backed by custom GLSL vertex displacement shaders and a zero-allocation frame loop synchronized with GSAP timelines.',
      architectureHighlights: [
        'InstancedBufferGeometry rendering 12,000+ reactive particles in a single draw call',
        'Custom Simplex-noise vertex shader modulated by Web Audio API frequency bands',
        'Adaptive DPR scaling and frustum culling to lock 60 FPS across desktop & mobile GPUs',
      ],
      deliverables: [
        'Custom GLSL Shader Suite',
        'Audio-Reactive Physics Loop',
        'Spatial Camera Rig',
        'Zero-Allocation Telemetry HUD',
      ],
    },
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
    accentColor: 'from-sky-500/25 via-indigo-500/15 to-transparent',
    liveUrl: '#',
    githubUrl: '#',
    previewImage:
      'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1400&q=85',
    caseStudy: {
      overview:
        'Vanguard Systems required a complete architectural overhaul of their flagship analytics workspace—moving from a monolithic legacy SPA to a type-safe, modular platform.',
      challenge:
        'Deeply nested routes suffered from waterfall data fetching, inconsistent URL state, and a bloated 1.4MB initial JavaScript payload.',
      solution:
        'Adopted TanStack Router with route-level loader prefetching, strict discriminated-union state machines, and Tailwind CSS v4 atomic design tokens.',
      architectureHighlights: [
        '100% type-safe search params and route loaders eliminating runtime navigation bugs',
        'Automatic route-based code splitting cutting initial JS bundle by 42%',
        'Predictable optimistic UI mutations with sub-16ms perceived transition latency',
      ],
      deliverables: [
        'Modular Clean Architecture',
        'File-Based Type-Safe Routing',
        'Design Token System',
        'Automated Performance Budget',
      ],
    },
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
    accentColor: 'from-purple-500/25 via-pink-500/15 to-transparent',
    liveUrl: '#',
    githubUrl: '#',
    previewImage:
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1400&q=85',
    caseStudy: {
      overview:
        'Kinetic Motion Lab began as an internal choreography toolkit to bridge smooth inertia scrolling with deterministic GSAP ScrollTrigger pinning and accessible reduced-motion fallbacks.',
      challenge:
        'Combining virtualized smooth scrolling with ScrollTrigger pinning often introduces jitter, broken anchor links, and accessibility regressions for keyboard and reduced-motion users.',
      solution:
        'Engineered a unified RAF ticker bridge between Lenis and GSAP, paired with composable React hooks for magnetic attraction, character-split reveals, and automatic reduced-motion degradation.',
      architectureHighlights: [
        'Single unified GSAP ticker driving Lenis RAF with zero frame drift',
        'Zero-dependency magnetic and character-roll primitives with GPU-composited transforms',
        'Built-in prefers-reduced-motion guards across every timeline and scrub trigger',
      ],
      deliverables: [
        'Lenis + GSAP Ticker Bridge',
        'Composable Motion Hooks',
        'Accessible Reduced-Motion Layer',
        'Interactive Documentation Suite',
      ],
    },
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug)
}
