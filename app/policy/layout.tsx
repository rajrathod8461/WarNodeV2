import type { ReactNode } from "react"
import { buildBreadcrumbSchema, buildPageMetadata, pageSeo } from "../lib/seo"

export const metadata = buildPageMetadata(pageSeo.policy)

export default function PolicyLayout({ children }: { children: ReactNode }) {
  const schema = buildBreadcrumbSchema([{ name: "Privacy Policy", path: "/policy" }])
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
