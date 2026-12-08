import { useEffect, useMemo, useRef } from "react";
import type { HeroGalleryFrame } from "../../../data/heroGallery";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import { audioEngine } from "../../../services/audioEngine";

interface SpherePoint {
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly targetRotX: number;
  readonly targetRotY: number;
}

interface SphereGalleryStageProps {
  readonly frames: readonly HeroGalleryFrame[];
  readonly activeIndex: number;
  readonly focusTrigger: number;
  readonly onSelectFrame: (index: number) => void;
  readonly enableAudioVisuals?: boolean;
}

const SPHERE_RADIUS = 230;

function computeFibonacciSpherePoints(count: number): readonly SpherePoint[] {
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const points: SpherePoint[] = [];

  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / Math.max(1, count - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const x = Math.cos(theta) * radiusAtY;
    const z = Math.sin(theta) * radiusAtY;

    // Rotation angles needed to bring point (x, y, z) to face +Z
    const yaw = Math.atan2(x, z);
    const pitch = Math.asin(Math.max(-1, Math.min(1, y)));

    points.push({
      x: x * SPHERE_RADIUS,
      y: y * SPHERE_RADIUS,
      z: z * SPHERE_RADIUS,
      targetRotX: pitch,
      targetRotY: -yaw,
    });
  }

  return points;
}

/**
 * Interactive 3D drifting sphere gallery with momentum-based dragging
 * and smooth targeting when selecting frames from the sphere or number matrix.
 */
