import { PageHero } from "@/components/page-hero"
import { QuoteBand } from "@/components/quote-band"
import { CordStudy } from "@/components/illustrations"
import { site } from "@/config/site"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "About",
  description:
    "Shivaan Tags is a family-owned metal aglet maker in Borivali East, Mumbai. Any size to your spec, very competitive prices, free samples couriered to you, and a quote within 24 hours.",
  path: "/about",
})

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Family-owned. An existing client. Open for the next."
        lede="Shivaan Tags makes metal aglets in Mumbai, any size, to your exact specification. Rahul Chandravanshi, co-owner, reads the trade enquiries and quotes within 24 hours."
        path="/about"
        crumb="About"
      />
      <div className="mx-auto grid max-w-[1120px] gap-14 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <CordStudy />
        <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
          <p className="text-ink">
            An aglet is a small part, and it is the part a buyer touches. It is
            the metal tip that stops a shoelace, a hoodie drawcord, a drawstring,
            or a bag cord from opening at the end, and that lets the cord pass
            an eyelet or a channel.
          </p>
          <p>
            {site.name} makes that tip. The works are at {site.address.full}.{" "}
            {site.contactName}, {site.contactRole.toLowerCase()}, reads the
            enquiries that come by email and WhatsApp.
          </p>
          <p>
            The works already supply an existing client. That name is not
            published. Further accounts are offered the same way: any size, made
            to the exact specification, at very competitive prices.
          </p>
          <p>
            Shoelace makers, footwear and sportswear brands, apparel and
            drawcord makers, bag makers, and garment trims distributors can
            ask for a quotation. You receive it within 24 hours. Free samples
            are couriered to you. Quantity is discussed on the order.
          </p>
          <dl className="grid gap-4 border-y border-line py-6 text-base sm:grid-cols-2">
            <div>
              <dt className="text-xs tracking-[0.16em] text-brass-deep uppercase">Co-owner</dt>
              <dd className="mt-1 text-ink">{site.contactName}</dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.16em] text-brass-deep uppercase">Enquiries</dt>
              <dd className="mt-1">
                <a className="break-all text-ink underline-offset-4 hover:underline" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.16em] text-brass-deep uppercase">Phone and WhatsApp</dt>
              <dd className="mt-1">
                <a className="text-ink underline-offset-4 hover:underline" href={`tel:${site.phoneTel}`}>
                  {site.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.16em] text-brass-deep uppercase">Works</dt>
              <dd className="mt-1 text-ink">
                {site.address.line1}
                <br />
                {site.address.line2}
                <br />
                {site.address.line3}
              </dd>
            </div>
          </dl>
        </div>
      </div>
      <QuoteBand title="Write to the works." lede="A specification is enough to start. Samples, if you want them, are part of the same enquiry." />
    </>
  )
}
