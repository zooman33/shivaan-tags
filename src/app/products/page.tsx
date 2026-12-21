import { FinishSwatch } from "@/components/finish-swatch"
import { BarrelStudy, FinishRowArt } from "@/components/illustrations"
import { PageHero } from "@/components/page-hero"
import { QuoteBand } from "@/components/quote-band"
import { RichText } from "@/components/rich-text"
import { finishes, specRows } from "@/config/site"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Metal aglets",
  description:
    "Metal aglets from Shivaan Tags, any size, made to your exact specification. Very competitive prices, free samples couriered to you, and a quote within 24 hours.",
  path: "/products",
})

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Any size. The finish you name."
        lede="Nickel, brass, black, gold, antique, or another finish. Length, inner diameter, and wall are made to your exact specification. Prices are very competitive. Free samples are couriered to you. A quote arrives within 24 hours."
        path="/products"
        crumb="Products"
      />
      <div className="mx-auto max-w-[1120px] px-5 py-14 md:px-8 md:py-20">
        <FinishRowArt />

        <div className="mt-16 grid gap-12">
          {finishes.map((finish) => (
            <article
              id={finish.id}
              key={finish.id}
              className="grid gap-6 border-t border-line pt-8 md:grid-cols-[8rem_minmax(0,1fr)]"
            >
              <FinishSwatch id={finish.id} className="h-20 w-9" />
              <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_14rem] md:items-start">
                <div>
                  <h2 className="font-display text-3xl tracking-[-0.03em]">{finish.name}</h2>
                  <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">{finish.summary}</p>
                </div>
                {finish.id !== "custom" && (
                  <figure>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/showcase/finishes/${finish.id}.webp`}
                      alt={`Render of a ${finish.name.toLowerCase()} finish metal aglet`}
                      width={1000}
                      height={1000}
                      loading="lazy"
                      className="aspect-square w-full bg-ink object-cover"
                    />
                    <figcaption className="mt-2 text-xs text-ink-soft">Render for illustration.</figcaption>
                  </figure>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
          <div>
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] leading-[1.05] tracking-[-0.03em]">
              Specification sheet
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-ink-soft">
              Send these with the enquiry. Size is not chosen from a list. It is
              made to the specification you write. Material is still marked where
              it has not been stated.
            </p>
            <div className="mt-8 overflow-x-auto border border-line">
              <table className="w-full min-w-[32rem] text-left text-sm">
                <caption className="sr-only">
                  Aglet specification. Exact values are confirmed on the quote.
                </caption>
                <thead className="bg-ink text-paper">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-medium">
                      Item
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      What to specify
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {specRows.map((row) => (
                    <tr key={row.label} className="border-t border-line">
                      <th scope="row" className="w-40 px-4 py-3 align-top font-medium">
                        {row.label}
                      </th>
                      <td className="px-4 py-3 leading-relaxed text-ink-soft">
                        <RichText text={row.detail} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <BarrelStudy />
        </div>
      </div>
      <QuoteBand
        title="Send the finish and the cord."
        lede="Any size, made to your exact specification. Logo embossing starts from the artwork you send. Free samples are couriered to you."
      />
    </>
  )
}
