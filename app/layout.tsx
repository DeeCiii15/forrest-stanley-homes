import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Jost, Newsreader } from "next/font/google";
import { Suspense } from "react";
import { JsonLd } from "@/components/json-ld";
import { MobileCallBar, SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { agentJsonLd, site, siteUrl } from "@/lib/site";
import "./globals.css";

const display = Newsreader({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-display",
});

const sans = Jost({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source",
});

const homeTitle = "Forrest Stanley, REALTOR in Florence, South Carolina";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: homeTitle,
    template: `%s | ${site.name}`,
  },
  description:
    "Forrest Stanley is a REALTOR and real estate agent in Florence, South Carolina. He helps people buy and sell homes across the Pee Dee.",
  applicationName: site.name,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f5f2",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-paper focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <style>{`
          @supports (animation-timeline: scroll()) {
            header.is-overlay {
              border-bottom: 1px solid transparent;
              animation: header-solid linear both;
              animation-timeline: scroll(root block);
              animation-range: 12px 80px;
            }
            header.is-overlay .brand-mark {
              animation: mark-solid linear both;
              animation-timeline: scroll(root block);
              animation-range: 12px 80px;
            }
          }
          @keyframes header-solid {
            to {
              background-color: #f6f5f2;
              color: #161513;
              border-bottom-color: #e3e0d8;
            }
          }
          @keyframes mark-solid {
            from {
              filter: brightness(0) invert(1);
            }
            to {
              filter: none;
            }
          }
        `}</style>
        <JsonLd data={agentJsonLd()} />
        <Suspense
          fallback={
            <div className="h-[4.5rem] border-b border-line bg-paper" />
          }
        >
          <SiteHeader />
        </Suspense>
        <main id="content" className="flex-1 pt-16 pb-[calc(5rem+env(safe-area-inset-bottom))] lg:pb-0">
          {children}
        </main>
        <SiteFooter />
        <MobileCallBar />
        <Analytics />
      </body>
    </html>
  );
}
