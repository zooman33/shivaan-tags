import { FaqList } from "@/components/faq-list"
import { PageHero } from "@/components/page-hero"
import { QuoteBand } from "@/components/quote-band"
import { faqs } from "@/config/site"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Questions from buyers",
  description:
    "Very competitive prices with no published figures, free samples couriered to you, a quote within 24 hours, and any size made to your specification.",
  path: "/faq",
})

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="What a buyer usually asks."
        lede="Prices are very competitive, and no figure is published. Samples are free and couriered to you. A quote is sent within 24 hours. Where a production term is still unset, it is shown in brackets."
        path="/faq"
        crumb="FAQ"
      />
      <div className="mx-auto max-w-[760px] px-5 py-16 md:px-8 md:py-24">
        <FaqList items={faqs} />
      </div>
      <QuoteBand />
    </>
  )
}
