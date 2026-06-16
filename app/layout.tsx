import type { Metadata } from 'next';
import { AppNav } from '@/components/app-nav';
import { nunito } from '@/lib/fonts';
import './globals.css';

export const metadata: Metadata = {
  title: 'Weather Buddy',
  description: 'Weather app for your daily needs',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className={`${nunito.variable} h-full antialiased`}>
      <body className='min-h-full flex flex-col'>
        <AppNav />
        <main className='flex flex-1 flex-col p-4 sm:p-6'>{children}</main>
      </body>
    </html>
  );
}
