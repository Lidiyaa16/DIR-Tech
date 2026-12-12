import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ResourceDetailPageView } from '@/components/pages/resources-page'
import { RESOURCE_ARTICLES } from '@/lib/resources'
import { buildPageMetadata } from '@/lib/seo'

export function generateStaticParams() {
  return RESOURCE_ARTICLES.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const article = RESOURCE_ARTICLES.find((a) => a.slug === slug)
  if (!article) return {}
  return buildPageMetadata('en', 'resources', `/resources/${slug}`, {
    title: `${article.title.en} | Dir Technologies PLC`,
    description: article.excerpt.en,
  })
}

export default async function EnglishResourceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  if (!RESOURCE_ARTICLES.some((a) => a.slug === slug)) notFound()
  return <ResourceDetailPageView locale="en" slug={slug} />
}
