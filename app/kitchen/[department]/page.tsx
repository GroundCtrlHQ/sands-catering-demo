import type { Department } from "@/lib/types"
import { KitchenClient } from "@/components/kitchen/kitchen-client"

interface KitchenPageProps {
  params: Promise<{ department: string }>
}

export default async function KitchenDepartmentPage({ params }: KitchenPageProps) {
  const { department } = await params
  return <KitchenClient department={department as Department} />
}
