import { MelaErpPageView } from '@/components/pages/mela-erp-page'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('am', 'products', '/products/mela-erp')

export default function AmharicMelaErpPage() {
  return <MelaErpPageView locale="am" />
}
