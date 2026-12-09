import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "iGaming Awards",
  description:
    "Awards website for the iGaming Afrika Summit Awards ceremony 2027",
  icons: {
    icon: "/iGaming-Logo-icon-2.webp",
  },
};

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID!;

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
        <SmoothScroll />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
