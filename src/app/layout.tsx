import './globals.css'
import { Toaster } from 'sonner'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Outfit, Space_Grotesk } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import { RESUME } from '../lib/resume-data'

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://sundrampandey.vercel.app'),
  title: 'Sundram Pandey | AI Software Developer & Founder',
  description:
    'AI Software Developer and Founder & CEO of Sundram Tech Solutions. Building production ERP, e-commerce/OMS/WMS, document intelligence, computer vision, and LLM/RAG systems.',
  alternates: {
    canonical: '/',
  },
  keywords: [
    'Sundram Pandey',
    'AI Software Developer',
    'Sundram Tech Solutions',
    'Full Stack Developer',
    'Next.js',
    'React Native',
    'Flutter',
    'FastAPI',
    'Node.js',
    'YOLOv8',
    'DocExtract',
    'GearGuard AI',
    'Uttam AI',
    'Miracelle',
    'Mumbai',
    'India',
  ],
  authors: [{ name: 'Sundram Pandey', url: 'https://sundrampandey.vercel.app' }],
  creator: 'Sundram Pandey',
  openGraph: {
    title: 'Sundram Pandey | AI Software Developer & Founder',
    description:
      'Production enterprise ERP, e-commerce/OMS/WMS, document intelligence, computer vision, and NL-to-SQL analytics.',
    url: 'https://sundrampandey.vercel.app',
    siteName: 'Sundram Pandey',
    images: [{ url: '/images/hero.webp', width: 1200, height: 1200, alt: 'Sundram Pandey' }],
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sundram Pandey | AI Software Developer & Founder',
    description:
      'Production enterprise ERP, e-commerce/OMS/WMS, document intelligence, computer vision, and NL-to-SQL analytics.',
    images: ['/images/hero.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: RESUME.name,
  jobTitle: RESUME.title,
  url: RESUME.portfolioUrl,
  email: RESUME.email,
  telephone: RESUME.phone,
  image: `${RESUME.portfolioUrl}/images/hero.webp`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Mumbai',
    addressRegion: 'Maharashtra',
    addressCountry: 'IN',
  },
  worksFor: {
    '@type': 'Organization',
    name: 'Uttam Galva Innovative Solutions Pvt. Ltd.',
  },
  owns: {
    '@type': 'Organization',
    name: RESUME.companyName,
    url: RESUME.companyUrl,
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Chhatrapati Shivaji Maharaj University',
  },
  sameAs: [RESUME.linkedin, RESUME.github, RESUME.companyUrl],
  knowsAbout: [
    'Artificial Intelligence',
    'Full Stack Development',
    'Next.js',
    'React Native',
    'Flutter',
    'FastAPI',
    'Node.js',
    'YOLOv8',
    'Computer Vision',
    'LLM Integration',
    'RAG',
  ],
}

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    if (stored === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`dark ${outfit.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="antialiased bg-white text-zinc-950 dark:bg-black dark:text-zinc-50">
        <Toaster position="bottom-right" richColors />
        {children}
        <SpeedInsights />
      </body>
    </html>
  )
}
