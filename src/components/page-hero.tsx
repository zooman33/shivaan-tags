import Link from "next/link"
import { site } from "@/config/site"

export function PageHero({
  eyebrow,
  title,
  lede,
  path,
  crumb,
}: {
  eyebrow: string
  title: string
  lede: string
  path: string
  crumb: string
}) {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${site.url}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: crumb,
        item: `${site.url}${path}`,
      },
    ],
  }

  return (
    <header className="border-b border-line">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <div className="mx-auto max-w-[1120px] px-5 py-14 md:px-8 md:py-20">
        <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">
              {crumb}
            </li>
          </ol>
        </nav>
        <p className="mt-8 text-xs font-medium tracking-[0.18em] text-brass-deep uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.5rem,5vw,4.4rem)] leading-[0.98] tracking-[-0.03em] text-ink">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">{lede}</p>
      </div>
    </header>
  )
}
