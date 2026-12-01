import type { Metadata, Viewport } from "next";
import { Geist_Mono, Orbitron, Plus_Jakarta_Sans, Quicksand } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./components/theme-provider";
import { LayoutWrapper } from "./components/layout-wrapper";
import { LanguageProvider } from "./contexts/LanguageContext";
import CookieConsent from "./components/CookieConsent";
import ChristmasSnowfall from "./components/ChristmasSnowfall";
import { Analytics } from "@vercel/analytics/next"
import { siteMetadata } from "./lib/site-metadata"
import { serviceListSchema } from "./lib/seo"

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
  preload: true,
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: siteMetadata.themeColor },
    { media: "(prefers-color-scheme: dark)", color: siteMetadata.themeColor }
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.url),
  title: {
    default: siteMetadata.title,
    template: `%s | ${siteMetadata.name}`,
  },
  description: siteMetadata.description,
  keywords: [
    "WarNodes",
    "WarNodes hosting",
    "minecraft hosting India",
    "VPS hosting India",
    "discord bot hosting",
    "web hosting India",
    "game server hosting",
    "Gen4 NVMe hosting",
    "WarShield DDoS protection",
    "low latency hosting India",
    "Pterodactyl hosting",
    "cloud hosting",
    "developer hosting",
  ],
  authors: [{ name: siteMetadata.name }],
  creator: siteMetadata.name,
  publisher: siteMetadata.name,
  category: "Game Hosting & Server Solutions",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteMetadata.url,
    siteName: siteMetadata.siteName,
    title: siteMetadata.ogTitle,
    description: siteMetadata.ogDescription,
    images: [siteMetadata.ogImage],
  },
  twitter: {
    card: "summary",
    title: siteMetadata.ogTitle,
    description: siteMetadata.ogDescription,
    images: [siteMetadata.logoUrl],
  },
  robots: {
    index: true,
    follow: true,
    noarchive: false,
    nosnippet: false,
    noimageindex: false,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  verification: {
    google: "vzsKvhNUgAPlCbf1annB0Sl-bttSFos87mhOyQSU2aY", 
  },

  applicationName: siteMetadata.name,
  referrer: "origin-when-cross-origin",

  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: siteMetadata.logoPath, sizes: "32x32", type: "image/png" },
      { url: siteMetadata.logoPath, sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: siteMetadata.logoPath, sizes: "180x180", type: "image/png" }],
    shortcut: siteMetadata.logoPath,
  },

  alternates: {
    canonical: siteMetadata.url,
  },
  other: {
    "msapplication-TileColor": siteMetadata.themeColor,
    "msapplication-config": "/browserconfig.xml",
    "terms-of-service": `${siteMetadata.url}/terms`,
    "privacy-policy": `${siteMetadata.url}/policy`,
  },
};
// yo yo, wassup, ma name is big A aka the big ANTHONYYYYYYYYYYYYYYYYYY. like my work so far? rate it a 5 star on BBB pweaseeeeeeeeee
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="text-scale" content="scale" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="WarNodes" />
        <meta name="crawl-delay" content="10" />
        <meta name="revisit-after" content="7 days" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": `${siteMetadata.url}/#website`,
                  "url": siteMetadata.url,
                  "name": siteMetadata.name,
                  "description": siteMetadata.description,
                  "publisher": { "@id": `${siteMetadata.url}/#organization` },
                },
                {
                  "@type": "Organization",
                  "@id": `${siteMetadata.url}/#organization`,
                  "name": siteMetadata.name,
                  "url": siteMetadata.url,
                  "logo": siteMetadata.logoUrl,
                  "description": siteMetadata.description,
                  "areaServed": "IN",
                  "sameAs": [
                    "https://dcd.gg/warnode",
                    "https://www.youtube.com/@war-node",
                    "https://www.instagram.com/war_nodes",
                  ],
                  "contactPoint": {
                    "@type": "ContactPoint",
                    "contactType": "customer service",
                    "availableLanguage": "English",
                    "url": `${siteMetadata.url}/contact`,
                  },
                  "termsOfService": `${siteMetadata.url}/terms`,
                  "privacyPolicy": `${siteMetadata.url}/policy`,
                },
                {
                  "@type": "ItemList",
                  "name": "WarNodes Hosting Services",
                  "itemListElement": serviceListSchema.map((service, index) => ({
                    "@type": "ListItem",
                    "position": index + 1,
                    "name": service.name,
                    "url": service.url,
                  })),
                },
              ],
            })
          }}
        />
      </head>
      <body
        className={`${plusJakarta.variable} ${geistMono.variable} ${orbitron.variable} ${quicksand.variable} antialiased min-h-screen bg-white dark:bg-[#05060a] text-gray-900 dark:text-white font-sans transition-colors duration-300`}
        suppressHydrationWarning
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <LanguageProvider>
            <ChristmasSnowfall />
            <LayoutWrapper>
              {children}
              <Analytics />
            </LayoutWrapper>
            <CookieConsent />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
