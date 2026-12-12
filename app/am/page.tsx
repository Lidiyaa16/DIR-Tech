import { HomePageView } from '@/components/pages/home-page'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('am', 'home', '/')

export default function AmharicHomePage() {
  return <HomePageView locale="am" />
}
