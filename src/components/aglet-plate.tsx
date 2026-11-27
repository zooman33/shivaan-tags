export function AgletPlate({ className }: { className?: string }) {
  return (
    <figure className={className}>
      <svg
        viewBox="0 0 640 460"
        role="img"
        aria-labelledby="aglet-plate-title aglet-plate-desc"
        className="h-auto w-full text-ink"
      >
        <title id="aglet-plate-title">Reference drawing of a metal aglet</title>
        <desc id="aglet-plate-desc">
          Side and end views of an aglet. Any size, made to your specification. Not to scale.
        </desc>
        <rect x="0.5" y="0.5" width="639" height="459" fill="#f7f4ee" stroke="#ddd4c4" />
        <text
          x="28"
          y="36"
          fill="#5e4524"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontSize="12"
          letterSpacing="2.4"
        >
          REFERENCE PLATE
        </text>
        <text
          x="28"
          y="58"
          fill="#16181b"
          fontFamily="Georgia, serif"
          fontSize="22"
        >
          Metal aglet
        </text>

        <g fill="none" stroke="#16181b" strokeWidth="1.4">
          <rect x="118" y="96" width="76" height="230" rx="38" />
          <path d="M132 132h48" stroke="#8a6840" />
          <ellipse cx="156" cy="292" rx="18" ry="8" />
        </g>

        <g stroke="#8a6840" strokeWidth="1" fill="none">
          <path d="M86 96h22M86 326h22" />
          <path d="M96 96v230" />
          <path d="M92 102l4 6 4-6M92 320l4-6 4 6" />
        </g>
        <text
          x="78"
          y="220"
          fill="#5e4524"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontSize="13"
          textAnchor="middle"
          transform="rotate(-90 78 220)"
        >
          To spec
        </text>

        <g fill="none" stroke="#16181b" strokeWidth="1.4">
          <circle cx="390" cy="210" r="78" />
          <circle cx="390" cy="210" r="48" />
        </g>
        <g stroke="#8a6840" strokeWidth="1" fill="none">
          <path d="M342 210h96" />
          <path d="M348 206l-6 4 6 4M432 206l6 4-6 4" />
        </g>
        <text
          x="390"
          y="204"
          textAnchor="middle"
          fill="#5e4524"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontSize="13"
        >
          To spec
        </text>
        <text
          x="470"
          y="168"
          fill="#5e4524"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontSize="13"
        >
          To spec
        </text>
        <path d="M438 178l28 -8" stroke="#8a6840" strokeWidth="1" fill="none" />

        <text x="118" y="372" fill="#3a3834" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="12">
          Side
        </text>
        <text x="366" y="318" fill="#3a3834" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="12">
          End
        </text>

        <line x1="28" y1="400" x2="612" y2="400" stroke="#ddd4c4" />
        <text x="28" y="424" fill="#16181b" fontFamily="Georgia, serif" fontSize="14">
          Shivaan Tags
        </text>
        <text x="28" y="444" fill="#3a3834" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="12">
          Any size. Made to your exact specification.
        </text>
      </svg>
      <figcaption className="mt-3 text-sm leading-relaxed text-ink-soft">
        Any size, made to your exact specification. Not a measured drawing.
      </figcaption>
    </figure>
  )
}
