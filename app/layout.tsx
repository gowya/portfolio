import type { Metadata } from 'next'
import { Inter, Italiana } from 'next/font/google'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import NavBar from '@/components/layout/NavBar'
import Footer from '@/components/layout/Footer'
import Cursor from '@/components/ui/Cursor'
import { LanguageProvider } from '@/lib/i18n'
import { SITE_URL } from '@/lib/links'
import { PERSON_JSON_LD } from '@/lib/structured-data'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const italiana = Italiana({
  subsets: ['latin'],
  variable: '--font-italiana',
  display: 'swap',
  weight: '400',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Product Designer freelance pour SaaS B2B | Margaux Francillard',
    template: '%s | Margaux Francillard',
  },
  description:
    'Senior Product Designer freelance, à Montpellier et à distance. Je vous aide à créer votre SaaS ou à améliorer celui que vous avez, avec votre équipe et vos devs.',
  keywords: [
    'product designer SaaS B2B',
    'audit UX SaaS',
    'product designer Montpellier',
    'UX designer SaaS',
    'design system Figma',
    'product designer freelance',
    'Margaux Francillard',
  ],
  authors: [{ name: 'Margaux Francillard' }],
  creator: 'Margaux Francillard',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: 'Margaux Francillard',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Margaux Francillard, Senior Product Designer pour SaaS B2B',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  // Proves ownership of the site to Google Search Console. Removing it revokes the access.
  verification: { google: 'f7uYpugW95-FBZP3uKXbIVvYQHFCmhmiXx9aCmHbFb0' },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    // The inline script below sets data-theme before React loads
    <html lang="fr" suppressHydrationWarning className={`${inter.variable} ${italiana.variable}`}>
      <head>
        {/* Runs before first paint: prevents flash of wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');document.documentElement.setAttribute('data-theme',t||(window.matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'))}catch(e){}})()`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
      </head>
      <body>
        <LanguageProvider>
          <Cursor />
          <NavBar />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  )
}
