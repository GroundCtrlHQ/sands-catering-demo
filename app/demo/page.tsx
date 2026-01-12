"use client"

import { useState } from "react"
import Link from "next/link"
import { useCateringStore } from "@/lib/store"
import { Home, RotateCcw, FastForward, Clock, Replace, Send, Trash2, Settings, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import { SMSPreview } from "@/components/demo/sms-preview"

export default function DemoControlPage() {
  const orders = useCateringStore((state) => state.orders)
  const smsNotifications = useCateringStore((state) => state.smsNotifications)
  const resetToMockData = useCateringStore((state) => state.resetToMockData)
  const fastForwardAllOrders = useCateringStore((state) => state.fastForwardAllOrders)
  const triggerDelay = useCateringStore((state) => state.triggerDelay)
  const addSubstitution = useCateringStore((state) => state.addSubstitution)
  const clearSMSNotifications = useCateringStore((state) => state.clearSMSNotifications)
  const updateOrderStatus = useCateringStore((state) => state.updateOrderStatus)

  const [selectedOrder, setSelectedOrder] = useState("")
  const [delayMinutes, setDelayMinutes] = useState("15")
  const [subOriginal, setSubOriginal] = useState("")
  const [subReplacement, setSubReplacement] = useState("")

  const activeOrders = orders.filter((o) => o.status !== "delivered")

  const handleReset = () => {
    resetToMockData()
    toast.success("Data reset to mock values")
  }

  const handleFastForward = () => {
    fastForwardAllOrders()
    toast.success("All orders progressed to next state")
  }

  const handleTriggerDelay = () => {
    if (!selectedOrder) {
      toast.error("Please select an order")
      return
    }
    triggerDelay(selectedOrder, Number.parseInt(delayMinutes))
    toast.success(`Delay of ${delayMinutes} mins triggered for ${selectedOrder}`)
  }

  const handleAddSubstitution = () => {
    if (!selectedOrder || !subOriginal || !subReplacement) {
      toast.error("Please fill in all fields")
      return
    }
    addSubstitution(selectedOrder, subOriginal, subReplacement, "Demo simulation")
    toast.success("Substitution added")
    setSubOriginal("")
    setSubReplacement("")
  }

  const handleDispatchOrder = () => {
    if (!selectedOrder) {
      toast.error("Please select an order")
      return
    }
    updateOrderStatus(selectedOrder, "dispatched")
    toast.success(`${selectedOrder} dispatched`)
  }

  return (
    <div className="min-h-screen bg-sands-rose">
      {/* Top red bar */}
      <div className="bg-sands-red text-white text-center py-2 text-sm font-medium">
        Demo Control Panel — Sands Catering
      </div>

      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" className="text-sands-grey hover:text-sands-red hover:bg-sands-rose">
                <Home className="w-5 h-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-sands-grey flex items-center justify-center">
                <Settings className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-medium text-sands-red">Demo Control Panel</h1>
                <p className="text-sm text-sands-grey">Simulate events and control the demo</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-6 space-y-6">
        {/* Quick Actions */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-sands-blue flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-semibold text-black">Quick Actions</h2>
              <p className="text-sm text-sands-grey">Global demo controls</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button onClick={handleReset} variant="outline" className="gap-2 bg-transparent">
              <RotateCcw className="w-4 h-4" />
              Reset Data
            </Button>
            <Button onClick={handleFastForward} variant="outline" className="gap-2 bg-transparent">
              <FastForward className="w-4 h-4" />
              Fast Forward All
            </Button>
            <Button onClick={clearSMSNotifications} variant="outline" className="gap-2 bg-transparent">
              <Trash2 className="w-4 h-4" />
              Clear SMS Log
            </Button>
          </div>
        </div>

        {/* Order Selector */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="font-semibold text-black mb-4">Select Order</h3>
          <Select value={selectedOrder} onValueChange={setSelectedOrder}>
            <SelectTrigger className="border-gray-200">
              <SelectValue placeholder="Select an order" />
            </SelectTrigger>
            <SelectContent>
              {activeOrders.map((order) => (
                <SelectItem key={order.id} value={order.id}>
                  {order.id} — {order.customerName} ({order.status})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Delay Simulation */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-warning flex items-center justify-center">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-black">Simulate Delay</h3>
                <p className="text-sm text-sands-grey">Trigger a delay notification</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-sands-grey">Delay Duration (minutes)</Label>
                <Input
                  type="number"
                  value={delayMinutes}
                  onChange={(e) => setDelayMinutes(e.target.value)}
                  min="1"
                  className="border-gray-200"
                />
              </div>
              <Button
                onClick={handleTriggerDelay}
                disabled={!selectedOrder}
                className="w-full bg-warning hover:bg-warning/90 text-white"
              >
                Trigger Delay
              </Button>
            </div>
          </div>

          {/* Substitution Simulation */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-sands-red flex items-center justify-center">
                <Replace className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-black">Add Substitution</h3>
                <p className="text-sm text-sands-grey">Simulate an ingredient swap</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-sands-grey">Original Item</Label>
                <Input
                  placeholder="e.g., Rocket"
                  value={subOriginal}
                  onChange={(e) => setSubOriginal(e.target.value)}
                  className="border-gray-200"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sands-grey">Replacement</Label>
                <Input
                  placeholder="e.g., Spinach"
                  value={subReplacement}
                  onChange={(e) => setSubReplacement(e.target.value)}
                  className="border-gray-200"
                />
              </div>
              <Button
                onClick={handleAddSubstitution}
                disabled={!selectedOrder}
                className="w-full bg-sands-red hover:bg-sands-red/90 text-white"
              >
                Add Substitution
              </Button>
            </div>
          </div>
        </div>

        {/* Dispatch Order */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-sands-green flex items-center justify-center">
              <Send className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-black">Dispatch Order</h3>
              <p className="text-sm text-sands-grey">Mark order as dispatched (triggers driver simulation)</p>
            </div>
          </div>
          <Button
            onClick={handleDispatchOrder}
            disabled={!selectedOrder}
            className="bg-sands-green hover:bg-sands-green/90 text-white"
          >
            Dispatch Selected Order
          </Button>
        </div>

        {/* SMS Preview */}
        <SMSPreview notifications={smsNotifications} />

        {/* Quick Links */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="font-semibold text-black mb-4">Quick Links</h3>
          <div className="flex flex-wrap gap-3">
            <Link href="/kitchen/salads">
              <Button variant="outline">Kitchen KDS (Salads)</Button>
            </Link>
            <Link href="/ops">
              <Button variant="outline">Ops Dashboard</Button>
            </Link>
            {activeOrders.slice(0, 3).map((order) => (
              <Link key={order.id} href={`/track/${order.id}`}>
                <Button variant="outline">Track {order.id}</Button>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
