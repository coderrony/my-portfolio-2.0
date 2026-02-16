import type { Metadata } from 'next';
import { Poppins, Montserrat } from 'next/font/google';

import './globals.css';
import { PersonJsonLd, WebSiteJsonLd } from '@/components/seo/JsonLd';

const poppins = Poppins({
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
});
const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-montserrat',
});


const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://ronydas.dev';
const SEO_DESCRIPTION =
  process.env.MY_SEO_DESCRIPTION ||
  'Rony Das is a full-stack web developer specializing in TypeScript, React, Nextjs, Node, MongoDB, Python, Redis, Docker, Web Socket and real-time scalable web applications. Explore his projects, technical skills, and development journey. Available for freelance and full-time opportunities.';

export const metadata: Metadata = {
  metadataBase: new URL(
    SITE_URL.startsWith('http') ? SITE_URL : `https://${SITE_URL}`
  ),
  title: {
    default: 'Rony Das | DevOps & Full-Stack Developer',
    template: '%s | Rony Das: DevOps & Full-Stack Developer',
  },
  description: SEO_DESCRIPTION,
  applicationName: 'Rony Das Portfolio',
  authors: [{ name: 'Rony Das', url: SITE_URL }],
  creator: 'Rony Das',
  publisher: 'Rony Das',
  formatDetection: { telephone: false, email: false },
  keywords: [
    'Rony Das',
    'ronydas',
    'coder rony',
    'full-stack developer',
    'TypeScript',
    'React',
    'Next.js',
    'Node.js',
    'MongoDB',
    'Python',
    'Redis',
    'Docker',
    'Web Socket',
    'real-time scalable web applications',
    'software engineer portfolio',
    'freelance web developer',
    'developer Bangladesh',
    'Chittagong developer',
    'AWS',
    'DevOps',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_BD',
    url: SITE_URL,
    siteName: 'Rony Das',
    title: 'Rony Das | DevOps & Full-Stack Developer',
    description: SEO_DESCRIPTION,
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'Rony Das - DevOps & Full-Stack Developer',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ronydas',
    creator: '@ronydas',
    title: 'Rony Das - DevOps & Full-Stack Developer',
    description: SEO_DESCRIPTION,
    images: ['/opengraph-image.png'],
  },
  alternates: {
    canonical: SITE_URL,
    languages: { 'x-default': SITE_URL, en: SITE_URL },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },


  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  category: 'technology',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' dir='ltr'>
      <head>
        <PersonJsonLd />
        <WebSiteJsonLd />
      </head>
      <body
        className={`${montserrat.variable} ${poppins.variable} montserrat antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
