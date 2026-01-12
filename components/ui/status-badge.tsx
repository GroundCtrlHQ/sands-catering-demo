import { cn } from "@/lib/utils"
import type { ItemStatus, OrderStatus } from "@/lib/types"

interface StatusBadgeProps {
  status: ItemStatus | OrderStatus
  size?: "sm" | "md" | "lg"
  showLabel?: boolean
}

const statusConfig: Record<string, { label: string; className: string }> = {
  not_started: { label: "Not Started", className: "bg-status-not-started text-white" },
  prepping: { label: "Prepping", className: "bg-status-prepping text-white" },
  cooking: { label: "Cooking", className: "bg-status-cooking text-white" },
  ready: { label: "Ready", className: "bg-status-ready text-white" },
  received: { label: "Received", className: "bg-status-not-started text-white" },
  preparing: { label: "Preparing", className: "bg-status-prepping text-white" },
  dispatched: { label: "On Its Way", className: "bg-status-cooking text-white" },
  delivered: { label: "Delivered", className: "bg-status-ready text-white" },
}

export function StatusBadge({ status, size = "md", showLabel = true }: StatusBadgeProps) {
  const config = statusConfig[status] || { label: status, className: "bg-gray-500 text-white" }

  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-2.5 py-1 text-sm",
    lg: "px-3 py-1.5 text-base",
  }

  return (
    <span className={cn("inline-flex items-center font-medium rounded-full", config.className, sizeClasses[size])}>
      {showLabel && config.label}
    </span>
  )
}
