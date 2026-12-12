import type { ReactNode } from "react"
import { buildPageMetadata, pageSeo } from "../lib/seo"
import { siteMetadata } from "../lib/site-metadata"
import vpsConfig from "../config/sections/vps.json"

export const metadata = buildPageMetadata(pageSeo.vps)

export default function VpsLayout({ children }: { children: ReactNode }) {
  const allPlans = Object.values(vpsConfig.plans).flat()
  const prices = allPlans.map((p) => p.prices.INR)
  const vpsSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${siteMetadata.url}/vps#service`,
        name: pageSeo.vps.title,
        serviceType: "Virtual Private Server (VPS) Hosting",
        url: `${siteMetadata.url}/vps`,
        description: pageSeo.vps.description,
        provider: { "@id": `${siteMetadata.url}/#organization` },
        areaServed: [
          { "@type": "City", name: "Mumbai" },
          { "@type": "City", name: "Delhi" },
          { "@type": "City", name: "Hyderabad" },
          { "@type": "Country", name: "Singapore" },
          { "@type": "City", name: "Frankfurt" },
        ],
        termsOfService: `${siteMetadata.url}/terms`,
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "INR",
          lowPrice: String(Math.min(...prices)),
          highPrice: String(Math.max(...prices)),
          offerCount: allPlans.length,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteMetadata.url },
          { "@type": "ListItem", position: 2, name: "VPS Hosting", item: `${siteMetadata.url}/vps` },
        ],
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(vpsSchema) }}
      />
      {children}
    </>
  )
}
