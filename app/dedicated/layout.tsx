import type { ReactNode } from "react"
import { buildPageMetadata, pageSeo } from "../lib/seo"
import { siteMetadata } from "../lib/site-metadata"
import dediConfig from "../config/sections/dedicated.json"

export const metadata = buildPageMetadata(pageSeo.dedicated)

export default function DedicatedLayout({ children }: { children: ReactNode }) {
  const allPlans = Object.values(dediConfig.plans).flat()
  const numericPrices = allPlans.map((p) =>
    Number(p.price.replace(/[^0-9.]/g, ""))
  )
  const dedicatedSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${siteMetadata.url}/dedicated#service`,
        name: pageSeo.dedicated.title,
        serviceType: "Bare-Metal Dedicated Server Hosting",
        url: `${siteMetadata.url}/dedicated`,
        description: pageSeo.dedicated.description,
        provider: { "@id": `${siteMetadata.url}/#organization` },
        areaServed: { "@type": "Place", name: "Frankfurt, Germany" },
        termsOfService: `${siteMetadata.url}/terms`,
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "INR",
          lowPrice: String(Math.min(...numericPrices)),
          highPrice: String(Math.max(...numericPrices)),
          offerCount: allPlans.length,
          offers: allPlans.map((p) => ({
            "@type": "Offer",
            name: `${p.name} (${p.cpuDetail}, ${p.cpu}, ${p.ram} ${p.ramDetail}, ${p.storage} ${p.storageDetail})`,
            price: String(Number(p.price.replace(/[^0-9.]/g, ""))),
            priceCurrency: "INR",
            url: `${siteMetadata.url}/dedicated`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteMetadata.url },
          { "@type": "ListItem", position: 2, name: "Dedicated Servers", item: `${siteMetadata.url}/dedicated` },
        ],
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dedicatedSchema) }}
      />
      {children}
    </>
  )
}
