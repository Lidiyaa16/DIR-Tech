import { PricingPageView } from '@/components/pages/pricing-page'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('am', 'pricing', '/pricing')

export default function AmharicPricingPage() {
  return <PricingPageView locale="am" />
}
