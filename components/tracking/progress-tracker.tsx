"use client"

import type { OrderStatus } from "@/lib/types"
import { cn } from "@/lib/utils"
import { Check, Package, ChefHat, Truck, Home } from "lucide-react"

interface ProgressTrackerProps {
  status: OrderStatus
}

const stages: { key: OrderStatus; label: string; icon: typeof Package }[] = [
  { key: "received", label: "Received", icon: Package },
  { key: "preparing", label: "Preparing", icon: ChefHat },
  { key: "dispatched", label: "On Its Way", icon: Truck },
  { key: "delivered", label: "Delivered", icon: Home },
]

export function ProgressTracker({ status }: ProgressTrackerProps) {
  const displayStatus = status === "ready" ? "dispatched" : status
  const currentIndex = stages.findIndex((s) => s.key === displayStatus)

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-black mb-6">Order Progress</h2>

      <div className="flex items-center justify-between relative">
        {/* Progress Line Background */}
        <div className="absolute top-6 left-8 right-8 h-1 bg-gray-200 rounded-full" />
        {/* Progress Line Fill */}
        <div
          className="absolute top-6 left-8 h-1 bg-sands-red rounded-full transition-all duration-700"
          style={{ width: `calc(${(currentIndex / (stages.length - 1)) * 100}% - 4rem)` }}
        />

        {stages.map((stage, index) => {
          const isComplete = index < currentIndex
          const isCurrent = index === currentIndex
          const Icon = stage.icon

          return (
            <div key={stage.key} className="flex flex-col items-center z-10">
              {/* Icon Circle */}
              <div
                className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500",
                  isComplete && "bg-sands-red text-white",
                  isCurrent && "bg-sands-red text-white ring-4 ring-sands-red/30 animate-pulse",
                  !isComplete && !isCurrent && "bg-gray-100 text-gray-400 border border-gray-200",
                )}
              >
                {isComplete ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
              </div>

              {/* Label */}
              <p
                className={cn(
                  "text-xs mt-3 text-center font-medium",
                  isComplete || isCurrent ? "text-black" : "text-gray-400",
                )}
              >
                {stage.label}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
