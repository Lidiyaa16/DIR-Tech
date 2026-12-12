import { ResourcesPageView } from '@/components/pages/resources-page'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('am', 'resources', '/resources')

export default function AmharicResourcesPage() {
  return <ResourcesPageView locale="am" />
}
