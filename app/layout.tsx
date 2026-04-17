import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Hannes | Portfolio Starter',
  description: 'Portfolio starter for Hannes built with Next.js and Tailwind CSS.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
