import type { MetadataRoute } from 'next'
import { getDictionary } from '@/lib/i18n'
import { RESOURCE_ARTICLES } from '@/lib/resources'
import { canonicalUrl, SITE_URL } from '@/lib/site-config'

const STATIC_ROUTES = [
  { path: '/', priority: 1.0, changeFrequency: 'weekly' as const },
  { path: '/products/mela-erp', priority: 0.95, changeFrequency: 'weekly' as const },
  { path: '/pricing', priority: 0.95, changeFrequency: 'weekly' as const },
  { path: '/services', priority: 0.85, changeFrequency: 'monthly' as const },
  { path: '/industries', priority: 0.85, changeFrequency: 'monthly' as const },
  { path: '/customers', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/resources', priority: 0.8, changeFrequency: 'weekly' as const },
  { path: '/about', priority: 0.75, changeFrequency: 'monthly' as const },
  { path: '/support', priority: 0.75, changeFrequency: 'monthly' as const },
  { path: '/contact', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/portal', priority: 0.6, changeFrequency: 'monthly' as const },
  { path: '/status', priority: 0.5, changeFrequency: 'daily' as const },
  { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' as const },
  { path: '/terms', priority: 0.3, changeFrequency: 'yearly' as const },
]

export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_URL) return []

  const lastModified = new Date()
  const entries: MetadataRoute.Sitemap = []

  for (const route of STATIC_ROUTES) {
    const enUrl = canonicalUrl('en', route.path)
    const amUrl = canonicalUrl('am', route.path)
    const alternates = {
      languages: {
        en: enUrl,
        am: amUrl,
      },
    }

    entries.push({
      url: enUrl,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates,
    })
    entries.push({
      url: amUrl,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: Math.max(0.2, Number((route.priority - 0.05).toFixed(2))),
      alternates,
    })
  }

  const detailRoutes = [
    ...getDictionary('en').services.items.map((service) => `/services/${service.id}`),
    ...getDictionary('en').industries.items.map((industry) => `/industries/${industry.id}`),
  ]

  for (const path of detailRoutes) {
    const enUrl = canonicalUrl('en', path)
    const amUrl = canonicalUrl('am', path)
    const alternates = { languages: { en: enUrl, am: amUrl } }
    entries.push(
      { url: enUrl, changeFrequency: 'monthly', priority: 0.75, alternates },
      { url: amUrl, changeFrequency: 'monthly', priority: 0.7, alternates },
    )
  }

  for (const article of RESOURCE_ARTICLES) {
    const path = `/resources/${article.slug}`
    const enUrl = canonicalUrl('en', path)
    const amUrl = canonicalUrl('am', path)
    const alternates = { languages: { en: enUrl, am: amUrl } }

    entries.push({
      url: enUrl,
      lastModified: new Date(article.publishedAt),
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates,
    })
    entries.push({
      url: amUrl,
      lastModified: new Date(article.publishedAt),
      changeFrequency: 'monthly',
      priority: 0.65,
      alternates,
    })
  }

  return entries
}
