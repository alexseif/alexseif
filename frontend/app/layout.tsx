import React from "react"
import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Script from 'next/script'
import { NavigationProgressBar } from '@/components/NavigationProgressBar'
import { BlueprintBackdrop } from '@/components/BlueprintBackdrop'
import { ChristmasProvider } from '@/components/christmas/ChristmasProvider'
import { SnowfallBackdrop } from '@/components/christmas/SnowfallBackdrop'
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider'
import { MotionProvider } from '@/components/motion/MotionPrimitives'
import './globals.css'

const _amiri = localFont({
  src: [
    {
      path: '../public/fonts/Amiri_Regular.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/Amiri_Bold.ttf',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-arabic',
  display: 'swap',
});

const _inter = localFont({
  src: '../public/fonts/Inter.woff2',
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://alexseif.com'),
  title: {
    default: 'Alex Seif | Solving Difficult Problems Since 2004',
    template: '%s | Alex Seif',
  },
  description:
    'Software Architect and Founder of Sandcastle Holdings. Private AI knowledge systems, Drupal, Moodle, WordPress, and Symfony engineering for NGOs and teams.',
  keywords: [
    'Alex Seif',
    'Sandcastle Holdings',
    'Software Architect',
    'Private AI Knowledge Systems',
    'EOI Proposal AI',
    'GDPR AI Knowledge Base',
    'Drupal Architect',
    'Moodle LMS',
    'PHP Symfony Architect',
    'WordPress Engineering',
    'NGO Technical Partner',
    'Linux Nginx Cloudflare',
    'Technical Retainer',
    'Netherlands Relocation',
  ],
  authors: [{ name: 'Alex Seif', url: 'https://alexseif.com' }],
  creator: 'Alex Seif',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://alexseif.com',
    siteName: 'Alex Seif | Sandcastle Holdings',
    title: 'Alex Seif | Solving Difficult Problems Since 2004',
    description:
      'Software Architect and Founder of Sandcastle Holdings. Private AI knowledge systems, Drupal, Moodle, WordPress, and Symfony engineering for NGOs and teams.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alex Seif | Solving Difficult Problems Since 2004',
    description:
      'Private AI knowledge and EOI/proposal systems, enterprise PHP/WordPress architecture, and technical partnership for NGOs and practitioners.',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google Tag Manager - Loaded on idle to prevent blocking FCP / TBT */}
        <Script
          id="gtm-script"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-K5BKGDM');`
          }}
        />
        {/* End Google Tag Manager */}
      </head>
      <body className={`${_amiri.variable} ${_inter.variable} font-sans antialiased`}>
        <ChristmasProvider>
          <BlueprintBackdrop />
          <SnowfallBackdrop />
          <NavigationProgressBar />
          {/* Google Tag Manager (noscript) */}
          <noscript>
            <iframe
              src="https://www.googletagmanager.com/ns.html?id=GTM-K5BKGDM"
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            ></iframe>
          </noscript>
          {/* End Google Tag Manager (noscript) */}
          <MotionProvider>
            <SmoothScrollProvider>
              <div className="relative z-10">{children}</div>
            </SmoothScrollProvider>
          </MotionProvider>
        </ChristmasProvider>

        {/* Schema.org JSON-LD */}
        <Script id="schema-org" type="application/ld+json" strategy="afterInteractive">
          {`
            {
              "@context": "https://schema.org",
              "@type": ["Person", "ProfessionalService"],
              "name": "Alex Seif",
              "jobTitle": "Software Architect, Technical Partner & Founder of Sandcastle Holdings",
              "url": "https://alexseif.com",
              "description": "Software Architect and Founder of Sandcastle Holdings building private AI knowledge and EOI/proposal RAG systems, PHP/Symfony and WordPress FSE architectures, and ongoing technical partnerships.",
              "areaServed": ["Netherlands", "Europe", "United Kingdom", "Egypt", "UAE", "Saudi Arabia", "Global"],
              "knowsAbout": [
                "Private AI Knowledge & EOI Proposal Systems (RAG)",
                "Software Architecture",
                "Drupal Enterprise",
                "Moodle LMS & E-Learning",
                "PHP 8 & Symfony",
                "WordPress",
                "Linux, Nginx & Cloudflare",
                "PostgreSQL & MySQL Optimization",
                "NGO & Practitioner Technical Stewardship",
                "GDPR-Aligned Infrastructure"
              ]
            }
          `}
        </Script>
      </body>
    </html>
  )
}
