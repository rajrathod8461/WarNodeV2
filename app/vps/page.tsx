import VPSPageClient from "../components/vps/VPSPageClient"

export default async function VpsPage({
  searchParams,
}: {
  searchParams?: Promise<{ location?: string; cpu?: string }>
}) {
  const params = searchParams ? await searchParams : {}
  return (
    <VPSPageClient
      initialLocation={params.location}
      initialCpu={params.cpu}
    />
  )
}
