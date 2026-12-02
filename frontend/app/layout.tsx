import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://flutterflirtmail.com'),
  title: 'FlutterFlirt Mail — Private Business Email for Your Custom Domain',
  description:
    'Ad-free, private business email hosting for your custom domain with fast webmail, encrypted IMAP/SMTP sync, and SPF, DKIM & DMARC authentication.',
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
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased font-sans selection:bg-[#0078d4] selection:text-white">
        {children}
      </body>
    </html>
  );
}
