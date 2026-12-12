import { ResourcesPageView } from '@/components/pages/resources-page'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('en', 'resources', '/resources')

export default function EnglishResourcesPage() {
  return <ResourcesPageView locale="en" />
}
