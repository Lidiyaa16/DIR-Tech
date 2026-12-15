import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ServiceDetailPageView } from '@/components/pages/services-page'
import { getDictionary } from '@/lib/i18n'
import { buildPageMetadata } from '@/lib/seo'

export function generateStaticParams() {
  return getDictionary('am').services.items.map((service) => ({ slug: service.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const service = getDictionary('am').services.items.find((item) => item.id === slug)
  if (!service) return {}
  return buildPageMetadata('am', 'services', `/services/${slug}`, {
    title: `${service.title} | ድር ቴክኖሎጂስ`,
    description: service.desc,
  })
}

export default async function AmharicServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  if (!getDictionary('am').services.items.some((service) => service.id === slug)) notFound()
  return <ServiceDetailPageView locale="am" serviceId={slug} />
}
