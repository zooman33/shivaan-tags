import { Suspense } from "react"
import { PageHero } from "@/components/page-hero"
import { QuoteForm } from "@/components/quote-form"
import { site, whatsappHref } from "@/config/site"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Request a quote",
  description:
    "Request a quote or free samples from Shivaan Tags. A quote within 24 hours. Rahul Chandravanshi, co-owner, at rahulchandravanshi899@gmail.com and +91 90829 38014.",
  path: "/contact",
})

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Request a quote, or ask for free samples."
        lede="Any size, made to your exact specification. The form is emailed to Rahul Chandravanshi, and you can send the same note on WhatsApp. You receive a quote within 24 hours. Prices are very competitive and are not listed."
        path="/contact"
        crumb="Contact"
      />
      <div className="mx-auto grid max-w-[1120px] gap-12 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)]">
        <aside className="h-fit border border-line p-6 lg:sticky lg:top-28">
          <p className="text-xs font-medium tracking-[0.16em] text-brass-deep uppercase">
            Shivaan Tags
          </p>
          <address className="mt-4 space-y-4 text-sm leading-relaxed not-italic">
            <p>
              {site.address.line1}
              <br />
              {site.address.line2}
              <br />
              {site.address.line3}
            </p>
            <p>
              <span className="block text-ink">{site.contactName}</span>
              {site.contactRole}
            </p>
            <p>
              <a className="text-ink underline-offset-4 hover:underline" href={`tel:${site.phoneTel}`}>
                {site.phoneDisplay}
              </a>
              <br />
              <a
                className="text-ink underline-offset-4 hover:underline"
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp {site.phoneDisplay}
              </a>
              <br />
              <a className="break-all text-ink underline-offset-4 hover:underline" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </p>
            <p>
              <a
                className="underline-offset-4 hover:underline"
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open the address in maps
              </a>
            </p>
          </address>
        </aside>
        <Suspense fallback={<p className="text-sm text-ink-soft">Loading the enquiry form.</p>}>
          <QuoteForm />
        </Suspense>
      </div>
    </>
  )
}
