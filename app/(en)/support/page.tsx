import { SupportPageView } from '@/components/pages/support-page'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('en', 'support', '/support')

export default function EnglishSupportPage() {
  return <SupportPageView locale="en" />
}
