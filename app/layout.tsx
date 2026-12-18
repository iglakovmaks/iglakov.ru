import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#ffffff',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://iglakov.ru'),
  title: {
    default: 'iglakovmaks — digital products',
    template: '%s — iglakovmaks',
  },
  description: 'Apps for macOS and Windows, plus technical articles and experiments in machine learning by iglakovmaks.',
  openGraph: {
    title: 'iglakovmaks — digital products',
    description: 'Apps and notes on machine learning by iglakovmaks.',
    url: 'https://iglakov.ru',
    siteName: 'iglakovmaks',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
