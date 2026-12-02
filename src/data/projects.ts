import type { Project } from "../types/project";

export const PROJECTS: readonly Project[] = [
  {
    id: "01",
    slug: "enterprise-fleet-crm",
    title: "Enterprise Fleet CRM",
    subtitle: "App-Manager Command Center",
    editorialPhrase: "domain-driven operational precision",
    description:
      "A mission-critical administrative command center orchestrating daily B2B fleet service workflows, financial lifecycles, and cross-functional operations.",
    year: "2025",
    client: "In Production · Proprietary",
    role: "Full Stack Software Engineer",
    tags: [
      "TypeScript",
      "React",
      "Node.js",
      "Hono",
      "PostgreSQL",
      "Drizzle ORM",
      "Redis",
      "AWS",
      "Nginx",
    ],
    metrics: [
      { label: "Deployment", value: "In Production" },
      { label: "Architecture", value: "DDD + RBAC" },
    ],
    accentColor: "from-indigo-500/25 via-purple-500/15 to-transparent",
    liveUrl: "https://crm.repyar.com/",
    githubUrl: "https://github.com/Secretive-Coder",
    previewImage:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85",
    caseStudy: {
      overview:
        "Enterprise Operations & Fleet CRM (App-Manager) serves as the central operational backbone for daily B2B fleet servicing—coordinating job sheets, vehicle intake, mechanic dispatch, and financial lifecycles under one unified interface.",
      challenge:
        "Managing high-concurrency service mutations, multi-role approvals, and real-time multi-channel alerting without tight coupling between business domains or database bottlenecks.",
      solution:
        "Engineered modular domain boundaries with strict TypeScript & Zod contracts, normalized PostgreSQL schemas via Drizzle ORM, Redis caching, and a pluggable notification adapter supporting FCM, WhatsApp, and SMS.",
      architectureHighlights: [
        "Domain-Driven Modularization isolating Job Sheets, Invoicing, Vehicle Intake, and Mechanic Dispatch",
        "Multi-Channel Notification Adapter (FCM, WhatsApp, SMS) with rate-limiting and graceful fallback",
        "Normalized PostgreSQL schemas via Drizzle ORM tuned for high-concurrency mutation workloads",
        "Multi-tiered RBAC enforcing granular access across technicians, managers, and operations teams",
      ],
      deliverables: [
        "Modular Clean Architecture",
        "Multi-Channel Alerting Pipeline",
        "PostgreSQL + Drizzle Data Layer",
        "Multi-Tiered RBAC Governance",
      ],
    },
  },
  {
    id: "02",
    slug: "b2b-fleet-business-portal",
    title: "B2B Fleet Business Portal",
    subtitle: "Real-Time Client Intelligence Portal",
    editorialPhrase: "live operational transparency",
    description:
      "A client-facing digital intelligence portal enabling commercial fleet partners to monitor assets, inspection statuses, and operational data in real time.",
    year: "2025",
    client: "B2B Enterprise · Active",
    role: "Full Stack Software Engineer",
    tags: ["TypeScript", "React", "Nginx", "Redis", "REST APIs"],
    metrics: [
      { label: "Audience", value: "B2B Partners" },
      { label: "Rendering", value: "SSR + CSR + SSR" },
    ],
    accentColor: "from-sky-500/25 via-indigo-500/15 to-transparent",
    liveUrl: "https://business.repyar.com/",
    githubUrl: "https://github.com/Secretive-Coder",
    previewImage:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85",
    caseStudy: {
      overview:
        "Designed and built a dedicated B2B intelligence portal giving commercial fleet partners immediate, real-time visibility into active fleet health, under-repair units, inspection timelines, and complete service histories.",
      challenge:
        "Synchronizing live operational telemetry from the internal CRM to external enterprise partners securely, with low-latency responses and responsive multi-device clarity.",
      solution:
        "Built a server-rendered Next.js & TypeScript portal integrated with hardened REST API boundaries and Nginx reverse-proxy delivery, ensuring instant operational visibility.",
      architectureHighlights: [
        "Real-time visibility into active fleet health, under-repair units, and inspection timelines",
        "Seamless CRM cohesion through secure, low-latency REST API boundaries",
        "Server-rendered Next.js frontend with responsive Tailwind CSS architecture",
      ],
      deliverables: [
        "SSR + CSR + SSR Intelligence Portal",
        "Secure CRM API Integration",
        "Fleet Health & History Views",
        "Nginx Reverse Proxy",
      ],
    },
  },
  {
    id: "03",
    slug: "interactive-portfolio-system",
    title: "Kinetic Portfolio System",
    subtitle: "3D Spatial & Motion Architecture",
    editorialPhrase: "frictionless digital craft",
    description:
      "An interactive creative-engineering portfolio pairing a 3D Fibonacci sphere gallery, continuous Coverflow showcase, GSAP ScrollTrigger reveals, and Lenis inertia scrolling.",
    year: "2026",
    client: "Open Source · Portfolio",
    role: "Creator & Architect",
    tags: [
      "React 19",
      "TypeScript",
      "TanStack Router",
      "GSAP",
      "Lenis",
      "Tailwind CSS v4",
    ],
    metrics: [
      { label: "Frame Budget", value: "60 FPS" },
      { label: "Type Safety", value: "100% Strict" },
    ],
    accentColor: "from-purple-500/25 via-pink-500/15 to-transparent",
    liveUrl: "https://progyanhandique-portfolio.vercel.app/",
    githubUrl: "https://github.com/Secretive-Coder/Portfolio",
    previewImage:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=85",
    caseStudy: {
      overview:
        "Built as a flagship personal showcase combining modular clean architecture with tactile motion choreography—turning complex UI physics into an effortless, memorable browsing experience.",
      challenge:
        "Delivering 3D sphere and Coverflow interactions, masked split-text reveals, and smooth inertia scrolling while maintaining zero `any` types, fast bundle times, and full `prefers-reduced-motion` accessibility.",
      solution:
        "Engineered composable motion primitives (`SplitTextReveal`, `Magnetic`, `CoverflowStage`, `SphereGalleryStage`) backed by a unified GSAP + Lenis ticker and file-based TanStack Router code splitting.",
      architectureHighlights: [
        "3D Fibonacci sphere hero & continuous hover-pausing Coverflow with pointer momentum",
        "Reusable GSAP ScrollTrigger masked split-text reveals across narrative acts",
        "File-based type-safe routing with fluid curtain transitions and Web Audio ambience",
      ],
      deliverables: [
        "3D Sphere & Coverflow Stages",
        "GSAP + Lenis Motion System",
        "File-Based Case Study Routing",
        "Accessible Reduced-Motion Layer",
      ],
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
