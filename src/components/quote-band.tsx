import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { site, whatsappHref } from "@/config/site"
import { cn } from "@/lib/utils"

export function QuoteBand({
  title = "Tell us the size. The quote comes within 24 hours.",
  lede = "Any size, made to your exact specification. Prices are very competitive and are not listed. Free samples are couriered to you.",
}: {
  title?: string
  lede?: string
}) {
  return (
    <aside className="bg-ink text-paper">
      <div className="mx-auto grid max-w-[1120px] gap-10 px-5 py-16 md:px-8 md:py-20 lg:grid-cols-[1.4fr_0.8fr] lg:items-end">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-brass-bright uppercase">
            Enquiry
          </p>
          <h2 className="mt-4 max-w-xl font-display text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.02] tracking-[-0.03em]">
            {title}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-paper/80">{lede}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 rounded-sm bg-paper px-5 text-ink hover:bg-paper",
              )}
            >
              Request a quote
            </Link>
            <Link
              href="/contact?intent=samples"
              className="inline-flex h-12 items-center justify-center rounded-sm border border-paper/30 px-5 text-sm hover:border-brass-bright"
            >
              Request samples
            </Link>
          </div>
        </div>
        <address className="space-y-2 text-sm leading-relaxed not-italic text-paper/80">
          <p className="text-paper">{site.contactName}</p>
          <p>{site.contactRole}</p>
          <p>
            <a className="text-paper underline-offset-4 hover:underline" href={`tel:${site.phoneTel}`}>
              {site.phoneDisplay}
            </a>
          </p>
          <p>
            <a
              className="text-paper underline-offset-4 hover:underline"
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </p>
          <p>
            <a className="break-all text-paper underline-offset-4 hover:underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
          <p className="pt-3">{site.address.full}</p>
        </address>
      </div>
    </aside>
  )
}
