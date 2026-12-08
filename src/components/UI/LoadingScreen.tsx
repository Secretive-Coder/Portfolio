import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Crosshair } from "../Common/Crosshair";
import { useLoading } from "../../hooks/useLoading";
import { useReducedMotion } from "../../hooks/useReducedMotion";

interface LoadingScreenProps {
  readonly onFinish?: () => void;
}

const COLUMN_COUNT = 10;

function getBootPhaseLabel(progress: number): string {
  if (progress < 30) return "INITIALIZING ARCHITECTURE";
  if (progress < 65) return "LOADING TYPOGRAPHY & ASSETS";
  if (progress < 95) return "CALIBRATING MOTION ENGINE";
  return "SYSTEM READY";
}

export function LoadingScreen({ onFinish }: LoadingScreenProps) {
  const { isReady, progress, markLoaded, isLoading } = useLoading();
  const prefersReducedMotion = useReducedMotion();
  const [isRemoved, setIsRemoved] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const centerContentRef = useRef<HTMLDivElement>(null);
  const topBarRef = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);
  const columnsRef = useRef<(HTMLDivElement | null)[]>([]);
  const hasTriggeredTransition = useRef<boolean>(false);

  useEffect(() => {
    const container = containerRef.current;
    if (
      !isReady ||
      !isLoading ||
      isRemoved ||
      !container ||
      hasTriggeredTransition.current
    ) {
      return;
    }
    hasTriggeredTransition.current = true;

    const finalize = (): void => {
      markLoaded();
      window.dispatchEvent(new Event("portfolio-loaded"));
      onFinish?.();
      setIsRemoved(true);
    };

    if (prefersReducedMotion) {
      const ctx = gsap.context(() => {
        gsap.to(container, {
          opacity: 0,
          duration: 0.25,
          ease: "power2.out",
          onComplete: finalize,
        });
      }, container);

      return () => {
        hasTriggeredTransition.current = false;
        ctx.revert();
      };
    }

    const foregroundTargets = [
      centerContentRef.current,
      topBarRef.current,
      bottomBarRef.current,
    ].filter((el): el is HTMLDivElement => el !== null);

    const activeColumns = columnsRef.current.filter(
      (col): col is HTMLDivElement => col !== null,
    );

    if (foregroundTargets.length === 0 && activeColumns.length === 0) {
      finalize();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.inOut" } });

      if (foregroundTargets.length > 0) {
        tl.to(foregroundTargets, {
          opacity: 0,
          y: -16,
          scale: 0.97,
          duration: 0.35,
          ease: "power2.out",
        });
      }

      if (activeColumns.length > 0) {
        tl.to(
          activeColumns,
          {
            yPercent: -100,
            stagger: { each: 0.032, from: "center" },
            duration: 0.85,
            ease: "power4.inOut",
            onComplete: finalize,
          },
          foregroundTargets.length > 0 ? "-=0.15" : 0,
        );
      } else {
        tl.call(finalize);
      }
    }, container);

    return () => {
      hasTriggeredTransition.current = false;
      ctx.revert();
    };
  }, [
    isReady,
    isLoading,
    isRemoved,
    markLoaded,
    onFinish,
    prefersReducedMotion,
  ]);

  if (isRemoved || !isLoading) return null;

  const formattedProgress = String(
    Math.min(100, Math.max(0, progress)),
  ).padStart(2, "0");
  const phaseLabel = getBootPhaseLabel(progress);

  return (
    <div
      ref={containerRef}
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio, ${progress}%`}
      className="fixed inset-0 z-9999 overflow-hidden pointer-events-auto select-none bg-[#050507]"
    >
      {/* 10 Dark Obsidian Shutter Columns */}
      <div className="absolute inset-0 z-0 flex w-full h-full pointer-events-none">
        {Array.from({ length: COLUMN_COUNT }).map((_, index) => (
          <div
            key={`dark-col-${index}`}
            ref={(el) => {
              columnsRef.current[index] = el;
            }}
            className="flex-1 h-full bg-[#050507] bg-grid-pattern border-r border-neutral-900/70 will-change-transform"
          />
        ))}
      </div>

      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-130 h-80 rounded-full bg-indigo-600/12 blur-[130px] z-0"
      />

      {/* Foreground Architectural HUD */}
      <div className="absolute inset-0 z-10 flex flex-col justify-between p-6 md:p-12 text-neutral-100 pointer-events-none">
        <Crosshair
          className="absolute top-6 left-6 text-neutral-700"
          size={14}
        />
        <Crosshair
          className="absolute top-6 right-6 text-neutral-700"
          size={14}
        />
        <Crosshair
          className="absolute bottom-6 left-6 text-neutral-700"
          size={14}
        />
        <Crosshair
          className="absolute bottom-6 right-6 text-neutral-700"
          size={14}
        />

        {/* Top Telemetry Bar */}
        <div
          ref={topBarRef}
          className="flex items-center justify-between w-full"
        >
          <div className="flex items-center gap-2.5 text-[11px] font-mono-tech text-neutral-400 uppercase tracking-[0.22em]">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse shadow-[0_0_8px_rgba(129,140,248,0.85)]" />
            <span>PROGYAN PRATIM HANDIQUE</span>
          </div>
          <div className="text-[11px] font-mono-tech text-neutral-500 uppercase tracking-widest">
            PORTFOLIO · EST. 2026
          </div>
        </div>

        {/* Center Monogram + Numeric Readout */}
        <div
          ref={centerContentRef}
          className="my-auto flex flex-col items-center justify-center space-y-8"
        >
          <div className="relative px-10 py-10 sm:px-14 sm:py-12 rounded-3xl border border-neutral-800/80 bg-neutral-950/75 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.7)] flex flex-col items-center gap-7 w-full max-w-sm">
            <Crosshair
              className="absolute -top-2 -left-2 text-indigo-400/70"
              size={12}
            />
            <Crosshair
              className="absolute -top-2 -right-2 text-indigo-400/70"
              size={12}
            />
            <Crosshair
              className="absolute -bottom-2 -left-2 text-indigo-400/70"
              size={12}
            />
            <Crosshair
              className="absolute -bottom-2 -right-2 text-indigo-400/70"
              size={12}
            />

            {/* Drawing Geometric Monogram */}
            <div className="relative w-16 h-16 flex items-center justify-center">
              <svg
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
              >
                <polygon
                  points="50 6, 91 28, 91 72, 50 94, 9 72, 9 28"
                  stroke="#3f3f46"
                  strokeWidth="2"
                />
                <polygon
                  points="50 6, 91 28, 91 72, 50 94, 9 72, 9 28"
                  stroke="#818cf8"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="280"
                  strokeDashoffset={280 - (280 * progress) / 100}
                />
                <path
                  d="M38 68V32H56C63 32 68 37 68 44C68 51 63 56 56 56H38"
                  stroke="#f3f3f6"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="130"
                  strokeDashoffset={130 - (130 * progress) / 100}
                />
              </svg>
            </div>

            {/* Tabular Progress Readout & Hairline Bar */}
            <div className="w-full space-y-3 text-center">
              <div className="flex items-baseline justify-center gap-1 font-mono-tech">
                <span className="text-4xl sm:text-5xl font-bold tracking-tight text-white tabular-nums">
                  {formattedProgress}
                </span>
                <span className="text-sm text-indigo-400 font-semibold">%</span>
              </div>

              <div className="w-full h-0.5 rounded-full bg-neutral-900 overflow-hidden">
                <div
                  className="h-full bg-linear-to-r from-indigo-500 via-purple-400 to-amber-200 transition-[width] duration-100 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p className="text-[10px] font-mono-tech uppercase tracking-[0.22em] text-neutral-400 pt-1">
                {phaseLabel}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Footer */}
        <div
          ref={bottomBarRef}
          className="flex items-center justify-between w-full text-[10px] font-mono-tech text-neutral-500 uppercase tracking-[0.2em]"
        >
          <span>BUILT FOR SCALE · DESIGNED FOR RESILIENCE</span>
          <span className="hidden sm:inline text-neutral-400">
            Welcome to my digital space
          </span>
        </div>
      </div>
    </div>
  );
}
