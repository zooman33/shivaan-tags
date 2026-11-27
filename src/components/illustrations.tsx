type Finish = "nickel" | "brass" | "black" | "gold" | "antique"

const fills: Record<Finish, [string, string, string]> = {
  nickel: ["#f7f8f8", "#9aa3aa", "#e8eef1"],
  brass: ["#f6e6bc", "#a67c32", "#f0d48a"],
  black: ["#3a3e42", "#0e1012", "#2a2e32"],
  gold: ["#fff4d4", "#b48a32", "#f8e7b4"],
  antique: ["#a48458", "#3a2c20", "#7d6244"],
}

function GradientDefs({ prefix }: { prefix: string }) {
  return (
    <defs>
      {(Object.keys(fills) as Finish[]).map((name) => (
        <linearGradient key={name} id={`${prefix}-${name}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={fills[name][0]} />
          <stop offset="0.48" stopColor={fills[name][1]} />
          <stop offset="1" stopColor={fills[name][2]} />
        </linearGradient>
      ))}
    </defs>
  )
}

function Barrel({
  x,
  y,
  rotate = 0,
  finish,
  height = 92,
  width = 34,
  prefix,
}: {
  x: number
  y: number
  rotate?: number
  finish: Finish
  height?: number
  width?: number
  prefix: string
}) {
  const mouth = width * 0.34
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <rect
        x={-width / 2}
        y={0}
        width={width}
        height={height}
        rx={width / 2}
        fill={`url(#${prefix}-${finish})`}
        stroke="rgba(0,0,0,0.28)"
        strokeWidth="1"
      />
      <rect
        x={-width * 0.12}
        y={height * 0.12}
        width={width * 0.16}
        height={height * 0.42}
        rx={width * 0.08}
        fill="rgba(255,255,255,0.38)"
      />
      <ellipse
        cx="0"
        cy={height - width * 0.28}
        rx={mouth}
        ry={mouth * 0.48}
        fill="rgba(0,0,0,0.28)"
        stroke="rgba(255,255,255,0.35)"
      />
    </g>
  )
}

export function AgletCluster({ className }: { className?: string }) {
  return (
    <figure className={className}>
      <div className="border border-line bg-ink p-2">
      <svg
        viewBox="0 0 640 460"
        role="img"
        aria-label="Illustration of metal aglets in nickel, brass, black, gold, and antique."
        className="h-auto w-full bg-ink"
      >
        <GradientDefs prefix="cluster" />
        <rect width="640" height="460" fill="#16181b" />
        <Barrel x={150} y={150} rotate={-28} finish="nickel" height={118} width={40} prefix="cluster" />
        <Barrel x={250} y={118} rotate={18} finish="brass" height={100} width={36} prefix="cluster" />
        <Barrel x={330} y={168} rotate={-8} finish="black" height={108} width={38} prefix="cluster" />
        <Barrel x={410} y={130} rotate={24} finish="gold" height={96} width={34} prefix="cluster" />
        <Barrel x={490} y={176} rotate={-18} finish="antique" height={112} width={38} prefix="cluster" />
        <Barrel x={210} y={250} rotate={42} finish="nickel" height={78} width={28} prefix="cluster" />
        <Barrel x={430} y={250} rotate={-36} finish="brass" height={84} width={30} prefix="cluster" />
      </svg>
      </div>
      <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-xs tracking-[0.08em] text-ink-soft uppercase">
        <span>Nickel, brass, black, gold, antique</span>
        <span>Illustration</span>
      </figcaption>
    </figure>
  )
}

export function FinishRowArt({ className }: { className?: string }) {
  const row: Finish[] = ["nickel", "brass", "black", "gold", "antique"]
  return (
    <figure className={className}>
      <svg
        viewBox="0 0 920 280"
        role="img"
        aria-label="Illustration of five metal aglets, one in each finish."
        className="h-auto w-full border border-line bg-[#e7e1d6]"
      >
        <GradientDefs prefix="row" />
        <rect width="920" height="280" fill="#e7e1d6" />
        {row.map((finish, index) => (
          <Barrel
            key={finish}
            x={140 + index * 160}
            y={48}
            finish={finish}
            height={168}
            width={52}
            prefix="row"
          />
        ))}
      </svg>
      <figcaption className="mt-3 text-sm text-ink-soft">
        Nickel, brass, black, gold, antique. An illustration, not a size chart. Any size is made to your specification.
      </figcaption>
    </figure>
  )
}

export function CordStudy({ className }: { className?: string }) {
  return (
    <figure className={className}>
      <svg
        viewBox="0 0 480 640"
        role="img"
        aria-label="Illustration of a cord ending in a brass aglet."
        className="h-auto w-full border border-line bg-paper-raised"
      >
        <GradientDefs prefix="cord" />
        <rect width="480" height="640" fill="#f7f4ee" />
        <path
          d="M70 40 C 150 120, 90 200, 170 280 S 120 420, 210 520"
          fill="none"
          stroke="#d9d0c2"
          strokeWidth="28"
          strokeLinecap="round"
        />
        <path
          d="M70 40 C 150 120, 90 200, 170 280 S 120 420, 210 520"
          fill="none"
          stroke="#c4b7a4"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray="2 14"
        />
        <g transform="translate(210 520) rotate(32)">
          <rect x="-22" y="0" width="44" height="92" rx="22" fill="url(#cord-brass)" stroke="rgba(0,0,0,0.28)" />
          <rect x="-4" y="12" width="6" height="36" rx="3" fill="rgba(255,255,255,0.4)" />
          <ellipse cx="0" cy="74" rx="10" ry="5" fill="rgba(0,0,0,0.25)" />
        </g>
      </svg>
      <figcaption className="mt-3 text-sm leading-relaxed text-ink-soft">
        A cord and a brass tip. Illustration only. The size is made to the cord you send.
      </figcaption>
    </figure>
  )
}

export function BarrelStudy({ className }: { className?: string }) {
  return (
    <figure className={className}>
      <svg
        viewBox="0 0 480 420"
        role="img"
        aria-label="Illustration of a single metal aglet barrel and its opening."
        className="h-auto w-full bg-ink"
      >
        <GradientDefs prefix="study" />
        <rect width="480" height="420" fill="#16181b" />
        <Barrel x={240} y={70} finish="nickel" height={280} width={92} prefix="study" />
      </svg>
      <figcaption className="mt-3 text-sm leading-relaxed text-ink-soft">
        The barrel and the mouth. Any size, made so the cord you specify will enter.
      </figcaption>
    </figure>
  )
}
