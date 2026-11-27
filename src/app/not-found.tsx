import Link from "next/link"

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1120px] px-5 py-24 md:px-8">
      <p className="text-xs font-medium tracking-[0.18em] text-brass-deep uppercase">404</p>
      <h1 className="mt-4 font-display text-5xl tracking-[-0.03em]">This page is not on the site.</h1>
      <p className="mt-4 max-w-lg text-ink-soft">
        The link may be old. The enquiry form is still here.
      </p>
      <div className="mt-8 flex gap-6 text-sm">
        <Link href="/" className="underline-offset-4 hover:underline">
          Home
        </Link>
        <Link href="/contact" className="underline-offset-4 hover:underline">
          Request a quote
        </Link>
      </div>
    </div>
  )
}
