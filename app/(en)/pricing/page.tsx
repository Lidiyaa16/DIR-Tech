import { PricingPageView } from '@/components/pages/pricing-page'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('en', 'pricing', '/pricing')

export default function EnglishPricingPage() {
  return <PricingPageView locale="en" />
}
