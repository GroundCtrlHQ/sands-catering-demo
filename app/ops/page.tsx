"use client"

import { useState } from "react"
import Link from "next/link"
import { useCateringStore } from "@/lib/store"
import { Home, LayoutDashboard } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MetricsSummary } from "@/components/ops/metrics-summary"
import { KanbanBoard } from "@/components/ops/kanban-board"
import { AlertPanel } from "@/components/ops/alert-panel"
import { QuickFilters } from "@/components/ops/quick-filters"

export default function OpsDashboardPage() {
  const orders = useCateringStore((state) => state.orders)
  const [filter, setFilter] = useState<string | null>(null)

  const filteredOrders = orders.filter((order) => {
    if (order.status === "delivered") return false
    if (!filter) return true

    switch (filter) {
      case "vip":
        return order.isVip
      case "late": {
        const now = new Date()
        const deliveryTime = new Date(order.deliveryTime)
        return deliveryTime < now
      }
      case "substitutions":
        return order.substitutions.length > 0
      case "salads":
      case "platters":
      case "hot_food":
      case "desserts":
      case "beverages":
        return order.items.some((item) => item.department === filter)
      default:
        return true
    }
  })

  return (
    <div className="min-h-screen bg-sands-rose">
      {/* Top red bar */}
      <div className="bg-sands-red text-white text-center py-2 text-sm font-medium">
        Operations Dashboard — Sands Catering
      </div>

      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-sands-grey hover:text-sands-red hover:bg-sands-rose"
                >
                  <Home className="w-5 h-5" />
                </Button>
              </Link>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-sands-blue flex items-center justify-center">
                  <LayoutDashboard className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-medium text-sands-red">Operations Dashboard</h1>
                  <p className="text-sm text-sands-grey">Real-time kitchen & delivery overview</p>
                </div>
              </div>
            </div>
            <QuickFilters currentFilter={filter} onFilterChange={setFilter} orders={orders} />
          </div>
        </div>
      </header>

      <main className="max-w-[1800px] mx-auto px-6 py-6">
        {/* Metrics */}
        <MetricsSummary orders={orders} />

        {/* Main Content */}
        <div className="grid xl:grid-cols-[1fr_380px] gap-6 mt-6">
          {/* Kanban Board */}
          <KanbanBoard orders={filteredOrders} />

          {/* Alert Panel */}
          <div className="xl:sticky xl:top-24 xl:self-start">
            <AlertPanel orders={orders} />
          </div>
        </div>
      </main>
    </div>
  )
}
