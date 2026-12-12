import { AboutPageView } from '@/components/pages/about-page'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('am', 'about', '/about')

export default function AmharicAboutPage() {
  return <AboutPageView locale="am" />
}
