import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'
import NavBar from './components/NavBar'
import Footer from './components/Footer'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })

export const metadata: Metadata = {
  metadataBase: new URL('https://www.djleeroy.no'),
  title: {
    default: 'DJ Leeroy – Profesjonell DJ i Oslo',
    template: '%s | DJ Leeroy',
  },
  description:
    'DJ Leeroy (Kåre Pedersen) – profesjonell DJ i Oslo med 20 års erfaring. Bryllup, firmafester og butikk-eventer. Ring 907 94 938 for booking.',
  keywords: ['DJ', 'Oslo', 'bryllup', 'firmafest', 'DJ Leeroy', 'Kåre Pedersen', 'booking'],
  authors: [{ name: 'Kåre Pedersen', url: 'https://www.djleeroy.no' }],
  openGraph: {
    type: 'website',
    locale: 'nb_NO',
    url: 'https://www.djleeroy.no',
    siteName: 'DJ Leeroy',
    title: 'DJ Leeroy – Profesjonell DJ i Oslo',
    description:
      'Bryllup, firmafester og butikk-eventer. 20 års erfaring. Ring 907 94 938.',
    images: [{ url: '/images/hero.jpg', width: 1200, height: 630, alt: 'DJ Leeroy på scenen' }],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://www.djleeroy.no' },
}

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'DJ Leeroy',
  alternateName: 'Kåre Pedersen DJ',
  description:
    'Profesjonell DJ i Oslo med 20 års erfaring. Spesialist på bryllup, firmafester og butikk-eventer.',
  url: 'https://www.djleeroy.no',
  telephone: '+4790794938',
  email: 'book@djleeroy.no',
  vatID: '984604122',
  areaServed: { '@type': 'GeoCircle', geoMidpoint: { '@type': 'GeoCoordinates', latitude: 59.913, longitude: 10.752 }, geoRadius: '100000' },
  address: { '@type': 'PostalAddress', addressLocality: 'Oslo', addressCountry: 'NO' },
  priceRange: '$$',
  sameAs: ['https://www.facebook.com/djleeroy'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nb" className={`${geist.variable} h-full`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <a href="#main-content" className="skip-link">
          Hopp til innhold
        </a>
        <NavBar />
        <main id="main-content" className="flex-1 pt-16" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
