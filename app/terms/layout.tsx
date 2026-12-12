import type { ReactNode } from "react"
import { buildBreadcrumbSchema, buildPageMetadata, pageSeo } from "../lib/seo"

export const metadata = buildPageMetadata(pageSeo.terms)

export default function TermsLayout({ children }: { children: ReactNode }) {
  const schema = buildBreadcrumbSchema([{ name: "Terms of Service", path: "/terms" }])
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
