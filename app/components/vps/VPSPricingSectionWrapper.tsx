"use client"

import { Suspense } from "react"
import VPSPricingSection from "./VPSPricingSection"

function VPSPricingFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-[50vh] bg-gray-50 dark:bg-[#0a0b0f] flex items-center justify-center"
    >
      <div
        aria-hidden="true"
        className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-blue-500"
      />
      <span className="sr-only">Loading VPS pricing…</span>
    </div>
  )
}

export default function VPSPricingSectionWrapper() {
  return (
    <Suspense fallback={<VPSPricingFallback />}>
      <VPSPricingSection />
    </Suspense>
  )
}
