import '@/app/globals.css'
import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { Inter, Noto_Sans_Ethiopic, Plus_Jakarta_Sans } from 'next/font/google'
import { THEME_INIT_SCRIPT } from '@/lib/theme-script'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
})
const ethiopic = Noto_Sans_Ethiopic({
  subsets: ['ethiopic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ethiopic',
  display: 'swap',
})

export const metadata: Metadata = { title: 'Dir Technologies PLC' }
export const viewport: Viewport = { colorScheme: 'light dark' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${jakarta.variable} ${ethiopic.variable} scroll-smooth`}>
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {THEME_INIT_SCRIPT}
        </Script>
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
