import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import type { TechStackItem } from '../../../data/techStack'

interface TechHelixStageProps {
  readonly items: readonly TechStackItem[]
}

function TechIconTile({ item }: { readonly item: TechStackItem }) {
  const [hasError, setHasError] = useState<boolean>(false)
  const needsLightInvert =
    item.id === 'nextjs' ||
    item.id === 'express' ||
    item.id === 'threejs' ||
    item.id === 'prisma' ||
    item.id === 'aws'

  if (hasError) {
    return (
      <span className="text-xs font-mono-tech font-bold text-indigo-300">
        {item.fallbackBadge}
      </span>
    )
  }

  return (
    <img
      src={item.iconUrl}
      alt={`${item.name} icon`}
      loading="lazy"
      draggable={false}
      onError={() => setHasError(true)}
      className={`w-7 h-7 object-contain transition-transform duration-300 group-hover:scale-110 ${
        needsLightInvert ? 'invert brightness-200' : ''
      }`}
    />
  )
}

/**
 * 3D spiral helix gallery inspired by Motion's Gallery: Helix.
 * Corkscrews tech cards along a 3D helical path with auto-drift,
 * pause on hover, and momentum-based pointer dragging.
 */
export function TechHelixStage({ items }: TechHelixStageProps) {
  const prefersReducedMotion = useReducedMotion()
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  const progressRef = useRef<number>(0)
  const velocityRef = useRef<number>(0)
  const isHoveredRef = useRef<boolean>(false)
  const isDraggingRef = useRef<boolean>(false)
  const pointerIdRef = useRef<number | null>(null)
  const lastPointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 })

  useEffect(() => {
    progressRef.current = 0
    velocityRef.current = 0
  }, [items])

  useEffect(() => {
    let rafId = 0
    const total = Math.max(1, items.length)
    const angleStep = total <= 6 ? 0.95 : 0.62
    const pitchY = total <= 6 ? 52 : 42

    const renderHelix = (): void => {
      if (!isDraggingRef.current && !prefersReducedMotion) {
        if (!isHoveredRef.current) {
          velocityRef.current = velocityRef.current * 0.92 + 0.0085 * 0.08
          progressRef.current = (progressRef.current + velocityRef.current + total) % total
        } else {
          velocityRef.current *= 0.84
          progressRef.current = (progressRef.current + velocityRef.current + total) % total
        }
      }

      const progress = progressRef.current
      const isCompact = typeof window !== 'undefined' && window.innerWidth < 640
      const radiusX = isCompact ? 115 : 270

      items.forEach((_, idx) => {
        const el = cardRefs.current[idx]
        if (!el) return

        // Wrap relative index symmetrically around 0 in [-total/2, total/2]
        let delta = idx - progress
        if (delta > total / 2) delta -= total
        if (delta < -total / 2) delta += total

        const theta = delta * angleStep
        const x = Math.sin(theta) * radiusX
        const zNorm = Math.cos(theta) // -1 (back) -> +1 (front)
        const y = delta * pitchY

        const frontRatio = (zNorm + 1) / 2 // 0 -> 1
        const scale = 0.62 + frontRatio * 0.46
        const rotateY = prefersReducedMotion ? 0 : Math.sin(theta) * 32

        const edgeFade = Math.max(0, 1 - Math.max(0, Math.abs(y) - 165) / 95)
        const depthOpacity = 0.14 + frontRatio * 0.86
        const opacity = Math.max(0, Math.min(1, depthOpacity * edgeFade))

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0px) perspective(1100px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`
        el.style.opacity = opacity.toFixed(3)
        el.style.zIndex = String(Math.round(frontRatio * 100))
        el.style.pointerEvents = opacity > 0.25 ? 'auto' : 'none'
      })

      rafId = requestAnimationFrame(renderHelix)
    }

    rafId = requestAnimationFrame(renderHelix)
    return () => cancelAnimationFrame(rafId)
  }, [items, prefersReducedMotion])

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>): void => {
    isDraggingRef.current = true
    lastPointerRef.current = { x: event.clientX, y: event.clientY }
    velocityRef.current = 0
    pointerIdRef.current = event.pointerId
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>): void => {
    if (!isDraggingRef.current) return
    const dx = event.clientX - lastPointerRef.current.x
    const dy = event.clientY - lastPointerRef.current.y
    lastPointerRef.current = { x: event.clientX, y: event.clientY }

    if (
      Math.hypot(dx, dy) > 4 &&
      pointerIdRef.current !== null &&
      !event.currentTarget.hasPointerCapture(pointerIdRef.current)
    ) {
      event.currentTarget.setPointerCapture(pointerIdRef.current)
    }

    const total = Math.max(1, items.length)
    const step = (dy * 0.7 + dx * 0.4) / 72
    progressRef.current = (progressRef.current - step + total) % total
    velocityRef.current = -step * 0.55
  }

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>): void => {
    if (!isDraggingRef.current) return
    isDraggingRef.current = false
    if (
      pointerIdRef.current !== null &&
      event.currentTarget.hasPointerCapture(pointerIdRef.current)
    ) {
      event.currentTarget.releasePointerCapture(pointerIdRef.current)
    }
    pointerIdRef.current = null
  }

  return (
    <div
      role="region"
      aria-label="3D Helix technology stack showcase. Hover to pause or drag to spin."
      onMouseEnter={() => {
        isHoveredRef.current = true
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      data-cursor-text="DRAG"
      className="relative w-full h-[460px] sm:h-[520px] flex items-center justify-center overflow-hidden select-none touch-none rounded-3xl border border-neutral-900/80 bg-neutral-950/35 cursor-grab active:cursor-grabbing"
    >
      {/* Subtle central helix axis guide */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-10 w-px bg-gradient-to-b from-transparent via-indigo-500/25 to-transparent"
      />

      <div className="relative w-full h-full flex items-center justify-center">
        {items.map((item, idx) => (
          <div
            key={item.id}
            ref={(el) => {
              cardRefs.current[idx] = el
            }}
            className={`group absolute w-48 sm:w-56 px-4 py-3.5 rounded-2xl border border-neutral-800/90 bg-neutral-950/90 backdrop-blur-md flex items-center gap-3.5 will-change-transform transition-[border-color,box-shadow] duration-300 ${item.accent}`}
          >
            <div className="w-11 h-11 rounded-xl bg-neutral-900/95 border border-neutral-800 flex items-center justify-center shrink-0 group-hover:border-neutral-700 transition-colors">
              <TechIconTile item={item} />
            </div>
            <div className="min-w-0 text-left">
              <span className="block text-sm font-sans font-semibold text-neutral-100 group-hover:text-white truncate">
                {item.name}
              </span>
              <span className="block text-[10px] font-mono-tech text-neutral-500 uppercase tracking-wider truncate">
                {item.category}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
