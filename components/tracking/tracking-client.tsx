"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useCateringStore } from "@/lib/store"
import { ProgressTracker } from "@/components/tracking/progress-tracker"
import { ETADisplay } from "@/components/tracking/eta-display"
import { OrderSummary } from "@/components/tracking/order-summary"
import { SubstitutionAlert } from "@/components/tracking/substitution-alert"
import { UpdatesFeed } from "@/components/tracking/updates-feed"
import { MapView } from "@/components/tracking/map-view"
import { Phone, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import Confetti from "react-confetti"

interface TrackingClientProps {
  orderId: string
}

export function TrackingClient({ orderId }: TrackingClientProps) {
  const orders = useCateringStore((state) => state.orders)
  const order = orders.find((o) => o.id === orderId)
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 })
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight })
  }, [])

  useEffect(() => {
    if (order?.status === "delivered") {
      setShowConfetti(true)
      const timer = setTimeout(() => setShowConfetti(false), 5000)
      return () => clearTimeout(timer)
    }
  }, [order?.status])

  if (!order) {
    return (
      <div className="min-h-screen bg-sands-rose flex items-center justify-center p-4">
        <div className="bg-white rounded-lg border border-gray-200 p-8 text-center max-w-md shadow-lg">
          <h1 className="text-2xl font-medium text-sands-red mb-2">Order Not Found</h1>
          <p className="text-sands-grey">We couldn&apos;t find order {orderId}. Please check the order number.</p>
          <Link href="/">
            <Button className="mt-6 bg-sands-red hover:bg-sands-red/90 text-white">Back to Home</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-sands-rose">
      {showConfetti && <Confetti width={windowSize.width} height={windowSize.height} recycle={false} />}

      {/* Top red bar */}
      <div className="bg-sands-red text-white text-center py-2 text-sm font-medium">
        Order Tracking — Sands Catering
      </div>

      <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="max-w-lg mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-sands-grey hover:text-sands-red hover:bg-sands-rose"
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div className="w-10 h-10 bg-sands-red rounded-full flex items-center justify-center">
                <span className="text-xl font-medium text-white">S</span>
              </div>
              <div>
                <h1 className="text-lg font-medium text-black tracking-wide">Sands Catering</h1>
                <p className="text-sm text-sands-grey">Order #{order.id}</p>
              </div>
            </div>
            <a href="tel:02076197788">
              <Button size="icon" variant="ghost" className="text-sands-grey hover:text-sands-red hover:bg-sands-rose">
                <Phone className="w-5 h-5" />
              </Button>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-6 space-y-4">
        {order.status === "delivered" && (
          <div className="bg-green-50 border border-success/30 rounded-lg p-6 text-center">
            <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">🎉</span>
            </div>
            <h2 className="text-2xl font-medium text-success mb-2">Delivered!</h2>
            <p className="text-sands-grey">Enjoy your meal. We&apos;d love your feedback!</p>
          </div>
        )}

        {order.isDelayed && order.status !== "delivered" && (
          <div className="bg-red-50 border border-alert/30 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-alert/20 flex items-center justify-center shrink-0">
                <span className="text-xl">⏰</span>
              </div>
              <div>
                <h3 className="font-medium text-alert">Running a bit late</h3>
                <p className="text-sm text-sands-grey">
                  We&apos;re running about {order.delayMinutes} mins late. Sorry for the delay!
                </p>
              </div>
            </div>
          </div>
        )}

        {order.substitutions.length > 0 && <SubstitutionAlert substitutions={order.substitutions} />}

        <ProgressTracker status={order.status} />

        <ETADisplay order={order} />

        <MapView orderId={order.id} />

        <OrderSummary order={order} />

        <UpdatesFeed statusHistory={order.statusHistory} />
      </main>

      <footer className="max-w-lg mx-auto px-4 py-6 text-center">
        <p className="text-sm text-sands-grey">Questions? Call us at 020 7619 7788</p>
      </footer>
    </div>
  )
}
