import type { ReactNode } from "react"
import { buildPageMetadata, buildServicePageSchemas, pageSeo } from "../lib/seo"
import databaseConfig from "../config/sections/database.json"

export const metadata = buildPageMetadata(pageSeo.databaseHosting)

export default function DatabaseHostingLayout({ children }: { children: ReactNode }) {
  const plans = databaseConfig.plans.standard
  const prices = plans.map((p) => p.prices.INR)
  const schema = buildServicePageSchemas({
    path: "/database-hosting",
    name: pageSeo.databaseHosting.title,
    serviceType: "Managed Database Hosting",
    description: pageSeo.databaseHosting.description,
    breadcrumbName: "Database Hosting",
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
