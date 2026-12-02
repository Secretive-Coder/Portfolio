import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { Crosshair } from "../../Common/Crosshair";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import type { Project } from "../../../types/project";

interface CoverflowStageProps {
  readonly projects: readonly Project[];
}

/**
 * Continuous 3D Coverflow showcase that drifts automatically, pauses on hover,
 * and navigates directly to each project's case-study details page on click.
 */
export function CoverflowStage({ projects }: CoverflowStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const offsetRef = useRef<number>(0);
  const velocityRef = useRef<number>(0);
  const isHoveredRef = useRef<boolean>(false);
  const isDraggingRef = useRef<boolean>(false);
  const dragDistanceRef = useRef<number>(0);
  const lastXRef = useRef<number>(0);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let rafId = 0;
    let isInView = true;
    const total = projects.length;

    const paintCards = (): void => {
      const offset = offsetRef.current;
      const isCompact =
        typeof window !== "undefined" && window.innerWidth < 640;
      const spacingX = isCompact ? 230 : 380;

      projects.forEach((_, idx) => {
        const el = cardRefs.current[idx];
        if (!el) return;

        let delta = idx - offset;
        if (delta > total / 2) delta -= total;
        if (delta < -total / 2) delta += total;

        const absDelta = Math.abs(delta);
        const translateX = delta * spacingX;
        const translateZ = -Math.min(260, absDelta * 145);
        const rotateY = prefersReducedMotion
          ? 0
          : Math.max(-42, Math.min(42, -delta * 28));
        const scale = Math.max(0.74, 1 - absDelta * 0.16);
        const opacity = Math.max(0.28, 1 - absDelta * 0.34);

        el.style.transform = `translate3d(${translateX.toFixed(1)}px, 0px, ${translateZ.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round(100 - absDelta * 25));
      });
    };

    const updateCards = (): void => {
      if (!isInView) {
        rafId = 0;
        return;
      }

      if (!isDraggingRef.current && !prefersReducedMotion) {
        if (!isHoveredRef.current) {
          velocityRef.current = velocityRef.current * 0.92 + 0.0022 * 0.08;
          offsetRef.current =
            (offsetRef.current + velocityRef.current + total) % total;
        } else {
          velocityRef.current *= 0.85;
          offsetRef.current =
            (offsetRef.current + velocityRef.current + total) % total;
        }
      }

      paintCards();
      rafId = requestAnimationFrame(updateCards);
    };

    paintCards();

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        isInView = visible;
        if (visible && rafId === 0) {
          rafId = requestAnimationFrame(updateCards);
        }
      },
      { rootMargin: "150px" }
    );

    observer.observe(stage);
    rafId = requestAnimationFrame(updateCards);

    return () => {
      observer.disconnect();
      if (rafId !== 0) cancelAnimationFrame(rafId);
    };
  }, [projects, prefersReducedMotion]);

  const handlePointerDown = (
    event: React.PointerEvent<HTMLDivElement>,
  ): void => {
    isDraggingRef.current = true;
    dragDistanceRef.current = 0;
    lastXRef.current = event.clientX;
    velocityRef.current = 0;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (
    event: React.PointerEvent<HTMLDivElement>,
  ): void => {
    if (!isDraggingRef.current) return;
    const dx = event.clientX - lastXRef.current;
    dragDistanceRef.current += Math.abs(dx);
    lastXRef.current = event.clientX;

    const total = projects.length;
    const step = dx / 300;
    offsetRef.current = (offsetRef.current - step + total) % total;
    velocityRef.current = -step * 0.6;
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>): void => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <div
      ref={stageRef}
      role="region"
      aria-label="Project coverflow gallery. Hover to pause and click any project to view its case study."
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative w-full h-90 sm:h-115 flex items-center justify-center overflow-hidden select-none touch-none rounded-3xl"
      style={{ perspective: "1300px" }}
    >
      <div
        className="relative w-full h-full flex items-center justify-center"
        style={{ transformStyle: "preserve-3d" }}
      >
        {projects.map((project, idx) => (
          <Link
            key={project.id}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            to="/work/$slug"
            params={{ slug: project.slug }}
            onClick={(e) => {
              if (dragDistanceRef.current > 8) e.preventDefault();
            }}
            data-cursor-text="VIEW CASE"
            className="group absolute w-70 sm:w-125 md:w-145 aspect-16/10 rounded-2xl overflow-hidden border border-neutral-800/90 hover:border-indigo-400/80 hover:shadow-[0_24px_70px_rgba(99,102,241,0.28)] transition-[border-color,box-shadow] duration-300 bg-neutral-900 will-change-transform block"
          >
            <Crosshair className="absolute top-3 left-3 z-20" size={10} />
            <Crosshair className="absolute top-3 right-3 z-20" size={10} />

            <div
              className={`absolute inset-0 bg-linear-to-tr ${project.accentColor} opacity-60 z-10 pointer-events-none`}
            />
            <img
              src={project.previewImage}
              alt={project.title}
              draggable={false}
              className="w-full h-full object-cover brightness-90 group-hover:brightness-105 transition-[filter] duration-300"
              loading="lazy"
            />

            {/* Top Client Badge */}
            <div className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-neutral-700 text-[10px] font-mono-tech text-neutral-300">
              {project.client} · {project.year}
            </div>

            {/* Bottom Overlay Title & Action */}
            <div className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-6 bg-linear-to-t from-black/90 via-black/55 to-transparent flex items-end justify-between gap-4">
              <div className="space-y-1">
                <span className="block text-[10px] font-mono-tech text-indigo-300 uppercase tracking-widest">
                  INDEX #{project.id} · {project.subtitle}
                </span>
                <h3 className="text-lg sm:text-2xl font-display font-bold text-white">
                  {project.title}
                </h3>
              </div>

              <span className="px-3.5 py-1.5 rounded-full bg-neutral-100/95 text-neutral-950 font-mono-tech text-[10px] font-semibold uppercase tracking-wider group-hover:bg-white transition-colors shrink-0">
                View Case →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
