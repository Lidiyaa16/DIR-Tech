# Dir Technologies Website

Bilingual (English and Amharic) company and Mela ERP website built with Next.js App Router, React, Tailwind CSS, and `@base-ui/react`.

## Routes

- Home: `/` and `/am`
- Mela ERP: `/products/mela-erp` and `/am/products/mela-erp`
- Pricing and quote requests: `/pricing` and `/am/pricing`
- Services: `/services`, `/services/[slug]`, and their `/am` equivalents
- Industries: `/industries`, `/industries/[slug]`, and their `/am` equivalents
- Customer workflow examples: `/customers` and `/am/customers`
- Resources, support, about, contact, portal, status, and legal pages: available in both locales

The pricing tiers are illustrative starting points, not published offers. Prices, payment methods, trial availability, feature scope, renewal terms, and support commitments are confirmed separately in writing. Industry profiles are illustrative workflows, not customer case studies or measured outcomes. The status page does not claim live monitoring.

## Lead capture

Customer inquiries are stored in Supabase PostgreSQL and are available only through the private admin dashboard.

### Supabase setup

1. Open the Supabase project SQL Editor.
2. Run [the inquiry migration](supabase/migrations/20261215_create_inquiries.sql).
3. In Supabase, open **Database > Connection string** and copy the **Transaction Pooler** connection string.
4. In Supabase **Database > Settings > SSL Configuration**, download the database CA certificate. Set `DATABASE_URL` and `DATABASE_SSL_CA` in `.env.local` for local development.
5. Set the same variables and the admin variables in the production hosting provider:

```text
DATABASE_URL=postgresql://...
DATABASE_SSL_CA=<contents of the Supabase CA certificate PEM>
ADMIN_USERNAME=admin
ADMIN_PASSWORD=<strong-private-password>
ADMIN_SESSION_SECRET=<long-random-secret>
```

Do not commit `.env.local`. Restart Next.js after changing environment variables.
Open `/admin/login` to sign in, manage inquiries, and export CSV records.
Successful admin logins/logouts, failed login attempts, inquiry changes/deletions, and exports are recorded in `admin_activity_log`. Run [the complete admin activity/RLS migration](supabase/migrations/20261216_create_admin_activity_log.sql) in the Supabase SQL Editor before using these actions. It enables RLS, denies direct client-role access, and grants the server's `postgres` role the required database permissions.

`POST /api/contact` validates and rate-limits inquiries, stores them in Supabase, and optionally sends them by email through Resend.

Configure `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` (or a verified `NEXT_PUBLIC_CONTACT_EMAIL`) in `.env.local` or the hosting provider environment. Email subjects include the request category, such as `TRIAL REQUEST`, `SALES REQUEST`, `SUPPORT REQUEST`, `PARTNERS REQUEST`, or `SUBSCRIPTION REQUEST`.

Email is a notification channel; inquiries remain available in the admin dashboard when email is not configured or delivery fails. If database storage fails, the form reports a server error instead of showing a success message.

## Configuration

Copy `.env.example` to `.env.local` and set only verified values. In particular, set `NEXT_PUBLIC_SITE_URL` to the canonical company domain before deployment; canonical and alternate-language metadata and the sitemap are withheld until that domain is configured. Optional contact channels, company details, map coordinates, and the subscriber portal link are omitted from the site unless configured.

Never commit `.env.local` or provider credentials.

## Local development

This project uses pnpm (`pnpm@10.0.0`) and `pnpm-lock.yaml`.

```bash
pnpm install
pnpm dev
```

## Checks

```bash
pnpm typecheck
pnpm test
pnpm lint
pnpm build
```

The checks are not a substitute for production configuration, native Amharic proofreading, a real-device accessibility review, or legal review of privacy and subscription terms.

## Content

- English and Amharic copy: `lib/i18n/en.ts` and `lib/i18n/am.ts`
- Quote tiers and add-ons: `lib/pricing.ts`
- Illustrative workflow profiles and approved client assets: `lib/customers.ts`
- Resource articles and roadmap: `lib/resources.ts`
- Site and optional company configuration: `lib/site-config.ts` and `.env.example`

Add client names, testimonials, product screenshots, company registration details, or other claims only after they have been verified and approved for publication.

## Source-only archives

After committing the intended source changes, create an archive from tracked source with:

```bash
git archive --format=zip --output=dir-technologies-source.zip HEAD
```

Do not include `.git/`, `node_modules/`, `.next/`, `.data/`, build output, or environment files in externally shared archives.
