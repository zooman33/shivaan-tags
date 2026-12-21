import Link from "next/link"
import { AgletPlate } from "@/components/aglet-plate"
import { FaqList } from "@/components/faq-list"
import { FinishSwatch } from "@/components/finish-swatch"
import { ProductShowcase } from "@/components/product-showcase"
import { AgletCluster } from "@/components/illustrations"
import { QuoteBand } from "@/components/quote-band"
import { buttonVariants } from "@/components/ui/button"
import {
  faqs,
  finishes,
  industries,
  orderSteps,
  promises,
  reasons,
  site,
  whatsappHref,
} from "@/config/site"
import { cn } from "@/lib/utils"

export default function HomePage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-[1120px] items-end gap-12 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:gap-16 lg:py-24">
          <div className="rise">
            <p className="text-xs font-medium tracking-[0.18em] text-brass-deep uppercase">
              Family-owned · Borivali East, Mumbai
            </p>
            <h1 className="mt-5 font-display text-[clamp(2.8rem,6.4vw,5.15rem)] leading-[0.94] tracking-[-0.035em] text-ink">
              Any size,
              <span className="mt-1 block font-normal italic text-brass-deep">
                made to your exact spec.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              {site.name} makes metal aglets for shoelaces, hoodie drawcords,
              drawstrings, and cords. Prices are very competitive. Free samples
              are couriered to you. You receive a quote within 24 hours. An
              existing client is already supplied. The name is not published.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-sm px-5")}
              >
                Request a quote
              </Link>
              <Link
                href="/contact?intent=samples"
                className="inline-flex h-12 items-center justify-center rounded-sm border border-ink px-5 text-sm hover:bg-ink hover:text-paper"
              >
                Request samples
              </Link>
            </div>
            <div className="mt-6 flex flex-col text-sm sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4">
              <a className="inline-flex min-h-11 items-center text-ink underline-offset-4 hover:underline" href={`tel:${site.phoneTel}`}>
                {site.phoneDisplay}
              </a>
              <a
                className="inline-flex min-h-11 items-center text-ink underline-offset-4 hover:underline"
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
              <a className="inline-flex min-h-11 items-center break-all text-ink underline-offset-4 hover:underline sm:break-normal" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </div>
          </div>
          <AgletCluster className="rise" />
        </div>
        <div className="mx-auto grid max-w-[1120px] gap-8 px-5 py-8 md:grid-cols-2 md:px-8 lg:grid-cols-4">
          {promises.map((item) => (
            <div key={item.title}>
              <h2 className="font-display text-2xl tracking-[-0.02em]">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.text}</p>
            </div>
          ))}
        </div>
        <div className="scale-rule" aria-hidden="true" />
      </section>

      <ProductShowcase />

      <section aria-label="Finishes" className="border-b border-line">
        <div className="mx-auto max-w-[1120px] px-5 md:px-8">
          <ul className="grid grid-cols-2 gap-px bg-line md:grid-cols-3 lg:grid-cols-6">
          {finishes.map((finish) => (
            <li key={finish.id} className="bg-paper">
              <Link
                href={`/products#${finish.id}`}
                className="flex h-full min-h-28 flex-col justify-between gap-6 px-4 py-5 hover:bg-paper-raised"
              >
                <FinishSwatch id={finish.id} />
                <span className="text-sm">{finish.name}</span>
              </Link>
            </li>
          ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1120px] gap-12 px-5 py-20 md:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:py-28">
        <AgletPlate />
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-brass-deep uppercase">
            01 — The works
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.3rem)] leading-[1.02] tracking-[-0.03em]">
            A family works in Borivali East.
          </h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink-soft">
            <p>
              {site.name} is a family-owned manufacturer of metal aglets.
              {` ${site.contactName}, ${site.contactRole.toLowerCase()}, `}
              is the person who reads trade enquiries.
            </p>
            <p>
              The works already supply an existing client. The name is not
              published. Further accounts are offered the same way: any size,
              made to the exact specification, at very competitive prices, with
              a quote within 24 hours.
            </p>
          </div>
          <Link href="/about" className="mt-6 inline-flex min-h-11 items-center text-sm underline-offset-4 hover:underline">
            About {site.name}
          </Link>
        </div>
      </section>

      <section className="border-y border-line bg-paper-raised">
        <div className="mx-auto max-w-[1120px] px-5 py-20 md:px-8 md:py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.18em] text-brass-deep uppercase">
                02 — Products
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.3rem)] leading-[1.02] tracking-[-0.03em]">
                Finishes a buyer can name.
              </h2>
            </div>
            <Link href="/products" className="inline-flex min-h-11 items-center text-sm underline-offset-4 hover:underline">
              Product details
            </Link>
          </div>
          <ul className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {finishes.map((finish) => (
              <li key={finish.id} className="bg-paper-raised">
                <Link href={`/products#${finish.id}`} className="block h-full p-6 hover:bg-paper">
                  <FinishSwatch id={finish.id} />
                  <h3 className="mt-6 font-display text-2xl tracking-[-0.02em]">{finish.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{finish.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-[1120px] px-5 py-20 md:px-8 md:py-24">
        <p className="text-xs font-medium tracking-[0.18em] text-brass-deep uppercase">
          03 — Industries
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-[clamp(2rem,4vw,3.3rem)] leading-[1.02] tracking-[-0.03em]">
          Trades we are ready to quote.
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
          An existing client is already supplied. These are the accounts the works can take
          an enquiry from.
        </p>
        <ol className="mt-12 divide-y divide-line border-y border-line">
          {industries.map((industry, index) => (
            <li key={industry.id}>
              <Link
                href={`/industries#${industry.id}`}
                className="grid gap-3 py-6 md:grid-cols-[6rem_minmax(0,0.7fr)_minmax(0,1fr)] md:items-baseline md:gap-8"
              >
                <span className="font-display text-brass-deep">0{index + 1}</span>
                <span className="font-display text-2xl tracking-[-0.02em]">{industry.title}</span>
                <span className="text-sm leading-relaxed text-ink-soft">{industry.text}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-line">
        <div className="mx-auto grid max-w-[1120px] gap-12 px-5 py-20 md:px-8 md:py-24 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-brass-deep uppercase">
              04 — Why {site.name}
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.3rem)] leading-[1.02] tracking-[-0.03em]">
              What a buyer can hold us to.
            </h2>
          </div>
          <ol className="divide-y divide-line border-y border-line">
            {reasons.map((reason, index) => (
              <li key={reason.title} className="grid gap-2 py-6 sm:grid-cols-[4rem_minmax(0,1fr)]">
                <span className="font-display text-brass-deep">0{index + 1}</span>
                <div>
                  <h3 className="font-display text-2xl tracking-[-0.02em]">{reason.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{reason.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-[1120px] px-5 py-20 md:px-8 md:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.18em] text-brass-deep uppercase">
              05 — Process
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.3rem)] leading-[1.02] tracking-[-0.03em]">
              How an order moves.
            </h2>
          </div>
          <Link href="/process" className="inline-flex min-h-11 items-center text-sm underline-offset-4 hover:underline">
            The full sequence
          </Link>
        </div>
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {orderSteps.map((step, index) => (
            <li key={step.title} className="border-t border-line pt-4">
              <p className="font-display text-brass-deep">0{index + 1}</p>
              <h3 className="mt-3 font-display text-2xl tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-line bg-paper-raised">
        <div className="mx-auto max-w-[1120px] px-5 py-20 md:px-8 md:py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.18em] text-brass-deep uppercase">
                06 — Questions
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.3rem)] leading-[1.02] tracking-[-0.03em]">
                Before you send the specification.
              </h2>
            </div>
            <Link href="/faq" className="inline-flex min-h-11 items-center text-sm underline-offset-4 hover:underline">
              All questions
            </Link>
          </div>
          <div className="mt-10">
            <FaqList items={faqs.slice(0, 4)} />
          </div>
        </div>
      </section>

      <QuoteBand />
    </>
  )
}
