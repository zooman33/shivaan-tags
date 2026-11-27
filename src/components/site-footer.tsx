import Link from "next/link"
import { Logo } from "@/components/logo"
import { nav, site, whatsappHref } from "@/config/site"

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="scale-rule" aria-hidden="true" />
      <div className="mx-auto grid max-w-[1120px] gap-12 px-5 py-14 md:px-8 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-soft">
            Family-owned manufacturer of metal aglets in Mumbai. Shoelaces,
            hoodie drawcords, drawstrings, and cords. Request a quote for the
            specification you need.
          </p>
        </div>
        <div>
          <h2 className="text-xs font-medium tracking-[0.16em] text-brass-deep uppercase">
            Visit and write
          </h2>
          <address className="mt-4 space-y-3 text-sm leading-relaxed not-italic">
            <p>
              {site.address.line1}
              <br />
              {site.address.line2}
              <br />
              {site.address.line3}
            </p>
            <p>
              {site.contactName}
              <br />
              {site.contactRole}
            </p>
            <p>
              <a className="hover:text-brass-deep" href={`tel:${site.phoneTel}`}>
                {site.phoneDisplay}
              </a>
              <br />
              <a
                className="hover:text-brass-deep"
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
              <br />
              <a className="break-all hover:text-brass-deep" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </p>
          </address>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-xs font-medium tracking-[0.16em] text-brass-deep uppercase">
            Pages
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link className="hover:text-brass-deep" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link className="hover:text-brass-deep" href="/contact">
                Request a quote
              </Link>
            </li>
            <li>
              <Link className="hover:text-brass-deep" href="/contact?intent=samples">
                Request samples
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-2 px-5 py-5 text-xs leading-relaxed text-ink-soft md:px-8 sm:flex-row sm:justify-between">
          <p>© {site.name}</p>
          <p>Bracketed figures are placeholders and are confirmed on the quote.</p>
        </div>
      </div>
    </footer>
  )
}
