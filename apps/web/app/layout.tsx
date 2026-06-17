import type { Metadata } from 'next';
import Link from 'next/link';
import { Outfit } from 'next/font/google';
import { MotionProvider } from '@/components/motion';
import { HeaderActions, HeaderNavLinks } from '@/components/layout/HeaderActions';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Creaap — Ecosistema creativo',
  description: 'Descubre talento, conecta y crece como artista',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={outfit.variable}>
      <body>
        <MotionProvider>
        <header className="border-b border-[#E4DDD4] bg-[#F7F4EE]/90 backdrop-blur-sm sticky top-0 z-10">
          <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
            <Link href="/" className="text-xl font-semibold tracking-tight text-ink shrink-0">
              Creaap
            </Link>
            <div className="flex items-center gap-4 sm:gap-6">
              <HeaderNavLinks />
              <HeaderActions />
            </div>
          </div>
        </header>
        {children}
        </MotionProvider>
      </body>
    </html>
  );
}
