"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Logo } from "@/components/logo"
import { buttonVariants } from "@/components/ui/button"
import { nav, site, whatsappHref } from "@/config/site"
import { cn } from "@/lib/utils"

function NavItems({ onNavigate, className }: { onNavigate?: () => void; className?: string }) {
  const pathname = usePathname()
  return (
    <>
      {nav.map((item) => {
        const active = pathname === item.href
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            onClick={onNavigate}
            className={cn(
              "text-sm text-ink-soft hover:text-ink",
              active && "text-ink",
              className,
            )}
          >
            {item.label}
          </Link>
        )
      })}
    </>
  )
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    const main = document.getElementById("content")
    const footer = document.querySelector("footer")
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    main?.setAttribute("inert", "")
    footer?.setAttribute("inert", "")
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
      main?.removeAttribute("inert")
      footer?.removeAttribute("inert")
    }
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-md">
      <div className="hidden border-b border-white/10 bg-ink text-paper sm:block">
        <div className="mx-auto flex h-9 max-w-[1120px] items-center justify-between px-5 text-xs tracking-[0.08em] md:px-8">
          <p>Metal aglets for trade buyers in India</p>
          <a className="hover:text-brass-bright" href={`tel:${site.phoneTel}`}>
            {site.phoneDisplay}
          </a>
        </div>
      </div>
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-4 px-5 md:h-[4.5rem] md:px-8">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          <NavItems className="inline-flex min-h-11 items-center" />
        </nav>
        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-sm text-ink-soft hover:text-ink"
          >
            WhatsApp
          </a>
          <Link
            href="/contact"
            className={cn(buttonVariants({ size: "lg" }), "h-11 rounded-sm px-4")}
          >
            Request a quote
          </Link>
        </div>
        <button
          type="button"
          className="inline-flex h-11 items-center gap-2 px-1 text-sm lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true">{open ? "Close" : "Menu"}</span>
        </button>
      </div>
      {open ? (
        <div
          id="mobile-nav"
          className="fixed inset-0 z-50 overflow-y-auto bg-paper lg:hidden"
        >
          <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between px-5">
            <Logo />
            <button
              type="button"
              className="inline-flex h-11 items-center px-1 text-sm"
              onClick={() => setOpen(false)}
            >
              Close
            </button>
          </div>
          <nav className="mx-auto flex max-w-[1120px] flex-col px-5 pb-10" aria-label="Mobile">
            <NavItems
              onNavigate={() => setOpen(false)}
              className="block border-b border-line py-3 font-display text-3xl tracking-[-0.03em] text-ink"
            />
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="block border-b border-line py-3 font-display text-3xl tracking-[-0.03em]"
            >
              Request a quote
            </Link>
            <div className="flex flex-col gap-3 py-6 text-sm">
              <a className="inline-flex min-h-11 items-center" href={`tel:${site.phoneTel}`}>
                {site.phoneDisplay}
              </a>
              <a
                className="inline-flex min-h-11 items-center"
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp {site.phoneDisplay}
              </a>
              <a className="inline-flex min-h-11 items-center break-all" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
