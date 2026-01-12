"use client"

import type { StatusChange } from "@/lib/types"
import { Check, ChefHat, Truck, Package, Home } from "lucide-react"
import { cn } from "@/lib/utils"

interface UpdatesFeedProps {
  statusHistory: StatusChange[]
}

const statusIcons: Record<string, typeof Package> = {
  received: Package,
  preparing: ChefHat,
  ready: Check,
  dispatched: Truck,
  delivered: Home,
}

const statusLabels: Record<string, string> = {
  received: "Order received",
  preparing: "Preparation started",
  ready: "Order ready for dispatch",
  dispatched: "Order dispatched",
  delivered: "Delivered",
}

export function UpdatesFeed({ statusHistory }: UpdatesFeedProps) {
  const sortedHistory = [...statusHistory].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
  )

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h2 className="font-semibold text-black mb-4">Updates</h2>

      <div className="space-y-4">
        {sortedHistory.map((change, index) => {
          const Icon = statusIcons[change.status] || Package
          const isLatest = index === 0

          return (
            <div key={`${change.status}-${change.timestamp}`} className="flex items-start gap-3">
              <div
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                  isLatest ? "bg-sands-red text-white" : "bg-sands-rose text-sands-grey",
                )}
              >
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 pt-1">
                <p className={cn("font-medium", isLatest ? "text-black" : "text-sands-grey")}>
                  {statusLabels[change.status] || change.status}
                </p>
                <p className="text-sm text-gray-400">
                  {new Date(change.timestamp).toLocaleTimeString("en-GB", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                  {" — "}
                  {new Date(change.timestamp).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                  })}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
