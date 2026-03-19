import type { Metadata } from 'next';
import { Space_Grotesk, Source_Code_Pro } from 'next/font/google';

import { SiteShell } from '@/components/site-shell';
import './globals.css';

const sans = Space_Grotesk({
  variable: '--font-space',
  subsets: ['latin'],
});

const mono = Source_Code_Pro({
  variable: '--font-code',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'OneLife Tools',
  description: 'A collection of branded tools for the OneLife team.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${mono.variable} antialiased`}>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
