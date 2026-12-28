import { LanguageProvider } from '@/components/language-provider'
import { ThemeProvider } from '@/components/theme-provider'
import { CookieNotice } from '@/components/site/cookie-notice'
import { FloatingContact } from '@/components/site/floating-contact'
import { Footer } from '@/components/site/footer'
import { Navbar } from '@/components/site/navbar'
import { PageTransitions } from '@/components/page-transitions'
import type { Locale } from '@/lib/site-config'

export function SiteShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <LanguageProvider locale={locale}>
        <div id="top" />
        <Navbar />
        <PageTransitions />
        <main id="main-content">
          <div className="route-content">{children}</div>
        </main>
        <Footer />
        <FloatingContact />
        <CookieNotice />
      </LanguageProvider>
    </ThemeProvider>
  )
}
