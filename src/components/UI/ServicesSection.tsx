import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Crosshair } from "../Common/Crosshair";
import { SplitTextReveal } from "../Common/SplitTextReveal";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import type { ServiceCapability } from "../../types/service";

gsap.registerPlugin(ScrollTrigger);

const SERVICES: readonly ServiceCapability[] = [
  {
    id: "creative-3d",
    number: "01",
    title: "Creative Web & 3D WebGL",
    tagline: "Immersive spatial environments built for browser performance.",
    description:
      "Transforming static pages into living, dynamic worlds using Three.js, React Three Fiber, and custom GLSL vertex/fragment shaders.",
    deliverables: [
      "Custom 3D Canvases",
      "Shader Choreographies",
      "Particle Simulations",
      "Asset Optimization",
    ],
    tools: ["Three.js", "R3F", "GLSL", "Blender", "Drei"],
  },
  {
    id: "frontend-architecture",
    number: "02",
    title: "Full-Stack & Clean Architecture",
    tagline:
      "End-to-end TypeScript systems engineered with Modular Clean Architecture and Domain-Driven Design.",
    description:
      "Architecting mission-critical React and Next.js interfaces backed by resilient Node.js, Express, and Spring Boot services, normalized PostgreSQL schemas, and strict Zod-validated API contracts.",
    deliverables: [
      "Modular Clean Architecture",
      "REST & WebSocket APIs",
      "PostgreSQL & Drizzle Schemas",
      "Strict Type-Safe Contracts",
    ],
    tools: [
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Drizzle ORM",
      "Redis",
    ],
  },
  {
    id: "kinetic-motion",
    number: "03",
    title: "Kinetic Motion & Interaction",
    tagline: "Physics-informed storytelling that feels seamless and organic.",
    description:
      "Harmonizing smooth scroll physics with timeline animations to guide user focus through intuitive narrative pacing.",
    deliverables: [
      "ScrollTrigger Choreography",
      "Inertia Smooth Scrolling",
      "Micro-Interactions",
      "Character Splitting",
    ],
    tools: ["GSAP", "Lenis Scroll", "Three.js", "Tailwind CSS v4", "SVG Morph"],
  },
  {
    id: "performance-seo",
    number: "04",
    title: "Performance, Security & Cloud",
    tagline:
      "Sub-second responsiveness, Redis caching, RBAC governance, and hardened cloud deployments.",
    description:
      "Tuning every layer from normalized PostgreSQL indexes and Redis caching to Nginx reverse-proxy delivery, AWS infrastructure, and automated GitHub Actions CI/CD pipelines.",
    deliverables: [
      "Redis & Query Optimization",
      "Role-Based Access (RBAC)",
      "Nginx & AWS Deployment",
      "CI/CD & Core Web Vitals",
    ],
    tools: [
      "AWS",
      "Nginx",
      "Docker",
      "Redis",
      "GitHub Actions",
      "Zod",
      "Vite",
    ],
  },
];

export function ServicesSection() {
  const [activeServiceId, setActiveServiceId] = useState<string>(
    SERVICES[0].id,
  );
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const matrixRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const matrix = matrixRef.current;
    if (!section || !matrix || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        matrix,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: matrix,
            start: "top 84%",
            once: true,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative min-h-screen w-full px-6 md:px-16 lg:px-24 py-32 bg-[#060608]/90 border-b border-neutral-900"
    >
      <Crosshair className="absolute top-12 left-6 hidden md:block" size={14} />
      <Crosshair
        className="absolute top-12 right-6 hidden md:block"
        size={14}
      />

      <div className="max-w-6xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-neutral-800/80 pb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono-tech text-indigo-400 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              <span>03 / Capabilities &amp; Services</span>
            </div>
            <SplitTextReveal
              as="h2"
              className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold text-neutral-100 uppercase tracking-tight"
              segments={[
                { text: "Expertise &" },
                { text: "mastery.", className: "text-purple-300" },
              ]}
            />
          </div>
        </div>

        {/* Interactive Services Matrix */}
        <div
          ref={matrixRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left Navigation Buttons (Sticky on Desktop) */}
          <div
            role="tablist"
            aria-label="Service capabilities"
            className="lg:col-span-5 space-y-3 lg:sticky lg:top-28"
          >
            {SERVICES.map((service) => {
              const isActive = service.id === activeServiceId;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveServiceId(service.id)}
                  className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 flex items-center justify-between group ${
                    isActive
                      ? "bg-neutral-900/90 border-indigo-500/80 shadow-lg shadow-indigo-950/40 text-white"
                      : "bg-neutral-950/40 border-neutral-800/80 hover:border-neutral-700 text-neutral-400 hover:text-neutral-200"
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
                      isActive
                        ? "bg-indigo-400"
                        : "bg-neutral-800 group-hover:bg-neutral-600"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Detailed Capability Card */}
          <div className="lg:col-span-7">
            {SERVICES.map((service) => {
              if (service.id !== activeServiceId) return null;
              return (
                <div
                  key={`detail-${service.id}`}
                  role="tabpanel"
                  className="relative p-8 md:p-12 rounded-3xl border border-neutral-800/90 bg-neutral-950/90 space-y-8 animate-fadeIn"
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
                    <p className="text-base font-sans font-normal text-neutral-300">
                      {service.tagline}
                    </p>
                  </div>

                  <p className="text-sm font-sans font-normal text-neutral-300 leading-relaxed border-t border-neutral-900 pt-6">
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
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
