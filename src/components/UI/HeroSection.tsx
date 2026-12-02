import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CharacterRoll } from "../Common/CharacterRoll";
import { Crosshair } from "../Common/Crosshair";
import { Magnetic } from "../Common/Magnetic";
import { SphereGalleryStage } from "./Hero/SphereGalleryStage";
import { HERO_GALLERY_FRAMES } from "../../data/heroGallery";
import { useLoading } from "../../hooks/useLoading";
import { useReducedMotion } from "../../hooks/useReducedMotion";

export function HeroSection() {
  const { isReady } = useLoading();
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const hasAnimatedRef = useRef<boolean>(false);

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [focusTrigger, setFocusTrigger] = useState<number>(0);

  const activeFrame =
    HERO_GALLERY_FRAMES[activeIndex] ?? HERO_GALLERY_FRAMES[0];

  const handleSelectFrame = (index: number): void => {
    setActiveIndex(index);
    setFocusTrigger((prev) => prev + 1);
  };

  useEffect(() => {
    const container = containerRef.current;
    const content = contentRef.current;
    if (!container || !content) return;

    if (prefersReducedMotion) {
      hasAnimatedRef.current = true;
      gsap.set(content, { opacity: 1, y: 0 });
      return;
    }

    let entryCtx: gsap.Context | undefined;

    const playHeroAnimation = (): void => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      entryCtx = gsap.context(() => {
        gsap.fromTo(
          content,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" },
        );
      }, container);
    };

    if (isReady) {
      playHeroAnimation();
    }

    const handleLoaded = (): void => {
      playHeroAnimation();
    };

    window.addEventListener("portfolio-loaded", handleLoaded);
    const fallbackTimer = setTimeout(handleLoaded, 3500);

    return () => {
      hasAnimatedRef.current = false;
      window.removeEventListener("portfolio-loaded", handleLoaded);
      clearTimeout(fallbackTimer);
      entryCtx?.revert();
    };
  }, [isReady, prefersReducedMotion]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col justify-between px-6 md:px-16 lg:px-24 pt-28 pb-12 bg-grid-pattern border-b border-neutral-900 overflow-hidden"
    >
      {/* <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-indigo-600/10 blur-[140px]"
      /> */}

      <Crosshair className="absolute top-24 left-6 hidden md:block" size={14} />
      <Crosshair
        className="absolute top-24 right-6 hidden md:block"
        size={14}
      />
      <Crosshair
        className="absolute bottom-6 left-6 hidden md:block"
        size={14}
      />
      <Crosshair
        className="absolute bottom-6 right-6 hidden md:block"
        size={14}
      />

      {/* Top Telemetry Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 w-full pt-2">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-neutral-800/80 bg-neutral-950/60 backdrop-blur-md text-[11px] font-mono-tech text-neutral-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
          <span>AVAILABLE FOR SELECT COMMISSIONS</span>
        </div>

        <div className="hidden sm:flex items-center gap-3 text-[11px] font-mono-tech text-neutral-500 uppercase tracking-widest">
          <span>GALLERY: SPATIAL INDEX</span>
          <span>·</span>
          <span>DRAG OR SELECT MATRIX</span>
        </div>
      </div>

      {/* Main Gallery: Faces-Inspired Split Stage */}
      <div
        ref={contentRef}
        className="relative z-10 my-auto max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center py-6 opacity-0"
      >
        {/* Left: Interactive 3D Drifting Sphere */}
        <div className="lg:col-span-7">
          <SphereGalleryStage
            frames={HERO_GALLERY_FRAMES}
            activeIndex={activeIndex}
            focusTrigger={focusTrigger}
            onSelectFrame={handleSelectFrame}
          />
        </div>

        {/* Right: Editorial Identity + Clickable Number Matrix + Live Record Panel */}
        <div className="lg:col-span-5 space-y-7">
          <div className="space-y-3">
            <p className="text-xs font-mono-tech uppercase tracking-[0.28em] text-indigo-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              Software Developer &amp; Creative Technologist
            </p>
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-display font-extrabold uppercase tracking-[-0.03em] text-neutral-100 leading-[0.96]">
              Engineered to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-200 via-purple-200 to-amber-100">
                mean something.
              </span>
            </h1>
          </div>

          {/* Clickable Number Matrix */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-[10px] font-mono-tech uppercase tracking-widest text-neutral-500">
              <span>Index Matrix</span>
              <span>
                {activeFrame.index} /{" "}
                {String(HERO_GALLERY_FRAMES.length).padStart(2, "0")}
              </span>
            </div>
            <div
              role="group"
              aria-label="Gallery frame index matrix"
              className="grid grid-cols-6 gap-2"
            >
              {HERO_GALLERY_FRAMES.map((frame, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={frame.id}
                    type="button"
                    onClick={() => handleSelectFrame(idx)}
                    aria-pressed={isSelected}
                    className={`py-2 rounded-lg border text-xs font-mono-tech transition-all duration-200 ${
                      isSelected
                        ? "bg-indigo-600 text-white border-indigo-400 shadow-[0_0_16px_rgba(99,102,241,0.45)]"
                        : "bg-neutral-950/70 text-neutral-400 border-neutral-800 hover:border-neutral-600 hover:text-neutral-200"
                    }`}
                  >
                    {frame.index}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Record Panel */}
          <div className="relative p-5 rounded-2xl border border-neutral-800/80 bg-neutral-950/75 backdrop-blur-xl space-y-3">
            <Crosshair className="absolute top-3 left-3" size={10} />
            <Crosshair className="absolute top-3 right-3" size={10} />
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-indigo-400 uppercase tracking-widest pt-1">
              <span>LIVE RECORD #{activeFrame.index}</span>
              <span className="text-neutral-500">
                {activeFrame.category} · {activeFrame.year}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-neutral-100">
              {activeFrame.title}
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
              {activeFrame.caption}
            </p>
            <div className="pt-1">
              <a
                href={activeFrame.href}
                className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-indigo-300 hover:text-white transition-colors"
              >
                <CharacterRoll text="Jump to Section ↗" isUppercase />
              </a>
            </div>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Magnetic strength={0.25}>
              <a
                href="#projects"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-neutral-100 text-neutral-950 font-display font-bold text-xs uppercase tracking-wider hover:bg-white hover:shadow-[0_0_24px_rgba(255,255,255,0.28)] transition-all duration-300"
                data-cursor-text="EXPLORE"
              >
                <CharacterRoll text="Explore Selected Works" isUppercase />
              </a>
            </Magnetic>

            <Magnetic strength={0.25}>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-neutral-800 bg-neutral-900/60 hover:border-indigo-400/60 text-neutral-300 hover:text-white font-mono-tech text-xs uppercase tracking-widest transition-all duration-300 backdrop-blur-sm"
                data-cursor-text="CONTACT"
              >
                <CharacterRoll text="Discuss Project" isUppercase />
              </a>
            </Magnetic>
          </div>
        </div>
      </div>

      {/* Bottom Architectural Telemetry Bar */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-5 gap-4 pt-6 border-t border-neutral-900/80 text-[11px] font-mono-tech text-neutral-400 items-end">
        <div>
          <span className="block text-neutral-600 uppercase text-[9px]">
            01 / Focus
          </span>
          <span className="text-neutral-200">Modern WebGL &amp; UI</span>
        </div>
        <div>
          <span className="block text-neutral-600 uppercase text-[9px]">
            02 / Core Stack
          </span>
          <span className="text-neutral-200">React 19 · TS · TanStack</span>
        </div>
        <div>
          <span className="block text-neutral-600 uppercase text-[9px]">
            03 / Performance
          </span>
          <span className="text-neutral-200">60 FPS Smooth Scroll</span>
        </div>
        <div>
          <span className="block text-neutral-600 uppercase text-[9px]">
            04 / Architecture
          </span>
          <span className="text-neutral-200">Clean Modular Systems</span>
        </div>
        <div className="hidden md:flex justify-end">
          <a
            href="#manifesto"
            className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-neutral-500 hover:text-indigo-300 transition-colors"
          >
            <span>Scroll to explore</span>
            <span className="inline-block animate-bounce">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
