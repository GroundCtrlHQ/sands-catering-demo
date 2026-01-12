"use client"

import Link from "next/link"
import type { Order, Department } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatusBadge } from "@/components/ui/status-badge"
import { Star, Clock, Replace, ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"

interface DepartmentLaneProps {
  department: string
  label: string
  orders: Order[]
}

export function DepartmentLane({ department, label, orders }: DepartmentLaneProps) {
  const deptKey = department as Department

  const departmentOrders = orders
    .filter((order) => order.items.some((item) => item.department === deptKey))
    .sort((a, b) => new Date(a.deliveryTime).getTime() - new Date(b.deliveryTime).getTime())

  // Get department-specific items status
  const getItemsProgress = (order: Order) => {
    const deptItems = order.items.filter((item) => item.department === deptKey)
    const ready = deptItems.filter((item) => item.status === "ready").length
    return { ready, total: deptItems.length }
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{label}</CardTitle>
          <Link
            href={`/kitchen/${department}`}
            className="text-xs text-muted-foreground hover:text-sands-coral flex items-center gap-1"
          >
            Open KDS <ExternalLink className="w-3 h-3" />
          </Link>
        </div>
        <p className="text-sm text-muted-foreground">{departmentOrders.length} orders</p>
      </CardHeader>
      <CardContent className="space-y-2 max-h-[400px] overflow-y-auto">
        {departmentOrders.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">No active orders</p>
        ) : (
          departmentOrders.map((order) => {
            const now = new Date()
            const deliveryTime = new Date(order.deliveryTime)
            const minutesUntil = Math.round((deliveryTime.getTime() - now.getTime()) / 60000)
            const isLate = minutesUntil < 0
            const isUrgent = minutesUntil <= 30 && minutesUntil > 0
            const progress = getItemsProgress(order)

            return (
              <div
                key={order.id}
                className={cn(
                  "p-3 rounded-lg border bg-background",
                  isLate && "border-alert bg-alert/5",
                  isUrgent && !isLate && "border-warning bg-warning/5",
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-sm font-medium">{order.id}</span>
                      {order.isVip && (
                        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-sands-coral text-white text-xs font-medium rounded">
                          <Star className="w-2.5 h-2.5" />
                          VIP
                        </span>
                      )}
                      {order.substitutions.length > 0 && (
                        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-warning text-white text-xs font-medium rounded">
                          <Replace className="w-2.5 h-2.5" />
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{order.customerName}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <StatusBadge status={order.status} size="sm" />
                      <span className="text-xs text-muted-foreground">
                        {progress.ready}/{progress.total} items ready
                      </span>
                    </div>
                  </div>
                  <div
                    className={cn(
                      "flex items-center gap-1 text-xs font-mono",
                      isLate ? "text-alert" : isUrgent ? "text-warning" : "text-muted-foreground",
                    )}
                  >
                    <Clock className="w-3 h-3" />
                    {isLate ? `${Math.abs(minutesUntil)}m late` : `${minutesUntil}m`}
                  </div>
                </div>
              </div>
            )
          })
        )}
      </CardContent>
    </Card>
  )
}
