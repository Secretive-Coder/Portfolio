import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export interface SplitTextSegment {
  readonly text: string
  readonly className?: string
  readonly lineBreakAfter?: boolean
}

interface SplitTextRevealProps {
  readonly segments: readonly SplitTextSegment[]
  readonly as?: 'h1' | 'h2' | 'h3' | 'p' | 'div' | 'span'
  readonly className?: string
  readonly stagger?: number
  readonly duration?: number
  readonly delay?: number
}

/**
 * Reusable GSAP ScrollTrigger masked split-text reveal.
 * Each word slides up from behind an `overflow-hidden` mask on scroll entry
 * and respects `prefers-reduced-motion`.
 */
export function SplitTextReveal({
  segments,
  as: Tag = 'h2',
  className = '',
  stagger = 0.06,
  duration = 0.85,
  delay = 0,
}: SplitTextRevealProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const wrapper = wrapperRef.current
    if (!wrapper) return

    const wordNodes = wrapper.querySelectorAll<HTMLElement>('.split-mask-word')
    if (wordNodes.length === 0) return

    if (prefersReducedMotion) {
      gsap.set(wordNodes, { yPercent: 0, rotateZ: 0, opacity: 1 })
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordNodes,
        {
          yPercent: 115,
          rotateZ: 2.5,
          opacity: 0,
        },
        {
          yPercent: 0,
          rotateZ: 0,
          opacity: 1,
          stagger,
          duration,
          delay,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top 86%',
            once: true,
          },
        }
      )
    }, wrapper)

    return () => ctx.revert()
  }, [prefersReducedMotion, stagger, duration, delay])

  const ariaLabel = segments.map((s) => s.text).join(' ')

  return (
    <div ref={wrapperRef} className="inline-block">
      <Tag aria-label={ariaLabel} className={className}>
        {segments.map((segment, segIdx) => {
          const words = segment.text.trim().split(/\s+/)
          return (
            <span key={`seg-${segIdx}-${segment.text}`}>
              {words.map((word, wordIdx) => (
                <span
                  key={`word-${segIdx}-${wordIdx}-${word}`}
                  className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-[0.06em]"
                >
                  <span
                    aria-hidden="true"
                    className={`split-mask-word inline-block will-change-transform ${
                      segment.className ?? ''
                    }`}
                  >
                    {word}
                  </span>
                </span>
              ))}
              {segment.lineBreakAfter && <br />}
            </span>
          )
        })}
      </Tag>
    </div>
  )
}
