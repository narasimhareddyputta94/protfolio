// src/app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Narasimha Reddy Putta — Data Science Portfolio",
  description: "Production ML, MLOps, and backend at scale.",
  metadataBase: new URL("https://your-domain.com"),
  openGraph: {
    title: "Narasimha Reddy Putta — Data Science Portfolio",
    description: "Production ML, MLOps, and backend at scale.",
    url: "https://your-domain.com",
    siteName: "Narasimha Reddy Putta",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Narasimha Reddy Putta — Data Science Portfolio",
    description: "Production ML, MLOps, and backend at scale.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      // Put font CSS variables on <html> so pseudo-elements & modals inherit correctly
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body
        className={`
          font-sans antialiased min-h-screen h-full
          bg-background text-foreground selection:bg-white/20
        `}
      >
        {/* Sections control their own max-widths (you’re using .section-wrap / .full-bleed) */}
        <main className="w-full px-4">{children}</main>
      </body>
    </html>
  );
}
