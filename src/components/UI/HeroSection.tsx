import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { CharacterRoll } from '../Common/CharacterRoll'
import { Crosshair } from '../Common/Crosshair'
import { useLoading } from '../../hooks/useLoading'

const HEADLINE_LINE_1 = ['ENGINEERED', 'TO'] as const
const HEADLINE_LINE_2 = ['mean', 'something.'] as const

export function HeroSection() {
  const { isReady } = useLoading()
  const containerRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const badgeRef = useRef<HTMLParagraphElement>(null)
  const topTelemetryRef = useRef<HTMLDivElement>(null)
  const bottomTelemetryRef = useRef<HTMLDivElement>(null)
  const hasAnimatedRef = useRef<boolean>(false)

  useEffect(() => {
    if (!containerRef.current) return

    const chars = headlineRef.current?.querySelectorAll('.hero-blur-char')

    const playHeroAnimation = () => {
      if (hasAnimatedRef.current) return
      hasAnimatedRef.current = true

      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

        // 1. Top Telemetry & Status Badges fade in
        if (topTelemetryRef.current) {
          tl.to(topTelemetryRef.current, { opacity: 1, y: 0, duration: 0.7 }, 0)
        }

        // 2. Tagline Badge reveal
        if (badgeRef.current) {
          tl.to(
            badgeRef.current,
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8 },
            0.1
          )
        }

        // 3. Staggered Character Blur-to-Sharp Transition
        if (chars && chars.length > 0) {
          tl.to(
            chars,
            {
              opacity: 1,
              filter: 'blur(0px)',
              y: 0,
              scale: 1,
              stagger: 0.038,
              duration: 0.85,
            },
            0.25
          )
        }

        // 4. Subtitle Paragraph & Buttons smooth entrance
        if (subtitleRef.current) {
          tl.to(
            subtitleRef.current,
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9 },
            0.7
          )
        }

        if (ctaRef.current) {
          tl.to(ctaRef.current, { opacity: 1, y: 0, duration: 0.8 }, 0.85)
        }

        // 5. Bottom Telemetry Bar entrance
        if (bottomTelemetryRef.current) {
          tl.to(bottomTelemetryRef.current, { opacity: 1, y: 0, duration: 0.8 }, 0.95)
        }
      }, containerRef)

      return () => ctx.revert()
    }

    // Trigger animation when the app is ready and curtain opens
    if (isReady) {
      playHeroAnimation()
    }

    const handleLoaded = () => {
      playHeroAnimation()
    }

    window.addEventListener('portfolio-loaded', handleLoaded)
    const fallbackTimer = setTimeout(handleLoaded, 3500)

    return () => {
      window.removeEventListener('portfolio-loaded', handleLoaded)
      clearTimeout(fallbackTimer)
    }
  }, [isReady])

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col justify-between px-6 md:px-16 lg:px-24 pt-32 pb-16 bg-grid-pattern border-b border-neutral-900 overflow-hidden"
    >
      <Crosshair className="absolute top-24 left-6 hidden md:block" size={14} />
      <Crosshair className="absolute top-24 right-6 hidden md:block" size={14} />
      <Crosshair className="absolute bottom-6 left-6 hidden md:block" size={14} />
      <Crosshair className="absolute bottom-6 right-6 hidden md:block" size={14} />

      {/* Top Telemetry & Status Badges */}
      <div
        ref={topTelemetryRef}
        className="flex flex-wrap items-center justify-between gap-4 w-full pt-4 opacity-0 translate-y-2 transition-opacity duration-300"
      >
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-neutral-800/80 bg-neutral-950/60 backdrop-blur-md text-[11px] font-mono-tech text-neutral-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
          <span>AVAILABLE FOR SELECT COMMISSIONS</span>
        </div>

        <div className="hidden sm:flex items-center gap-3 text-[11px] font-mono-tech text-neutral-500 uppercase tracking-widest">
          <span>AI-POWERED CREATIVE ENGINEERING</span>
          <span>·</span>
          <span>EST. 2024</span>
        </div>
      </div>

      {/* Central Typographic Narrative */}
      <div className="my-auto max-w-5xl space-y-8 py-12">
        <div className="space-y-3">
          <p
            ref={badgeRef}
            className="text-xs md:text-sm font-mono-tech uppercase tracking-[0.3em] text-indigo-400 flex items-center gap-2 opacity-0 translate-y-3 filter blur-[6px]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            Software Developer & Creative Technologist
          </p>

          {/* Staggered Blur-to-Sharp Headline */}
          <h1
            ref={headlineRef}
            aria-label="Engineered to mean something."
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-extrabold uppercase tracking-tight text-neutral-100 leading-[1.1] pb-2"
          >
            <span className="inline-flex flex-wrap gap-x-[0.28em] mr-[0.28em]">
              {HEADLINE_LINE_1.map((word, wordIdx) => (
                <span key={`w1-${wordIdx}-${word}`} className="inline-block whitespace-nowrap">
                  {Array.from(word).map((char, charIdx) => (
                    <span
                      key={`c1-${wordIdx}-${charIdx}-${char}`}
                      className="hero-blur-char inline-block opacity-0 filter blur-[16px] translate-y-5 scale-110 will-change-[transform,filter,opacity]"
                    >
                      {char}
                    </span>
                  ))}
                </span>
              ))}
            </span>
            <br className="hidden sm:inline" />
            <span className="font-editorial lowercase font-normal italic text-indigo-300 tracking-normal pr-3 inline-flex flex-wrap gap-x-[0.28em]">
              {HEADLINE_LINE_2.map((word, wordIdx) => (
                <span key={`w2-${wordIdx}-${word}`} className="inline-block whitespace-nowrap">
                  {Array.from(word).map((char, charIdx) => (
                    <span
                      key={`c2-${wordIdx}-${charIdx}-${char}`}
                      className="hero-blur-char inline-block opacity-0 filter blur-[16px] translate-y-5 scale-110 will-change-[transform,filter,opacity] text-indigo-200 hover:text-white transition-colors"
                    >
                      {char}
                    </span>
                  ))}
                </span>
              ))}
            </span>
          </h1>
        </div>

        <p
          ref={subtitleRef}
          className="text-base sm:text-xl text-neutral-300 font-light max-w-2xl leading-relaxed opacity-0 translate-y-4 filter blur-[8px]"
        >
          Designing for longevity &mdash;{' '}
          <strong className="text-white font-medium">
            clarity first, craft always, built to scale.
          </strong>{' '}
          Bridging high-performance web architecture, kinetic WebGL choreographies, and seamless UX systems.
        </p>

        {/* Action Buttons & Hint */}
        <div ref={ctaRef} className="flex flex-wrap items-center gap-5 pt-4 opacity-0 translate-y-4">
          <a
            href="#projects"
            className="group relative px-8 py-4 rounded-full bg-neutral-100 text-neutral-950 font-display font-bold text-sm uppercase tracking-wider hover:bg-white hover:shadow-[0_0_25px_rgba(255,255,255,0.3)] transition-all duration-300 overflow-hidden"
            data-cursor-text="EXPLORE"
          >
            <CharacterRoll text="Explore Selected Works" isUppercase />
          </a>

          <a
            href="#contact"
            className="px-8 py-4 rounded-full border border-neutral-800 bg-neutral-900/60 hover:border-neutral-600 text-neutral-300 hover:text-white font-mono-tech text-xs uppercase tracking-widest transition-all duration-300 backdrop-blur-sm"
            data-cursor-text="CONTACT"
          >
            <CharacterRoll text="Discuss Your Project" isUppercase />
          </a>

          <span className="hidden xl:inline-flex items-center gap-2 text-xs font-mono-tech text-neutral-500 pl-4 border-l border-neutral-800">
            <span className="text-amber-400">⚡</span>
            <span>Interact with the 3D canvas background</span>
          </span>
        </div>
      </div>

      {/* Bottom Architectural Telemetry Bar */}
      <div
        ref={bottomTelemetryRef}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-neutral-900/80 text-[11px] font-mono-tech text-neutral-400 opacity-0 translate-y-2 transition-opacity duration-300"
      >
        <div>
          <span className="block text-neutral-600 uppercase text-[9px]">01 / Focus</span>
          <span className="text-neutral-200">Modern WebGL & UI</span>
        </div>
        <div>
          <span className="block text-neutral-600 uppercase text-[9px]">02 / Core Stack</span>
          <span className="text-neutral-200">React 19 · TS · TanStack</span>
        </div>
        <div>
          <span className="block text-neutral-600 uppercase text-[9px]">03 / Performance</span>
          <span className="text-neutral-200">60 FPS Smooth Scroll</span>
        </div>
        <div>
          <span className="block text-neutral-600 uppercase text-[9px]">04 / Architecture</span>
          <span className="text-neutral-200">Clean Modular Systems</span>
        </div>
      </div>
    </section>
  )
}
