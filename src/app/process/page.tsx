import { BarrelStudy } from "@/components/illustrations"
import { PageHero } from "@/components/page-hero"
import { QuoteBand } from "@/components/quote-band"
import { RichText } from "@/components/rich-text"
import { formingSteps, orderSteps, site } from "@/config/site"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "How an order moves",
  description:
    "How a Shivaan Tags order moves from enquiry to a quote within 24 hours, free samples couriered to you, and dispatch across India. Any size is made to your specification.",
  path: "/process",
})

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Process"
        title="From your specification to a lot you can schedule."
        lede="You receive a quote within 24 hours. Free samples are couriered to you. Any size is made to the specification you confirm. Production time after that is on the quote."
        path="/process"
        crumb="Process"
      />
      <div className="mx-auto grid max-w-[1120px] gap-16 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
        <div>
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] leading-[1.05] tracking-[-0.03em]">
            The commercial sequence
          </h2>
          <ol className="mt-8 space-y-8">
            {orderSteps.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-4 border-t border-line pt-6">
                <span className="font-display text-xl text-brass-deep">0{index + 1}</span>
                <div>
                  <h3 className="font-display text-2xl tracking-[-0.02em]">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <dl className="mt-10 grid gap-4 border border-line p-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs tracking-[0.14em] text-brass-deep uppercase">Quote</dt>
              <dd className="mt-2 leading-relaxed text-ink-soft">Within 24 hours.</dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.14em] text-brass-deep uppercase">Production</dt>
              <dd className="mt-2 leading-relaxed text-ink-soft">
                <RichText text={site.placeholders.leadTime} />
              </dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.14em] text-brass-deep uppercase">Samples</dt>
              <dd className="mt-2 leading-relaxed text-ink-soft">Free, and couriered to you.</dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.14em] text-brass-deep uppercase">Shipping</dt>
              <dd className="mt-2 leading-relaxed text-ink-soft">
                <RichText text={site.placeholders.shippingNote} />
              </dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.14em] text-brass-deep uppercase">Payment</dt>
              <dd className="mt-2 leading-relaxed text-ink-soft">
                <RichText text={site.placeholders.paymentTerms} />
              </dd>
            </div>
          </dl>
        </div>
        <BarrelStudy className="lg:sticky lg:top-28 lg:self-start" />
      </div>
      <section className="border-t border-line bg-paper-raised">
        <div className="mx-auto max-w-[1120px] px-5 py-16 md:px-8 md:py-24">
          <h2 className="max-w-2xl font-display text-[clamp(2rem,4vw,3rem)] leading-[1.05] tracking-[-0.03em]">
            How a metal aglet is ordinarily formed
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
            This is the ordinary sequence for the part. It is not a claim about
            a named machine or a grade of metal.{" "}
            <RichText text={`Material on the quote: ${site.placeholders.materials}.`} />
          </p>
          <ol className="mt-10 grid gap-6 md:grid-cols-2">
            {formingSteps.map((step, index) => (
              <li key={step} className="border-t border-line pt-4">
                <p className="font-display text-brass-deep">0{index + 1}</p>
                <p className="mt-3 text-lg leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <QuoteBand />
    </>
  )
}
