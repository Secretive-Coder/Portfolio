import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from './useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

/**
 * Synchronizes Lenis smooth inertia scrolling with GSAP ScrollTrigger.
 * Respects `prefers-reduced-motion` by falling back to native instant scrolling.
 */
export function useLenisGSAP(): void {
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) {
      ScrollTrigger.refresh()
      return
    }

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t: number): number => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    })

    const updateScrollTrigger = (time: number): void => {
      lenis.raf(time * 1000)
    }

    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add(updateScrollTrigger)
    gsap.ticker.lagSmoothing(0)

    const handleAnchorClick = (event: MouseEvent): void => {
      const target = event.target as HTMLElement | null
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!anchor) return

      const hash = anchor.getAttribute('href')
      if (!hash || hash === '#') return

      const destination = document.querySelector(hash)
      if (destination instanceof HTMLElement) {
        event.preventDefault()
        lenis.scrollTo(destination, { offset: -64, duration: 1.3 })
      }
    }

    document.addEventListener('click', handleAnchorClick)

    return () => {
      document.removeEventListener('click', handleAnchorClick)
      gsap.ticker.remove(updateScrollTrigger)
      lenis.destroy()
    }
  }, [prefersReducedMotion])
}
