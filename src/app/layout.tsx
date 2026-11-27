import type { Metadata, Viewport } from "next"
import { Fraunces, Outfit } from "next/font/google"
import { JsonLd } from "@/components/json-ld"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { site } from "@/config/site"
import "./globals.css"

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  style: ["normal", "italic"],
})

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
  weight: ["400", "500", "600"],
})

export const viewport: Viewport = {
  themeColor: "#16181b",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Shivaan Tags — Metal aglets made in Mumbai",
    template: "%s · Shivaan Tags",
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: "Shivaan Tags — Metal aglets made in Mumbai",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Shivaan Tags — Metal aglets made in Mumbai",
    description: site.description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true, email: true, address: false },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${outfit.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-paper focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <JsonLd />
      </body>
    </html>
  )
}
