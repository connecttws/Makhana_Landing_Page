import type { Metadata } from 'next';
import { ThankYouContent } from '../../components/ThankYouContent';

export const metadata: Metadata = {
  title: 'Thank You | AZ-OG Makhana — Wholesale Makhana Supply',
  description:
    'Thank you for requesting a wholesale makhana quote from AZ-OG Makhana. Direct Grade 6+ raw & flavoured makhana supply from Bihar.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function ThankYouPage() {
  return <ThankYouContent />;
}
