import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'STVC New Year Treats Mobile',
  description: 'Sweet New Year, Happy Together - ระบบสั่งจองเบเกอรี่เทศกาลปีใหม่',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body className="min-h-screen flex items-center justify-center bg-gray-200 p-4">
        {children}
      </body>
    </html>
  );
}
