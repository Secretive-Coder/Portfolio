import { useState } from 'react'
import { Crosshair } from '../Common/Crosshair'
import { Magnetic } from '../Common/Magnetic'
import { SplitTextReveal } from '../Common/SplitTextReveal'
import { TechHelixStage } from './Tech/TechHelixStage'
import {
  TECH_CATEGORIES,
  TECH_STACK,
  type TechCategory,
} from '../../data/techStack'

export function TechStackSection() {
  const [activeCategory, setActiveCategory] = useState<'All' | TechCategory>('All')

  const filteredTech =
    activeCategory === 'All'
      ? TECH_STACK
      : TECH_STACK.filter((item) => item.category === activeCategory)

  // const midpoint = Math.ceil(TECH_STACK.length / 2)
  // const firstRow = TECH_STACK.slice(0, midpoint)
  // const secondRow = TECH_STACK.slice(midpoint)

  return (
    <section
      id="metrics"
      className="relative min-h-screen w-full px-6 md:px-16 lg:px-24 py-32 bg-[#050507]/95 border-b border-neutral-900 flex flex-col justify-center"
    >
      <Crosshair className="absolute top-12 left-6 hidden md:block" size={14} />
      <Crosshair className="absolute top-12 right-6 hidden md:block" size={14} />
      <Crosshair className="absolute bottom-12 left-6 hidden md:block" size={14} />
      <Crosshair className="absolute bottom-12 right-6 hidden md:block" size={14} />

      <div className="max-w-6xl mx-auto space-y-12 w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-neutral-800/80 pb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono-tech text-indigo-400 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              <span>04 / Technical Arsenal &amp; Stack</span>
            </div>
            <SplitTextReveal
              as="h2"
              className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold text-neutral-100 uppercase tracking-tight"
              segments={[
                { text: 'Core' },
                { text: 'technologies.', className: 'text-pink-300' },
              ]}
            />
          </div>

          <p className="text-xs sm:text-sm font-mono-tech text-neutral-400 max-w-xs">
            Hover to pause or drag the 3D helix to explore languages, frameworks, and infrastructure.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technologies by category"
          className="flex flex-wrap items-center gap-2.5"
        >
          {TECH_CATEGORIES.map((category) => {
            const isSelected = category === activeCategory
            return (
              <Magnetic key={category} strength={0.18}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full border text-xs font-mono-tech uppercase tracking-wider transition-all duration-200 ${
                    isSelected
                      ? 'bg-indigo-600 text-white border-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.35)]'
                      : 'bg-neutral-950/70 text-neutral-400 border-neutral-800 hover:border-neutral-600 hover:text-neutral-200'
                  }`}
                >
                  {category}
                </button>
              </Magnetic>
            )
          })}
        </div>

        {/* 3D Helix Tech Showcase */}
        <TechHelixStage items={filteredTech} />

        {/* Dual-Direction Kinetic Tech Marquee (Kept commented out as requested) */}
        {/* <div className="group space-y-3 overflow-hidden rounded-2xl border border-neutral-800/60 bg-neutral-900/25 py-5">
          <div className="overflow-hidden">
            <div className="flex w-max items-center gap-6 animate-marquee">
              {[...firstRow, ...firstRow].map((item, idx) => (
                <div
                  key={`m1-${item.id}-${idx}`}
                  className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-neutral-800/80 bg-neutral-950/80 text-xs font-mono-tech text-neutral-300 whitespace-nowrap"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="flex w-max items-center gap-6 animate-marquee-reverse">
              {[...secondRow, ...secondRow].map((item, idx) => (
                <div
                  key={`m2-${item.id}-${idx}`}
                  className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-neutral-800/80 bg-neutral-950/80 text-xs font-mono-tech text-neutral-300 whitespace-nowrap"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div> */}
      </div>
    </section>
  )
}
