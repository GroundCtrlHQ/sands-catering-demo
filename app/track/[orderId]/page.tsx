"use client"
import { TrackingClient } from "@/components/tracking/tracking-client"

interface TrackingPageProps {
  params: Promise<{ orderId: string }>
}

export default async function TrackingPage({ params }: TrackingPageProps) {
  const { orderId } = await params
  return <TrackingClient orderId={orderId} />
}
