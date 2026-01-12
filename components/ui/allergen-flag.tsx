import { cn } from "@/lib/utils"
import { AlertTriangle } from "lucide-react"

interface AllergenFlagProps {
  allergens: string[]
  compact?: boolean
}

const allergenColors: Record<string, string> = {
  gluten: "bg-amber-100 text-amber-800 border-amber-200",
  dairy: "bg-blue-100 text-blue-800 border-blue-200",
  nuts: "bg-red-100 text-red-800 border-red-200",
  eggs: "bg-yellow-100 text-yellow-800 border-yellow-200",
  fish: "bg-cyan-100 text-cyan-800 border-cyan-200",
  soy: "bg-green-100 text-green-800 border-green-200",
  sesame: "bg-orange-100 text-orange-800 border-orange-200",
}

export function AllergenFlag({ allergens, compact = false }: AllergenFlagProps) {
  if (allergens.length === 0) return null

  if (compact) {
    return (
      <div className="flex items-center gap-1 text-warning">
        <AlertTriangle className="w-3.5 h-3.5" />
        <span className="text-xs font-medium">
          {allergens.length} allergen{allergens.length > 1 ? "s" : ""}
        </span>
      </div>
    )
  }

  return (
    <div className="flex flex-wrap gap-1">
      {allergens.map((allergen) => (
        <span
          key={allergen}
          className={cn(
            "px-1.5 py-0.5 text-xs font-medium rounded border capitalize",
            allergenColors[allergen] || "bg-gray-100 text-gray-800 border-gray-200",
          )}
        >
          {allergen}
        </span>
      ))}
    </div>
  )
}
