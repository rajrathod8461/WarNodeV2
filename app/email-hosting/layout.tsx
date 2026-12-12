import type { ReactNode } from "react"
import { buildPageMetadata, buildServicePageSchemas, pageSeo } from "../lib/seo"
import emailConfig from "../config/sections/email.json"

export const metadata = buildPageMetadata(pageSeo.emailHosting)

export default function EmailHostingLayout({ children }: { children: ReactNode }) {
  const plans = emailConfig.plans
  const prices = plans.map((p) => p.price)
  const schema = buildServicePageSchemas({
    path: "/email-hosting",
    name: pageSeo.emailHosting.title,
    serviceType: "Business Email Hosting",
    description: pageSeo.emailHosting.description,
    breadcrumbName: "Email Hosting",
    areaServed: ["India", "Singapore", "Germany"],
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
