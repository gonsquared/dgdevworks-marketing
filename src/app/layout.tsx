import type { Metadata } from "next";
import { Big_Shoulders, Figtree } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { PortfolioDisclosureModal } from "@/components/layout/PortfolioDisclosureModal";
import { JsonLd } from "@/components/JsonLd";
import { themeInitScript } from "@/lib/theme";
import { travelAgencyJsonLd, websiteJsonLd } from "@/lib/seo";
import { getGaId, getGoogleVerification, getSiteUrl } from "@/lib/env";
import { business } from "@/data/business";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
});

const bigShoulders = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
  // next/font has no metric overrides for Big Shoulders, so fall back to a
  // condensed system face instead of a mis-sized generic sans.
  adjustFontFallback: false,
  fallback: ["Arial Narrow", "Roboto Condensed", "sans-serif-condensed", "sans-serif"],
});

const siteUrl = getSiteUrl();
const googleVerification = getGoogleVerification();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${business.brandName} | ${business.tagline}`,
    template: `%s | ${business.brandName}`,
  },
  description: business.metaDescription,
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gaId = getGaId();

  return (
    <html
      lang="en-PH"
      className={`${figtree.variable} ${bigShoulders.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Blocking theme-init script: sets data-theme before first paint to
            avoid a flash of incorrect theme. Static constant string, not
            user-controlled — see src/lib/theme.ts. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <JsonLd data={websiteJsonLd()} />
        <JsonLd data={travelAgencyJsonLd()} />
      </head>
      <body className="min-h-full flex flex-col font-sans" suppressHydrationWarning>
        <Nav />
        <PortfolioDisclosureModal />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />

        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
