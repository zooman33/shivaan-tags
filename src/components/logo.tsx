import Link from "next/link"
import { cn } from "@/lib/utils"

export function AgletMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={cn("h-8 w-8", className)}
    >
      <rect x="11.25" y="3.5" width="9.5" height="23" rx="4.75" fill="currentColor" />
      <rect x="13.4" y="6.2" width="2.1" height="9" rx="1" fill="#f3f0e8" opacity="0.7" />
      <ellipse cx="16" cy="21.6" rx="2.05" ry="1.05" fill="#f3f0e8" opacity="0.28" />
    </svg>
  )
}

export function Logo({
  tone = "ink",
  className,
}: {
  tone?: "ink" | "paper"
  className?: string
}) {
  return (
    <Link
      href="/"
      className={cn(
        "flex min-h-11 items-center gap-2.5 rounded-sm",
        tone === "paper" ? "text-paper" : "text-ink",
        className,
      )}
    >
      <AgletMark />
      <span className="font-display text-[1.2rem] leading-none tracking-[-0.03em] sm:text-[1.45rem]">
        Shivaan Tags
      </span>
    </Link>
  )
}
