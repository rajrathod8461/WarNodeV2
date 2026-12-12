import type { ReactNode } from "react"
import { buildBreadcrumbSchema, buildPageMetadata, pageSeo } from "../lib/seo"

export const metadata = buildPageMetadata(pageSeo.team)

export default function TeamLayout({ children }: { children: ReactNode }) {
  const schema = buildBreadcrumbSchema([{ name: "Our Team", path: "/team" }])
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
