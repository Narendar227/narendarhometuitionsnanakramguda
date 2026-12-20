import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, Fraunces } from 'next/font/google'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

const siteUrl = 'https://narendarhometuitions.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Narendar Home Tuitions Nanakramguda | Home Tutors in Nanakramguda Hyderabad',
    template: '%s | Narendar Home Tuitions Nanakramguda',
  },
  description:
    'Narendar Home Tuitions Nanakramguda helps families enquire about one-to-one home tuition in Nanakramguda, Hyderabad for school classes, core subjects and CBSE, ICSE or State Board learning needs.',
  keywords: [
    'home tuition Hyderabad',
    'home tutors Nanakramguda',
    'home tuition Nanakramguda',
    'private tutors Hyderabad',
    'CBSE tuition Hyderabad',
    'ICSE home tuition Hyderabad',
    'home tuition near Financial District',
    'one on one tutoring Nanakramguda',
    'Narendar Home Tuitions Nanakramguda',
    'home tutoring Khajaguda',
    'tutors near Gachibowli',
  ],
  authors: [{ name: 'Narendar Home Tuitions' }],
  creator: 'Narendar Home Tuitions',
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'Narendar Home Tuitions',
    title: 'Narendar Home Tuitions Nanakramguda | Home Tutors in Nanakramguda Hyderabad',
    description:
      'Expert, certified home tutors for all classes, subjects and boards in Nanakramguda, Hyderabad areas. Personalized learning with experienced tutors. Learn Today, Lead Tomorrow.',
    images: [
      {
        url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Narendar%20Home%20Tuitions%20Nanakramguda-GmPgsHxZW1NEYtMWtD4snElweiRTme.png',
        width: 1200,
        height: 1200,
        alt: 'Narendar Home Tuitions logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Narendar Home Tuitions Nanakramguda | Home Tutors in Nanakramguda Hyderabad',
    description:
      'Expert home tutors for all classes, subjects and boards in Nanakramguda, Hyderabad areas.',
    images: ['https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Narendar%20Home%20Tuitions%20Nanakramguda-GmPgsHxZW1NEYtMWtD4snElweiRTme.png'],
  },
  icons: {
    icon: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Narendar%20Home%20Tuitions%20Nanakramguda-GmPgsHxZW1NEYtMWtD4snElweiRTme.png',
    apple: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Narendar%20Home%20Tuitions%20Nanakramguda-GmPgsHxZW1NEYtMWtD4snElweiRTme.png',
  },
  robots: {
    index: true,
    follow: true,
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#053067',
  width: 'device-width',
  initialScale: 1,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${siteUrl}#business`,
  name: 'Narendar Home Tuitions',
  image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Narendar%20Home%20Tuitions%20Nanakramguda-GmPgsHxZW1NEYtMWtD4snElweiRTme.png',
  url: siteUrl,
  slogan: 'Learn Today, Lead Tomorrow',
  description:
    'Home tuition enquiries for families in Nanakramguda, Hyderabad, including nearby west Hyderabad localities.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Nanakramguda, Hyderabad',
    addressLocality: 'Hyderabad',
    addressRegion: 'Telangana',
    addressCountry: 'IN',
  },
  areaServed: [
    'Nanakramguda',
    'Financial District',
    'Gachibowli',
    'Khajaguda',
    'Kondapur',
    'Manikonda',
    'Puppalaguda',
    'Raidurg',
    'Narsingi',
  ],
  priceRange: '₹₹',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
    opens: '08:00',
    closes: '21:00',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${fraunces.variable} bg-background`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
