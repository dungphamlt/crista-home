import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Crista Home Admin',
  description: 'Crista Home CMS - Admin Dashboard',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
