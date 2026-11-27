import { cn } from "@/lib/utils"

const tones = {
  nickel: "aglet-nickel",
  brass: "aglet-brass",
  black: "aglet-black",
  gold: "aglet-gold",
  antique: "aglet-antique",
  custom: "aglet-custom",
} as const

export function FinishSwatch({
  id,
  className,
}: {
  id: string
  className?: string
}) {
  const tone = tones[id as keyof typeof tones] ?? "aglet-custom"
  return <span aria-hidden="true" className={cn("aglet", tone, className)} />
}
