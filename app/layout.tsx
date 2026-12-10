import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, SITE_NAME, SITE_URL, siteJsonLd } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

// Site-wide defaults. Wording, keywords and share previews live in lib/seo.ts.
export const metadata: Metadata = {
  ...pageMetadata({ title: SITE_NAME, path: "/" }),
  metadataBase: new URL(SITE_URL),
  // Each page sets its own canonical link, so error pages never claim the home page's.
  alternates: undefined,
  applicationName: SITE_NAME,
  creator: "iGaming AFRIKA Summit",
  publisher: "iGaming AFRIKA Summit",
  category: "events",
  formatDetection: { telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/iga-favicon.png",
    apple: "/apple-touch-icon.png",
  },
};

// const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID!;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ colorScheme: "dark" }}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Google Analytics */}
        {/*<Script*/}
        {/*  src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}*/}
        {/*  strategy="afterInteractive"*/}
        {/*/>*/}

        {/*<Script id="google-analytics" strategy="afterInteractive">*/}
        {/*  {`*/}
        {/*    window.dataLayer = window.dataLayer || [];*/}
        {/*    function gtag(){dataLayer.push(arguments);}*/}
        {/*    gtag('js', new Date());*/}
        {/*    gtag('config', '${GA_ID}');*/}
        {/*  `}*/}
        {/*</Script>*/}
        <JsonLd data={siteJsonLd} />
        <SmoothScroll />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
