import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"
import type { Order, ItemStatus, OrderStatus, SMSNotification, DriverLocation } from "./types"
import { mockOrders, mockDriverRoute } from "./mock-data"

interface CateringStore {
  orders: Order[]
  smsNotifications: SMSNotification[]
  driverLocations: Record<string, DriverLocation>

  // Order actions
  updateItemStatus: (orderId: string, itemId: string, status: ItemStatus) => void
  updateOrderStatus: (orderId: string, status: OrderStatus) => void
  addSubstitution: (orderId: string, originalItem: string, replacement: string, reason?: string) => void
  triggerDelay: (orderId: string, minutes: number) => void

  // SMS actions
  addSMSNotification: (notification: Omit<SMSNotification, "id" | "timestamp">) => void
  clearSMSNotifications: () => void

  // Driver actions
  updateDriverLocation: (orderId: string, location: DriverLocation) => void
  simulateDriverProgress: (orderId: string) => void

  // Demo actions
  resetToMockData: () => void
  fastForwardAllOrders: () => void
}

const generateId = () => Math.random().toString(36).substring(2, 9)

export const useCateringStore = create<CateringStore>()(
  persist(
    (set, get) => ({
      orders: mockOrders,
      smsNotifications: [],
      driverLocations: {},

      updateItemStatus: (orderId, itemId, status) => {
        set((state) => ({
          orders: state.orders.map((order) => {
            if (order.id !== orderId) return order

            const updatedItems = order.items.map((item) => (item.id === itemId ? { ...item, status } : item))

            // Check if all items are ready to update order status
            const allReady = updatedItems.every((item) => item.status === "ready")
            const anyStarted = updatedItems.some((item) => item.status !== "not_started")

            let orderStatus = order.status
            if (allReady && order.status === "preparing") {
              orderStatus = "ready"
            } else if (anyStarted && order.status === "received") {
              orderStatus = "preparing"
            }

            const statusHistory =
              orderStatus !== order.status
                ? [
                    ...order.statusHistory,
                    { status: orderStatus, timestamp: new Date().toISOString(), actor: "kitchen" as const },
                  ]
                : order.statusHistory

            return { ...order, items: updatedItems, status: orderStatus, statusHistory }
          }),
        }))
      },

      updateOrderStatus: (orderId, status) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === orderId
              ? {
                  ...order,
                  status,
                  statusHistory: [
                    ...order.statusHistory,
                    { status, timestamp: new Date().toISOString(), actor: "kitchen" as const },
                  ],
                }
              : order,
          ),
        }))
      },

      addSubstitution: (orderId, originalItem, replacement, reason) => {
        const substitution = {
          id: generateId(),
          originalItem,
          replacement,
          reason,
          notifiedCustomer: true,
          createdAt: new Date().toISOString(),
        }

        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === orderId ? { ...order, substitutions: [...order.substitutions, substitution] } : order,
          ),
        }))

        // Trigger SMS notification
        get().addSMSNotification({
          orderId,
          message: `Quick update: We've swapped ${originalItem} for ${replacement}. Questions? Give us a ring.`,
          type: "substitution",
        })
      },

      triggerDelay: (orderId, minutes) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === orderId
              ? {
                  ...order,
                  isDelayed: true,
                  delayMinutes: minutes,
                  estimatedDelivery: new Date(
                    new Date(order.deliveryTime).getTime() + minutes * 60 * 1000,
                  ).toISOString(),
                }
              : order,
          ),
        }))

        const order = get().orders.find((o) => o.id === orderId)
        if (order) {
          const newEta = new Date(new Date(order.deliveryTime).getTime() + minutes * 60 * 1000).toLocaleTimeString(
            "en-GB",
            { hour: "2-digit", minute: "2-digit" },
          )

          get().addSMSNotification({
            orderId,
            message: `We're running about ${minutes} mins late. New ETA: ${newEta}. Apologies for the delay!`,
            type: "delay",
          })
        }
      },

      addSMSNotification: (notification) => {
        set((state) => ({
          smsNotifications: [
            ...state.smsNotifications,
            {
              ...notification,
              id: generateId(),
              timestamp: new Date().toISOString(),
            },
          ],
        }))
      },

      clearSMSNotifications: () => set({ smsNotifications: [] }),

      updateDriverLocation: (orderId, location) => {
        set((state) => ({
          driverLocations: { ...state.driverLocations, [orderId]: location },
        }))
      },

      simulateDriverProgress: (orderId) => {
        const currentLocation = get().driverLocations[orderId]
        const currentIndex = currentLocation ? mockDriverRoute.findIndex((loc) => loc.eta === currentLocation.eta) : -1
        const nextIndex = currentIndex + 1

        if (nextIndex < mockDriverRoute.length) {
          set((state) => ({
            driverLocations: {
              ...state.driverLocations,
              [orderId]: mockDriverRoute[nextIndex],
            },
          }))

          if (nextIndex === mockDriverRoute.length - 2) {
            get().addSMSNotification({
              orderId,
              message: "Almost there! Your driver is just a few minutes away.",
              type: "almost_there",
            })
          }

          if (nextIndex === mockDriverRoute.length - 1) {
            get().updateOrderStatus(orderId, "delivered")
            get().addSMSNotification({
              orderId,
              message: "Delivered! Enjoy your meal. We'd love your feedback.",
              type: "delivered",
            })
          }
        }
      },

      resetToMockData: () => {
        set({
          orders: mockOrders.map((order) => ({
            ...order,
            deliveryTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
            statusHistory: order.statusHistory.map((sh, i) => ({
              ...sh,
              timestamp: new Date(Date.now() - (order.statusHistory.length - i) * 30 * 60 * 1000).toISOString(),
            })),
            createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          })),
          smsNotifications: [],
          driverLocations: {},
        })
      },

      fastForwardAllOrders: () => {
        set((state) => ({
          orders: state.orders.map((order) => {
            const statusProgression: OrderStatus[] = ["received", "preparing", "ready", "dispatched", "delivered"]
            const currentIndex = statusProgression.indexOf(order.status)
            const nextStatus = statusProgression[Math.min(currentIndex + 1, statusProgression.length - 1)]

            return {
              ...order,
              status: nextStatus,
              items: order.items.map((item) => ({
                ...item,
                status: "ready" as const,
              })),
              statusHistory: [
                ...order.statusHistory,
                { status: nextStatus, timestamp: new Date().toISOString(), actor: "system" as const },
              ],
            }
          }),
        }))
      },
    }),
    {
      name: "sands-catering-store",
      storage: createJSONStorage(() => localStorage),
    },
  ),
)
