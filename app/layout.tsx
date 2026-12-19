import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import {
  LOCALE,
  PAGES,
  SITE_NAME,
  SITE_URL,
  BRAND_URL,
  graph,
  organizationNode,
  websiteNode,
} from "@/lib/seo";

const inter = Inter({ variable: "--font-inter", subsets: ["latin", "greek"] });
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

// Site-wide defaults only. Every indexable route declares its own title,
// description, canonical and OG block via `pageMetadata()` (lib/seo.ts); the
// homepage now does too (app/page.tsx is a server component).
//
// Deliberately NO `alternates.canonical` here: Next inherits it into any
// segment that doesn't override it, which used to silently canonicalise any
// forgotten page to the homepage. A page with no canonical is a lesser evil
// than a page that claims to be a duplicate of `/`.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PAGES.home.title} | adinfinity`,
    template: '%s | adinfinity',
  },
  description: PAGES.home.description,
  applicationName: SITE_NAME,
  category: 'Wedding',
  authors: [{ name: 'adinfinity', url: BRAND_URL }],
  creator: 'adinfinity',
  publisher: 'adinfinity',
  formatDetection: { telephone: false, address: false, email: false },
  openGraph: {
    type: 'website',
    locale: LOCALE,
    siteName: SITE_NAME,
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      // Let Google use full-size image previews and untruncated snippets.
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  verification: {
    google: 'jtMtOJZf8BIpM68R5nn5ZSR4YqqnbplmWlIjHlzPArA',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  // Not locked to 1 — pinch-zoom is an accessibility requirement.
  maximumScale: 5,
  userScalable: true,
  themeColor: '#b8960c',
  colorScheme: 'light',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="el" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen antialiased">
        {/* Site-wide entity graph: emitted on every route so each page ties
            back to the same Organization and WebSite nodes. */}
        <JsonLd data={graph(organizationNode, websiteNode)} />
        {children}
      </body>
    </html>
  );
}
