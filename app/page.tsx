import { LanguageProvider } from '@/components/language-provider'
import { ThemeProvider } from '@/components/theme-provider'
import { Navbar } from '@/components/site/navbar'
import { Hero } from '@/components/site/hero'
import { Services } from '@/components/site/services'
import { Products } from '@/components/site/products'
import { Why } from '@/components/site/why'
import { Process } from '@/components/site/process'
import { About } from '@/components/site/about'
import { Industries } from '@/components/site/industries'
import { Testimonials } from '@/components/site/testimonials'
import { Faq } from '@/components/site/faq'
import { Contact } from '@/components/site/contact'
import { Footer } from '@/components/site/footer'
import { FloatingContact } from '@/components/site/floating-contact'

export default function Page() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Navbar />
        <main>
          <Hero />
          <Services />
          <Products />
          <Why />
          <Process />
          <About />
          <Industries />
          <Testimonials />
          <Faq />
          <Contact />
        </main>
        <Footer />
        <FloatingContact />
      </LanguageProvider>
    </ThemeProvider>
  )
}
