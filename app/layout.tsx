import type { Metadata, Viewport } from 'next'
import { Figtree } from 'next/font/google'
import localFont from 'next/font/local'
import { siteConfig } from '@/lib/config'
import Script from 'next/script'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import TouchGlow from '@/components/TouchGlow'
import VersionSwitch from '@/components/VersionSwitch'
import './globals.css'

// Fraunces (SIL Open Font License), fixed at its soft bold cut so it stays small.
const display = localFont({
  src: './fonts/fraunces-soft-bold.woff2',
  weight: '400 900',
  variable: '--font-display',
  adjustFontFallback: 'Times New Roman',
})
const sans = Figtree({ subsets: ['latin'], variable: '--font-sans' })

export const viewport: Viewport = { themeColor: '#FBF6EF' }

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name}, full stack developer`,
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: siteConfig.twitterUsername,
    site: siteConfig.twitterUsername,
  },
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/icon-180.png',
  },
  manifest: '/site.webmanifest',
  alternates: {
    canonical: '/',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <head>
        {/* Lets the version switch slide between v3 and v2. Inline, as the browser checks it before the stylesheet arrives. */}
        <style>{'@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}'}</style>
      </head>
      <body>
        <a href="#content" className="skip-link print:hidden">
          Skip to content
        </a>
        <Nav />
        <main id="content" tabIndex={-1} className="outline-0">
          {children}
        </main>
        <Footer />
        <VersionSwitch />
        <TouchGlow />

        {/* Google Analytics - Only load in production */}
        {process.env.NODE_ENV === 'production' && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=UA-164367397-1`}
            />
            <Script
              id="google-analytics"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', 'UA-164367397-1', {
                    page_path: window.location.pathname,
                  });
                `,
              }}
            />
          </>
        )}
      </body>
    </html>
  )
}
