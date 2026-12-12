import { TermsPageView } from '@/components/pages/legal-pages'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('en', 'terms', '/terms')

export default function EnglishTermsPage() {
  return <TermsPageView locale="en" />
}
