import type { Metadata } from 'next';
import { Space_Grotesk, Source_Code_Pro } from 'next/font/google';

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
  title: 'OneLife QR Codes',
  description: 'Generate branded OneLife QR codes as PNG or JPG downloads.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${mono.variable} antialiased`}>{children}</body>
    </html>
  );
}
