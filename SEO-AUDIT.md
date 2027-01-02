# AC Service Salem SEO audit

2 January 2027 · [Production site](https://www.acservicesalem.com/) · Next.js 15.5.31

The live checks describe the site before deployment. The changes and regression tests describe the local production build. No deployment or Search Console account changes were made.

## Primary Google search phrases

The local production HTML checks in `scripts/check-seo.mjs` cover these placements.

| Search phrase | Page | Placement |
| --- | --- | --- |
| ac service salem | / | Existing page title |
| ac repair salem | /ac-service-salem | Page title |
| ac service in salem | /ac-service-salem | Main heading and page title |
| ac repair near me | / | Booking FAQ with instructions for checking local availability |
| split ac service salem | /ac-service-salem | Introduction |
| ac gas refill salem | /ac-service-salem | Gas refill heading |
| ac jet wash salem | /ac-service-salem | Cleaning description |
| ac installation salem | /ac-service-salem | Installation heading |
| ac water leakage repair salem | /ac-service-salem | Repair description |
| fridge repair salem | /fridge-repair-salem | Page title |
| washing machine repair salem | /washing-machine-repair-salem | Page title |

The five AC service phrases use “in Salem” in the visible copy.

After deployment, inspect all four URLs in Search Console and track impressions and clicks for each query. The HTML checks do not establish indexing or rankings.

## Local SEO rollout

Submit https://www.acservicesalem.com/sitemap.xml after deployment. It lists the seven canonical URLs below. The public robots policy allows the site and excludes /api/. Each appliance page has three FAQs drawn from the same English or Tamil translations as its FAQPage data.

| Permanent redirect (308) | Canonical destination |
| --- | --- |
| /services/ac | /ac-service-salem |
| /services/refrigerator | /fridge-repair-salem |
| /services/washing-machine | /washing-machine-repair-salem |

Check the redirects again on the deployed host. Inspect the homepage and three destinations in Search Console. Confirm the supplied coordinates, technician certification and response times against actual operations before publishing.

## Highest priorities

1. **Publish the review correction.** The live homepage included a name from the sample dataset and a 500+ claim. The source calculated 4.8 from 20 examples and supplied an unrelated display count. The new build removes the examples and unsupported count. It preserves the Google Places integration and the optional carousel for approved feedback. Both the summary and carousel stay hidden without data. No review or aggregate rating markup was added.
2. **Confirm business details with the owner.** The site lists +91 72004 58846, 45/34, New Trichy Branch Road 1, Linemedu, Salem, Tamil Nadu 636006, India and 24×7 service. These are the existing site values. Compare them with the actual operation and Google Business Profile, including whether the street address is public, service coverage and hours. No coordinates, prices, affiliations or additional locations were inferred.
3. **Deploy the complete changeset together.** The new video and poster filenames must ship with the updated components. Recheck the homepage, the three service pages, contact form, Tamil switch and social previews after the CDN refreshes. Previously cached HTML linking to old media may need a refresh.

## Live baseline

- All seven public pages returned 200, with unique titles and descriptions, one H1 each, self-referencing production canonicals and no observed noindex directive. No old business name appeared in the page HTML. Each of the seven social image URLs responded successfully.
- The crawl found 46 distinct same-site destinations including query strings and fragments. Page and anchor targets resolved. Booking query URLs responded successfully. The audit did not send enquiries, make calls, contact WhatsApp or validate the recipient behind third-party links.
- HTTP www and HTTPS apex home requests redirected permanently to HTTPS www. The apex AC route retained its path. The trailing slash on /services/ redirected to /services. An unknown service returned 404 with noindex as expected. Existing domain redirects are handled outside this codebase. Keep them in place.
- [Sitemap](https://www.acservicesalem.com/sitemap.xml) and [robots file](https://www.acservicesalem.com/robots.txt) returned 200. The sitemap listed exactly the seven canonical pages. Robots allowed crawling and linked to the correct sitemap. This baseline predates the service URL migration.
- The live URL was correct, but builds previously depended on environment settings and could fall back to localhost. The preferred origin now comes from the fixed www URL in `src/config/business.ts`. The former environment override is retired. Protect nonpublic previews at the hosting layer.

## Page changes

| Route | Search intent and implementation |
| --- | --- |
| / | Restored “Your Appliances Deserve Expert Care.” The page title retains AC Service Salem and the description identifies Tamil Nadu, appliances and contact options. |
| /services | Local repair and installation heading, appliance navigation and direct links to individual offerings. |
| /ac-service-salem | AC service, cooling faults, installation and repair. Links to the other two appliance categories. |
| /fridge-repair-salem | Refrigerator repair, cooling symptoms and maintenance. Links to AC and washing machine services. |
| /washing-machine-repair-salem | Washing machine service, drainage, spin and leak enquiries. Links to AC and refrigerator services. |
| /about | Identifies the team and Linemedu location. Describes the diagnostic process. |
| /contact | Local booking, phone and WhatsApp. Appliance query variants canonicalize to /contact. |

Existing distinct titles were retained where appropriate. All seven descriptions were revised. Each page has a single primary heading. Service detail pages put the H1 first in the document while keeping the desktop image column on the left. Individual offering titles are H3s under a service H2. The new related links use the existing translated labels. English and Tamil appliance photo descriptions now reflect the visible work. Decorative images with equivalent adjacent text retain empty alt attributes.

## Structured data and branding

- WebSite and HVACBusiness share a publisher reference on the canonical origin. HVACBusiness includes the supplied coordinates, Linemedu in the street address and reuses typed opening hours for both the business and contact point. Service records include service type, page URL, provider, coverage and offering references. BreadcrumbList identifiers follow the page URLs. No unsupported schema was added for ratings.
- The application manifest, site name and Open Graph identity use AC Service Salem. The generated icon link points to a 192 × 192 PNG with the original brand artwork. Apple devices use a 180 × 180 PNG. The ICO includes 48, 96 and 192 px sizes. The local icon and manifest returned 200. Open Graph and large-image Twitter cards have page-specific text and images. Social platforms may crop the existing photographs differently.
- Obsolete public RPS logos were removed and the film and poster were renamed. Browser preference keys, consent events and internal identifiers were retained for compatibility. The video content itself was not re-edited or audited frame by frame.
- Tamil remains a client-side language switch on the same URLs. English is the default indexed HTML. No invented Tamil URL or hreflang target was added. Independently indexable Tamil pages would require localized routes and rendered metadata.

## Earlier performance and validation baseline

The homepage preloads the film poster. Data Saver users with a supporting browser can start the video manually. The film remains about 10.2 MB and normal autoplay remains enabled. Video thumbnails request metadata before seeking. Seeking may still transfer video bytes. Service images have earlier loading priority and the logo requests are sized to their display area. Consider smaller video encodes if mobile field data shows continued constraints.

The deployed homepage response was 511,139 bytes and the first local optimized HTML file was 236,831 bytes. These are uncompressed sizes from different builds, not a controlled speed comparison. First-load JavaScript reported by Next.js went from 221 kB in the earlier local build to 216 kB.

| Check | Result |
| --- | --- |
| Local generated HTML | Seven unique title and description pairs, canonical and OG URLs, Twitter descriptions, JSON-LD parsing, image alt presence and 163 internal link occurrences including fragments passed. |
| Local HTTP | Contact query canonical, slash redirect, unknown-service 404, favicon, manifest, renamed film and poster passed. |
| Headless Edge | All seven pages at 320, 360 and 1366 CSS pixels in English, plus 320 in Tamil dark mode. No document-width overflow or broken loaded images detected. The service heading width warnings were confined to visually hidden labels. |
| Early load observations | English 360 px LCP samples ranged from 144 to 996 ms, with no layout shifts observed in the short capture. These were unthrottled localhost snapshots around 1.45 seconds after navigation, with mixed cache state. They exclude later interactions and cannot establish field LCP, CLS or INP. |

Repeat with `npm run lint`, `npm run typecheck`, `npm run build` and `node scripts/check-seo.mjs`. The script reads the Next.js build output. Update its route list when adding pages. It checks JSON structure and presence, not eligibility for Google search enhancements.

## Google Search Console and release checks

1. Confirm ownership of the acservicesalem.com domain property or the exact HTTPS www URL-prefix property. Check for manual actions and security issues.
2. In the [Sitemaps report](https://support.google.com/webmasters/answer/7451001?hl=en), submit the production sitemap if missing. If already submitted, check the last read, processing errors and discovered URLs.
3. Use [URL Inspection](https://support.google.com/webmasters/answer/9012289?hl=en) on the homepage and each service page after release. Test the live URL, check rendered content and crawl access, and request indexing of changed pages. Compare Google's selected canonical with the declared one after recrawling. Review About, Contact and Services in the page indexing report too.
4. Run [Rich Results Test](https://search.google.com/test/rich-results) and [Schema Markup Validator](https://validator.schema.org/) on the homepage and representative service pages. Confirm the provider, business address, hours and breadcrumb URLs. Check social cards on the target platforms.
5. Review [Core Web Vitals](https://support.google.com/webmasters/answer/9205520?hl=en) by device and check [PageSpeed Insights](https://pagespeed.web.dev/) after release. Collect real interaction data if traffic is insufficient. Compare clicks, impressions, CTR and average position for Salem appliance queries and landing pages across equivalent periods. No ranking, indexing or rich-result outcome is guaranteed.
