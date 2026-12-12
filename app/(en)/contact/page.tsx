import { Contact } from '@/components/site/contact'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('en', 'contact', '/contact')

export default function EnglishContactPage() {
  return <Contact />
}
