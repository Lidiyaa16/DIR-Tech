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

`POST /api/contact` validates and rate-limits inquiries. Configure at least one delivery channel for production:

- Resend: `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` (or a verified `NEXT_PUBLIC_CONTACT_EMAIL`)
- A CRM or automation webhook: `CONTACT_WEBHOOK_URL`
- Telegram notifications: `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`

Self-hosted Node deployments and local development can also store leads in `.data/leads.jsonl`. This is not a persistent fallback on Vercel; a production deployment without a successful delivery channel returns an error instead of showing a success message. Configure and test a monitored destination before launch.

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
