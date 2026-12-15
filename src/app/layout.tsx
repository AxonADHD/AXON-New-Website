import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import localFont from "next/font/local";
import "@/styles/globals.css";
import { GoogleTracking } from "@/components/analytics/GoogleTracking";
import { MicrosoftClarity } from "@/components/analytics/MicrosoftClarity";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { ElfsightChatbot } from "@/components/layout/ElfsightChatbot";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SeasonalHead } from "@/components/seasonal/SeasonalHead";
import { SeasonalLayer } from "@/components/seasonal/SeasonalLayer";
import { JsonLd } from "@/components/ui/JsonLd";
import { ScrollEffects } from "@/components/ui/ScrollEffects";
import { site } from "@/content/site";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";

// Two families: Manrope for headings and display figures, Roboto for all other text (body, nav, buttons, forms, footer). Both are variable fonts.
// Manrope is served from the project (src/fonts, SIL Open Font License): a failed Google Fonts download can't swap headings to the Arial fallback.
const manrope = localFont({ src: "../fonts/manrope-latin-variable.woff2", weight: "200 800", variable: "--font-manrope", display: "swap" });
const roboto = Roboto({ subsets: ["latin"], variable: "--font-roboto", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Online ADHD Testing for Adults | Diagnosis in Days | AXON", template: "%s | AXON ADHD" },
  description:
    "FDA-cleared online ADHD testing for adults. Free screening, expert evaluation, and an official diagnosis in days—not months. Start your free ADHD test today.",
  applicationName: site.name,
  openGraph: { siteName: site.name, type: "website", locale: "en_US", images: [{ url: site.ogImage, width: 1672, height: 941 }] },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = { themeColor: "#2578CA", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${manrope.variable} ${roboto.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <SeasonalHead />
        <a
          href="#content"
          className="sr-only z-[100] rounded-pill bg-primary px-5 py-3 font-medium text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <div data-site-header className="sticky top-0 z-40">
          <AnnouncementBar />
          <Header />
        </div>
        <main id="content" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
        <ScrollEffects />
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <GoogleTracking />
        <MicrosoftClarity />
        <ElfsightChatbot />
        <SeasonalLayer />
      </body>
    </html>
  );
}
