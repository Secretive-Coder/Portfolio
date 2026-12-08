import { useEffect, useMemo, useRef } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import type { Project } from "../../../types/project";

interface CoverflowStageProps {
  readonly projects: readonly Project[];
}

/**
 * Continuous 3D Coverflow showcase with split-panel glare cards.
 * Drifts automatically, pauses on hover, and navigates to the details page on click,
 * with an optional external website link in the card footer.
 */
export function CoverflowStage({ projects }: CoverflowStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const navigate = useNavigate();
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const loopItems = useMemo(() => {
    if (projects.length === 0) return [];
    const repeatCount = Math.max(1, Math.ceil(9 / projects.length));
    const expanded: Project[] = [];
    for (let i = 0; i < repeatCount; i += 1) {
      expanded.push(...projects);
    }
    return expanded;
  }, [projects]);

  const offsetRef = useRef<number>(0);
  const velocityRef = useRef<number>(0);
  const isHoveredRef = useRef<boolean>(false);
  const isDraggingRef = useRef<boolean>(false);
  const dragDistanceRef = useRef<number>(0);
  const lastXRef = useRef<number>(0);

  useEffect(() => {
    let rafId = 0;
    const total = loopItems.length;
    if (total === 0) return;

    const updateCards = (): void => {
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

      const offset = currentOffsetSafe(offsetRef.current, total);
      const isCompact =
        typeof window !== "undefined" && window.innerWidth < 640;
      const spacingX = isCompact ? 235 : 370;

      loopItems.forEach((_, idx) => {
        const el = cardRefs.current[idx];
        if (!el) return;

        let delta = idx - offset;
        if (delta > total / 2) delta -= total;
        if (delta < -total / 2) delta += total;

        const absDelta = Math.abs(delta);
        const translateX = delta * spacingX;
        const rotateY = prefersReducedMotion
          ? 0
          : Math.max(-36, Math.min(36, -delta * 24));
        const scale = Math.max(0.76, 1 - absDelta * 0.14);
        const opacity = Math.max(0, 1 - absDelta * 0.36);

        el.style.transform = `translate3d(${translateX.toFixed(1)}px, 0px, 0px) perspective(1200px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round(100 - absDelta * 25));
        el.style.pointerEvents = absDelta < 0.85 ? "auto" : "none";
      });

      rafId = requestAnimationFrame(updateCards);
    };

    rafId = requestAnimationFrame(updateCards);
    return () => cancelAnimationFrame(rafId);
  }, [loopItems, prefersReducedMotion]);

  const pointerIdRef = useRef<number | null>(null);

  const handlePointerDown = (
    event: React.PointerEvent<HTMLDivElement>,
  ): void => {
    const target = event.target as HTMLElement | null;
    if (target?.closest("a, button")) {
      return;
    }

    isDraggingRef.current = true;
    dragDistanceRef.current = 0;
    lastXRef.current = event.clientX;
    velocityRef.current = 0;
    pointerIdRef.current = event.pointerId;
  };

  const handlePointerMove = (
    event: React.PointerEvent<HTMLDivElement>,
  ): void => {
    if (!isDraggingRef.current) return;
    const dx = event.clientX - lastXRef.current;
    dragDistanceRef.current += Math.abs(dx);
    lastXRef.current = event.clientX;

    if (
      dragDistanceRef.current > 6 &&
      pointerIdRef.current !== null &&
      !event.currentTarget.hasPointerCapture(pointerIdRef.current)
    ) {
      event.currentTarget.setPointerCapture(pointerIdRef.current);
    }

    const total = loopItems.length;
    if (total === 0) return;
    const step = dx / 300;
    offsetRef.current = (offsetRef.current - step + total) % total;
    velocityRef.current = -step * 0.6;
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>): void => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (
      pointerIdRef.current !== null &&
      event.currentTarget.hasPointerCapture(pointerIdRef.current)
    ) {
      event.currentTarget.releasePointerCapture(pointerIdRef.current);
    }
    pointerIdRef.current = null;
  };

  const openProjectDetails = (slug: string): void => {
    void navigate({ to: "/work/$slug", params: { slug } });
  };

  return (
    <div
      role="region"
      aria-label="Project coverflow gallery. Hover to pause and click any project to view its details."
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
      className="relative w-full h-107.5 sm:h-122.5 flex items-center justify-center overflow-hidden select-none touch-none rounded-3xl"
    >
      <div className="relative w-full h-full flex items-center justify-center">
        {loopItems.map((project, idx) => {
          const visibleTags = project.tags.slice(0, 4);
          const extraTagCount = project.tags.length - visibleTags.length;
          const hasLiveUrl = Boolean(
            project.liveUrl && project.liveUrl !== "#",
          );

          return (
            <div
              key={`${project.id}-${idx}`}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              role="link"
              tabIndex={0}
              onClick={() => {
                if (dragDistanceRef.current > 8) return;
                openProjectDetails(project.slug);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openProjectDetails(project.slug);
                }
              }}
              data-cursor-text="VIEW"
              className="group absolute w-72.5 sm:w-110 md:w-117.5 h-97.5 sm:h-110 rounded-2xl overflow-hidden border border-neutral-800/90 hover:border-indigo-400/70 hover:shadow-[0_24px_70px_rgba(99,102,241,0.22)] transition-[border-color,box-shadow] duration-300 bg-neutral-950 will-change-transform flex flex-col cursor-pointer"
            >
              {/* Diagonal Glare Sweep on Hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-30 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-linear-to-r from-transparent via-white/10 to-transparent -skew-x-12"
              />

              {/* Top Media Preview */}
              <div className="relative w-full h-[48%] overflow-hidden bg-neutral-900 border-b border-neutral-800/80 shrink-0">
                <div
                  className={`absolute inset-0 bg-linear-to-tr ${project.accentColor} opacity-45 z-10 pointer-events-none`}
                />
                <img
                  src={project.previewImage}
                  alt={project.title}
                  draggable={false}
                  className="w-full h-full object-cover brightness-95 group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-neutral-700/80 text-[10px] font-mono-tech text-neutral-300">
                  {project.client} · {project.year}
                </div>
              </div>

              {/* Bottom Structured Content */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between bg-neutral-950/95">
                <div className="space-y-2">
                  <h3 className="text-lg sm:text-xl font-display font-bold text-neutral-100 group-hover:text-white transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] font-sans text-neutral-400 font-normal leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 pt-3">
                  {visibleTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full bg-neutral-900 border border-neutral-800 text-[10px] font-mono-tech text-neutral-300"
                    >
                      {tag}
                    </span>
                  ))}
                  {extraTagCount > 0 && (
                    <span className="px-2.5 py-0.5 rounded-full bg-neutral-900/60 border border-neutral-800 text-[10px] font-mono-tech text-neutral-500">
                      +{extraTagCount}
                    </span>
                  )}
                </div>

                {/* Footer Action Row */}
                <div className="flex items-center justify-between pt-3 mt-2 border-t border-neutral-900 text-xs font-mono-tech">
                  {hasLiveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      data-cursor-text="LIVE"
                      className="relative z-40 text-indigo-400 hover:text-indigo-300 underline-offset-4 hover:underline font-semibold transition-colors"
                    >
                      Live Site ↗
                    </a>
                  ) : (
                    <span className="text-neutral-500 text-[10px] uppercase tracking-wider">
                      Proprietary
                    </span>
                  )}
                  <span className="text-[10px] text-neutral-500 uppercase tracking-widest">
                    #{project.id}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function currentOffsetSafe(offset: number, total: number): number {
  if (total <= 0) return 0;
  return ((offset % total) + total) % total;
}
