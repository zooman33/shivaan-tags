import { RichText } from "@/components/rich-text"

export function FaqList({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="group py-5 md:py-6">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-display text-xl leading-snug tracking-[-0.02em] text-ink marker:content-none [&::-webkit-details-marker]:hidden">
            <span>{item.q}</span>
            <span aria-hidden="true" className="mt-1 font-sans text-lg text-brass-deep transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">
            <RichText text={item.a} />
          </p>
        </details>
      ))}
    </div>
  )
}
