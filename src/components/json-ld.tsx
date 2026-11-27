import { site } from "@/config/site"

export function JsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["Manufacturer", "LocalBusiness"],
    name: site.name,
    description: site.description,
    email: site.email,
    telephone: site.phoneTel,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.streetAddress,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.countryCode,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      name: site.contactName,
      email: site.email,
      telephone: site.phoneTel,
    },
  }

  if (!site.urlIsPlaceholder) {
    data["@id"] = `${site.url}/#organization`
    data.url = site.url
    ;(data.contactPoint as Record<string, unknown>).url = `${site.url}/contact`
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
