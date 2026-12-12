import { Contact } from '@/components/site/contact'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('am', 'contact', '/contact')

export default function AmharicContactPage() {
  return <Contact />
}
