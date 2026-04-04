import type { Metadata } from 'next'
import { Archivo, DM_Sans, JetBrains_Mono } from 'next/font/google'
import '../styles/globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-archivo',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'AE Performance — Chiptuning & Fahrzeugoptimierung in Koblenz',
  description:
    'Professionelles Chiptuning & Kennfeldoptimierung in Koblenz. Über 12 Jahre Erfahrung, 90+ Bewertungen, Tuning-Garantie inklusive. Stage 1, Stage 2, ECO-Tuning, DSG-Optimierung.',
  keywords: [
    'Chiptuning Koblenz',
    'Fahrzeugoptimierung',
    'ECO-Tuning',
    'DSG-Optimierung',
    'AE Performance',
    'Leistungssteigerung',
    'Kennfeldoptimierung',
  ],
  openGraph: {
    title: 'AE Performance — Chiptuning & Fahrzeugoptimierung in Koblenz',
    description:
      'Professionelles Chiptuning & Kennfeldoptimierung in Koblenz — über 12 Jahre Erfahrung, 90+ Bewertungen.',
    type: 'website',
    locale: 'de_DE',
  },
  other: {
    'geo.region': 'DE-RP',
    'geo.placename': 'Koblenz',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="de"
      className={`${archivo.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-bg text-text-primary font-body antialiased overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': ['LocalBusiness', 'AutoRepair'],
              name: 'AE Performance',
              description: 'Professionelles Chiptuning & Fahrzeugoptimierung in Koblenz',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Im Sinderfeld 11',
                addressLocality: 'Koblenz',
                postalCode: '56072',
                addressCountry: 'DE',
              },
              telephone: '+4917684076807',
              email: 'info@ae-performance.de',
              openingHours: 'Mo-Sa 10:00-15:00',
              url: 'https://ae-performance.de',
            }),
          }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
