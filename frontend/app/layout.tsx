import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://flutterflirtmail.com'),
  alternates: {
    canonical: '/',
  },
  title: 'FlutterFlirt Mail — Private Business Email for Your Custom Domain',
  description:
    'Ad-free, private business email hosting for your custom domain with fast webmail, encrypted IMAP/SMTP sync, and SPF, DKIM & DMARC authentication.',
  keywords: [
    'business email hosting',
    'custom domain email',
    'private email hosting',
    'ad-free webmail',
    'FlutterFlirt Mail',
    'SPF DKIM DMARC email',
    'IMAP SMTP business mail',
  ],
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
  icons: {
    icon: '/metalogo.png',
    shortcut: '/metalogo.png',
    apple: '/metalogo.png',
  },
  openGraph: {
    title: 'FlutterFlirt Mail — Private Business Email for Your Custom Domain',
    description:
      'Ad-free, private business email hosting for your custom domain with fast webmail, encrypted IMAP/SMTP sync, and SPF, DKIM & DMARC authentication.',
    url: 'https://flutterflirtmail.com',
    siteName: 'FlutterFlirt Mail',
    images: [
      {
        url: '/metalogo.png',
        alt: 'FlutterFlirt Mail Logo',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'FlutterFlirt Mail — Private Business Email for Your Custom Domain',
    description:
      'Ad-free, private business email hosting for your custom domain with fast webmail, encrypted IMAP/SMTP sync, and SPF, DKIM & DMARC authentication.',
    images: ['/metalogo.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'FlutterFlirt Mail',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: 'https://flutterflirtmail.com',
    description:
      'Ad-free, private business email hosting for your custom domain with fast webmail, encrypted IMAP/SMTP sync, and SPF, DKIM & DMARC authentication.',
    publisher: {
      '@type': 'Organization',
      name: 'FlutterFlirt Private Limited',
      url: 'https://flutterflirtmail.com',
      logo: 'https://flutterflirtmail.com/metalogo.png',
    },
  };

  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased font-sans selection:bg-[#0078d4] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
