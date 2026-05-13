import './globals.css';
import type { Metadata } from 'next';
import Stars from '@/components/Stars';

export const metadata: Metadata = {
  title: 'Tenang — Awak Tak Sorang',
  description: 'Untuk semua yang menangis sorang pukul 3 pagi. Mental health companion for Malaysian youth.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ms">
      <body>
        <Stars />
        {children}
      </body>
    </html>
  );
}
