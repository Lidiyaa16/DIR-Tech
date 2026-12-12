import type { Metadata } from 'next'
import { getDictionary, type Dictionary } from '@/lib/i18n'
import { canonicalUrl, CONTACT, SITE_URL, type Locale } from '@/lib/site-config'

type PageKey = keyof Dictionary['meta']['pages'] | 'home'

export function buildPageMetadata(
  locale: Locale,
  pageKey: PageKey,
  path: string,
  overrides?: { title?: string; description?: string },
): Metadata {
  const dict = getDictionary(locale)
  const metaSource = pageKey === 'home' ? dict.meta : dict.meta.pages[pageKey]
  const title = overrides?.title ?? metaSource.title
  const description = overrides?.description ?? metaSource.description
  const canonical = canonicalUrl(locale, path)
  const enUrl = canonicalUrl('en', path)
  const amUrl = canonicalUrl('am', path)

  return {
    ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
    title,
    description,
    ...(SITE_URL
      ? {
          alternates: {
            canonical,
            languages: {
              en: enUrl,
              am: amUrl,
              'x-default': enUrl,
            },
          },
        }
      : {}),
    openGraph: {
      title,
      description,
      ...(SITE_URL ? { url: canonical } : {}),
      siteName: dict.meta.siteName,
      locale: locale === 'am' ? 'am_ET' : 'en_US',
      alternateLocale: locale === 'am' ? ['en_US'] : ['am_ET'],
      type: 'website',
      ...(SITE_URL
        ? {
            images: [
              {
                url: `${SITE_URL}/og-image`,
                width: 1200,
                height: 630,
                alt: `${dict.meta.siteName} — Mela ERP`,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(SITE_URL ? { images: [`${SITE_URL}/og-image`] } : {}),
    },
  }
}

export function getOrganizationJsonLd(locale: Locale) {
  const dict = getDictionary(locale)
  const sameAs = [CONTACT.facebookHref, CONTACT.linkedinHref, CONTACT.productWebsiteHref].filter(Boolean)

  return {
    '@context': 'https://schema.org',
    '@type': CONTACT.addressEn || CONTACT.addressAm ? ['Organization', 'LocalBusiness'] : 'Organization',
    name: CONTACT.companyName,
    alternateName: CONTACT.companyNameAm,
    ...(SITE_URL
      ? {
          url: SITE_URL,
          logo: `${SITE_URL}/dir-technologies-logo-light.png`,
        }
      : {}),
    description: dict.meta.description,
    telephone: CONTACT.phone,
    ...(CONTACT.email ? { email: CONTACT.email } : {}),
    ...(CONTACT.addressEn || CONTACT.addressAm
      ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: CONTACT.addressEn || CONTACT.addressAm,
            addressCountry: 'ET',
          },
        }
      : {}),
    areaServed: {
      '@type': 'Country',
      name: 'Ethiopia',
    },
    sameAs,
  }
}

export function getSoftwareJsonLd(locale: Locale) {
  const dict = getDictionary(locale)
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: CONTACT.productName,
    alternateName: CONTACT.productNameAm,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: CONTACT.productWebsiteHref,
    description: dict.products.melaDesc,
    provider: {
      '@type': 'Organization',
      name: CONTACT.companyName,
      ...(SITE_URL ? { url: SITE_URL } : {}),
    },
  }
}

export function getFaqJsonLd(locale: Locale) {
  const dict = getDictionary(locale)
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: dict.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }
}
