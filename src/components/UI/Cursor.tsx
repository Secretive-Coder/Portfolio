import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * High-frequency GSAP quickTo magnetic cursor with contextual action badges.
 * Automatically disables on touch devices and when `prefers-reduced-motion` is active.
 */
export function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState<boolean>(false)
  const [badgeText, setBadgeText] = useState<string>('')
  const [isVisible, setIsVisible] = useState<boolean>(false)
  const isVisibleRef = useRef<boolean>(false)
  const lastInteractiveRef = useRef<HTMLElement | null>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) return

    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    if (isTouch) return

    const cursorEl = cursorRef.current
    if (!cursorEl) return

    const xTo = gsap.quickTo(cursorEl, 'x', { duration: 0.22, ease: 'power3.out' })
    const yTo = gsap.quickTo(cursorEl, 'y', { duration: 0.22, ease: 'power3.out' })

    const handleMouseMove = (event: MouseEvent): void => {
      xTo(event.clientX)
      yTo(event.clientY)

      if (!isVisibleRef.current) {
        isVisibleRef.current = true
        setIsVisible(true)
      }

      const target = event.target as HTMLElement | null
      const interactiveEl = target?.closest(
        'a, button, [data-cursor], [data-cursor-text]'
      ) as HTMLElement | null

      if (interactiveEl === lastInteractiveRef.current) return
      lastInteractiveRef.current = interactiveEl

      if (interactiveEl) {
        setIsHovered(true)
        const customText = interactiveEl.getAttribute('data-cursor-text')
        setBadgeText(customText ?? '')
      } else {
        setIsHovered(false)
        setBadgeText('')
      }
    }

    const handleMouseLeave = (): void => {
      isVisibleRef.current = false
      setIsVisible(false)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.body.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.body.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [prefersReducedMotion])

  if (prefersReducedMotion) return null

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 pointer-events-none z-[999] hidden md:block will-change-transform transition-opacity duration-200 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        className={`relative -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full transition-all duration-300 ease-out ${
          badgeText
            ? 'w-24 h-24 bg-neutral-950/90 text-neutral-100 border border-indigo-400/60 backdrop-blur-md shadow-[0_0_30px_rgba(99,102,241,0.28)] scale-100'
            : isHovered
            ? 'w-11 h-11 bg-indigo-500/20 border border-indigo-400/80 scale-110 backdrop-blur-[2px]'
            : 'w-3 h-3 bg-indigo-400 rounded-full shadow-[0_0_12px_rgba(129,140,248,0.85)]'
        }`}
      >
        {badgeText && (
          <span className="text-[10px] font-mono-tech tracking-widest font-semibold uppercase text-indigo-200 text-center px-2 leading-tight">
            {badgeText}
          </span>
        )}
      </div>
    </div>
  )
}
