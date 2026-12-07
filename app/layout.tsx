import type { Metadata, Viewport } from 'next';
import { Bodoni_Moda, Instrument_Sans, JetBrains_Mono } from 'next/font/google';
import 'lenis/dist/lenis.css';
import './globals.css';
import SmoothScroll from '../components/SmoothScroll';

const display = Bodoni_Moda({ subsets: ['latin'], style: ['normal', 'italic'], weight: ['400', '500'], variable: '--font-display', display: 'swap' });
const text = Instrument_Sans({ subsets: ['latin'], variable: '--font-text', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  title: 'MODETRIX: the AI platform for fashion retail',
  description: 'AI across the fashion retail chain, from design to doorstep. Start with MODETRIX Studio: on-model catalogue images from a single product photo.',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: 'MODETRIX: Intelligence for fashion.',
    description: 'Six AI products for fashion retail: Studio, Fit, Style, Size, Insights and Design.',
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
        {children}
      </body>
    </html>
  );
}
