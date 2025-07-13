import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import Script from 'next/script';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Code Clash - Season 4 | University Coding Competition',
  description: 'Join Code Clash Season 4 - The ultimate university coding competition organized by Department of Computer Science, Riphah International College. Register now for July 29, 2025!',
  keywords: ['Code Clash', 'coding competition', 'university', 'programming', 'Riphah International College', 'computer science'],
  authors: [{ name: 'Department of Computer Science' }],
  creator: 'Riphah International College',
  publisher: 'Riphah International College',
  icons: {
    icon: '/CC-Logo.png',
    shortcut: '/CC-Logo.png',
    apple: '/CC-Logo.png',
  },
  openGraph: {
    title: 'Code Clash - Season 4 | University Coding Competition',
    description: 'Join Code Clash Season 4 - The ultimate university coding competition. Register now for July 29, 2025!',
    url: 'https://codeclash-season4.vercel.app',
    siteName: 'Code Clash Season 4',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Code Clash Season 4',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Code Clash - Season 4 | University Coding Competition',
    description: 'Join Code Clash Season 4 - The ultimate university coding competition. Register now for July 29, 2025!',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="min-h-screen bg-background text-foreground">
            <Navbar />
            <main className="pt-16">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
        
        {/* Google Analytics */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GA_MEASUREMENT_ID');
          `}
        </Script>
      </body>
    </html>
  );
}