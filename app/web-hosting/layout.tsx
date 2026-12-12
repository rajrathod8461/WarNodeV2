import type { ReactNode } from "react"
import { buildPageMetadata, buildServicePageSchemas, pageSeo } from "../lib/seo"
import webHostingConfig from "../config/sections/webhosting.json"

export const metadata = buildPageMetadata(pageSeo.webHosting)

export default function WebHostingLayout({ children }: { children: ReactNode }) {
  const plans = webHostingConfig.plans.shared
  const prices = plans.map((p) => p.prices.INR)
  const schema = buildServicePageSchemas({
    path: "/web-hosting",
    name: pageSeo.webHosting.title,
    serviceType: "LiteSpeed NVMe Web Hosting",
    description: pageSeo.webHosting.description,
    breadcrumbName: "Web Hosting",
    areaServed: ["India", "Singapore"],
    lowPrice: Math.min(...prices),
    highPrice: Math.max(...prices),
    offerCount: plans.length,
  })

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {children}
    </>
  )
}
