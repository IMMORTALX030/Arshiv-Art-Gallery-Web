import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import { Providers } from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollUtils from "@/components/ScrollUtils";
import PageTransition from "@/components/PageTransition";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aura Art Studio | Premium Fine Art Classes & Portfolio Development",
  description: "Discover your creative voice at Aura Art Studio. We offer elegant and structured art classes in watercolor, acrylics, oils, charcoal, and sketching for children, teens, and adults. Professional portfolio prep for art school admissions.",
  keywords: "art classes, watercolor painting, oil painting courses, charcoal drawing, portfolio preparation, Kolkata art studio, online art lessons, adult art classes, kids drawing school",
  authors: [{ name: "Ananya Sen" }],
  openGraph: {
    title: "Aura Art Studio | Fine Art Classes & Portfolio Development",
    description: "Discover your creative voice. Structured, elegant art classes in watercolors, acrylics, oils, charcoal, and sketching for all ages.",
    type: "website",
    locale: "en_US",
    siteName: "Aura Art Studio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aura Art Studio | Fine Art Classes",
    description: "Elegant and structured art training in watercolor, acrylics, oils, sketching, and charcoal for children, teens, and adults.",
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
      className={`${playfair.variable} ${outfit.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans bg-brand-cream text-brand-charcoal dark:bg-brand-cream-dark dark:text-brand-charcoal-light">
        <Providers>
          <ScrollUtils />
          <Header />
          <PageTransition>
            <main className="flex-grow flex flex-col">{children}</main>
          </PageTransition>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
