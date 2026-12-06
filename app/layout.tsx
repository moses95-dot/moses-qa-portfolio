import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Moses Nyamekeh | Software QA Portfolio',
  description: 'Software QA portfolio showcasing manual testing, API testing, end-to-end testing and practical quality assurance projects.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
