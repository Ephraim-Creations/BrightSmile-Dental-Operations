import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { ClinicProviders } from '@/components/ClinicProviders';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0a4da2',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://brightsmile-dental-operations.vercel.app'),
  title: 'DENPEDENT DENTAL CARE | Quality & Affordable Dental Clinic in Makongeni, Thika',
  description:
    'At DENPEDENT Dental Care in Makongeni, Thika (opposite Family Bank), we provide high-quality, affordable, and compassionate dental check-ups, teeth cleaning, fillings, extractions, root canals, braces, crowns, dentures, and cosmetic dentistry. Call 0714 955654.',
  keywords: [
    'Denpedent Dental Care',
    'Dentist in Makongeni Thika',
    'Dental clinic Thika',
    'Teeth cleaning Thika',
    'Braces Makongeni',
    'Dental crowns Kenya',
    'Tooth replacement Thika',
  ],
  openGraph: {
    title: 'DENPEDENT DENTAL CARE | Makongeni, Thika',
    description:
      'High-quality, affordable, and compassionate dental services in Makongeni, Thika (opposite Family Bank). Call or WhatsApp 0714 955654.',
    type: 'website',
    locale: 'en_KE',
  },
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'Dentist',
  name: 'DENPEDENT DENTAL CARE',
  description:
    'High-quality, affordable, and compassionate dental services for individuals and families in Makongeni, Thika.',
  telephone: '+254714955654',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Market Plaza, First Floor, 12th Street, Opposite Family Bank',
    addressLocality: 'Makongeni, Thika',
    addressCountry: 'KE',
  },
  sameAs: ['https://www.facebook.com/profile.php?id=61592133029850'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} scroll-smooth`}>
      <body className="antialiased bg-white text-slate-900 selection:bg-blue-700 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <ClinicProviders>{children}</ClinicProviders>
      </body>
    </html>
  );
}
