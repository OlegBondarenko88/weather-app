import type { Metadata } from 'next';
import { AppInit } from '@/components/AppInit';
import { AppNav } from '@/components/AppNav';
import { nunito } from '@/styles/fonts';
import './globals.css';

export const metadata: Metadata = {
  title: 'Weather 98',
  description: 'Weather app for your daily needs',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className={`${nunito.variable} h-full`}>
      <body className='min-h-full flex flex-col'>
        <AppInit />
        <AppNav />
        <main className='flex flex-1 flex-col p-4 sm:p-6'>{children}</main>
      </body>
    </html>
  );
}
