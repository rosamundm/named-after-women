import type React from 'react';
import { FC } from 'react';
import type { Metadata } from 'next';
import localFont from 'next/font/local';
import '@/styles/globals.css';
import Footer from '@/components/ui/footer';
import Navbar from '@/components/ui/navbar';
import { ThemeProvider } from "@/components/ui/theme/theme-provider"

const fixel = localFont({
  src: [
    {
      path: '../public/fonts/FixelText-Regular.woff2',
      weight: '400'
    },
  ],
  variable: '--font-fixel'
})


export const metadata: Metadata = {
  title: 'Named After Women: Mapping out women\'s history in Berlin',
  description: 'Mapping out women\'s history in Berlin',
};

const RootLayout: FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
     <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
          crossOrigin=""
        />
      </head>
      <body className={fixel.className}>
        <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
        >
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="content flex-1">{children}</main>
          <Footer />
        </div>
      </ThemeProvider>
      </body>
    </html>
  );
};

export default RootLayout;
