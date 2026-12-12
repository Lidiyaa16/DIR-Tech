import { PrivacyPageView } from '@/components/pages/legal-pages'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('en', 'privacy', '/privacy')

export default function EnglishPrivacyPage() {
  return <PrivacyPageView locale="en" />
}
