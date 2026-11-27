# Shivaan Tags

Marketing site for Shivaan Tags, a family-owned manufacturer of metal aglets in Mumbai. Built with Next.js, TypeScript, and Tailwind. It is static-friendly and deploys to Vercel with no extra platform configuration.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint
npm run build
npm start
```

## Confirmed details

These are already filled in `src/config/site.ts` and used in the logo, titles, contact block, footer, and JSON-LD.

| Item | Value |
| --- | --- |
| Company | Shivaan Tags |
| Co-owner | Rahul Chandravanshi |
| Email | rahulchandravanshi899@gmail.com |
| Phone and WhatsApp | +91 90829 38014 (`https://wa.me/919082938014`) |
| Works | Room number 2, Gopal Society, Daulat Nagar, Borivali East, Mumbai, Maharashtra, India |
| Size | Any size, made to the buyer’s exact specification |
| Prices | Very competitive. No figures and no ranges are published |
| Samples | Free, and couriered to the buyer |
| Quote | Within 24 hours |
| Client | An existing client is already supplied. Do not add the name |

Shivaan Tags is not GST registered. Do not add GST, a GST number, or any certification to the site.

Quantity is discussed on the order and is not published as a fixed figure.

## Placeholders still to fill

All of them live in `placeholders` inside `src/config/site.ts`, except the public site URL, which is an environment variable.

| Key | Current text | Replace with |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | unset, so canonicals and the sitemap use `https://example.com` | The live domain, including `https://` |
| `leadTime` | `[LEAD_TIME]` | How long production takes after the quote is accepted |
| `paymentTerms` | `[PAYMENT_TERMS]` | How you get paid |
| `shippingNote` | `[SHIPPING_NOTE]` | How production lots are dispatched across India. Samples are already described as free and couriered |
| `materials` | `[MATERIALS]` | Metal and plating you are willing to state |

Bracketed tokens are underlined on the site so they are obvious. Do not invent a client name, years, headcount, tolerances, GST, or certifications. Delete a sentence instead.

The postal PIN code is omitted because it was not provided.

JSON-LD includes the name, email, phone, and street address. The site URL is added only after `NEXT_PUBLIC_SITE_URL` is a real domain, so the business is not published against `example.com`. There is no product photograph in the markup.

## Enquiry form

The form does not store messages in this project.

1. If `NEXT_PUBLIC_FORM_ENDPOINT` is set, the browser `POST`s JSON:

```json
{
  "subject": "Quote enquiry — Shivaan Tags",
  "name": "",
  "company": "",
  "email": "",
  "phone": "",
  "city": "",
  "buyerType": "",
  "interest": "",
  "quantity": "",
  "message": "",
  "samples": "yes"
}
```

Formspree accepts this. The endpoint must allow the site origin. A non-2xx response falls back to the message below.

2. If the endpoint is unset, submit opens a `mailto:` to `rahulchandravanshi899@gmail.com` and shows the same text so it can be copied.

3. **WhatsApp this enquiry** opens `https://wa.me/919082938014` with the enquiry prefilled. The header and footer WhatsApp links use a short greeting.

Copy `.env.example` to `.env.local` for local overrides. Restart the dev server after changing `NEXT_PUBLIC_` variables. They are read at build time.

## Deploy on Vercel

1. Import the Git repository. Framework preset: Next.js. No install or build command overrides.
2. Set `NEXT_PUBLIC_SITE_URL` to the production domain before the first public deploy.
3. Optionally set `NEXT_PUBLIC_FORM_ENDPOINT`.
4. Deploy. Changing either variable requires a new deployment.

No database, no server secret, and no `vercel.json` are required. `npm run build` is the production build.

## Pages

- `/` Home
- `/about`
- `/products`
- `/industries`
- `/process`
- `/faq`
- `/contact`
- `/sitemap.xml`
- `/robots.txt`

The wordmark, favicon, technical plate, cord study, and finish studies are original SVG and CSS. There are no product photographs.
