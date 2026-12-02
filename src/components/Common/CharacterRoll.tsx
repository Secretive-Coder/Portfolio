interface CharacterRollProps {
  readonly text: string
  readonly className?: string
  readonly isUppercase?: boolean
}

export function CharacterRoll({
  text,
  className = '',
  isUppercase = false,
}: CharacterRollProps) {
  const characters = Array.from(text)
  const displayText = isUppercase ? text.toUpperCase() : text

  return (
    <span
      className={`group/roll relative inline-flex overflow-hidden leading-none select-none cursor-pointer ${className}`}
    >
      {/* Primary layer */}
      <span className="inline-flex transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover/roll:-translate-y-full">
        {Array.from(displayText).map((char, index) => (
          <span
            key={`char-orig-${index}-${char}`}
            className="inline-block transition-transform duration-300 ease-out"
            style={{ transitionDelay: `${index * 14}ms` }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>

      {/* Clone layer (slides up from below) */}
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 inline-flex transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] translate-y-full group-hover/roll:translate-y-0"
      >
        {characters.map((char, index) => (
          <span
            key={`char-clone-${index}-${char}`}
            className="inline-block transition-transform duration-300 ease-out text-indigo-400"
            style={{ transitionDelay: `${index * 14}ms` }}
          >
            {char === ' ' ? '\u00A0' : isUppercase ? char.toUpperCase() : char}
          </span>
        ))}
      </span>
    </span>
  )
}
