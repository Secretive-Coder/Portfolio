import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Crosshair } from '../Common/Crosshair'
import { SplitTextReveal } from '../Common/SplitTextReveal'
import { CoverflowStage } from './Projects/CoverflowStage'
import { PROJECTS } from '../../data/projects'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const stageWrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const wrapper = stageWrapperRef.current
    if (!section || !wrapper || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrapper,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top 84%',
            once: true,
          },
        }
      )
    }, section)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative min-h-screen w-full px-6 md:px-16 lg:px-24 py-32 bg-[#050507]/95 border-b border-neutral-900 flex flex-col justify-center"
    >
      <Crosshair className="absolute top-12 left-6 hidden md:block" size={14} />
      <Crosshair className="absolute top-12 right-6 hidden md:block" size={14} />

      <div className="max-w-6xl mx-auto space-y-16 w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-neutral-800/80 pb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono-tech text-indigo-400 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              <span>02 / Selected Projects</span>
            </div>
            <SplitTextReveal
              as="h2"
              className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold text-neutral-100 uppercase tracking-tight"
              segments={[
                { text: 'Featured' },
                { text: 'projects.', className: 'text-indigo-300' },
              ]}
            />
          </div>

          <p className="text-xs sm:text-sm font-mono-tech text-neutral-400 max-w-xs">
            Hover to pause the coverflow and click any project to open its case study.
          </p>
        </div>

        {/* Continuous Coverflow Stage */}
        <div ref={stageWrapperRef}>
          <CoverflowStage projects={PROJECTS} />
        </div>
      </div>
    </section>
  )
}
