import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

/**
 * Subtle top hairline scroll-progress indicator synchronized with GSAP ScrollTrigger.
 */
export function ScrollProgressRail() {
  const barRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const bar = barRef.current
    if (!bar) return

    if (prefersReducedMotion) {
      gsap.set(bar, { scaleX: 1, opacity: 0.25 })
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.15,
          },
        }
      )
    })

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-indigo-500 via-purple-400 to-amber-300 will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  )
}
