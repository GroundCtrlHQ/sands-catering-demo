"use client"

import { useState } from "react"
import type { Order, OrderStatus } from "@/lib/types"
import { useCateringStore } from "@/lib/store"
import { KanbanColumn } from "@/components/ops/kanban-column"
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core"
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable"
import { KanbanCard } from "@/components/ops/kanban-card"

interface KanbanBoardProps {
  orders: Order[]
}

const statusConfig: { status: OrderStatus; label: string; color: string }[] = [
  { status: "pending", label: "Pending", color: "bg-status-not-started" },
  { status: "preparing", label: "Preparing", color: "bg-status-prepping" },
  { status: "ready", label: "Ready", color: "bg-status-cooking" },
  { status: "out_for_delivery", label: "Out for Delivery", color: "bg-status-ready" },
]

export function KanbanBoard({ orders }: KanbanBoardProps) {
  const updateOrderStatus = useCateringStore((state) => state.updateOrderStatus)
  const [activeOrder, setActiveOrder] = useState<Order | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )

  function handleDragStart(event: DragStartEvent) {
    const { active } = event
    const order = orders.find((o) => o.id === active.id)
    setActiveOrder(order || null)
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    setActiveOrder(null)

    if (!over) return

    const orderId = active.id as string
    const newStatus = over.id as OrderStatus

    // Only update if dropped on a valid status column
    if (statusConfig.some((s) => s.status === newStatus)) {
      updateOrderStatus(orderId, newStatus)
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {statusConfig.map(({ status, label, color }) => {
          const columnOrders = orders
            .filter((order) => order.status === status)
            .sort((a, b) => new Date(a.deliveryTime).getTime() - new Date(b.deliveryTime).getTime())

          return <KanbanColumn key={status} status={status} label={label} color={color} orders={columnOrders} />
        })}
      </div>

      <DragOverlay>
        {activeOrder ? (
          <div className="kanban-card-dragging">
            <KanbanCard order={activeOrder} isDragging />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}
