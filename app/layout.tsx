import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { Toaster } from 'sonner';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Aether Jobs — Find Your Dream Career',
    template: '%s | Aether Jobs',
  },
  description: 'Aether Jobs connects top talent with world-class companies. Browse 50,000+ jobs, build your profile, and land your dream role.',
  keywords: ['jobs', 'hiring', 'recruitment', 'career', 'tech jobs', 'remote work'],
  openGraph: {
    title: 'Aether Jobs — Find Your Dream Career',
    description: 'Connect with top companies and find your dream role.',
    type: 'website',
  },
};

import { ThemeProvider } from '@/components/ThemeProvider';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${GeistSans.variable} ${GeistMono.variable} ${inter.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              className: 'bg-bg-elevated border-border-default text-text-primary',
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
