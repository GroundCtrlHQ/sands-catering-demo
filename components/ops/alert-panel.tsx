"use client"

import type { Order } from "@/lib/types"
import { AlertTriangle, Clock, Replace, Star, Bell } from "lucide-react"
import { cn } from "@/lib/utils"

interface AlertPanelProps {
  orders: Order[]
}

interface Alert {
  id: string
  type: "late" | "substitution" | "vip_urgent"
  orderId: string
  customerName: string
  message: string
  timestamp: string
}

export function AlertPanel({ orders }: AlertPanelProps) {
  const now = new Date()
  const alerts: Alert[] = []

  orders.forEach((order) => {
    if (order.status === "delivered") return

    const deliveryTime = new Date(order.deliveryTime)
    const minutesUntil = (deliveryTime.getTime() - now.getTime()) / 60000

    if (minutesUntil < 0) {
      alerts.push({
        id: `late-${order.id}`,
        type: "late",
        orderId: order.id,
        customerName: order.customerName,
        message: `${Math.abs(Math.round(minutesUntil))} minutes overdue`,
        timestamp: deliveryTime.toISOString(),
      })
    }

    if (order.isVip && minutesUntil <= 45 && minutesUntil > 0 && order.status !== "ready") {
      alerts.push({
        id: `vip-${order.id}`,
        type: "vip_urgent",
        orderId: order.id,
        customerName: order.customerName,
        message: `VIP order due in ${Math.round(minutesUntil)} minutes`,
        timestamp: new Date().toISOString(),
      })
    }

    order.substitutions.forEach((sub) => {
      alerts.push({
        id: `sub-${sub.id}`,
        type: "substitution",
        orderId: order.id,
        customerName: order.customerName,
        message: `${sub.originalItem} → ${sub.replacement}`,
        timestamp: sub.createdAt,
      })
    })
  })

  alerts.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())

  const getAlertIcon = (type: Alert["type"]) => {
    switch (type) {
      case "late":
        return <Clock className="w-4 h-4 text-alert" />
      case "substitution":
        return <Replace className="w-4 h-4 text-warning" />
      case "vip_urgent":
        return <Star className="w-4 h-4 text-sands-red" />
    }
  }

  const getAlertStyle = (type: Alert["type"]) => {
    switch (type) {
      case "late":
        return "bg-red-50 border-alert/30"
      case "substitution":
        return "bg-amber-50 border-warning/30"
      case "vip_urgent":
        return "bg-sands-rose border-sands-red/30"
    }
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-sands-red flex items-center justify-center">
            <Bell className="w-4 h-4 text-white" />
          </div>
          <h3 className="font-semibold text-black">Alerts</h3>
        </div>
        {alerts.length > 0 && (
          <span className="px-2.5 py-1 bg-alert text-white text-xs font-bold rounded-full animate-pulse">
            {alerts.length}
          </span>
        )}
      </div>

      {/* Alerts List */}
      <div className="p-4 space-y-3 max-h-[500px] overflow-y-auto">
        {alerts.length === 0 ? (
          <div className="text-center py-12">
            <AlertTriangle className="w-10 h-10 text-gray-200 mx-auto mb-3" />
            <p className="text-sands-grey">No active alerts</p>
            <p className="text-xs text-gray-400 mt-1">All orders running smoothly</p>
          </div>
        ) : (
          alerts.map((alert) => (
            <div key={alert.id} className={cn("p-3 rounded-lg border", getAlertStyle(alert.type))}>
              <div className="flex items-start gap-3">
                <div className="mt-0.5">{getAlertIcon(alert.type)}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-bold text-black">{alert.orderId}</span>
                    <span className="text-sm text-sands-grey truncate">{alert.customerName}</span>
                  </div>
                  <p className="text-sm text-black mt-0.5">{alert.message}</p>
                  <p className="text-xs text-sands-grey mt-1">
                    {new Date(alert.timestamp).toLocaleTimeString("en-GB", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
