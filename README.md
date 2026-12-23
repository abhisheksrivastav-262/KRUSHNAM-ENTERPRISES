# KRUSHNAM ENTERPRISES

A multi-page industrial air compressor website built with TanStack Start and Vite.

## Development

Install Bun and run `bun install --frozen-lockfile`, then `bun run dev`.

Checks include `bun run lint`, `bunx tsc --noEmit`, `bun run test` and `bun run build`.

## Pages

The site includes a homepage, company profile, product catalogue and four product pages, service directory and four service pages, plus a contact page. The sitemap is available at `/sitemap.xml`.

## Enquiries

The contact and AMC forms call a server function that validates the enquiry and inserts into the existing Supabase `contact_submissions` table. Optional email is included in the message because the existing table has no email field. The form confirms only after a successful insert.

The latest live test returned database error 42501 (permission denied). No successful live save has been verified. Resolve the database access issue through the project's authorized Lovable administration workflow and repeat the submission test before launch.

Owner email notifications remain unconfigured. A verified recipient and supported email provider configuration are needed in Lovable.

## Photography

The company wordmark and existing compressor images are retained. Additional illustrative workshop and compressed-air filter photographs are from Wikimedia Commons. Attribution and license links appear in the site footer. Replace illustrative images with approved company photographs when available.
