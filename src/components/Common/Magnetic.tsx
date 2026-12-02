import { useEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface MagneticProps {
  readonly children: ReactNode
  readonly strength?: number
  readonly className?: string
}

/**
 * Wraps an interactive element with a GSAP quickTo magnetic pull toward the cursor.
 * Automatically disables on touch devices or when `prefers-reduced-motion` is enabled.
 */
export function Magnetic({ children, strength = 0.32, className = '' }: MagneticProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const element = wrapperRef.current
    if (!element || prefersReducedMotion) return

    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    if (isTouch) return

    const xTo = gsap.quickTo(element, 'x', { duration: 0.55, ease: 'power3.out' })
    const yTo = gsap.quickTo(element, 'y', { duration: 0.55, ease: 'power3.out' })

    const handleMouseMove = (event: MouseEvent): void => {
      const rect = element.getBoundingClientRect()
      const offsetX = (event.clientX - (rect.left + rect.width / 2)) * strength
      const offsetY = (event.clientY - (rect.top + rect.height / 2)) * strength
      xTo(offsetX)
      yTo(offsetY)
    }

    const handleMouseLeave = (): void => {
      xTo(0)
      yTo(0)
    }

    element.addEventListener('mousemove', handleMouseMove)
    element.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      element.removeEventListener('mousemove', handleMouseMove)
      element.removeEventListener('mouseleave', handleMouseLeave)
      gsap.set(element, { x: 0, y: 0 })
    }
  }, [strength, prefersReducedMotion])

  return (
    <div ref={wrapperRef} className={`inline-block will-change-transform ${className}`}>
      {children}
    </div>
  )
}
