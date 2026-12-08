import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';

export const metadata: Metadata = {
  title: 'AZ-OG Makhana — Healthy Bites, Happier You | Pure Mithila Fox Nuts',
  description:
    'AZ-OG Makhana — Pure, extra-crunchy Jumbo Fox Nuts direct from farmers in Mithila. 0% trans fat, gluten free, sugar free, rich in nutrition & protein.',
  openGraph: {
    title: 'AZ-OG Makhana — Healthy Bites, Happier You',
    description:
      'Direct-from-farmer jumbo Fox Nuts from Bihar. 0% trans fat, low GI, crisp & pure.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AZ-OG Makhana — Healthy Bites, Happier You',
    description:
      'Direct-from-farmer jumbo Fox Nuts from Bihar. 0% trans fat, low GI, crisp & pure.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        {/* Direct Google Fonts Links: Plus Jakarta Sans (Fine & Luxury) + Montserrat */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400;1,500;1,600&family=Montserrat:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen w-full max-w-full overflow-x-clip bg-[#FFF8F1] text-[#222222] font-sans antialiased selection:bg-[#FFE0B2] selection:text-[#E65100]">
        {children}

        {/* BooClient CRM Lead Tracker Integration */}
        <Script
          src="/crm-lead-tracker.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
