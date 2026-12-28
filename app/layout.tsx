import type { Metadata } from 'next';
import { Inter, Cormorant_Garamond, Noto_Kufi_Arabic } from 'next/font/google';
import { LocaleProvider } from '@/components/locale-provider';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { Toaster } from '@/components/ui/toaster';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-display',
  display: 'swap',
});

const kufi = Noto_Kufi_Arabic({
  subsets: ['arabic'],
  variable: '--font-arabic',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://gptproacademy.com'),
  title: {
    default: 'GPT Academy — Global Professional Training Academy',
    template: '%s | GPT Academy',
  },
  description:
    'Professional training in therapeutic arts, wellness practices, business skills and digital commerce. International standards, bilingual delivery in English and Arabic.',
  keywords: ['professional training', 'GPT Academy', 'vocational education', 'hijama training', 'massage courses'],
  openGraph: {
    type: 'website',
    siteName: 'GPT Academy',
    title: 'GPT Academy — Global Professional Training Academy',
    description: 'Professional education, international standards.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${inter.variable} ${cormorant.variable} ${kufi.variable}`}>
      <body className="font-sans">
        <LocaleProvider>
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main className="flex-1 pt-16">{children}</main>
            <SiteFooter />
          </div>
          <Toaster />
        </LocaleProvider>
      </body>
    </html>
  );
}
