import { PageHero } from "@/components/page-hero"
import { QuoteBand } from "@/components/quote-band"
import { industries } from "@/config/site"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Industries",
  description:
    "Shivaan Tags quotes metal aglets for shoelace makers, footwear and sportswear brands, apparel and drawcord makers, bag makers, and garment trims distributors in India.",
  path: "/industries",
})

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Who the enquiry is for."
        lede="Shivaan Tags already supplies an existing client. The name is not published. These are the trades we are ready to quote: any size, to your exact specification."
        path="/industries"
        crumb="Industries"
      />
      <div className="mx-auto max-w-[1120px] px-5 py-16 md:px-8 md:py-24">
        <div className="divide-y divide-line border-y border-line">
          {industries.map((industry, index) => (
            <article
              id={industry.id}
              key={industry.id}
              className="grid gap-4 py-10 md:grid-cols-[8rem_minmax(0,0.7fr)_minmax(0,1fr)] md:gap-8"
            >
              <p className="font-display text-2xl text-brass-deep">0{index + 1}</p>
              <h2 className="font-display text-3xl leading-tight tracking-[-0.03em]">
                {industry.title}
              </h2>
              <p className="text-base leading-relaxed text-ink-soft md:pt-1">{industry.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-sm leading-relaxed text-ink-soft">
          If your trade is not named and you still buy metal tips for a cord,
          write anyway and say what the cord is. The quote is written to that
          specification.
        </p>
      </div>
      <QuoteBand />
    </>
  )
}
