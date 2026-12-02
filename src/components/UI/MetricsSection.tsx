import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Crosshair } from '../Common/Crosshair'
import { SplitTextReveal } from '../Common/SplitTextReveal'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

interface StatMetric {
  readonly value: string
  readonly numericTarget: number
  readonly decimals: number
  readonly suffix: string
  readonly label: string
  readonly description: string
}

const STATS: readonly StatMetric[] = [
  {
    value: '50+',
    numericTarget: 50,
    decimals: 0,
    suffix: '+',
    label: 'Projects Completed',
    description: 'From enterprise web apps to immersive WebGL interactive visualizers.',
  },
  {
    value: '100%',
    numericTarget: 100,
    decimals: 0,
    suffix: '%',
    label: 'Strict Type-Safety',
    description: 'Zero unchecked type escapes, resilient compiler configurations and tests.',
  },
  {
    value: '60 FPS',
    numericTarget: 60,
    decimals: 0,
    suffix: ' FPS',
    label: 'Rendering Budget',
    description: 'Hardware-accelerated animations and optimized particle simulations.',
  },
  {
    value: '99.9%',
    numericTarget: 99.9,
    decimals: 1,
    suffix: '%',
    label: 'Reliability & Uptime',
    description: 'Clean modular architecture designed for high availability and scale.',
  },
]

const RECOGNITIONS = [
  'AWWWARDS NOMINEE',
  'FWA OF THE DAY',
  'CSS DESIGN AWARDS',
  'GITHUB STARS 2K+',
] as const

export function MetricsSection() {
  const prefersReducedMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement[]>([])
  const valueRefs = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsRef.current[0],
            start: 'top 86%',
            once: true,
          },
        }
      )

      STATS.forEach((stat, idx) => {
        const targetEl = valueRefs.current[idx]
        if (!targetEl) return

        const counter = { val: 0 }
        gsap.to(counter, {
          val: stat.numericTarget,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: targetEl,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            targetEl.textContent = `${counter.val.toFixed(stat.decimals)}${stat.suffix}`
          },
        })
      })
    }, section)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <section
      id="metrics"
      ref={sectionRef}
      className="relative min-h-screen w-full px-6 md:px-16 lg:px-24 py-32 bg-[#050507]/95 border-b border-neutral-900 flex flex-col justify-center"
    >
      <Crosshair className="absolute top-12 left-6 hidden md:block" size={14} />
      <Crosshair className="absolute top-12 right-6 hidden md:block" size={14} />
      <Crosshair className="absolute bottom-12 left-6 hidden md:block" size={14} />
      <Crosshair className="absolute bottom-12 right-6 hidden md:block" size={14} />

      <div className="max-w-6xl mx-auto space-y-20 w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-neutral-800/80 pb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono-tech text-indigo-400 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              <span>04 / Proven Impact &amp; Standards</span>
            </div>
            <SplitTextReveal
              as="h2"
              className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold text-neutral-100 uppercase tracking-tight"
              segments={[
                { text: 'Measured' },
                { text: 'execution.', className: 'text-pink-300' },
              ]}
            />
          </div>

          <p className="text-xs sm:text-sm font-mono-tech text-neutral-400 max-w-xs">
            A snapshot of standards, production rigor, and quantifiable performance.
          </p>
        </div>

        {/* 4 Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              ref={(el) => {
                if (el) cardsRef.current[idx] = el
              }}
              className="relative p-8 rounded-2xl border border-neutral-800/80 bg-neutral-950/65 backdrop-blur-md space-y-4 hover:border-indigo-500/40 hover:-translate-y-1 transition-all duration-300 group"
            >
              <span className="text-xs font-mono-tech text-neutral-500">
                // 0{idx + 1}
              </span>
              <div
                ref={(el) => {
                  if (el) valueRefs.current[idx] = el
                }}
                className="text-4xl sm:text-5xl font-mono-tech font-extrabold text-white group-hover:text-indigo-400 transition-colors"
              >
                {stat.value}
              </div>
              <h3 className="text-sm font-display font-bold text-neutral-200">
                {stat.label}
              </h3>
              <p className="text-xs font-mono-tech text-neutral-400 font-light leading-relaxed">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Kinetic Industry Recognition Ticker */}
        <div className="group overflow-hidden rounded-2xl border border-neutral-800/60 bg-neutral-900/30 py-5 px-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <span className="text-[11px] font-mono-tech text-neutral-500 uppercase tracking-widest shrink-0">
              Recognitions &amp; Standards:
            </span>
            <div className="relative flex-1 overflow-hidden">
              <div className="flex w-max items-center gap-10 animate-marquee text-xs font-mono-tech text-neutral-300">
                {[...RECOGNITIONS, ...RECOGNITIONS].map((rec, idx) => (
                  <span
                    key={`${rec}-${idx}`}
                    className="flex items-center gap-2.5 whitespace-nowrap hover:text-white transition-colors"
                  >
                    <span className="text-amber-400 text-sm">✦</span>
                    <span>{rec}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
