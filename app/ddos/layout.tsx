import type { ReactNode } from "react"
import { buildPageMetadata, buildServicePageSchemas, pageSeo } from "../lib/seo"
import ddosConfig from "../config/sections/ddos.json"

export const metadata = buildPageMetadata(pageSeo.warShield)

export default function WarShieldLayout({ children }: { children: ReactNode }) {
  const plans = ddosConfig.plans
  const prices = plans.map((p) => p.prices.INR)
  const schema = buildServicePageSchemas({
    path: "/ddos",
    name: pageSeo.warShield.title,
    serviceType: "DDoS Protection Proxy Service",
    description: pageSeo.warShield.description,
    breadcrumbName: "WarShield DDoS Protection",
    areaServed: ["Mumbai", "Singapore"],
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
