export type Department = "salads" | "platters" | "hot_food" | "desserts" | "beverages"

export type ItemStatus = "not_started" | "prepping" | "cooking" | "ready"

export type OrderStatus = "received" | "preparing" | "ready" | "dispatched" | "delivered"

export interface OrderItem {
  id: string
  name: string
  quantity: number
  department: Department
  allergens: string[]
  status: ItemStatus
}

export interface Substitution {
  id: string
  originalItem: string
  replacement: string
  reason?: string
  notifiedCustomer: boolean
  createdAt: string
}

export interface StatusChange {
  status: string
  timestamp: string
  actor: "kitchen" | "driver" | "system"
}

export interface Order {
  id: string
  customerName: string
  customerPhone: string
  deliveryAddress: string
  deliveryTime: string
  status: OrderStatus
  isVip: boolean
  specialNotes?: string
  items: OrderItem[]
  substitutions: Substitution[]
  statusHistory: StatusChange[]
  createdAt: string
  estimatedDelivery?: string
  isDelayed?: boolean
  delayMinutes?: number
}

export interface DriverLocation {
  lat: number
  lng: number
  eta: number
}

export interface SMSNotification {
  id: string
  orderId: string
  message: string
  type: "confirmation" | "preparing" | "substitution" | "dispatched" | "delay" | "almost_there" | "delivered"
  timestamp: string
}
