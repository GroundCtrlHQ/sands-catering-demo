"use client"

import type { Order } from "@/lib/types"
import { Package, CheckCircle, AlertTriangle, XCircle } from "lucide-react"

interface MetricsSummaryProps {
  orders: Order[]
}

export function MetricsSummary({ orders }: MetricsSummaryProps) {
  const activeOrders = orders.filter((o) => o.status !== "delivered")
  const now = new Date()

  const onTrack = activeOrders.filter((order) => {
    const deliveryTime = new Date(order.deliveryTime)
    const minutesUntil = (deliveryTime.getTime() - now.getTime()) / 60000
    return minutesUntil > 30
  })

  const atRisk = activeOrders.filter((order) => {
    const deliveryTime = new Date(order.deliveryTime)
    const minutesUntil = (deliveryTime.getTime() - now.getTime()) / 60000
    return minutesUntil <= 30 && minutesUntil > 0
  })

  const late = activeOrders.filter((order) => {
    const deliveryTime = new Date(order.deliveryTime)
    return deliveryTime < now
  })

  const metrics = [
    {
      label: "Active Orders",
      value: activeOrders.length,
      icon: Package,
      bg: "bg-sands-grey",
    },
    {
      label: "On Track",
      value: onTrack.length,
      icon: CheckCircle,
      bg: "bg-sands-green",
    },
    {
      label: "At Risk",
      value: atRisk.length,
      icon: AlertTriangle,
      bg: "bg-warning",
    },
    {
      label: "Late",
      value: late.length,
      icon: XCircle,
      bg: "bg-alert",
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="bg-white rounded-lg border border-gray-200 p-5 hover:shadow-md transition-shadow"
        >
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full ${metric.bg} flex items-center justify-center`}>
              <metric.icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-4xl font-bold text-black">{metric.value}</p>
              <p className="text-sm text-sands-grey">{metric.label}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
