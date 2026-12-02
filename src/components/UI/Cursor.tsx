import { useEffect, useState } from 'react'

export function Cursor() {
  const [position, setPosition] = useState<{ x: number; y: number }>({ x: -100, y: -100 })
  const [isHovered, setIsHovered] = useState<boolean>(false)
  const [badgeText, setBadgeText] = useState<string>('')
  const [isVisible, setIsVisible] = useState<boolean>(false)

  useEffect(() => {
    // Only enable custom cursor on non-touch devices
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    if (isTouch) return

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
      if (!isVisible) setIsVisible(true)

      const target = e.target as HTMLElement | null
      const interactiveEl = target?.closest('a, button, [data-cursor], [data-cursor-text]') as HTMLElement | null

      if (interactiveEl) {
        setIsHovered(true)
        const customText = interactiveEl.getAttribute('data-cursor-text')
        setBadgeText(customText || '')
      } else {
        setIsHovered(false)
        setBadgeText('')
      }
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.body.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.body.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [isVisible])

  if (!isVisible) return null

  return (
    <div
      className="fixed top-0 left-0 pointer-events-none z-[999] transition-transform duration-100 ease-out hidden md:block"
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
      }}
    >
      <div
        className={`relative -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full transition-all duration-300 ${
          badgeText
            ? 'w-24 h-24 bg-neutral-900/90 text-neutral-100 border border-neutral-700/80 backdrop-blur-md shadow-2xl scale-100'
            : isHovered
            ? 'w-10 h-10 bg-indigo-500/20 border border-indigo-400/80 scale-125 backdrop-blur-[2px]'
            : 'w-3 h-3 bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.8)]'
        }`}
      >
        {badgeText && (
          <span className="text-[10px] font-mono-tech tracking-widest font-semibold uppercase text-indigo-300 animate-pulse text-center px-2">
            {badgeText}
          </span>
        )}
      </div>
    </div>
  )
}
