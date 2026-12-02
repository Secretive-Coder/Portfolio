interface CrosshairProps {
  readonly className?: string
  readonly size?: number
}

export function Crosshair({ className = '', size = 12 }: CrosshairProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-neutral-600 select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <line x1="6" y1="0" x2="6" y2="12" stroke="currentColor" strokeWidth="1" />
      <line x1="0" y1="6" x2="12" y2="6" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}
