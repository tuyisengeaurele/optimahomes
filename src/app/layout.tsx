import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { auth } from "@/lib/auth";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import SplashScreen from "@/components/layout/SplashScreen";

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
  title: {
    template: "%s | OptimaHomes",
    default: "OptimaHomes — Your Trusted Real Estate Partner in Rwanda",
  },
  description:
    "Discover premium properties for sale and rent across Rwanda. OptimaHomes connects you with luxury homes, apartments, and villas in Kigali and beyond.",
  keywords: ["real estate Rwanda", "property Kigali", "homes for sale Rwanda", "rent apartment Kigali", "OptimaHomes"],
  authors: [{ name: "OptimaHomes" }],
  creator: "OptimaHomes",
  openGraph: {
    type: "website",
    locale: "en_RW",
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: "OptimaHomes",
    title: "OptimaHomes — Premium Real Estate in Rwanda",
    description: "Discover exceptional properties for sale and rent across Rwanda.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "OptimaHomes" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "OptimaHomes — Premium Real Estate in Rwanda",
    description: "Discover exceptional properties for sale and rent across Rwanda.",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0D2137",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await auth();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <SplashScreen />
        <Navbar user={session?.user} />
        <main className="flex-1 pt-16 md:pt-20">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
