import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

const geist = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Arcart — Create Your Banner",
    template: "%s | Arcart",
  },
  description: "Create beautiful personalized banners with Arcart.",
  applicationName: "Arcart",

  keywords: [
    "banner generator",
    "profile banner",
    "social banner",
    "custom banner",
    "Arcart",
  ],

  authors: [
    {
      name: "Arcart",
    },
  ],

  creator: "Arcart",

  openGraph: {
    title: "Arcart — Create Your Banner",
    description: "Create beautiful personalized banners in seconds.",
    type: "website",
    siteName: "Arcart",
  },

  twitter: {
    card: "summary_large_image",
    title: "Arcart — Create Your Banner",
    description: "Create beautiful personalized banners in seconds.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geist.variable} ${geistMono.variable} min-h-screen bg-background font-sans text-foreground antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
