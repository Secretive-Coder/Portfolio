import { Crosshair } from '../Common/Crosshair'

interface StatMetric {
  readonly value: string
  readonly label: string
  readonly description: string
}

const STATS: readonly StatMetric[] = [
  {
    value: '50+',
    label: 'Projects Completed',
    description: 'From enterprise web apps to immersive WebGL interactive visualizers.',
  },
  {
    value: '100%',
    label: 'Strict Type-Safety',
    description: 'Zero unchecked type escapes, resilient compiler configurations and tests.',
  },
  {
    value: '60 FPS',
    label: 'Rendering Budget',
    description: 'Hardware-accelerated animations and optimized particle simulations.',
  },
  {
    value: '99.9%',
    label: 'Reliability & Uptime',
    description: 'Clean modular architecture designed for high availability and scale.',
  },
]

const RECOGNITIONS = [
  'AWWWARDS NOMINEE',
  'FWA OF THE DAY',
  'CSS DESIGN AWARDS',
  'GITHUB STARS 2K+',
]

export function MetricsSection() {
  return (
    <section
      id="metrics"
      className="relative min-h-screen w-full px-6 md:px-16 lg:px-24 py-32 bg-[#050507] border-b border-neutral-900"
    >
      <Crosshair className="absolute top-12 left-6 hidden md:block" size={14} />
      <Crosshair className="absolute top-12 right-6 hidden md:block" size={14} />
      <Crosshair className="absolute bottom-12 left-6 hidden md:block" size={14} />
      <Crosshair className="absolute bottom-12 right-6 hidden md:block" size={14} />

      <div className="max-w-6xl mx-auto space-y-20">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-neutral-800/80 pb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono-tech text-indigo-400 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              <span>04 / Proven Impact & Standards</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold text-neutral-100 uppercase tracking-tight">
              Measured <span className="font-editorial lowercase font-normal text-pink-300">execution.</span>
            </h2>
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
              className="relative p-8 rounded-2xl border border-neutral-800/80 bg-neutral-950/60 backdrop-blur-md space-y-4 hover:border-neutral-700 transition-all group"
            >
              <span className="text-xs font-mono-tech text-neutral-500">
                // 0{idx + 1}
              </span>
              <div className="text-4xl sm:text-5xl font-mono-tech font-extrabold text-white group-hover:text-indigo-400 transition-colors">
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

        {/* Industry Recognition Ticker / Bar */}
        <div className="p-6 rounded-2xl border border-neutral-800/60 bg-neutral-900/30 flex flex-wrap items-center justify-between gap-6 text-xs font-mono-tech text-neutral-400">
          <span className="text-neutral-500 uppercase tracking-widest">
            Recognitions & Standards:
          </span>
          <div className="flex flex-wrap items-center gap-6 md:gap-8">
            {RECOGNITIONS.map((rec) => (
              <span
                key={rec}
                className="flex items-center gap-2 text-neutral-300 hover:text-white transition-colors"
              >
                <span className="text-amber-400 text-sm">✦</span>
                {rec}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
