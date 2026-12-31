// Dual-mode inline SVG project marks mirroring brand/project-icons/*.svg.
// Uses CSS custom properties so tiles adapt seamlessly to Light, Dark,
// high-contrast, and print themes (source masters live in brand/project-icons/).

function Plate({ size, className, children }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden="true"
      className={className}
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="12"
        fill="var(--media-plate)"
        stroke="var(--media-plate-border)"
        strokeWidth="2"
      />
      {children}
    </svg>
  )
}

export function ProjectMark({ id, size = 38, className = '' }) {
  switch (id) {
    case 'citelatch':
      return (
        <Plate size={size} className={className}>
          <path
            d="M32 12l18 6v14c0 12-8 18-18 22-10-4-18-10-18-22V18z"
            fill="var(--media-accent-fill)"
            stroke="var(--media-ink)"
            strokeWidth="2.75"
            strokeLinejoin="round"
          />
          <path
            d="M24 32l6 6 12-13"
            fill="none"
            stroke="var(--cobalt-400)"
            strokeWidth="3.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Plate>
      )
    case 'careeros-pro':
      return (
        <Plate size={size} className={className}>
          <path
            d="M14 17h36L36 33v14l-8 4V33z"
            fill="var(--media-accent-fill)"
            stroke="var(--media-ink)"
            strokeWidth="2.75"
            strokeLinejoin="round"
          />
          <circle cx="44" cy="22" r="4" fill="var(--cobalt-400)" />
        </Plate>
      )
    case 'open-skillbook':
      return (
        <Plate size={size} className={className}>
          <path
            d="M32 19c-4.5-3.4-10-4.4-15-3.2v30c5-1.2 10.5-.2 15 3.2 4.5-3.4 10-4.4 15-3.2v-30c-5-1.2-10.5-.2-15 3.2z"
            fill="var(--media-accent-fill)"
            stroke="var(--media-ink)"
            strokeWidth="2.75"
            strokeLinejoin="round"
          />
          <path d="M32 19v30" stroke="var(--media-ink)" strokeWidth="2" />
          <path
            d="M22 26h6M22 32h6M22 38h4"
            stroke="var(--media-muted)"
            strokeWidth="2.25"
            strokeLinecap="round"
          />
          <path
            d="M37 30l3 3 6-6.5"
            fill="none"
            stroke="var(--cobalt-400)"
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Plate>
      )
    case 'docuchat':
      return (
        <Plate size={size} className={className}>
          <rect
            x="13"
            y="14"
            width="28"
            height="36"
            rx="4"
            fill="none"
            stroke="var(--media-ink)"
            strokeWidth="2.75"
          />
          <path
            d="M20 24h14M20 31h14M20 38h8"
            stroke="var(--media-muted)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M40 40h11v9l-6-4-5 4z"
            fill="var(--media-accent-fill)"
            stroke="var(--cobalt-400)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </Plate>
      )
    case 'resume-crew':
      return (
        <Plate size={size} className={className}>
          <rect
            x="16"
            y="12"
            width="26"
            height="40"
            rx="4"
            fill="none"
            stroke="var(--media-ink)"
            strokeWidth="2.75"
          />
          <path
            d="M22 22h14M22 29h14M22 36h8"
            stroke="var(--media-muted)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle
            cx="46"
            cy="42"
            r="9"
            fill="var(--media-plate)"
            stroke="var(--cobalt-400)"
            strokeWidth="2.5"
          />
          <circle cx="46" cy="42" r="3" fill="var(--cobalt-400)" />
        </Plate>
      )
    case 'mcp-suite':
      return (
        <Plate size={size} className={className}>
          <g stroke="var(--media-muted)" strokeWidth="2">
            <path d="M27 27L19 21M37 27l7-6M27 37l-8 6M37 37l7 6" />
          </g>
          <circle cx="32" cy="32" r="6" fill="var(--cobalt-400)" />
          <circle cx="16" cy="18" r="4" fill="var(--media-ink)" />
          <circle cx="48" cy="18" r="4" fill="var(--cobalt-300)" />
          <circle cx="16" cy="46" r="4" fill="var(--cobalt-300)" />
          <circle cx="48" cy="46" r="4" fill="var(--media-ink)" />
        </Plate>
      )
    case 'home-credit-lap':
      return (
        <Plate size={size} className={className}>
          <rect
            x="24"
            y="12"
            width="16"
            height="40"
            rx="5"
            fill="none"
            stroke="var(--media-ink)"
            strokeWidth="2.75"
          />
          <circle cx="32" cy="46" r="2" fill="var(--media-muted)" />
          <path
            d="M18 27a18 18 0 000 10M46 27a18 18 0 010 10"
            fill="none"
            stroke="var(--cobalt-400)"
            strokeWidth="2.75"
            strokeLinecap="round"
          />
        </Plate>
      )
    case 'ai-game-dev-crew':
      return (
        <Plate size={size} className={className}>
          <rect
            x="14"
            y="24"
            width="36"
            height="20"
            rx="8"
            fill="none"
            stroke="var(--media-ink)"
            strokeWidth="2.75"
          />
          <path
            d="M22 30v8M18 34h8"
            stroke="var(--media-muted)"
            strokeWidth="2.75"
            strokeLinecap="round"
          />
          <circle cx="41" cy="31" r="2.5" fill="var(--cobalt-400)" />
          <circle cx="45" cy="37" r="2.5" fill="var(--cobalt-300)" />
        </Plate>
      )
    case 'f5-tts-podcast':
      return (
        <Plate size={size} className={className}>
          <g stroke="var(--media-ink)" strokeWidth="3" strokeLinecap="round">
            <path d="M16 27v10M23 21v22M30 25v14M44 27v10" />
          </g>
          <path
            d="M37 18v28"
            stroke="var(--cobalt-400)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="51" cy="32" r="3" fill="var(--cobalt-400)" />
        </Plate>
      )
    default:
      return null
  }
}
