import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Crosshair } from '../Common/Crosshair'
import { SplitTextReveal } from '../Common/SplitTextReveal'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const MANIFESTO_WORDS = [
  'We', 'believe', 'digital', 'products', 'should', 'be', 'engineered', 'for', 'longevity.',
  'Clarity', 'first,', 'craft', 'always,', 'built', 'to', 'scale.',
  'Our', 'mission', 'is', 'to', 'make', 'complex', 'technology', 'feel', 'intuitive,',
  'human,', 'and', 'uncompromisingly', 'impactful.'
] as const

const PILLARS = [
  {
    number: '01',
    title: 'Clarity & Precision',
    description: 'Eliminating noise to deliver pure architectural focus and intuitive user journeys.',
  },
  {
    number: '02',
    title: 'Kinetic Artistry',
    description: 'Choreographing motion that clarifies structure rather than merely decorating.',
  },
  {
    number: '03',
    title: 'Engineering Rigor',
    description: 'Strict type safety, zero-bloat dependencies, and sub-second load times.',
  },
] as const

export function ManifestoSection() {
  const prefersReducedMotion = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)
  const wordsRef = useRef<HTMLSpanElement[]>([])
  const pillarsRef = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    const container = containerRef.current
    if (!container || wordsRef.current.length === 0) return

    if (prefersReducedMotion) {
      gsap.set(wordsRef.current, { opacity: 1, color: '#ffffff' })
      gsap.set(pillarsRef.current, { opacity: 1, y: 0 })
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordsRef.current,
        { opacity: 0.16, color: '#4b5563' },
        {
          opacity: 1,
          color: '#ffffff',
          stagger: 0.08,
          scrollTrigger: {
            trigger: container,
            start: 'top 72%',
            end: 'center 42%',
            scrub: 0.55,
          },
        }
      )

      gsap.fromTo(
        pillarsRef.current,
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: pillarsRef.current[0],
            start: 'top 86%',
            once: true,
          },
        }
      )
    }, container)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <section
      id="manifesto"
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col justify-center px-6 md:px-16 lg:px-24 py-32 border-b border-neutral-900 bg-[#060608]/90 backdrop-blur-[2px]"
    >
      <Crosshair className="absolute top-12 left-6 hidden md:block" size={14} />
      <Crosshair className="absolute top-12 right-6 hidden md:block" size={14} />
      <Crosshair className="absolute bottom-12 left-6 hidden md:block" size={14} />
      <Crosshair className="absolute bottom-12 right-6 hidden md:block" size={14} />

      <div className="max-w-6xl space-y-20 mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-800/80 pb-6">
          <div className="flex items-center gap-2 text-xs font-mono-tech text-indigo-400 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            <SplitTextReveal
              as="span"
              segments={[{ text: '01 / Philosophy & Stance' }]}
              stagger={0.04}
              duration={0.7}
            />
          </div>
          <SplitTextReveal
            as="span"
            className="text-xs font-mono-tech text-neutral-500 tracking-widest"
            segments={[{ text: 'TRUTH IN DIGITAL CRAFT' }]}
            stagger={0.04}
            duration={0.7}
            delay={0.1}
          />
        </div>

        {/* Scroll-Scrub Highlighted Manifesto */}
        <div className="text-3xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-display font-bold leading-[1.14] tracking-[-0.02em]">
          {MANIFESTO_WORDS.map((word, idx) => {
            const isSpecial =
              word === 'longevity.' || word === 'scale.' || word === 'impactful.'
            return (
              <span
                key={`manifesto-${idx}-${word}`}
                ref={(el) => {
                  if (el) wordsRef.current[idx] = el
                }}
                className={`inline-block mr-[0.26em] transition-colors ${
                  isSpecial ? 'text-indigo-300' : ''
                }`}
              >
                {word}
              </span>
            )
          })}
        </div>

        {/* 3 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-neutral-900">
          {PILLARS.map((pillar, idx) => (
            <div
              key={pillar.number}
              ref={(el) => {
                if (el) pillarsRef.current[idx] = el
              }}
              className="relative p-8 rounded-2xl border border-neutral-800/80 bg-neutral-950/50 backdrop-blur-sm space-y-4 hover:border-indigo-500/40 hover:-translate-y-1 transition-all duration-300 group overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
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
              <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
