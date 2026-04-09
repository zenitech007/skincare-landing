import type { Metadata } from "next";
import { DM_Sans, Outfit } from "next/font/google";
import "./globals.css";

// Modern, warm body font
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: 'swap',
});

// Sleek, geometric heading font
const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: 'swap',
});

// --- COMPREHENSIVE SEO METADATA ---
export const metadata: Metadata = {
  metadataBase: new URL('https://aura-skincare.vercel.app'), // Replace with your actual domain later
  title: {
    default: "Aura | Premium Botanical Skincare",
    template: "%s | Aura Skincare", // Allows child pages to have titles like "Shop | Aura Skincare"
  },
  description: "Transform your daily routine with clean, organic, and highly effective skincare. Discover curated essentials formulated to restore balance and reveal your natural glow.",
  keywords: ["skincare", "organic skincare", "vegan beauty", "clean beauty", "botanical skincare", "Aura skincare"],
  authors: [{ name: "Aura Skincare" }],
  creator: "Aura",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aura-skincare.vercel.app",
    title: "Aura | Premium Botanical Skincare",
    description: "Transform your daily routine with clean, organic, and highly effective skincare.",
    siteName: "Aura Skincare",
    images: [
      {
        // Using the hero image as the default share banner
        url: "https://images.unsplash.com/photo-1615397347253-944ebac26cc5?q=80&w=1200&h=630&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Aura Premium Skincare Products",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aura | Premium Botanical Skincare",
    description: "Transform your daily routine with clean, organic, and highly effective skincare.",
    images: ["https://images.unsplash.com/photo-1615397347253-944ebac26cc5?q=80&w=1200&h=630&auto=format&fit=crop"],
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
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${outfit.variable} font-body bg-brand-50 text-brand-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}