import type { Metadata, Viewport } from 'next';
import { Bodoni_Moda, Jost, JetBrains_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import 'lenis/dist/lenis.css';
import './globals.css';
import './products.css';
import Motion from '../components/Motion';
import SmoothScroll from '../components/SmoothScroll';

const display = Bodoni_Moda({ subsets: ['latin'], style: ['normal', 'italic'], weight: ['400', '500'], variable: '--font-display', display: 'swap' });
const text = Jost({ subsets: ['latin'], variable: '--font-text', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  title: 'MODETRIX: the AI platform for fashion retail',
  description: 'AI across the fashion retail chain, from design to doorstep. Design shows a sketch as a finished garment and drafts graded patterns for set styles; Studio makes on-model photos from one product photo.',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: 'MODETRIX: Intelligence for fashion.',
    description: 'Six AI products for fashion retail: Design, Insights, Studio, Fit, Size and Style.',
    type: 'website',
    images: ['/media/film-poster.jpg'],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#f5f1ea', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${mono.variable}`}>
      <body>
        <SmoothScroll />
        <Motion>{children}</Motion>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
