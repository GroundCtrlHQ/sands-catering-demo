"use client"

import Link from "next/link"
import type { Order } from "@/lib/types"
import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { Star, Clock, Replace, MapPin, ExternalLink, GripVertical } from "lucide-react"
import { cn } from "@/lib/utils"

interface KanbanCardProps {
  order: Order
  isDragging?: boolean
}

export function KanbanCard({ order, isDragging }: KanbanCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({ id: order.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const now = new Date()
  const deliveryTime = new Date(order.deliveryTime)
  const minutesUntil = Math.round((deliveryTime.getTime() - now.getTime()) / 60000)
  const isLate = minutesUntil < 0
  const isUrgent = minutesUntil <= 30 && minutesUntil > 0

  // Calculate progress
  const totalItems = order.items.length
  const readyItems = order.items.filter((item) => item.status === "ready").length
  const progress = totalItems > 0 ? (readyItems / totalItems) * 100 : 0

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "bg-white rounded-lg border border-gray-200 p-4 cursor-grab active:cursor-grabbing hover:shadow-md transition-all group",
        isLate && "border-l-4 border-l-alert",
        isUrgent && !isLate && "border-l-4 border-l-warning",
        (isDragging || isSortableDragging) && "opacity-50 shadow-lg",
      )}
    >
      {/* Drag Handle & Header */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <div {...attributes} {...listeners} className="text-gray-300 hover:text-sands-grey cursor-grab">
            <GripVertical className="w-4 h-4" />
          </div>
          <span className="font-mono text-sm font-bold text-sands-grey">{order.id}</span>
          {order.isVip && (
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-sands-red text-white text-[10px] font-bold rounded">
              <Star className="w-2.5 h-2.5" />
              VIP
            </span>
          )}
          {order.substitutions.length > 0 && (
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-warning/20 text-warning text-[10px] font-medium rounded">
              <Replace className="w-2.5 h-2.5" />
            </span>
          )}
        </div>
        <div
          className={cn(
            "flex items-center gap-1 text-xs font-mono font-semibold",
            isLate ? "text-alert" : isUrgent ? "text-warning" : "text-sands-grey",
          )}
        >
          <Clock className="w-3 h-3" />
          {isLate ? `${Math.abs(minutesUntil)}m late` : `${minutesUntil}m`}
        </div>
      </div>

      {/* Customer */}
      <p className="text-sm text-black font-medium truncate">{order.customerName}</p>

      {/* Address preview */}
      <div className="flex items-center gap-1 text-xs text-sands-grey mt-1 truncate">
        <MapPin className="w-3 h-3 shrink-0" />
        <span className="truncate">{order.deliveryAddress.split(",")[0]}</span>
      </div>

      {/* Progress Bar */}
      <div className="mt-3">
        <div className="flex items-center justify-between text-xs text-sands-grey mb-1">
          <span>Items Ready</span>
          <span>
            {readyItems}/{totalItems}
          </span>
        </div>
        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-success rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Item indicators & Link */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
        <div className="flex -space-x-1">
          {order.items.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className={cn(
                "w-6 h-6 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold text-white",
                item.status === "ready"
                  ? "bg-success"
                  : item.status === "cooking"
                    ? "bg-warning"
                    : item.status === "prepping"
                      ? "bg-status-prepping"
                      : "bg-gray-300",
              )}
            >
              {item.quantity}
            </div>
          ))}
          {order.items.length > 3 && (
            <div className="w-6 h-6 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-[10px] text-sands-grey">
              +{order.items.length - 3}
            </div>
          )}
        </div>

        <Link href={`/track/${order.id}`}>
          <span className="text-xs text-sands-red hover:underline flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            Track <ExternalLink className="w-3 h-3" />
          </span>
        </Link>
      </div>
    </div>
  )
}
