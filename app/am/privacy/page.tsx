import { PrivacyPageView } from '@/components/pages/legal-pages'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('am', 'privacy', '/privacy')

export default function AmharicPrivacyPage() {
  return <PrivacyPageView locale="am" />
}
