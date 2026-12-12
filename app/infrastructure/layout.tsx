import type { ReactNode } from "react"
import { buildBreadcrumbSchema, buildPageMetadata, pageSeo } from "../lib/seo"

export const metadata = buildPageMetadata(pageSeo.infrastructure)

export default function InfrastructureLayout({ children }: { children: ReactNode }) {
  const schema = buildBreadcrumbSchema([{ name: "Infrastructure", path: "/infrastructure" }])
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
