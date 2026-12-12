import { IndustriesPageView } from '@/components/pages/industries-page'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('en', 'industries', '/industries')

export default function EnglishIndustriesPage() {
  return <IndustriesPageView locale="en" />
}
