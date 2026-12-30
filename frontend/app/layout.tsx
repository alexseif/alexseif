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
      path: '../public/fonts/Amiri_Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/Amiri_Bold.woff2',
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
    default: 'Alex Seif | Websites, Custom Systems & Private AI',
    template: '%s | Alex Seif',
  },
  description:
    'Fast websites, custom platforms, and private AI trained on your own files. Work directly with a long-term technical partner through Sandcastle Holdings.',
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
    'Ongoing Technical Partner',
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
    title: 'Alex Seif | Built for What Comes Next',
    description:
      'Fast websites, custom platforms, and private AI trained on your own files. Work directly with a long-term technical partner.',
    images: [
      {
        url: '/og/og-default.png',
        width: 1200,
        height: 630,
        alt: 'Alex Seif | Websites, Custom Systems & Private AI',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alex Seif | Built for What Comes Next',
    description:
      'Fast websites, custom platforms, and private AI trained on your own files. Direct, long-term technical partnership.',
    images: ['/og/og-default.png'],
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

const rootJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://alexseif.com/#alexseif',
      name: 'Alex Seif',
      jobTitle: 'Software Architect, Technical Partner & Founder of Sandcastle Holdings LLC',
      url: 'https://alexseif.com',
      sameAs: [
        'https://github.com/alexseif',
        'https://github.com/sandcastle-holdings',
        'https://linkedin.com/in/alexseif',
      ],
      worksFor: {
        '@id': 'https://alexseif.com/#sandcastle-holdings',
      },
      description:
        'Software Architect and Founder of Sandcastle Holdings LLC building Sandcastle Private AI citation-locked document retrieval systems, PHP/Symfony, Drupal, Moodle LMS, and WordPress architectures, and ongoing technical partnerships.',
      areaServed: ['Netherlands', 'Europe', 'United Kingdom', 'Egypt', 'UAE', 'Saudi Arabia', 'Global'],
      knowsAbout: [
        'Sandcastle Private AI Knowledge & EOI Proposal Systems (RAG & MCP)',
        'Air-Gapped & On-Premise Private AI',
        'Software Architecture',
        'Drupal Enterprise',
        'Moodle LMS & E-Learning',
        'PHP 8 & Symfony',
        'WordPress',
        'Linux, Nginx & Cloudflare',
        'PostgreSQL & MySQL Optimization',
        'NGO & Practitioner Ongoing Technical Partnership',
        'GDPR & Egypt PDPL-Aligned Infrastructure',
      ],
    },
    {
      '@type': 'Organization',
      '@id': 'https://alexseif.com/#sandcastle-holdings',
      name: 'Sandcastle Holdings LLC',
      legalName: 'Sandcastle Holdings LLC',
      alternateName: 'شركة ساند كاسلز هولدنج ش.ذ.م.م',
      identifier: 'CR #62661',
      taxID: '783-874-197',
      url: 'https://alexseif.com',
      founder: {
        '@id': 'https://alexseif.com/#alexseif',
      },
      sameAs: [
        'https://github.com/sandcastle-holdings',
        'https://www.linkedin.com/company/sandcastle-private-ai/',
        'https://www.crunchbase.com/organization/sandcastle-holdings-llc',
      ],
      description:
        'Sandcastle Holdings LLC (CR #62661, Tax ID 783-874-197, UNGM #1324157) is the software architecture and Private AI engineering firm founded by Alex Seif, provider of Sandcastle Private AI (distinct from unrelated open-source Python packages named sandcastle-ai).',
    },
    {
      '@type': 'WebSite',
      '@id': 'https://alexseif.com/#website',
      url: 'https://alexseif.com',
      name: 'Alex Seif | Sandcastle Holdings LLC',
      publisher: {
        '@id': 'https://alexseif.com/#sandcastle-holdings',
      },
    },
  ],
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

        {/* Schema.org JSON-LD (server-rendered for search and AI crawlers) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(rootJsonLd) }}
        />
      </body>
    </html>
  )
}
