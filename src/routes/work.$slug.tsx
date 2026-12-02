import { useEffect, useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CharacterRoll } from "../components/Common/CharacterRoll";
import { Crosshair } from "../components/Common/Crosshair";
import { Magnetic } from "../components/Common/Magnetic";
import { PROJECTS, getProjectBySlug } from "../data/projects";
import { useReducedMotion } from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export const Route = createFileRoute("/work/$slug")({
  component: CaseStudyPage,
});

function CaseStudyPage() {
  const { slug } = Route.useParams();
  const project = getProjectBySlug(slug);
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".case-reveal",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.8,
          ease: "power3.out",
        },
      );

      if (heroImgRef.current) {
        gsap.fromTo(
          heroImgRef.current,
          { scale: 1.08, yPercent: -5 },
          {
            scale: 1,
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: heroImgRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          },
        );
      }
    }, container);

    return () => ctx.revert();
  }, [slug, prefersReducedMotion]);

  if (!project) {
    return (
      <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center space-y-6">
        <span className="text-xs font-mono-tech text-indigo-400 uppercase tracking-widest">
          404 / Artifact Not Found
        </span>
        <h1 className="text-4xl sm:text-6xl font-display font-extrabold uppercase">
          Case study unavailable.
        </h1>
        <Link
          to="/"
          className="px-7 py-3.5 rounded-full bg-neutral-100 text-neutral-950 font-display font-bold text-xs uppercase tracking-wider"
        >
          Return Home
        </Link>
      </section>
    );
  }

  const currentIdx = PROJECTS.findIndex((item) => item.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <article
      ref={containerRef}
      className="relative min-h-screen w-full px-6 md:px-16 lg:px-24 pt-32 pb-24 bg-[#050507]/95"
    >
      <Crosshair className="absolute top-24 left-6 hidden md:block" size={14} />
      <Crosshair
        className="absolute top-24 right-6 hidden md:block"
        size={14}
      />

      <div className="max-w-5xl mx-auto space-y-16">
        {/* Back Navigation */}
        <div className="case-reveal flex items-center justify-between border-b border-neutral-900 pb-6">
          <Magnetic strength={0.2}>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-widest text-neutral-400 hover:text-white transition-colors"
              data-cursor-text="BACK"
            >
              <span>←</span>
              <CharacterRoll text="Back to Portfolio" isUppercase />
            </Link>
          </Magnetic>
          <span className="text-xs font-mono-tech text-indigo-400 uppercase tracking-widest">
            CASE STUDY #{project.id}
          </span>
        </div>

        {/* Title & Editorial Subtitle */}
        <header className="case-reveal space-y-6">
          <p className="text-sm font-sans font-normal text-neutral-400">
            &mdash; {project.subtitle} with{" "}
            <span className="text-indigo-300">{project.editorialPhrase}</span>
          </p>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold uppercase tracking-tight text-neutral-100 leading-[0.98]">
            {project.title}
          </h1>
          <p className="text-base sm:text-xl font-sans font-normal text-neutral-300 max-w-3xl leading-relaxed">
            {project.description}
          </p>
        </header>

        {/* Metadata Grid */}
        <div className="case-reveal grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 border-y border-neutral-900 font-mono-tech">
          <div>
            <span className="block text-[10px] text-neutral-500 uppercase">
              Client
            </span>
            <span className="text-sm text-neutral-200">{project.client}</span>
          </div>
          <div>
            <span className="block text-[10px] text-neutral-500 uppercase">
              Year
            </span>
            <span className="text-sm text-neutral-200">{project.year}</span>
          </div>
          <div>
            <span className="block text-[10px] text-neutral-500 uppercase">
              Role
            </span>
            <span className="text-sm text-neutral-200">{project.role}</span>
          </div>
          <div>
            <span className="block text-[10px] text-neutral-500 uppercase">
              Impact
            </span>
            <span className="text-sm text-indigo-300 font-semibold">
              {project.metrics[0]?.value} {project.metrics[0]?.label}
            </span>
          </div>
        </div>

        {/* Hero Visual Frame */}
        <div className="case-reveal relative aspect-video rounded-3xl overflow-hidden border border-neutral-800 bg-neutral-900">
          <div
            className={`absolute inset-0 bg-linear-to-tr ${project.accentColor} opacity-50 z-10 pointer-events-none`}
          />
          <img
            ref={heroImgRef}
            src={project.previewImage}
            alt={project.title}
            className="w-full h-full object-cover will-change-transform"
          />
        </div>

        {/* Narrative Chapters */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pt-4">
          <div className="md:col-span-7 space-y-10">
            <section className="space-y-3">
              <span className="text-xs font-mono-tech text-indigo-400 uppercase tracking-widest">
                01 / Overview
              </span>
              <p className="text-sm sm:text-base font-sans font-normal text-neutral-300 leading-relaxed">
                {project.caseStudy.overview}
              </p>
            </section>

            <section className="space-y-3">
              <span className="text-xs font-mono-tech text-indigo-400 uppercase tracking-widest">
                02 / The Challenge
              </span>
              <p className="text-sm sm:text-base font-sans font-normal text-neutral-300 leading-relaxed">
                {project.caseStudy.challenge}
              </p>
            </section>

            <section className="space-y-3">
              <span className="text-xs font-mono-tech text-indigo-400 uppercase tracking-widest">
                03 / Engineering Solution
              </span>
              <p className="text-sm sm:text-base font-sans font-normal text-neutral-300 leading-relaxed">
                {project.caseStudy.solution}
              </p>
            </section>
          </div>

          <aside className="md:col-span-5 space-y-8">
            <div className="p-7 rounded-2xl border border-neutral-800/80 bg-neutral-950/70 space-y-4">
              <span className="text-xs font-mono-tech text-indigo-400 uppercase tracking-widest block">
                Architecture Highlights
              </span>
              <ul className="space-y-3 text-xs sm:text-sm font-sans font-normal text-neutral-300">
                {project.caseStudy.architectureHighlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-7 rounded-2xl border border-neutral-800/80 bg-neutral-950/70 space-y-4">
              <span className="text-xs font-mono-tech text-neutral-400 uppercase tracking-widest block">
                Tech Stack &amp; Deliverables
              </span>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md bg-neutral-900 border border-neutral-800 text-[11px] font-mono-tech text-neutral-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="pt-3 border-t border-neutral-900 space-y-2">
                {project.caseStudy.deliverables.map((item) => (
                  <div
                    key={item}
                    className="text-xs font-mono-tech text-neutral-400 flex items-center gap-2"
                  >
                    <span className="text-indigo-400">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Next Project Teaser */}
        {nextProject && (
          <div className="pt-16 border-t border-neutral-900">
            <Link
              to="/work/$slug"
              params={{ slug: nextProject.slug }}
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-8 rounded-3xl border border-neutral-800/80 bg-neutral-950/60 hover:border-indigo-500/50 transition-all duration-300"
              data-cursor-text="NEXT"
            >
              <div className="space-y-2">
                <span className="text-xs font-mono-tech text-indigo-400 uppercase tracking-widest">
                  Next Case Study · #{nextProject.id}
                </span>
                <h2 className="text-2xl sm:text-4xl font-display font-bold text-neutral-100 group-hover:text-white transition-colors">
                  {nextProject.title}
                </h2>
              </div>
              <span className="text-sm font-mono-tech uppercase tracking-widest text-neutral-300 group-hover:text-indigo-300 transition-colors">
                View Artifact →
              </span>
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
