"use client"

import type { Order, OrderStatus } from "@/lib/types"
import { useDroppable } from "@dnd-kit/core"
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { KanbanCard } from "@/components/ops/kanban-card"
import { cn } from "@/lib/utils"

interface KanbanColumnProps {
  status: OrderStatus
  label: string
  color: string
  orders: Order[]
}

export function KanbanColumn({ status, label, color, orders }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: status,
  })

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "kanban-column p-4 flex flex-col h-[calc(100vh-280px)] min-h-[500px] transition-colors",
        isOver && "bg-sands-red/5 border-sands-red/30",
      )}
    >
      {/* Column Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className={cn("w-3 h-3 rounded-full", color)} />
          <h3 className="font-medium text-sands-grey">{label}</h3>
        </div>
        <span className="text-sm font-mono text-sands-grey bg-white px-2 py-0.5 rounded-full border">
          {orders.length}
        </span>
      </div>

      {/* Cards Container */}
      <SortableContext items={orders.map((o) => o.id)} strategy={verticalListSortingStrategy}>
        <div className="flex-1 overflow-y-auto space-y-3 kanban-scroll pr-1">
          {orders.length === 0 ? (
            <div className="text-center py-8 text-sands-grey/50 border-2 border-dashed border-gray-200 rounded-lg">
              <p className="text-sm">Drop orders here</p>
            </div>
          ) : (
            orders.map((order) => <KanbanCard key={order.id} order={order} />)
          )}
        </div>
      </SortableContext>
    </div>
  )
}
