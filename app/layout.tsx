import type { Metadata } from "next";
import { Gloria_Hallelujah, Rock_Salt, EB_Garamond  } from "next/font/google";
import "./globals.css";

const gloria = Gloria_Hallelujah({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-gloria',
});

const rockSalt = Rock_Salt({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-rock-salt',
});

export const metadata: Metadata = {
  title: {
    default: 'Srivathsan',
    template: '%s | Sri Vathsan',
  },
  description: 'Quantum Physicist. Computer Scientist.',
  metadataBase: new URL('https://www.vathzen.in'),
  openGraph: {
    title: 'Srivathsan',
    description: 'Quantum Physicist. Computer Scientist.',
    url: 'https://www.vathzen.in',
    siteName: 'Srivathsan\'s Personal Website',
    images: [{url: '/splash.jpg', width: 1000, height: 1000, alt: 'Srivathsan'}],
    type: 'website',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${gloria.variable} ${rockSalt.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>{children}</body>
    </html>
  );
}
