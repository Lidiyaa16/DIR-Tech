import { MelaErpPageView } from '@/components/pages/mela-erp-page'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('en', 'products', '/products/mela-erp')

export default function EnglishMelaErpPage() {
  return <MelaErpPageView locale="en" />
}
