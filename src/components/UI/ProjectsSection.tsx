import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CharacterRoll } from "../Common/CharacterRoll";
import { Crosshair } from "../Common/Crosshair";
import { Magnetic } from "../Common/Magnetic";
import { SplitTextReveal } from "../Common/SplitTextReveal";
import { PROJECTS } from "../../data/projects";
import { useReducedMotion } from "../../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<HTMLElement[]>([]);
  const imageRefs = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      cardRefs.current.forEach((card, idx) => {
        if (!card) return;

        gsap.fromTo(
          card,
          { opacity: 0, y: 48 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              once: true,
            },
          },
        );

        const img = imageRefs.current[idx];
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -7, scale: 1.1 },
            {
              yPercent: 7,
              scale: 1.04,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.5,
              },
            },
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative min-h-screen w-full px-6 md:px-16 lg:px-24 py-32 bg-[#050507]/95 border-b border-neutral-900"
    >
      <Crosshair className="absolute top-12 left-6 hidden md:block" size={14} />
      <Crosshair
        className="absolute top-12 right-6 hidden md:block"
        size={14}
      />

      <div className="max-w-6xl mx-auto space-y-20">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-neutral-800/80 pb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono-tech text-indigo-400 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              <span>02 / Selected Projects</span>
            </div>
            <SplitTextReveal
              as="h2"
              className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold text-neutral-100 uppercase tracking-tight"
              segments={[
                { text: "Featured" },
                { text: "projects.", className: "text-indigo-300" },
              ]}
            />
          </div>

          <p className="text-xs sm:text-sm font-mono-tech text-neutral-400 max-w-xs">
            A curated index of creative web applications, 3D engines, and
            scalable architectures.
          </p>
        </div>

        {/* Project Showcase List (Alternating Editorial Composition) */}
        <div className="space-y-24">
          {PROJECTS.map((project, index) => {
            const isReversed = index % 2 === 1;
            return (
              <article
                key={project.id}
                ref={(el) => {
                  if (el) cardRefs.current[index] = el;
                }}
                className="relative p-6 sm:p-10 rounded-3xl border border-neutral-800/80 bg-neutral-950/65 backdrop-blur-md hover:border-indigo-500/40 transition-colors duration-500 group overflow-hidden"
                data-cursor-text="VIEW CASE"
              >
                <Crosshair className="absolute top-4 left-4" size={12} />
                <Crosshair className="absolute top-4 right-4" size={12} />
                <Crosshair className="absolute bottom-4 left-4" size={12} />
                <Crosshair className="absolute bottom-4 right-4" size={12} />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Visual Preview Window with Scroll Parallax */}
                  <Link
                    to="/work/$slug"
                    params={{ slug: project.slug }}
                    className={`lg:col-span-6 relative aspect-16/10 rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900 group-hover:border-indigo-500/50 transition-colors block ${
                      isReversed ? "lg:order-2" : ""
                    }`}
                  >
                    <div
                      className={`absolute inset-0 bg-linear-to-tr ${project.accentColor} opacity-60 z-10 pointer-events-none`}
                    />
                    <img
                      ref={(el) => {
                        if (el) imageRefs.current[index] = el;
                      }}
                      src={project.previewImage}
                      alt={project.title}
                      className="w-full h-full object-cover will-change-transform filter brightness-90 group-hover:brightness-105 transition-[filter] duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-neutral-700 text-[10px] font-mono-tech text-neutral-300">
                      {project.client} · {project.year}
                    </div>
                    <div className="absolute bottom-4 right-4 z-20 px-3 py-1.5 rounded-full bg-neutral-950/85 backdrop-blur-md border border-neutral-700/80 text-[10px] font-mono-tech uppercase tracking-widest text-indigo-300 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      Explore Case Study →
                    </div>
                  </Link>

                  {/* Information & Narrative */}
                  <div
                    className={`lg:col-span-6 space-y-6 ${isReversed ? "lg:order-1" : ""}`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono-tech text-indigo-400 font-semibold">
                          INDEX #{project.id}
                        </span>
                        <span className="text-[11px] font-mono-tech text-neutral-500 uppercase">
                          {project.role}
                        </span>
                      </div>
                      <h3 className="text-2xl sm:text-4xl font-display font-bold text-neutral-100 group-hover:text-white transition-colors">
                        <Link
                          to="/work/$slug"
                          params={{ slug: project.slug }}
                          className="hover:text-indigo-200 transition-colors"
                        >
                          {project.title}
                        </Link>
                      </h3>
                      <p className="text-sm font-display text-neutral-400">
                        &mdash; {project.subtitle} with{" "}
                        <span className="text-indigo-300">
                          {project.editorialPhrase}
                        </span>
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

                    {/* Tech Stack Pills & Action Links */}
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

                      <div className="flex items-center gap-5">
                        <Magnetic strength={0.22}>
                          <Link
                            to="/work/$slug"
                            params={{ slug: project.slug }}
                            className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-wider text-neutral-200 hover:text-white transition-colors"
                          >
                            <CharacterRoll text="Case Study →" isUppercase />
                          </Link>
                        </Magnetic>

                        <a
                          href={project.liveUrl}
                          className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-indigo-400 hover:text-indigo-300 transition-colors"
                        >
                          <CharacterRoll text="Live Demo ↗" isUppercase />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
