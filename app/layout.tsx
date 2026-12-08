import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost, Pinyon_Script } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyOrderBar } from "@/components/StickyOrderBar";
import { site, instagramUrl } from "@/content/site";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--font-script", display: "swap" });
const jost = Jost({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jost", display: "swap" });

const description = `Handmade, 100% eggless cakes in ${site.city}: bento cakes, birthday and theme cakes, red velvet, mava and custom designs. Pre-order ${site.preorder} ahead.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Eggless custom cakes in ${site.city}`, template: `%s | ${site.name}` },
  description,
  openGraph: { type: "website", siteName: site.name, title: `${site.name}: ${site.tagline}`, description, locale: "en_IN", images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#6E1A2C", width: "device-width", initialScale: 1 };

// Sirf pakki baatein. Phone, address tab tak nahi jab tak owner na de.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: site.name,
  url: site.url,
  slogan: site.tagline,
  areaServed: site.city,
  sameAs: [instagramUrl],
  ...(site.whatsapp ? { telephone: `+${site.whatsapp}` } : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${cormorant.variable} ${jost.variable} ${script.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 btn btn-wine">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <StickyOrderBar />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
