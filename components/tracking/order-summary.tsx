"use client"

import { useState } from "react"
import type { Order } from "@/lib/types"
import { ChevronDown, ChevronUp, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"

interface OrderSummaryProps {
  order: Order
}

export function OrderSummary({ order }: OrderSummaryProps) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <Button
        variant="ghost"
        className="w-full flex items-center justify-between p-4 h-auto hover:bg-sands-rose rounded-none"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-sands-rose flex items-center justify-center">
            <ShoppingBag className="w-5 h-5 text-sands-grey" />
          </div>
          <span className="font-semibold text-black">Order Summary</span>
          <span className="text-sm text-sands-grey">({order.items.length} items)</span>
        </div>
        {expanded ? (
          <ChevronUp className="w-5 h-5 text-sands-grey" />
        ) : (
          <ChevronDown className="w-5 h-5 text-sands-grey" />
        )}
      </Button>

      {expanded && (
        <div className="p-4 pt-0 space-y-3">
          <div className="border-t border-gray-200 pt-4 space-y-2">
            {order.items.map((item) => (
              <div key={item.id} className="flex justify-between items-center p-2 bg-sands-rose rounded-lg">
                <span className="text-black">
                  <span className="font-semibold text-sands-red">{item.quantity}x</span> {item.name}
                </span>
              </div>
            ))}
          </div>

          {order.specialNotes && (
            <div className="pt-3 border-t border-gray-200">
              <p className="text-sm text-sands-grey">
                <span className="font-medium text-black">Note:</span> {order.specialNotes}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
