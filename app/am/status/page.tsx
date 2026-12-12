import { StatusPageView } from '@/components/pages/status-page'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('am', 'status', '/status')

export default function AmharicStatusPage() {
  return <StatusPageView locale="am" />
}
