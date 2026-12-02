import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useLenisGSAP(): void {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number): number => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    const updateScrollTrigger = (time: number): void => {
      lenis.raf(time * 1000)
    }

    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add(updateScrollTrigger)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(updateScrollTrigger)
      lenis.destroy()
    }
  }, [])
}
