"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Wifi, Home } from "lucide-react"
import { departmentLabels } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"

interface DepartmentHeaderProps {
  department: string
  orderCount: number
}

export function DepartmentHeader({ department, orderCount }: DepartmentHeaderProps) {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const departments = Object.entries(departmentLabels)

  return (
    <header className="bg-card rounded-lg p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
              <Home className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-foreground">{department}</h1>
            <p className="text-sm text-muted-foreground">
              {orderCount} active order{orderCount !== 1 ? "s" : ""}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          {/* Department Navigation */}
          <nav className="hidden lg:flex items-center gap-2">
            {departments.map(([key, label]) => (
              <Link key={key} href={`/kitchen/${key}`}>
                <Button
                  variant={department === label ? "secondary" : "ghost"}
                  size="sm"
                  className={department === label ? "bg-sands-coral text-white hover:bg-sands-coral/90" : ""}
                >
                  {label}
                </Button>
              </Link>
            ))}
          </nav>

          {/* Time & Connection */}
          <div className="flex items-center gap-4 text-right">
            <div className="font-mono text-xl text-foreground">
              {currentTime.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
            </div>
            <div className="flex items-center gap-1 text-success">
              <Wifi className="w-4 h-4" />
              <span className="text-xs">Connected</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