export function SphereGalleryStage({
  frames,
  activeIndex,
  focusTrigger,
  onSelectFrame,
  enableAudioVisuals = false,
}: SphereGalleryStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const outerRingRef = useRef<HTMLDivElement>(null);
  const innerRingRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeIndexRef = useRef<number>(activeIndex);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const points = useMemo(
    () => computeFibonacciSpherePoints(frames.length),
    [frames.length],
  );

  const rotRef = useRef<{ x: number; y: number }>({ x: 0.15, y: 0 });
  const velRef = useRef<{ x: number; y: number }>({ x: 0, y: 0.0028 });
  const targetRotRef = useRef<{ x: number; y: number } | null>(null);
  const isDraggingRef = useRef<boolean>(false);
  const dragDistanceRef = useRef<number>(0);
  const lastPointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Smoothly orient sphere when user clicks an index in the number matrix
  useEffect(() => {
    if (focusTrigger === 0) return;
    const point = points[activeIndex];
    if (!point) return;

    const twoPi = Math.PI * 2;
    const currentY = rotRef.current.y;
    const deltaY =
      ((((point.targetRotY - currentY + Math.PI) % twoPi) + twoPi) % twoPi) -
      Math.PI;

    targetRotRef.current = {
      x: point.targetRotX,
      y: currentY + deltaY,
    };
    velRef.current = { x: 0, y: 0 };
  }, [activeIndex, focusTrigger, points]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let animationFrameId = 0;
    let isInView = true;

    const paintSphere = (): void => {
      const cosX = Math.cos(rotRef.current.x);
      const sinX = Math.sin(rotRef.current.x);
      const cosY = Math.cos(rotRef.current.y);
      const sinY = Math.sin(rotRef.current.y);
      const bins =
        enableAudioVisuals && !prefersReducedMotion
          ? audioEngine.getFrequencyBins(points.length)
          : null;

      points.forEach((pt, idx) => {
        const el = cardRefs.current[idx];
        if (!el) return;

        const energy = bins ? (bins[idx] ?? 0) : 0;
        const radialBoost = 1 + energy * 0.24;

        const x1 = (pt.x * cosY + pt.z * sinY) * radialBoost;
        const z1 = -pt.x * sinY + pt.z * cosY;
        const y2 = (pt.y * cosX - z1 * sinX) * radialBoost;
        const z2 = (pt.y * sinX + z1 * cosX) * radialBoost;

        const depthRatio = Math.max(
          0,
          Math.min(1, (z2 + SPHERE_RADIUS) / (SPHERE_RADIUS * 2)),
        );
        const scale = (0.52 + depthRatio * 0.56) * (1 + energy * 0.16);
        const opacity = 0.16 + depthRatio * 0.84;

        el.style.transform = `translate3d(${x1.toFixed(1)}px, ${y2.toFixed(1)}px, ${z2.toFixed(1)}px) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round(depthRatio * 100));
        if (idx !== activeIndexRef.current) {
          el.style.boxShadow =
            energy > 0.22
              ? `0 0 ${(14 + energy * 26).toFixed(0)}px rgba(129, 140, 248, ${(energy * 0.45).toFixed(2)})`
              : "none";
        }
      });
    };

    const renderFrame = (): void => {
      if (!isInView) {
        animationFrameId = 0;
        return;
      }

      const { bass, mid, overall } =
        enableAudioVisuals && !prefersReducedMotion
          ? audioEngine.getFrequencyBands()
          : { bass: 0, mid: 0, overall: 0 };

      if (!isDraggingRef.current) {
        if (targetRotRef.current) {
          const dx = targetRotRef.current.x - rotRef.current.x;
          const dy = targetRotRef.current.y - rotRef.current.y;
          rotRef.current.x += dx * 0.09;
          rotRef.current.y += dy * 0.09;

          if (Math.abs(dx) < 0.002 && Math.abs(dy) < 0.002) {
            targetRotRef.current = null;
            velRef.current = { x: 0, y: prefersReducedMotion ? 0 : 0.0022 };
          }
        } else if (!prefersReducedMotion) {
          const audioDrift = enableAudioVisuals ? 0.0022 + mid * 0.0045 : 0.0022;
          rotRef.current.x += velRef.current.x;
          rotRef.current.y += velRef.current.y;

          rotRef.current.x = Math.max(-1.1, Math.min(1.1, rotRef.current.x));
          velRef.current.x *= 0.94;
          velRef.current.y = velRef.current.y * 0.94 + audioDrift * 0.06;
        }
      }

      if (outerRingRef.current && enableAudioVisuals && !prefersReducedMotion) {
        const outerScale = 1 + bass * 0.14;
        outerRingRef.current.style.transform = `scale(${outerScale.toFixed(3)})`;
        outerRingRef.current.style.borderColor = `rgba(129, 140, 248, ${(0.15 + overall * 0.55).toFixed(3)})`;
        outerRingRef.current.style.boxShadow =
          overall > 0.01
            ? `0 0 ${(18 + bass * 42).toFixed(0)}px rgba(99, 102, 241, ${(overall * 0.35).toFixed(3)})`
            : "none";
      }

      if (innerRingRef.current && enableAudioVisuals && !prefersReducedMotion) {
        const innerScale = 1 + mid * 0.11;
        const innerRot = (rotRef.current.y * 55) % 360;
        innerRingRef.current.style.transform = `scale(${innerScale.toFixed(3)}) rotate(${innerRot.toFixed(1)}deg)`;
        innerRingRef.current.style.borderColor = `rgba(192, 132, 252, ${(0.12 + mid * 0.45).toFixed(3)})`;
      }

      paintSphere();
      animationFrameId = requestAnimationFrame(renderFrame);
    };

    paintSphere();

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        isInView = visible;
        if (visible && animationFrameId === 0) {
          animationFrameId = requestAnimationFrame(renderFrame);
        }
      },
      { rootMargin: "150px" },
    );

    observer.observe(stage);
    animationFrameId = requestAnimationFrame(renderFrame);

    return () => {
      observer.disconnect();
      if (animationFrameId !== 0) cancelAnimationFrame(animationFrameId);
    };
  }, [points, prefersReducedMotion, enableAudioVisuals]);

  const soundStepRef = useRef<number>(0);

  const handlePointerDown = (
    event: React.PointerEvent<HTMLDivElement>,
  ): void => {
    isDraggingRef.current = true;
    targetRotRef.current = null;
    dragDistanceRef.current = 0;
    soundStepRef.current = 0;
    lastPointerRef.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (
    event: React.PointerEvent<HTMLDivElement>,
  ): void => {
    if (!isDraggingRef.current) return;
    const dx = event.clientX - lastPointerRef.current.x;
    const dy = event.clientY - lastPointerRef.current.y;
    const stepDist = Math.hypot(dx, dy);
    dragDistanceRef.current += stepDist;
    soundStepRef.current += stepDist;
    lastPointerRef.current = { x: event.clientX, y: event.clientY };

    if (soundStepRef.current >= 36) {
      soundStepRef.current = 0;
      audioEngine.playLightningDrag(stepDist);
    }

    rotRef.current.y += dx * 0.0055;
    rotRef.current.x = Math.max(
      -1.15,
      Math.min(1.15, rotRef.current.x - dy * 0.0055),
    );
    velRef.current = {
      x: -dy * 0.0035,
      y: dx * 0.0035,
    };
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
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      data-cursor-text="DRAG"
      aria-label="Interactive 3D sphere gallery. Drag to rotate or select a frame."
      className="relative w-full h-[460px] sm:h-[540px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none touch-none overflow-hidden"
      style={{ perspective: "1100px" }}
    >
      {/* Audio-reactive orbital rings */}
      <div
        ref={outerRingRef}
        aria-hidden="true"
        className="pointer-events-none absolute w-[360px] h-[360px] sm:w-[440px] sm:h-[440px] rounded-full border border-indigo-500/15 will-change-transform"
      />
      <div
        ref={innerRingRef}
        aria-hidden="true"
        className="pointer-events-none absolute w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] rounded-full border border-neutral-800/70 border-dashed will-change-transform"
      />

      {/* 3D Sphere Nodes */}
      <div
        className="relative w-0 h-0 flex items-center justify-center"
        style={{ transformStyle: "preserve-3d" }}
      >
        {frames.map((frame, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={frame.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              type="button"
              onMouseEnter={() => {
                audioEngine.playHoverTick(idx);
              }}
              onClick={() => {
                if (dragDistanceRef.current > 8) return;
                audioEngine.playFocusChime(idx);
                onSelectFrame(idx);
              }}
              aria-label={`Focus frame ${frame.index}: ${frame.title}`}
              aria-pressed={isActive}
              data-cursor-text={frame.index}
              className={`absolute -left-14 -top-16 sm:-left-16 sm:-top-20 w-28 h-32 sm:w-32 sm:h-40 rounded-xl overflow-hidden border transition-[border-color,box-shadow] duration-300 bg-neutral-900 will-change-transform group ${
                isActive
                  ? "border-indigo-400 shadow-[0_0_28px_rgba(99,102,241,0.45)]"
                  : "border-neutral-800/90 hover:border-neutral-500"
              }`}
            >
              <img
                src={frame.imageUrl}
                alt={frame.title}
                draggable={false}
                className="w-full h-full object-cover brightness-90 group-hover:brightness-105 transition-[filter] duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-[9px] font-mono-tech uppercase tracking-wider">
                <span
                  className={
                    isActive
                      ? "text-indigo-300 font-semibold"
                      : "text-neutral-300"
                  }
                >
                  {frame.index}
                </span>
                <span className="text-neutral-400 truncate max-w-[70px]">
                  {frame.year}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
