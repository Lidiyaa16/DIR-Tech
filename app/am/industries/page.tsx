import { IndustriesPageView } from '@/components/pages/industries-page'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('am', 'industries', '/industries')

export default function AmharicIndustriesPage() {
  return <IndustriesPageView locale="am" />
}
