import type { Metadata, Viewport } from 'next';
import '@fontsource/bodoni-moda/400.css';
import '@fontsource/bodoni-moda/400-italic.css';
import '@fontsource-variable/manrope';
import '@fontsource/jetbrains-mono/500.css';
import './globals.css';

const site = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: 'TARAVEL | Indian craft, cut for everywhere. A fashion-tech store concept by Claraverse',
  description: 'A scrollytelling womenswear store with virtual try-on, a fit finder, live WebGL fabric and shoppable lookbooks, priced for India, the US and Europe. A concept designed and built by Claraverse.',
  icons: { icon: '/favicon.svg' },
  openGraph: { title: 'TARAVEL | Fashion meets technology', description: 'Virtual try-on, fit finder, WebGL fabric and shoppable lookbooks. A Claraverse concept store.', images: [{ url: '/og.png', width: 1200, height: 630 }], type: 'website' },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/' },
};
export const viewport: Viewport = { themeColor: '#181512' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
