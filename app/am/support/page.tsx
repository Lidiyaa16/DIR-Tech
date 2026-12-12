import { SupportPageView } from '@/components/pages/support-page'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('am', 'support', '/support')

export default function AmharicSupportPage() {
  return <SupportPageView locale="am" />
}
