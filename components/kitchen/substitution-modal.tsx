"use client"

import { useState } from "react"
import { useCateringStore } from "@/lib/store"
import type { Order, Department } from "@/lib/types"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"

interface SubstitutionModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  order: Order
  departmentKey: Department
}

const SUBSTITUTION_REASONS = [
  "Out of stock",
  "Quality issue",
  "Seasonal unavailability",
  "Customer preference",
  "Other",
]

export function SubstitutionModal({ open, onOpenChange, order, departmentKey }: SubstitutionModalProps) {
  const [selectedItem, setSelectedItem] = useState("")
  const [replacement, setReplacement] = useState("")
  const [reason, setReason] = useState("")

  const addSubstitution = useCateringStore((state) => state.addSubstitution)

  const departmentItems = order.items.filter((item) => item.department === departmentKey)

  const handleSubmit = () => {
    if (!selectedItem || !replacement) {
      toast.error("Please fill in all required fields")
      return
    }

    addSubstitution(order.id, selectedItem, replacement, reason || undefined)
    toast.success("Substitution logged", {
      description: `${selectedItem} → ${replacement}`,
    })

    // Reset form
    setSelectedItem("")
    setReplacement("")
    setReason("")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Log Substitution</DialogTitle>
          <DialogDescription>
            Record an ingredient swap for {order.customerName} ({order.id})
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="original-item">Original Item</Label>
            <Select value={selectedItem} onValueChange={setSelectedItem}>
              <SelectTrigger>
                <SelectValue placeholder="Select item to replace" />
              </SelectTrigger>
              <SelectContent>
                {departmentItems.map((item) => (
                  <SelectItem key={item.id} value={item.name}>
                    {item.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="replacement">Replacement</Label>
            <Input
              id="replacement"
              placeholder="Enter replacement item"
              value={replacement}
              onChange={(e) => setReplacement(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="reason">Reason (optional)</Label>
            <Select value={reason} onValueChange={setReason}>
              <SelectTrigger>
                <SelectValue placeholder="Select reason" />
              </SelectTrigger>
              <SelectContent>
                {SUBSTITUTION_REASONS.map((r) => (
                  <SelectItem key={r} value={r}>
                    {r}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} className="bg-sands-coral hover:bg-sands-coral/90 text-white">
            Save Substitution
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
