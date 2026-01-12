"use client"

import type { Substitution } from "@/lib/types"
import { Replace } from "lucide-react"

interface SubstitutionAlertProps {
  substitutions: Substitution[]
}

export function SubstitutionAlert({ substitutions }: SubstitutionAlertProps) {
  return (
    <div className="bg-amber-50 border border-warning/30 rounded-lg p-4">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-warning/20 flex items-center justify-center shrink-0">
          <Replace className="w-5 h-5 text-warning" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-black">We&apos;ve made a small change</h3>
          <div className="mt-2 space-y-2">
            {substitutions.map((sub) => (
              <p key={sub.id} className="text-sm text-sands-grey">
                <span className="line-through text-gray-400">{sub.originalItem}</span>
                {" → "}
                <span className="font-medium text-warning">{sub.replacement}</span>
                {sub.reason && <span className="text-gray-400"> ({sub.reason})</span>}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
