"use client"

import type { Order } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Star, Clock, Replace, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface QuickFiltersProps {
  currentFilter: string | null
  onFilterChange: (filter: string | null) => void
  orders: Order[]
}

export function QuickFilters({ currentFilter, onFilterChange, orders }: QuickFiltersProps) {
  const activeOrders = orders.filter((o) => o.status !== "delivered")
  const now = new Date()

  const counts = {
    vip: activeOrders.filter((o) => o.isVip).length,
    late: activeOrders.filter((o) => new Date(o.deliveryTime) < now).length,
    substitutions: activeOrders.filter((o) => o.substitutions.length > 0).length,
  }

  const filters = [
    { key: "vip", label: "VIP", icon: Star, count: counts.vip, activeClass: "bg-sands-red text-white" },
    { key: "late", label: "Late", icon: Clock, count: counts.late, activeClass: "bg-alert text-white" },
    {
      key: "substitutions",
      label: "Subs",
      icon: Replace,
      count: counts.substitutions,
      activeClass: "bg-warning text-white",
    },
  ]

  return (
    <div className="flex items-center gap-2">
      {filters.map((filter) => (
        <Button
          key={filter.key}
          size="sm"
          variant="outline"
          onClick={() => onFilterChange(currentFilter === filter.key ? null : filter.key)}
          className={cn(
            "border-gray-200",
            currentFilter === filter.key
              ? filter.activeClass
              : "text-sands-grey hover:border-sands-red hover:text-sands-red",
          )}
        >
          <filter.icon className="w-3.5 h-3.5 mr-1.5" />
          {filter.label}
          {filter.count > 0 && (
            <span
              className={cn(
                "ml-1.5 px-1.5 py-0.5 text-xs rounded-full font-bold",
                currentFilter === filter.key ? "bg-white/20" : "bg-gray-100",
              )}
            >
              {filter.count}
            </span>
          )}
        </Button>
      ))}
      {currentFilter && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onFilterChange(null)}
          className="text-sands-grey hover:text-sands-red"
        >
          <X className="w-3.5 h-3.5" />
        </Button>
      )}
    </div>
  )
}
