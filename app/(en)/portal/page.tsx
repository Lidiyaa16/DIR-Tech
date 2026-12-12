import { PortalPageView } from '@/components/pages/portal-page'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('en', 'portal', '/portal')

export default function EnglishPortalPage() {
  return <PortalPageView locale="en" />
}
