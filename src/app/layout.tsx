import type { Metadata } from "next";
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
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased
          min-h-screen bg-background text-foreground
          selection:bg-white/20
        `}
      >
        {/* Removed max-w limit, kept padding */}
        <div className="w-full px-4">
          {children}
        </div>
      </body>
    </html>
  );
}
