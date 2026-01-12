"use client"

import { useState } from "react"
import { useCateringStore } from "@/lib/store"
import type { Order, Department, ItemStatus } from "@/lib/types"
import { cn } from "@/lib/utils"
import { AlertTriangle, Clock, ChevronDown, ChevronUp, Replace, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/ui/status-badge"
import { AllergenFlag } from "@/components/ui/allergen-flag"
import { SubstitutionModal } from "@/components/kitchen/substitution-modal"

interface OrderCardProps {
  order: Order
  departmentKey: Department
}

export function OrderCard({ order, departmentKey }: OrderCardProps) {
  const [expanded, setExpanded] = useState(false)
  const [showSubstitutionModal, setShowSubstitutionModal] = useState(false)
  const updateItemStatus = useCateringStore((state) => state.updateItemStatus)

  const departmentItems = order.items.filter((item) => item.department === departmentKey)
  const allItemsReady = departmentItems.every((item) => item.status === "ready")
  const anyItemStarted = departmentItems.some((item) => item.status !== "not_started")

  const deliveryTime = new Date(order.deliveryTime)
  const now = new Date()
  const minutesUntilDelivery = Math.round((deliveryTime.getTime() - now.getTime()) / 60000)
  const isLate = minutesUntilDelivery < 0
  const isUrgent = minutesUntilDelivery <= 30 && minutesUntilDelivery > 0

  const getCardClass = () => {
    if (isLate) return "animate-urgent-pulse border-l-4 border-l-alert"
    if (allItemsReady) return "border-l-4 border-l-success"
    if (departmentItems.some((item) => item.status === "cooking")) return "border-l-4 border-l-warning"
    if (anyItemStarted) return "border-l-4 border-l-status-prepping"
    return ""
  }

  const getNextStatus = (currentStatus: ItemStatus): ItemStatus | null => {
    const progression: ItemStatus[] = ["not_started", "prepping", "cooking", "ready"]
    const currentIndex = progression.indexOf(currentStatus)
    return currentIndex < progression.length - 1 ? progression[currentIndex + 1] : null
  }

  const getNextStatusLabel = (currentStatus: ItemStatus): string => {
    const labels: Record<ItemStatus, string> = {
      not_started: "Start Prep",
      prepping: "Start Cooking",
      cooking: "Mark Ready",
      ready: "Done",
    }
    return labels[currentStatus]
  }

  const handleProgressItem = (itemId: string, currentStatus: ItemStatus) => {
    const nextStatus = getNextStatus(currentStatus)
    if (nextStatus) {
      updateItemStatus(order.id, itemId, nextStatus)
    }
  }

  return (
    <>
      <div
        className={cn("bg-gray-800 border border-gray-700 rounded-lg overflow-hidden transition-all", getCardClass())}
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-700">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-xl font-bold text-white">{order.id}</span>
                  {order.isVip && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-sands-red text-white text-xs font-bold rounded-full">
                      <Star className="w-3 h-3" />
                      VIP
                    </span>
                  )}
                  {order.substitutions.length > 0 && (
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-warning/20 text-warning text-xs font-medium rounded-full border border-warning/30">
                      <Replace className="w-3 h-3" />
                      {order.substitutions.length}
                    </span>
                  )}
                </div>
                <p className="text-gray-300 font-medium mt-1">{order.customerName}</p>
              </div>
            </div>

            <div className="text-right">
              <div
                className={cn(
                  "flex items-center gap-1.5 font-mono text-2xl font-bold",
                  isLate ? "text-alert" : isUrgent ? "text-warning" : "text-white",
                )}
              >
                <Clock className="w-5 h-5" />
                {isLate ? <span>{Math.abs(minutesUntilDelivery)}m late</span> : <span>{minutesUntilDelivery}m</span>}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Due {deliveryTime.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}
              </p>
            </div>
          </div>
        </div>

        {/* Items */}
        <div className="p-4 space-y-3">
          {departmentItems.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-white">
                    {item.quantity}x {item.name}
                  </span>
                  <StatusBadge status={item.status} size="sm" />
                </div>
                <AllergenFlag allergens={item.allergens} compact />
              </div>
              <Button
                onClick={() => handleProgressItem(item.id, item.status)}
                disabled={item.status === "ready"}
                size="sm"
                className={cn(
                  "min-w-[110px] font-semibold",
                  item.status === "ready"
                    ? "bg-success/20 text-success border border-success/30 hover:bg-success/30"
                    : "bg-sands-red hover:bg-sands-red/90 text-white",
                )}
              >
                {getNextStatusLabel(item.status)}
              </Button>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-4 pb-4 flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setExpanded(!expanded)}
            className="text-gray-400 hover:text-white hover:bg-gray-700"
          >
            {expanded ? <ChevronUp className="w-4 h-4 mr-1" /> : <ChevronDown className="w-4 h-4 mr-1" />}
            {expanded ? "Less" : "More"}
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowSubstitutionModal(true)}
            className="text-gray-400 hover:text-warning hover:bg-warning/10 gap-1"
          >
            <Replace className="w-4 h-4" />
            Substitution
          </Button>
        </div>

        {/* Expanded Details */}
        {expanded && (
          <div className="px-4 pb-4 pt-2 border-t border-gray-700 space-y-3">
            {order.specialNotes && (
              <div className="flex items-start gap-2 p-3 bg-warning/10 rounded-lg border border-warning/20">
                <AlertTriangle className="w-4 h-4 text-warning mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-white">Special Notes</p>
                  <p className="text-sm text-gray-400">{order.specialNotes}</p>
                </div>
              </div>
            )}

            <div className="bg-gray-700/50 rounded-lg p-3">
              <p className="text-sm font-medium text-gray-300">Delivery Address</p>
              <p className="text-sm text-gray-500">{order.deliveryAddress}</p>
            </div>

            {order.substitutions.length > 0 && (
              <div>
                <p className="text-sm font-medium text-gray-300 mb-2">Substitutions</p>
                {order.substitutions.map((sub) => (
                  <div
                    key={sub.id}
                    className="flex items-center gap-2 text-sm p-2 bg-warning/10 rounded-lg border border-warning/20"
                  >
                    <Replace className="w-3 h-3 text-warning" />
                    <span className="text-gray-300">
                      {sub.originalItem} → {sub.replacement}
                    </span>
                    {sub.reason && <span className="text-xs text-gray-500">({sub.reason})</span>}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <SubstitutionModal
        open={showSubstitutionModal}
        onOpenChange={setShowSubstitutionModal}
        order={order}
        departmentKey={departmentKey}
      />
    </>
  )
}
