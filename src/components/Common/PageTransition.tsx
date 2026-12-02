import { useEffect, useRef } from 'react'
import { useRouterState } from '@tanstack/react-router'
import gsap from 'gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * Fluid GSAP curtain reveal triggered only on actual route pathname changes.
 * Safe under React StrictMode and respects `prefers-reduced-motion`.
 */
export function PageTransition() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const overlayRef = useRef<HTMLDivElement>(null)
  const prevPathnameRef = useRef<string>(pathname)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prevPathnameRef.current === pathname) {
      return
    }
    prevPathnameRef.current = pathname

    window.scrollTo({ top: 0, behavior: 'instant' })

    const overlay = overlayRef.current
    if (!overlay || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        overlay,
        { yPercent: 0, autoAlpha: 1 },
        {
          yPercent: -100,
          autoAlpha: 0,
          duration: 0.75,
          ease: 'power4.inOut',
        }
      )
    })

    return () => ctx.revert()
  }, [pathname, prefersReducedMotion])

  if (prefersReducedMotion) return null

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[90] pointer-events-none bg-gradient-to-b from-[#0b0b12] via-[#09090f] to-[#050507] border-b border-indigo-500/30 will-change-transform opacity-0 invisible"
      style={{ transform: 'translateY(-100%)' }}
    />
  )
}
