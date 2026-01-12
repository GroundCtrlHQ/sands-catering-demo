"use client"

import { useState, useEffect } from "react"
import type { Order } from "@/lib/types"
import { Clock, MapPin } from "lucide-react"

interface ETADisplayProps {
  order: Order
}

export function ETADisplay({ order }: ETADisplayProps) {
  const [, setNow] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000)
    return () => clearInterval(timer)
  }, [])

  if (order.status === "delivered") {
    return null
  }

  const deliveryTime = new Date(order.estimatedDelivery || order.deliveryTime)
  const formattedTime = deliveryTime.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })

  const getStatusMessage = () => {
    switch (order.status) {
      case "received":
        return "Order confirmed"
      case "preparing":
      case "ready":
        return "Being prepared by our chefs"
      case "dispatched":
        return "On its way to you"
      default:
        return ""
    }
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
      <div className="flex items-center justify-center gap-2 text-sands-grey mb-3">
        <Clock className="w-4 h-4" />
        <span className="text-sm">{getStatusMessage()}</span>
      </div>

      <p className="text-sm text-sands-grey">Arriving by</p>
      <p className="text-5xl font-bold text-sands-red mt-1 tracking-tight">{formattedTime}</p>

      <div className="flex items-center justify-center gap-2 mt-4 text-sands-grey">
        <MapPin className="w-4 h-4" />
        <p className="text-sm">{order.deliveryAddress}</p>
      </div>
    </div>
  )
}
