import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "PrismIT Solutions | Premium Web Development in Dubai, UAE",
  description:
    "Dubai-based web development studio crafting high-performance websites, e-commerce stores, and custom applications for UAE businesses. Fast launch, AED pricing, local support.",
  keywords: [
    "web development Dubai",
    "website design UAE",
    "Shopify Dubai",
    "WordPress UAE",
    "e-commerce Dubai",
    "web agency UAE",
    "PrismIT Solutions",
  ],
  openGraph: {
    title: "PrismIT Solutions | Premium Web Development in Dubai, UAE",
    description:
      "Dubai-based web development studio crafting high-performance websites, e-commerce stores, and custom applications for UAE businesses.",
    type: "website",
    locale: "en_AE",
    siteName: "PrismIT Solutions",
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
      className={`${inter.variable} ${interTight.variable}`}
    >
      <body className="min-h-screen w-full bg-bg text-text-body antialiased flex flex-col overflow-x-hidden">
        <SmoothScrollProvider>
          <ScrollProgress />
          <Navbar />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
          <WhatsAppButton />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
