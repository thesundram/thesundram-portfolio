export default function BrandMark({
  className = 'h-6 w-6',
  inverted = false,
}: {
  className?: string
  inverted?: boolean
}) {
  const topColor = inverted ? '#09090b' : '#ffffff'
  const bottomColor = inverted ? '#52525b' : '#a1a1aa'
  const strokeColor = inverted ? '#ffffff' : '#09090b'

  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <path
        d="M17 24.5 L26.5 15 H47 L41 22 H29 L24.5 26.5 L42.5 30.8 L35 34.5 L18.5 30.6 C16 30 15.2 26.3 17 24.5 Z"
        fill={topColor}
      />
      <g transform="rotate(180 32 32)">
        <path
          d="M17 24.5 L26.5 15 H47 L41 22 H29 L24.5 26.5 L42.5 30.8 L35 34.5 L18.5 30.6 C16 30 15.2 26.3 17 24.5 Z"
          fill={bottomColor}
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  )
}
