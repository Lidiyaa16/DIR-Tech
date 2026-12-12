import { TermsPageView } from '@/components/pages/legal-pages'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('am', 'terms', '/terms')

export default function AmharicTermsPage() {
  return <TermsPageView locale="am" />
}
