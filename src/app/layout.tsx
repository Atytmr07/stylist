import type { Metadata } from "next";
import { Playfair_Display, Lora } from "next/font/google";
import "./globals.css";
import { Noise } from "@/components/ui/Noise";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Stylist - AI-Powered Personal Stylist",
  description: "Brutal honesty about your outfits. Smart shopping advice. All in your pocket. The premier AI stylist app for men.",
  keywords: ["AI Stylist", "Men's Fashion", "Outfit Generator", "Wardrobe App", "Style Analysis"],
  icons: {
    icon: '/logo.jpeg',
    shortcut: '/logo.jpeg',
    apple: '/logo.jpeg',
  },
  openGraph: {
    title: "The Stylist - AI-Powered Personal Stylist",
    description: "Brutal honesty about your outfits. Smart shopping advice. All in your pocket.",
    url: 'https://thestylist.app', // update with actual URL when deployed
    siteName: 'The Stylist',
    images: [
      {
        url: '/logo.jpeg',
        width: 800,
        height: 600,
      }
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "The Stylist",
    description: "The premier AI stylist app for men.",
    images: ['/logo.jpeg'],
  },
};

// JSON-LD Schema based on SEO architect skill
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "The Stylist",
  "operatingSystem": "iOS",
  "applicationCategory": "LifestyleApplication",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  },
  "description": "Brutal honesty about your outfits. Smart shopping advice. All in your pocket.",
  "image": "https://thestylist.app/logo.jpeg"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${lora.variable} antialiased`}>
        <Noise />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
