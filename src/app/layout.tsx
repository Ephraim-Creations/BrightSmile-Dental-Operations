import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { ClinicProviders } from '@/components/ClinicProviders';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} scroll-smooth`}>
      <body className="antialiased bg-white text-slate-900 selection:bg-blue-600 selection:text-white">
        <ClinicProviders>{children}</ClinicProviders>
      </body>
    </html>
  );
}
