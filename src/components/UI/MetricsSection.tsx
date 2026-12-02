import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Crosshair } from "../Common/Crosshair";
import { Magnetic } from "../Common/Magnetic";
import { SplitTextReveal } from "../Common/SplitTextReveal";
import {
  TECH_STACK,
  TECH_CATEGORIES,
  type TechCategory,
  type TechStackItem,
} from "../../data/techStack";
import { useReducedMotion } from "../../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

function TechIconTile({ item }: { readonly item: TechStackItem }) {
  const [hasError, setHasError] = useState<boolean>(false);
  const needsLightInvert =
    item.id === "nextjs" ||
    item.id === "express" ||
    item.id === "threejs" ||
    item.id === "prisma" ||
    item.id === "aws";

  if (hasError) {
    return (
      <span className="text-sm font-mono-tech font-bold text-indigo-300">
        {item.fallbackBadge}
      </span>
    );
  }

  return (
    <img
      src={item.iconUrl}
      alt={`${item.name} icon`}
      loading="lazy"
      onError={() => setHasError(true)}
      className={`w-8 h-8 object-contain transition-transform duration-300 group-hover:scale-115 group-hover:-rotate-3 ${
        needsLightInvert ? "invert brightness-200" : ""
      }`}
    />
  );
}

export function TechStackSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<"All" | TechCategory>(
    "All",
  );

  const filteredTech =
    activeCategory === "All"
      ? TECH_STACK
      : TECH_STACK.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion) return;

    const cards = grid.querySelectorAll<HTMLElement>(".tech-card");
    if (cards.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 26, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.035,
          duration: 0.55,
          ease: "power3.out",
          scrollTrigger: {
            trigger: grid,
            start: "top 86%",
            once: true,
          },
        },
      );
    }, grid);

    return () => ctx.revert();
  }, [activeCategory, prefersReducedMotion]);

  const midpoint = Math.ceil(TECH_STACK.length / 2);
  const firstRow = TECH_STACK.slice(0, midpoint);
  const secondRow = TECH_STACK.slice(midpoint);

  return (
    <section
      id="metrics"
      ref={sectionRef}
      className="relative min-h-screen w-full px-6 md:px-16 lg:px-24 py-32 bg-[#050507]/95 border-b border-neutral-900 flex flex-col justify-center"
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

      <div className="max-w-6xl mx-auto space-y-14 w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-neutral-800/80 pb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono-tech text-indigo-400 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              <span>04 / Technical Arsenal &amp; Stack</span>
            </div>
            <SplitTextReveal
              as="h2"
              className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold text-neutral-100 uppercase tracking-tight"
              segments={[
                { text: "Core" },
                { text: "technologies.", className: "text-pink-300" },
              ]}
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technologies by category"
          className="flex flex-wrap items-center gap-2.5"
        >
          {TECH_CATEGORIES.map((category) => {
            const isSelected = category === activeCategory;
            return (
              <Magnetic key={category} strength={0.18}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full border text-xs font-mono-tech uppercase tracking-wider transition-all duration-200 ${
                    isSelected
                      ? "bg-indigo-600 text-white border-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.35)]"
                      : "bg-neutral-950/70 text-neutral-400 border-neutral-800 hover:border-neutral-600 hover:text-neutral-200"
                  }`}
                >
                  {category}
                </button>
              </Magnetic>
            );
          })}
        </div>

        {/* Animated Tech Icons Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
        >
          {filteredTech.map((item) => (
            <div
              key={`${activeCategory}-${item.id}`}
              className={`tech-card group relative p-5 rounded-2xl border border-neutral-800/80 bg-neutral-950/75 flex flex-col items-center justify-center text-center gap-3.5 hover:-translate-y-1.5 transition-all duration-300 ${item.accent}`}
            >
              <div className="w-14 h-14 rounded-xl bg-neutral-900/90 border border-neutral-800 flex items-center justify-center group-hover:border-neutral-700 transition-colors">
                <TechIconTile item={item} />
              </div>
              <div className="space-y-0.5">
                <span className="block text-sm font-sans font-semibold text-neutral-100 group-hover:text-white transition-colors">
                  {item.name}
                </span>
                <span className="block text-[10px] font-mono-tech text-neutral-500 uppercase tracking-wider">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Dual-Direction Kinetic Tech Marquee */}
        <div className="group space-y-3 overflow-hidden rounded-2xl border border-neutral-800/60 bg-neutral-900/25 py-5">
          <div className="overflow-hidden">
            <div className="flex w-max items-center gap-6 animate-marquee">
              {[...firstRow, ...firstRow].map((item, idx) => (
                <div
                  key={`m1-${item.id}-${idx}`}
                  className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-neutral-800/80 bg-neutral-950/80 text-xs font-mono-tech text-neutral-300 whitespace-nowrap"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="flex w-max items-center gap-6 animate-marquee-reverse">
              {[...secondRow, ...secondRow].map((item, idx) => (
                <div
                  key={`m2-${item.id}-${idx}`}
                  className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-neutral-800/80 bg-neutral-950/80 text-xs font-mono-tech text-neutral-300 whitespace-nowrap"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
