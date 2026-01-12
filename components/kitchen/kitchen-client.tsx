"use client"

import Link from "next/link"
import { useCateringStore } from "@/lib/store"
import { departmentLabels } from "@/lib/mock-data"
import type { Department } from "@/lib/types"
import { Home, ChefHat } from "lucide-react"
import { Button } from "@/components/ui/button"
import { OrderCard } from "@/components/kitchen/order-card"

interface KitchenClientProps {
  department: Department
}

export function KitchenClient({ department }: KitchenClientProps) {
  const orders = useCateringStore((state) => state.orders)

  const departmentLabel = departmentLabels[department] || department

  const departmentOrders = orders
    .filter((order) => order.items.some((item) => item.department === department))
    .filter((order) => order.status !== "delivered")
    .sort((a, b) => new Date(a.deliveryTime).getTime() - new Date(b.deliveryTime).getTime())

  const departmentEmojis: Record<string, string> = {
    salads: "🥗",
    platters: "🍱",
    hot_food: "🍲",
    desserts: "🍰",
    beverages: "☕",
  }

  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <header className="bg-gray-800 border border-gray-700 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white hover:bg-gray-700">
                <Home className="w-5 h-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-4xl">{departmentEmojis[department] || "🍽️"}</span>
              <div>
                <h1 className="text-2xl font-bold text-white">{departmentLabel}</h1>
                <p className="text-gray-400 text-sm">{departmentOrders.length} active orders</p>
              </div>
            </div>
          </div>

          {/* Department Tabs */}
          <div className="flex items-center gap-2">
            {Object.entries(departmentLabels).map(([key, label]) => (
              <Link key={key} href={`/kitchen/${key}`}>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`text-sm ${
                    key === department
                      ? "bg-sands-red text-white hover:bg-sands-red/90"
                      : "text-gray-400 hover:text-white hover:bg-gray-700"
                  }`}
                >
                  {departmentEmojis[key]} {label}
                </Button>
              </Link>
            ))}
          </div>
        </div>
      </header>

      {/* Orders Grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {departmentOrders.length === 0 ? (
          <div className="col-span-full bg-gray-800 border border-gray-700 rounded-lg p-12 text-center">
            <ChefHat className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-xl text-gray-400">No orders for {departmentLabel}</p>
            <p className="text-gray-500 mt-1">New orders will appear here automatically</p>
          </div>
        ) : (
          departmentOrders.map((order) => <OrderCard key={order.id} order={order} departmentKey={department} />)
        )}
      </div>
    </div>
  )
}
