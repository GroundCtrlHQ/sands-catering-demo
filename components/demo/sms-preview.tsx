"use client"

import type { SMSNotification } from "@/lib/types"
import { MessageSquare, Smartphone } from "lucide-react"
import { cn } from "@/lib/utils"

interface SMSPreviewProps {
  notifications: SMSNotification[]
}

const typeColors: Record<string, string> = {
  confirmation: "bg-sands-grey",
  preparing: "bg-sands-blue",
  substitution: "bg-warning",
  dispatched: "bg-sands-green",
  delay: "bg-alert",
  almost_there: "bg-sands-blue",
  delivered: "bg-success",
}

const typeDots: Record<string, string> = {
  confirmation: "bg-sands-grey",
  preparing: "bg-sands-blue",
  substitution: "bg-warning",
  dispatched: "bg-sands-green",
  delay: "bg-alert",
  almost_there: "bg-sands-blue",
  delivered: "bg-success",
}

export function SMSPreview({ notifications }: SMSPreviewProps) {
  const sortedNotifications = [...notifications].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
  )

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-sands-blue flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-black">SMS Log</h3>
            <p className="text-sm text-sands-grey">Simulated notifications (Twilio in production)</p>
          </div>
          {sortedNotifications.length > 0 && (
            <span className="ml-auto px-2.5 py-1 bg-sands-blue/20 text-sands-blue text-xs font-bold rounded-full">
              {sortedNotifications.length}
            </span>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="p-4">
        {sortedNotifications.length === 0 ? (
          <div className="text-center py-12">
            <Smartphone className="w-12 h-12 text-gray-200 mx-auto mb-3" />
            <p className="text-sands-grey">No SMS notifications yet</p>
            <p className="text-xs text-gray-400 mt-1">Trigger events to see messages here</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
            {sortedNotifications.map((notification) => (
              <div
                key={notification.id}
                className="bg-sands-rose rounded-lg p-4 border border-gray-100 hover:bg-sands-rose/80 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className={cn("w-2.5 h-2.5 rounded-full mt-1.5 shrink-0", typeDots[notification.type])} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-bold text-sands-grey">{notification.orderId}</span>
                      <span
                        className={cn(
                          "px-2 py-0.5 text-[10px] font-semibold rounded-full text-white",
                          typeColors[notification.type],
                        )}
                      >
                        {notification.type.replace("_", " ").toUpperCase()}
                      </span>
                      <span className="text-xs text-gray-400 ml-auto">
                        {new Date(notification.timestamp).toLocaleTimeString("en-GB", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                    <p className="text-sm text-black mt-2 leading-relaxed">{notification.message}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
