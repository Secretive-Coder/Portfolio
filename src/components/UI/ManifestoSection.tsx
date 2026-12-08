import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Crosshair } from "../Common/Crosshair";
import { SplitTextReveal } from "../Common/SplitTextReveal";
import { useReducedMotion } from "../../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const MANIFESTO_WORDS = [
  "❝Building",
  "products",
  "that",
  "turn",
  "complex",
  "problems",
  "into",
  "simple",
  "solutions",
  "—",
  "built",
  "for",
  "scale,",
  "designed",
  "for",
  "resilience,",
  "and",
  "secured",
  "for",
  "the",
  "future❞",
] as const;

const PILLARS = [
  {
    number: "01",
    title: "Built for Scale",
    description:
      "Modular, clean architectures engineered to handle growing traffic, data, and product complexity effortlessly.",
  },
  {
    number: "02",
    title: "Kinetic Motion",
    description:
      "Fluid 60 FPS animations and micro-interactions that guide attention and make interfaces feel alive.",
  },
  {
    number: "03",
    title: "Resilient Security",
    description:
      "Strict type safety, hardened boundaries, and dependable data flows designed to protect every layer.",
  },
] as const;

export function ManifestoSection() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<HTMLSpanElement[]>([]);
  const pillarsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    const words = wordsRef.current.filter(Boolean);
    const pillars = pillarsRef.current.filter(Boolean);
    if (!container || words.length === 0) return;

    if (prefersReducedMotion) {
      gsap.set(words, { opacity: 1 });
      if (pillars.length > 0) gsap.set(pillars, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.22 },
        {
          opacity: 1,
          stagger: 0.08,
          scrollTrigger: {
            trigger: container,
            start: "top 72%",
            end: "center 42%",
            scrub: 0.55,
          },
        },
      );

      if (pillars.length > 0) {
        gsap.fromTo(
          pillars,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.12,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: pillars[0],
              start: "top 86%",
              once: true,
            },
          },
        );
      }
    }, container);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="manifesto"
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col justify-center px-6 md:px-16 lg:px-24 py-32 border-b border-neutral-900 bg-[#060608]"
    >
      <Crosshair className="absolute top-12 left-6 hidden md:block" size={14} />
      <Crosshair
        className="absolute top-12 right-6 hidden md:block"
        size={14}
      />
      <Crosshair
        className="absolute bottom-12 left-6 hidden md:block"
        size={14}
      />
      <Crosshair
        className="absolute bottom-12 right-6 hidden md:block"
        size={14}
      />

      <div className="max-w-6xl space-y-20 mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-800/80 pb-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono-tech text-indigo-400 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              <span>01 / Philosophy</span>
            </div>
            <SplitTextReveal
              as="h2"
              className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold text-neutral-100 uppercase tracking-tight"
              segments={[
                { text: "About" },
                { text: "Me", className: "text-indigo-500" },
              ]}
            />
          </div>
        </div>

        {/* Scroll-Scrub Highlighted Manifesto */}
        <div className="text-3xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-display font-bold leading-[1.14] tracking-[-0.02em]">
          {MANIFESTO_WORDS.map((word, idx) => {
            const isSpecial =
              word === "simple" ||
              word === "solutions" ||
              word === "scale," ||
              word === "resilience," ||
              word === "future❞";
            return (
              <span
                key={`manifesto-${idx}-${word}`}
                ref={(el) => {
                  if (el) wordsRef.current[idx] = el;
                }}
                className={`inline-block mr-[0.26em] ${
                  isSpecial ? "text-indigo-300" : "text-white"
                }`}
              >
                {word}
              </span>
            );
          })}
        </div>

        {/* 3 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-neutral-900">
          {PILLARS.map((pillar, idx) => (
            <div
              key={pillar.number}
              ref={(el) => {
                if (el) pillarsRef.current[idx] = el;
              }}
              className="relative p-8 rounded-2xl border border-neutral-800/80 bg-neutral-950/85 space-y-4 hover:border-indigo-500/40 hover:-translate-y-1 transition-all duration-300 group overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-indigo-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
              />
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono-tech text-indigo-400">
                  {pillar.number}
                </span>
                <span className="w-2 h-2 rounded-full bg-neutral-800 group-hover:bg-indigo-400 transition-colors" />
              </div>
              <h3 className="text-lg font-display font-bold text-neutral-100 group-hover:text-white">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm font-sans text-neutral-400 font-normal leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
