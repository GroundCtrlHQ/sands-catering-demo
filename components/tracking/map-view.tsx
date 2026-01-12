"use client"

import { useEffect, useState, useRef } from "react"
import { useCateringStore } from "@/lib/store"
import { Navigation, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

interface MapViewProps {
  orderId: string
}

const ROADS = [
  // Horizontal roads
  { x1: 0, y1: 80, x2: 400, y2: 80 },
  { x1: 0, y1: 140, x2: 400, y2: 140 },
  { x1: 0, y1: 200, x2: 400, y2: 200 },
  { x1: 0, y1: 260, x2: 400, y2: 260 },
  { x1: 50, y1: 320, x2: 350, y2: 320 },
  // Vertical roads
  { x1: 60, y1: 40, x2: 60, y2: 320 },
  { x1: 140, y1: 40, x2: 140, y2: 350 },
  { x1: 220, y1: 40, x2: 220, y2: 350 },
  { x1: 300, y1: 40, x2: 300, y2: 320 },
  { x1: 360, y1: 80, x2: 360, y2: 260 },
  // Diagonal roads
  { x1: 60, y1: 80, x2: 140, y2: 140 },
  { x1: 300, y1: 200, x2: 360, y2: 260 },
]

interface AnimatedCar {
  id: number
  x: number
  y: number
  targetX: number
  targetY: number
  speed: number
  color: string
  size: number
}

function generateRandomCars(count: number): AnimatedCar[] {
  const colors = ["#6B7280", "#9CA3AF", "#4B5563", "#374151", "#1F2937"]
  const cars: AnimatedCar[] = []

  for (let i = 0; i < count; i++) {
    const road = ROADS[Math.floor(Math.random() * ROADS.length)]
    const t = Math.random()
    const x = road.x1 + (road.x2 - road.x1) * t
    const y = road.y1 + (road.y2 - road.y1) * t

    cars.push({
      id: i,
      x,
      y,
      targetX: road.x2,
      targetY: road.y2,
      speed: 0.3 + Math.random() * 0.7,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 6 + Math.random() * 4,
    })
  }

  return cars
}

export function MapView({ orderId }: MapViewProps) {
  const driverLocations = useCateringStore((state) => state.driverLocations)
  const simulateDriverProgress = useCateringStore((state) => state.simulateDriverProgress)
  const driverLocation = driverLocations[orderId]
  const [simulating, setSimulating] = useState(false)
  const [cars, setCars] = useState<AnimatedCar[]>([])
  const animationRef = useRef<number>()

  // Initialize cars
  useEffect(() => {
    setCars(generateRandomCars(12))
  }, [])

  useEffect(() => {
    const animate = () => {
      setCars((prevCars) =>
        prevCars.map((car) => {
          const dx = car.targetX - car.x
          const dy = car.targetY - car.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < 5) {
            // Pick a new road to travel on
            const road = ROADS[Math.floor(Math.random() * ROADS.length)]
            const startFromBeginning = Math.random() > 0.5
            return {
              ...car,
              x: startFromBeginning ? road.x1 : road.x2,
              y: startFromBeginning ? road.y1 : road.y2,
              targetX: startFromBeginning ? road.x2 : road.x1,
              targetY: startFromBeginning ? road.y2 : road.y1,
            }
          }

          return {
            ...car,
            x: car.x + (dx / dist) * car.speed,
            y: car.y + (dy / dist) * car.speed,
          }
        }),
      )
      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  // Driver simulation
  useEffect(() => {
    if (!simulating) {
      setSimulating(true)
      simulateDriverProgress(orderId)
    }

    const interval = setInterval(() => {
      simulateDriverProgress(orderId)
    }, 5000)

    return () => clearInterval(interval)
  }, [orderId, simulateDriverProgress, simulating])

  const driverProgress = driverLocation?.progress || 0
  const driverRoute = [
    { x: 60, y: 320 },
    { x: 60, y: 200 },
    { x: 140, y: 200 },
    { x: 140, y: 140 },
    { x: 220, y: 140 },
    { x: 220, y: 80 },
    { x: 300, y: 80 },
  ]

  const totalSegments = driverRoute.length - 1
  const segmentProgress = driverProgress * totalSegments
  const currentSegment = Math.min(Math.floor(segmentProgress), totalSegments - 1)
  const segmentT = segmentProgress - currentSegment

  const driverX =
    driverRoute[currentSegment].x + (driverRoute[currentSegment + 1]?.x - driverRoute[currentSegment].x || 0) * segmentT
  const driverY =
    driverRoute[currentSegment].y + (driverRoute[currentSegment + 1]?.y - driverRoute[currentSegment].y || 0) * segmentT

  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      {/* SVG Map */}
      <div className="relative h-64 bg-slate-900">
        <svg viewBox="0 0 400 380" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          {/* Background */}
          <rect width="400" height="380" fill="#1a1f2e" />

          {/* Parks/Green areas */}
          <ellipse cx="320" cy="300" rx="40" ry="30" fill="#1e3a2f" opacity="0.6" />
          <ellipse cx="80" cy="50" rx="50" ry="25" fill="#1e3a2f" opacity="0.6" />
          <rect x="180" y="230" width="30" height="20" rx="4" fill="#1e3a2f" opacity="0.5" />

          {/* Roads */}
          {ROADS.map((road, i) => (
            <line
              key={i}
              x1={road.x1}
              y1={road.y1}
              x2={road.x2}
              y2={road.y2}
              stroke="#3d4555"
              strokeWidth="12"
              strokeLinecap="round"
            />
          ))}

          {/* Road center lines */}
          {ROADS.map((road, i) => (
            <line
              key={`center-${i}`}
              x1={road.x1}
              y1={road.y1}
              x2={road.x2}
              y2={road.y2}
              stroke="#4a5568"
              strokeWidth="1"
              strokeDasharray="8 6"
              strokeLinecap="round"
            />
          ))}

          {/* Buildings */}
          {[
            { x: 85, y: 100, w: 35, h: 25 },
            { x: 160, y: 160, w: 40, h: 30 },
            { x: 240, y: 100, w: 35, h: 25 },
            { x: 320, y: 160, w: 25, h: 30 },
            { x: 85, y: 220, w: 30, h: 25 },
            { x: 240, y: 220, w: 40, h: 25 },
            { x: 165, y: 85, w: 30, h: 20 },
            { x: 320, y: 100, w: 25, h: 20 },
            { x: 85, y: 280, w: 35, h: 25 },
            { x: 240, y: 280, w: 35, h: 20 },
          ].map((building, i) => (
            <g key={`building-${i}`}>
              <rect x={building.x} y={building.y} width={building.w} height={building.h} fill="#252d3d" rx="2" />
              {/* Windows */}
              {Array.from({ length: Math.floor(building.w / 10) }).map((_, wi) =>
                Array.from({ length: Math.floor(building.h / 8) }).map((_, hi) => (
                  <rect
                    key={`window-${i}-${wi}-${hi}`}
                    x={building.x + 4 + wi * 10}
                    y={building.y + 4 + hi * 8}
                    width="4"
                    height="4"
                    fill={Math.random() > 0.3 ? "#fbbf24" : "#1a1f2e"}
                    opacity="0.7"
                  />
                )),
              )}
            </g>
          ))}

          {/* Driver route path (glowing) */}
          <polyline
            points={driverRoute.map((p) => `${p.x},${p.y}`).join(" ")}
            fill="none"
            stroke="#f97316"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.3"
          />
          <polyline
            points={driverRoute.map((p) => `${p.x},${p.y}`).join(" ")}
            fill="none"
            stroke="#f97316"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="8 4"
            opacity="0.8"
          />

          {/* Background cars */}
          {cars.map((car) => {
            const angle = (Math.atan2(car.targetY - car.y, car.targetX - car.x) * 180) / Math.PI
            return (
              <g key={car.id} transform={`translate(${car.x}, ${car.y}) rotate(${angle})`}>
                <ellipse cx="0" cy="0" rx={car.size} ry={car.size * 0.5} fill={car.color} />
                <ellipse
                  cx={car.size * 0.4}
                  cy="0"
                  rx={car.size * 0.3}
                  ry={car.size * 0.35}
                  fill={car.color}
                  opacity="0.8"
                />
              </g>
            )
          })}

          {/* Destination marker */}
          <g transform="translate(300, 80)">
            <circle r="12" fill="#1f2937" stroke="#fff" strokeWidth="2" />
            <circle r="4" fill="#10b981" />
            <text y="-18" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="bold">
              DELIVERY
            </text>
          </g>

          {/* Driver marker (highlighted) */}
          <g transform={`translate(${driverX}, ${driverY})`}>
            {/* Pulse effect */}
            <circle r="20" fill="#f97316" opacity="0.2">
              <animate attributeName="r" values="15;25;15" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.3;0.1;0.3" dur="2s" repeatCount="indefinite" />
            </circle>
            <circle r="12" fill="#f97316" opacity="0.4">
              <animate attributeName="r" values="12;18;12" dur="2s" repeatCount="indefinite" />
            </circle>
            {/* Car body */}
            <ellipse rx="10" ry="6" fill="#f97316" />
            <ellipse cx="3" rx="4" ry="4" fill="#fff" opacity="0.9" />
            {/* Direction indicator */}
            <polygon points="12,0 8,-3 8,3" fill="#fff" />
          </g>

          {/* Origin marker */}
          <g transform="translate(60, 320)">
            <circle r="8" fill="#6366f1" stroke="#fff" strokeWidth="2" />
            <text y="-14" textAnchor="middle" fill="#fff" fontSize="7" fontWeight="bold">
              KITCHEN
            </text>
          </g>
        </svg>

        {/* ETA Badge overlay */}
        <div className="absolute top-4 left-4 glass rounded-full px-4 py-2">
          <span className="text-white font-semibold text-sm">
            {driverLocation ? `${driverLocation.eta} mins away` : "Calculating..."}
          </span>
        </div>

        {/* Live indicator */}
        <div className="absolute top-4 right-4 flex items-center gap-2 glass rounded-full px-3 py-1.5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-white text-xs font-medium">LIVE</span>
        </div>
      </div>

      {/* Driver Info */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-lg">
            <Navigation className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="font-semibold text-white">Marcus is on the way</p>
            <p className="text-sm text-white/50">
              {driverLocation ? `${Math.round(driverLocation.progress * 100)}% of journey complete` : "Starting..."}
            </p>
          </div>
        </div>
        <Button size="icon" className="glass hover:bg-white/20 text-white border-0">
          <Phone className="w-5 h-5" />
        </Button>
      </div>
    </div>
  )
}
