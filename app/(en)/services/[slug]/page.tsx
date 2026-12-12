import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ServiceDetailPageView } from '@/components/pages/services-page'
import { getDictionary } from '@/lib/i18n'
import { buildPageMetadata } from '@/lib/seo'

export function generateStaticParams() {
  return getDictionary('en').services.items.map((service) => ({ slug: service.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const service = getDictionary('en').services.items.find((item) => item.id === slug)
  if (!service) return {}
  return buildPageMetadata('en', 'services', `/services/${slug}`, {
    title: `${service.title} | Dir Technologies PLC`,
    description: service.desc,
  })
}

export default async function EnglishServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  if (!getDictionary('en').services.items.some((service) => service.id === slug)) notFound()
  return <ServiceDetailPageView locale="en" serviceId={slug} />
}
