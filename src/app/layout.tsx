import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Navbar from "@/components/core/Navbar";
import Footer from "@/components/core/Footer";
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from "@vercel/analytics/next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "LINEAR | Modern Essential Clothing",
    template: "%s | LINEAR",
  },
  description:
    "Discover LINEAR modern essentials, refined outerwear, premium basics, shoes, and accessories for everyday wear.",
  applicationName: "LINEAR",
  keywords: [
    "LINEAR",
    "modern clothing",
    "essential clothing",
    "outerwear",
    "t-shirt",
    "shoes",
    "accessories",
  ],
  authors: [{ name: "LINEAR" }],
  creator: "LINEAR",
  publisher: "LINEAR",
  openGraph: {
    title: "LINEAR | Modern Essential Clothing",
    description:
      "Premium basics, refined outerwear, shoes, and accessories for everyday wear.",
    url: "/",
    siteName: "LINEAR",
    images: [
      {
        url: "/asset/hero-model-2.jpg",
        width: 1200,
        height: 630,
        alt: "LINEAR modern formal collection",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LINEAR | Modern Essential Clothing",
    description:
      "Premium basics, refined outerwear, shoes, and accessories for everyday wear.",
    images: ["/asset/hero-model-2.jpg"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full scroll-smooth",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        inter.variable
      )}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
