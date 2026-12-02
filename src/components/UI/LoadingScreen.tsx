import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Crosshair } from '../Common/Crosshair'
import { useLoading } from '../../hooks/useLoading'

interface LoadingScreenProps {
  readonly onFinish?: () => void
}

const COLUMN_COUNT = 10
const TAGLINE_WORDS = ['INSPIRE', 'INNOVATE', 'IMPACT']

export function LoadingScreen({ onFinish }: LoadingScreenProps) {
  const { isReady, progress, markLoaded, isLoading } = useLoading()
  const [isRemoved, setIsRemoved] = useState<boolean>(false)

  const containerRef = useRef<HTMLDivElement>(null)
  const centerContentRef = useRef<HTMLDivElement>(null)
  const topBarRef = useRef<HTMLDivElement>(null)
  const bottomBarRef = useRef<HTMLDivElement>(null)
  const columnsRef = useRef<HTMLDivElement[]>([])
  const hasTriggeredTransition = useRef<boolean>(false)

  // Direct, single-layer curtain lift transition when app is ready
  useEffect(() => {
    if (!isReady || hasTriggeredTransition.current) return
    hasTriggeredTransition.current = true

    const tl = gsap.timeline({
      defaults: { ease: 'power3.inOut' },
    })

    // 1. Fade out foreground UI on the loading screen
    tl.to([centerContentRef.current, topBarRef.current, bottomBarRef.current], {
      opacity: 0,
      scale: 0.96,
      duration: 0.3,
      ease: 'power2.out',
    })

    // 2. Lift the 10 light columns upwards in a staggered wave, unveiling the Hero section
    tl.to(
      columnsRef.current,
      {
        yPercent: -100,
        stagger: 0.032,
        duration: 0.8,
        ease: 'power3.inOut',
        onComplete: () => {
          markLoaded()
          window.dispatchEvent(new Event('portfolio-loaded'))
          onFinish?.()
          setIsRemoved(true)
        },
      },
      '-=0.12'
    )
  }, [isReady, markLoaded, onFinish])

  if (isRemoved || !isLoading) return null

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] overflow-hidden pointer-events-auto select-none bg-[#f4f4f7]"
      aria-label="Loading portfolio"
    >
      {/* 10 Vertical Light Curtain Columns (Covers screen seamlessly, lifts when ready) */}
      <div className="absolute inset-0 z-0 flex w-full h-full pointer-events-none">
        {Array.from({ length: COLUMN_COUNT }).map((_, index) => (
          <div
            key={`light-col-${index}`}
            ref={(el) => {
              if (el) columnsRef.current[index] = el
            }}
            className="flex-1 h-full bg-[#f4f4f7] border-r border-neutral-300/40 will-change-transform"
          />
        ))}
      </div>

      {/* Foreground Content Container (On top of light columns) */}
      <div className="absolute inset-0 z-10 flex flex-col justify-between p-6 md:p-12 text-[#0a0a0a] pointer-events-none">
        {/* Screen Corner Plus Marks */}
        <Crosshair className="absolute top-6 left-6 text-neutral-400" size={14} />
        <Crosshair className="absolute top-6 right-6 text-neutral-400" size={14} />
        <Crosshair className="absolute bottom-6 left-6 text-neutral-400" size={14} />
        <Crosshair className="absolute bottom-6 right-6 text-neutral-400" size={14} />

        {/* Top Bar on Loading Screen */}
        <div ref={topBarRef} className="flex items-center justify-between w-full">
          <div className="flex items-center gap-2 text-xs font-mono-tech text-neutral-500 uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-neutral-900" />
            <span>Digital Studio</span>
          </div>
          <div className="text-xs font-mono-tech text-neutral-400">
            Est. 2024
          </div>
        </div>

        {/* Center Logo Box with corner pluses */}
        <div
          ref={centerContentRef}
          className="my-auto flex flex-col items-center justify-center space-y-8"
        >
          <div className="relative p-10 md:p-14 bg-white rounded-2xl border border-neutral-300 shadow-xl shadow-neutral-300/50 flex flex-col items-center gap-6">
            <Crosshair className="absolute -top-2 -left-2 text-neutral-800" size={14} />
            <Crosshair className="absolute -top-2 -right-2 text-neutral-800" size={14} />
            <Crosshair className="absolute -bottom-2 -left-2 text-neutral-800" size={14} />
            <Crosshair className="absolute -bottom-2 -right-2 text-neutral-800" size={14} />

            {/* Drawing SVG Monogram */}
            <div className="relative w-20 h-20 flex items-center justify-center">
              <svg
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full text-neutral-950"
              >
                {/* Outer Hexagon outline with stroke animation */}
                <polygon
                  points="50 5, 92 27, 92 73, 50 95, 8 73, 8 27"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeDasharray="280"
                  strokeDashoffset={280 - (280 * progress) / 100}
                />
                {/* Inner T Geometric Shape */}
                <path
                  d="M30 35H70M50 35V75"
                  stroke="#6366f1"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray="100"
                  strokeDashoffset={100 - (100 * progress) / 100}
                />
                <circle cx="50" cy="50" r="3.5" fill="#a855f7" className="animate-ping" />
              </svg>
            </div>

            {/* Tagline */}
            <div className="flex items-center gap-2.5 text-xs font-mono-tech tracking-[0.25em] text-neutral-600 font-medium">
              {TAGLINE_WORDS.map((word, idx) => (
                <span key={word} className="flex items-center gap-2.5">
                  <span className="text-neutral-900 font-semibold">{word}</span>
                  {idx < TAGLINE_WORDS.length - 1 && (
                    <span className="text-indigo-600 font-bold">·</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar on Loading Screen with 3-Digit Slot Counter */}
        <div ref={bottomBarRef} className="flex items-end justify-between w-full">
          <div className="text-xs font-mono-tech text-neutral-500 uppercase tracking-wider">
            <span>Loading Experience...</span>
          </div>

          <div className="flex items-baseline gap-1 font-mono-tech text-4xl sm:text-5xl font-extrabold text-neutral-950 tabular-nums">
            <span>{progress < 10 ? `00${progress}` : progress < 100 ? `0${progress}` : `${progress}`}</span>
            <span className="text-base text-neutral-400 font-normal">%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
