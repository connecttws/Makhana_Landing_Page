import type { Metadata } from 'next';
import Script from 'next/script';
import { MetaPixelTracker } from '../components/MetaPixelTracker';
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
        {/* Meta Pixel NoScript Fallbacks */}
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=1042303958919095&ev=PageView&noscript=1"
            alt=""
          />
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=1491072329093177&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>

        {children}

        <MetaPixelTracker />

        {/* Meta Pixel Code */}
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '1042303958919095');
              fbq('init', '1491072329093177');
              fbq('track', 'PageView');
            `,
          }}
        />

        {/* BooClient CRM Lead Tracker Integration */}
        <Script
          src="/crm-lead-tracker.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
