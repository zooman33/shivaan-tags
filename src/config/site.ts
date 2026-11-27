/**
 * Shivaan Tags — site configuration.
 *
 * Confirmed facts live here as real values. Anything still unknown is a
 * bracketed placeholder. Edit the placeholder strings in `placeholders`
 * and they update everywhere they are shown.
 *
 * Do not publish price figures or ranges. Do not mention GST or certifications.
 * Shivaan Tags is not GST registered.
 */

const DEFAULT_SITE_URL = "https://shivaan-tags.netlify.app"

const configuredUrl = (process.env.NEXT_PUBLIC_SITE_URL || "").trim()

function resolveSiteUrl(value: string) {
  const candidate = value || DEFAULT_SITE_URL
  try {
    return new URL(candidate).href.replace(/\/$/, "")
  } catch {
    return DEFAULT_SITE_URL
  }
}

export const site = {
  name: "Shivaan Tags",
  description:
    "Shivaan Tags makes metal aglets in Mumbai to your exact size. Very competitive prices, free samples couriered to you, and a quote within 24 hours.",
  url: resolveSiteUrl(configuredUrl),
  urlIsPlaceholder: false,
  email: "rahulchandravanshi899@gmail.com",
  contactName: "Rahul Chandravanshi",
  contactRole: "Co-owner",
  phoneDisplay: "+91 90829 38014",
  phoneTel: "+919082938014",
  whatsappNumber: "919082938014",
  address: {
    line1: "Room number 2, Gopal Society",
    line2: "Daulat Nagar, Borivali East",
    line3: "Mumbai, Maharashtra, India",
    full: "Room number 2, Gopal Society, Daulat Nagar, Borivali East, Mumbai, Maharashtra, India",
    streetAddress: "Room number 2, Gopal Society, Daulat Nagar, Borivali East",
    locality: "Mumbai",
    region: "Maharashtra",
    country: "India",
    countryCode: "IN",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Room%20number%202%20Gopal%20Society%20Daulat%20Nagar%20Borivali%20East%20Mumbai%20Maharashtra%20India",
  formEndpoint: (process.env.NEXT_PUBLIC_FORM_ENDPOINT || "").trim(),
  placeholders: {
    leadTime: "[LEAD_TIME]",
    paymentTerms: "[PAYMENT_TERMS]",
    shippingNote: "[SHIPPING_NOTE]",
    materials: "[MATERIALS]",
    siteUrl: "https://shivaan-tags.netlify.app",
  },
} as const

export const whatsappGreeting =
  "Hello Shivaan Tags, I would like a quotation for metal aglets."

export function whatsappHref(message: string = whatsappGreeting) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const nav = [
  { href: "/products", label: "Products" },
  { href: "/industries", label: "Industries" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
] as const

export const finishes = [
  {
    id: "nickel",
    name: "Nickel",
    summary:
      "A bright silver tip. Often named for sports laces and apparel cords that should stay visually clean.",
  },
  {
    id: "brass",
    name: "Brass",
    summary:
      "A warm yellow metal. Often specified on casual footwear, bags, and cords that should not read as silver.",
  },
  {
    id: "black",
    name: "Black",
    summary:
      "A dark barrel for black cords and sportswear, where a bright metal tip would show against the cord.",
  },
  {
    id: "gold",
    name: "Gold",
    summary:
      "A gilt tone for cords that are meant to look dressed rather than purely utilitarian.",
  },
  {
    id: "antique",
    name: "Antique",
    summary:
      "A darkened brass or bronze tone, for a finish that should look aged rather than newly polished.",
  },
  {
    id: "custom",
    name: "Custom size and branding",
    summary:
      "Any size, made to your exact specification, with a plain barrel or a logo or wordmark embossed on it.",
  },
] as const

export const industries = [
  {
    id: "shoelace",
    title: "Shoelace makers",
    text: "Metal tips for flat and round laces. Name the finish and, if you have it, the diameter the lace needs. Fit is confirmed before production.",
  },
  {
    id: "footwear",
    title: "Footwear and sportswear brands",
    text: "Aglets for a lace program: nickel or black where the shoe is technical, brass or gold where the finish is part of the look.",
  },
  {
    id: "apparel",
    title: "Apparel, hoodie, and drawcord makers",
    text: "Tips for hood channels, waist cords, and drawstrings. The barrel can be plain, or embossed with a mark you send.",
  },
  {
    id: "bags",
    title: "Bag makers",
    text: "Short cords and pulls that need a metal end which stays on the cord in the hand and through a channel.",
  },
  {
    id: "trims",
    title: "Garment trims distributors",
    text: "A Mumbai source for metal aglets you can offer onward. Each requirement is quoted to the specification your customer sent.",
  },
] as const

export const promises = [
  {
    title: "Any size",
    text: "Made to your exact specification: the length, the inner diameter, and the wall the cord needs.",
  },
  {
    title: "Very competitive prices",
    text: "Prices are very competitive. No figure and no range is published. The quote names the price.",
  },
  {
    title: "Free samples",
    text: "Samples are free, and they are couriered to you.",
  },
  {
    title: "Quote within 24 hours",
    text: "Send the specification. You receive a quote within 24 hours.",
  },
] as const

export const reasons = [
  {
    title: "Any size, to your spec",
    text: "There is no fixed size list. The aglet is made to the length, inner diameter, and wall you send.",
  },
  {
    title: "Very competitive prices",
    text: "Prices are very competitive. They are not printed here, and they are not given as a range. You get a quote.",
  },
  {
    title: "Free samples, couriered",
    text: "Ask for samples on the enquiry. They are free, and they are couriered to you.",
  },
  {
    title: "A quote within 24 hours",
    text: "Rahul Chandravanshi replies with a quotation within 24 hours of a clear enquiry.",
  },
  {
    title: "An existing client, already supplied",
    text: "The works already supply an existing client. The name is not published. Further accounts are quoted the same way.",
  },
] as const

export const orderSteps = [
  {
    title: "Enquiry",
    text: "Send the finish, the exact size, and the quantity. Email and WhatsApp both reach Rahul Chandravanshi. You receive a quote within 24 hours.",
  },
  {
    title: "Confirmation",
    text: "Finish, length, inner diameter, wall, and branding are agreed before any production run. Any size is made to that specification.",
  },
  {
    title: "Samples",
    text: "Free samples are couriered to you. Ask for them on the enquiry.",
  },
  {
    title: "Production",
    text: "The order is made to the confirmed sample or the confirmed specification.",
  },
  {
    title: "Inspection",
    text: "The lot is checked against that agreement before it is packed.",
  },
  {
    title: "Dispatch",
    text: "Shipped across India from Mumbai. Timing and shipping terms are on the quote.",
  },
] as const

export const formingSteps = [
  "The metal is cut to the agreed length.",
  "It is formed into a barrel with a mouth that can take the cord.",
  "The finish you specified is applied.",
  "If the order includes a mark, it is embossed on the barrel.",
  "The lot is inspected against the approved reference.",
  "It is packed for dispatch.",
] as const

export const faqs = [
  {
    q: "How does pricing work?",
    a: "Prices are very competitive. No figure and no range is published. You receive a quote within 24 hours, written to the finish, the exact size, any branding, and the quantity you need.",
  },
  {
    q: "How should I state quantity?",
    a: "Put the quantity you need on the enquiry. It is discussed for that order, with the finish and the size. No order quantity is fixed on this website.",
  },
  {
    q: "How soon is the quote, and how long is production?",
    a: "A quote is sent within 24 hours. Production time after you accept it is confirmed on that quote. The production figure published here is [LEAD_TIME].",
  },
  {
    q: "Can I request samples?",
    a: "Yes. Samples are free, and they are couriered to you. Tick the sample box on the enquiry, or message on WhatsApp.",
  },
  {
    q: "Do you make a size we already use?",
    a: "Any size, made to your exact specification. Send the length, the inner diameter, and the wall the cord needs. There is no catalogue size to choose from.",
  },
  {
    q: "Can the aglet carry our logo?",
    a: "A logo or wordmark can be specified for embossing. Send the artwork with the enquiry. The size is still made to your specification.",
  },
  {
    q: "Do you ship across India?",
    a: "Yes. Free samples are couriered to you. Production orders are dispatched from Mumbai across India. Shipping detail for production lots: [SHIPPING_NOTE].",
  },
  {
    q: "What are the payment terms?",
    a: "Payment terms published here: [PAYMENT_TERMS]. They are confirmed in writing on the quote.",
  },
  {
    q: "What should I send with an enquiry?",
    a: "Your company, what the aglet is for, the finish, the exact size, the quantity you need, and whether you want free samples or a production quote. A sample cord helps. You receive a quote within 24 hours.",
  },
  {
    q: "Which metal should I assume?",
    a: "Do not assume a grade. Material and plating are confirmed on the quote: [MATERIALS]. Finishes you can name now are nickel, brass, black, gold, and antique.",
  },
  {
    q: "Who reads the enquiry?",
    a: "Rahul Chandravanshi, co-owner. Email rahulchandravanshi899@gmail.com. Phone and WhatsApp +91 90829 38014. The works are at Room number 2, Gopal Society, Daulat Nagar, Borivali East, Mumbai, Maharashtra, India.",
  },
] as const

export const buyerTypes = [
  "Shoelace manufacturer",
  "Footwear or sportswear brand",
  "Apparel, hoodie, or drawcord maker",
  "Bag maker",
  "Garment trims distributor",
  "Other trade buyer",
] as const

export const interestOptions = [
  "Nickel",
  "Brass",
  "Black",
  "Gold",
  "Antique",
  "More than one finish",
  "Custom size or logo embossing",
  "Not sure yet",
] as const

export const specRows = [
  {
    label: "Finish",
    detail: "Nickel, brass, black, gold, antique, or another finish you name.",
  },
  {
    label: "Size",
    detail: "Any size, made to your exact specification: length, inner diameter, and wall.",
  },
  {
    label: "Branding",
    detail: "Plain barrel, or a logo or wordmark embossed on the metal.",
  },
  {
    label: "Quantity",
    detail: "The quantity you need. It is discussed on the order.",
  },
  {
    label: "Pricing",
    detail: "Very competitive. No figure is published. Quote within 24 hours.",
  },
  {
    label: "Samples",
    detail: "Free, and couriered to you.",
  },
  { label: "Material", detail: "[MATERIALS]" },
] as const
