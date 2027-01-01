# AC Service Salem

Responsive, bilingual (English / Tamil) home appliance service and repair website built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Pages

- `/` — Home (Hero, asymmetric services showcase, interactive issue selector, trust section, animated process, optional verified Google reviews, supported brands, FAQ, CTA)
- `/services` — Detailed AC, refrigerator, and washing machine service catalog with appliance-specific WhatsApp and booking links plus interactive issue selector
- `/about` — Company story, mission, vision, service quality standards, coverage areas, and brands serviced
- `/contact` — Validated enquiry form opening a prefilled WhatsApp message, direct call/WhatsApp details, hours, and service locations

## Scope

Strictly AC, refrigerator, and washing machine service, repair, installation, and maintenance only. No product sales, e-commerce, or mobile app features.

## Before Production Launch

Update `src/config/business.ts` with verified business information:

- Canonical URLs use Vercel’s `VERCEL_PROJECT_PRODUCTION_URL` by default. Set `NEXT_PUBLIC_SITE_URL` to the preferred HTTPS origin to override it or deploy elsewhere. Rebuild after changing domains.
- `contact.phoneDisplay`, `contact.phoneHref`
- `contact.whatsappDisplay`, `contact.whatsappNumber` (digits only with country code)
- `contact.email`
- `address` and `serviceAreas` (`en` and `ta`)
- `hours` (`openingHoursSpecification`, `en`, `ta`)
- Leave the email empty to hide email links until a verified address is available.

## Google Reviews Integration (Optional)

The hero rating summary and Google Reviews carousel stay **completely hidden** until verified credentials are configured. Fake ratings or reviews are never generated.

To enable genuine Google Business Profile / Google Places API (New) reviews:

1. Create a Google Cloud API key with **Places API (New)** enabled.
2. Restrict the key on the server side only (never expose it with `NEXT_PUBLIC_`).
3. Set these environment variables in `.env.local` (or your hosting provider):

```env
GOOGLE_PLACES_API_KEY=your_server_side_api_key
GOOGLE_PLACE_ID=your_verified_google_place_id
NEXT_PUBLIC_GOOGLE_REVIEWS_URL=https://maps.google.com/?cid=...
NEXT_PUBLIC_GOOGLE_WRITE_REVIEW_URL=https://search.google.com/local/writereview?placeid=...
```

Reviews are fetched server-side in `src/lib/google-reviews.ts` with 1-hour revalidation (`revalidate: 3600`).

## Analytics & Marketing Preparation (Optional)

Copy `.env.example` to `.env.local` and optionally provide:

- `NEXT_PUBLIC_GA_ID` (Google Analytics 4)
- `NEXT_PUBLIC_GTM_ID` (Google Tag Manager)
- `NEXT_PUBLIC_GOOGLE_ADS_ID` + conversion labels (`CALL`, `WHATSAPP`, `LEAD`)
- `NEXT_PUBLIC_META_PIXEL_ID` (Meta Pixel)
- `NEXT_PUBLIC_REQUIRE_ANALYTICS_CONSENT` (`true` to gate tracking behind `rps-analytics-consent=granted` in `localStorage`)

Tracking scripts remain inactive when IDs are empty. Non-PII UTM parameters (`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid`, `fbclid`) are stored in `sessionStorage` and attached to allowed conversion events (`phone_click`, `whatsapp_click`, `service_select`, `booking_submit`, `google_review_click`). Customer names, phone numbers, addresses, and problem descriptions are stripped and never sent to analytics platforms.

## Scripts

```bash
npm run dev
npm run typecheck
npm run lint
npm run build
npm run start
```
