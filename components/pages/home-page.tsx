import { About } from '@/components/site/about'
import { Contact } from '@/components/site/contact'
import { CustomersPreview } from '@/components/site/customers-preview'
import { Faq } from '@/components/site/faq'
import { Hero } from '@/components/site/hero'
import { Industries } from '@/components/site/industries'
import { PricingPreview } from '@/components/site/pricing-preview'
import { Process } from '@/components/site/process'
import { Products } from '@/components/site/products'
import { Services } from '@/components/site/services'
import { Why } from '@/components/site/why'
import { getFaqJsonLd, getOrganizationJsonLd, getSoftwareJsonLd } from '@/lib/seo'
import type { Locale } from '@/lib/site-config'

export function HomePageView({ locale }: { locale: Locale }) {
  const jsonLd = [getOrganizationJsonLd(locale), getSoftwareJsonLd(locale), getFaqJsonLd(locale)]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Services />
      <Products />
      <PricingPreview />
      <Why />
      <Process />
      <CustomersPreview />
      <About />
      <Industries />
      <Faq />
      <Contact />
    </>
  )
}
