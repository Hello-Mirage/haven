interface DoodleProps {
  className?: string
  color?: string
}

/** Animated hand-drawn wavy underline */
export function HandUnderline({ className = '', color = '#111111' }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 220 22"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M3 15.5C38 7.5 82 5.2 121 9.8C154 13.7 186 11.2 217 6.5"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        style={{ '--dash': 260 } as React.CSSProperties}
        className="draw-line draw-delay-1"
      />
      <path
        d="M14 19.5C58 14.5 112 13.2 158 16.2C179 17.5 198 15.4 209 13.8"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.55"
        style={{ '--dash': 240 } as React.CSSProperties}
        className="draw-line draw-delay-2"
      />
    </svg>
  )
}

/** Animated hand-drawn looping arrow pointing down-right */
export function HandLoopArrow({ className = '', color = '#111111' }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 110 90"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M10 12C22 36 42 48 54 34C64 22 46 10 38 26C28 46 48 70 92 72"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ '--dash': 280 } as React.CSSProperties}
        className="draw-line draw-delay-2"
      />
      <path
        d="M78 58L94 72L76 82"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ '--dash': 60 } as React.CSSProperties}
        className="draw-line draw-delay-3"
      />
    </svg>
  )
}

/** Animated hand-drawn organic circle highlight */
export function HandCircle({ className = '', color = '#C4F041' }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 210 88"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M18 46C14 20 56 8 106 10C159 12 198 26 196 47C194 70 148 80 96 78C48 76 12 64 22 36C27 21 54 14 78 13"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        style={{ '--dash': 520 } as React.CSSProperties}
        className="draw-line draw-delay-1"
      />
    </svg>
  )
}

/** Playful hand-drawn 4-point sparkle burst */
export function HandSparkle({ className = '', color = '#111111' }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={`pointer-events-none animate-wiggle select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M24 4L26.5 18.5L41 16L29.5 24.5L39 36L24.5 29L18 43L18.5 28L5 25L18.5 19.5L13 7L22 17L24 4Z"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ '--dash': 260 } as React.CSSProperties}
        className="draw-line draw-delay-2"
      />
    </svg>
  )
}

/** Hand-drawn curved bracket/scribble divider */
export function HandSquiggle({ className = '', color = '#111111' }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 180 20"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M4 12C14 4 24 16 34 8C44 0 54 16 64 8C74 0 84 16 94 8C104 0 114 16 124 8C134 0 144 16 154 8C164 0 172 14 176 9"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        style={{ '--dash': 280 } as React.CSSProperties}
        className="draw-line draw-delay-1"
      />
    </svg>
  )
}
