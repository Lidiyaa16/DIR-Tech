import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { IndustryDetailPageView } from '@/components/pages/industries-page'
import { getDictionary } from '@/lib/i18n'
import { buildPageMetadata } from '@/lib/seo'

export function generateStaticParams() {
  return getDictionary('am').industries.items.map((industry) => ({ slug: industry.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const industry = getDictionary('am').industries.items.find((item) => item.id === slug)
  if (!industry) return {}
  return buildPageMetadata('am', 'industries', `/industries/${slug}`, {
    title: `${industry.name} | ዲር ቴክኖሎጂስ`,
    description: industry.summary,
  })
}

export default async function AmharicIndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  if (!getDictionary('am').industries.items.some((industry) => industry.id === slug)) notFound()
  return <IndustryDetailPageView locale="am" industryId={slug} />
}
