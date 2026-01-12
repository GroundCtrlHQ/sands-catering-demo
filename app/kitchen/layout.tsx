import type React from "react"

export default function KitchenLayout({ children }: { children: React.ReactNode }) {
  return <div className="dark min-h-screen bg-kitchen-dark">{children}</div>
}
