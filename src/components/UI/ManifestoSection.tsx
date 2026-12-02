import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Crosshair } from '../Common/Crosshair'

gsap.registerPlugin(ScrollTrigger)

const MANIFESTO_WORDS = [
  'We', 'believe', 'digital', 'products', 'should', 'be', 'engineered', 'for', 'longevity.',
  'Clarity', 'first,', 'craft', 'always,', 'built', 'to', 'scale.',
  'Our', 'mission', 'is', 'to', 'make', 'complex', 'technology', 'feel', 'intuitive,',
  'human,', 'and', 'uncompromisingly', 'impactful.'
]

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
]

export function ManifestoSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const wordsRef = useRef<HTMLSpanElement[]>([])

  useEffect(() => {
    if (!containerRef.current || wordsRef.current.length === 0) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordsRef.current,
        { opacity: 0.18, color: '#4b5563' },
        {
          opacity: 1,
          color: '#ffffff',
          stagger: 0.08,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            end: 'bottom 60%',
            scrub: 0.5,
          },
        }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="manifesto"
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col justify-center px-6 md:px-16 lg:px-24 py-32 border-b border-neutral-900 bg-[#060608]"
    >
      <Crosshair className="absolute top-12 left-6 hidden md:block" size={14} />
      <Crosshair className="absolute top-12 right-6 hidden md:block" size={14} />
      <Crosshair className="absolute bottom-12 left-6 hidden md:block" size={14} />
      <Crosshair className="absolute bottom-12 right-6 hidden md:block" size={14} />

      <div className="max-w-5xl space-y-16 mx-auto w-full">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-neutral-800/80 pb-6">
          <div className="flex items-center gap-2 text-xs font-mono-tech text-indigo-400 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            <span>01 / Philosophy & Stance</span>
          </div>
          <span className="text-xs font-mono-tech text-neutral-500">
            TRUTH IN DIGITAL CRAFT
          </span>
        </div>

        {/* Scroll-Scrub Highlighted Manifesto */}
        <div className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.2] tracking-tight">
          {MANIFESTO_WORDS.map((word, idx) => {
            const isSpecial = word === 'longevity.' || word === 'scale.' || word === 'impactful.'
            return (
              <span
                key={`manifesto-${idx}-${word}`}
                ref={(el) => {
                  if (el) wordsRef.current[idx] = el
                }}
                className={`inline-block mr-[0.28em] transition-colors ${
                  isSpecial ? 'font-editorial font-normal italic text-indigo-300' : ''
                }`}
              >
                {word}
              </span>
            )
          })}
        </div>

        {/* 3 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-neutral-900">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="p-8 rounded-2xl border border-neutral-800/80 bg-neutral-950/40 backdrop-blur-sm space-y-4 hover:border-neutral-700 transition-colors group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono-tech text-indigo-400">
                  {pillar.number}
                </span>
                <span className="w-2 h-2 rounded-full bg-neutral-800 group-hover:bg-indigo-500 transition-colors" />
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
