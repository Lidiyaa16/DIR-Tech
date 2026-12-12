import { PortalPageView } from '@/components/pages/portal-page'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('am', 'portal', '/portal')

export default function AmharicPortalPage() {
  return <PortalPageView locale="am" />
}
