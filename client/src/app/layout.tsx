import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import NavigationProgress from '@/components/NavigationProgress';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Addymize Web Solutions',
  description:
    'Addymize Web Solutions builds custom websites, CRM & HRMS software, e-commerce platforms, and ROI-driven digital marketing.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans bg-white text-slate-900 antialiased flex flex-col min-h-screen">
        <NavigationProgress />
        {children}
      </body>
    </html>
  );
}
