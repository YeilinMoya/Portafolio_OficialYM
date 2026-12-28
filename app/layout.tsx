import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Pixelify_Sans, Space_Grotesk } from 'next/font/google'
import { I18nProvider } from '@/components/providers/i18n-provider'
import { messages } from '@/lib/i18n/resources'
import { getLocale } from '@/lib/i18n/server'
import { site } from '@/lib/site'
import './globals.css'

const pixelFont = Pixelify_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-pixel',
  display: 'swap',
})

const bodyFont = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale()
  const { meta } = messages[locale]

  return {
    metadataBase: new URL(site.siteUrl),
    title: meta.title,
    description: meta.description,
    authors: [{ name: site.name }],
    creator: site.name,
    alternates: { canonical: '/' },
    openGraph: {
      type: 'website',
      locale: locale === 'es' ? 'es_CR' : 'en_US',
      title: meta.title,
      description: meta.description,
      siteName: site.name,
      url: '/',
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
    },
  }
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0d1119',
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const locale = await getLocale()

  return (
    <html lang={locale} className={`${pixelFont.variable} ${bodyFont.variable} bg-background`}>
      <body className="font-sans antialiased">
        <I18nProvider locale={locale}>{children}</I18nProvider>
        {process.env.NODE_ENV === 'production' ? <Analytics /> : null}
      </body>
    </html>
  )
}
