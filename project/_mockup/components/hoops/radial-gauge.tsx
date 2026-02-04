"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface RadialGaugeProps {
  title: string
  value: number
  unit: string
  proAverage: number
  recommendedRange: { min: number; max: number }
  className?: string
}

function getStatus(value: number, min: number, max: number) {
  if (value >= min && value <= max) {
    return { label: "Excellent", color: "bg-[oklch(0.7_0.17_145)]" }
  }
  const diff = value < min ? min - value : value - max
  if (diff <= 15) {
    return { label: "Good", color: "bg-[oklch(0.8_0.16_85)]" }
  }
  return { label: "Adjust", color: "bg-[oklch(0.6_0.22_25)]" }
}

export function RadialGauge({ title, value, unit, proAverage, recommendedRange, className }: RadialGaugeProps) {
  const [animatedValue, setAnimatedValue] = useState(0)
  const status = getStatus(value, recommendedRange.min, recommendedRange.max)
  
  // Normalize for gauge display (0-180 degrees for semi-circle)
  const normalizedValue = ((value - 60) / (180 - 60)) * 180
  const normalizedProAvg = ((proAverage - 60) / (180 - 60)) * 180
  
  useEffect(() => {
    const duration = 1500
    const startTime = Date.now()
    const startValue = 0
    
    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      // Easing function
      const easeOut = 1 - Math.pow(1 - progress, 3)
      setAnimatedValue(Math.round(startValue + (value - startValue) * easeOut))
      
      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }
    
    requestAnimationFrame(animate)
  }, [value])

  const radius = 70
  const strokeWidth = 12
  const circumference = Math.PI * radius
  const strokeDashoffset = circumference - (normalizedValue / 180) * circumference

  return (
    <Card className={cn(
      "p-5 border-border relative overflow-hidden",
      "bg-gradient-to-br from-card/80 to-card backdrop-blur-xl",
      "shadow-[0_8px_32px_rgba(0,0,0,0.4)] border border-white/5",
      className
    )}>
      <div className="flex items-start justify-between mb-2">
        <span className="text-sm font-medium text-muted-foreground">{title}</span>
        <Badge className={cn("text-xs font-semibold border-0 text-white", status.color)}>
          {status.label}
        </Badge>
      </div>
      
      <div className="flex flex-col items-center py-2">
        <svg width="160" height="90" viewBox="0 0 160 90" className="overflow-visible">
          {/* Background arc */}
          <path
            d="M 10 80 A 70 70 0 0 1 150 80"
            fill="none"
            stroke="oklch(0.22 0 0)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          {/* Pro average indicator */}
          <path
            d="M 10 80 A 70 70 0 0 1 150 80"
            fill="none"
            stroke="oklch(0.35 0 0)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - (normalizedProAvg / 180) * circumference}
            opacity={0.3}
          />
          {/* Value arc */}
          <path
            d="M 10 80 A 70 70 0 0 1 150 80"
            fill="none"
            stroke="oklch(0.65 0.2 30)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
          />
          {/* Center text */}
          <text x="80" y="65" textAnchor="middle" className="fill-foreground text-3xl font-bold">
            {animatedValue}{unit}
          </text>
        </svg>
      </div>
      
      <div className="flex items-center justify-between text-xs text-muted-foreground mt-2">
        <span>프로 평균: {proAverage}{unit}</span>
        <span>권장: {recommendedRange.min}-{recommendedRange.max}{unit}</span>
      </div>
    </Card>
  )
}

export function RadialGaugeSkeleton({ className }: { className?: string }) {
  return (
    <Card className={cn(
      "p-5 border-border animate-pulse",
      "bg-gradient-to-br from-card/80 to-card",
      className
    )}>
      <div className="flex items-start justify-between mb-2">
        <div className="h-4 bg-secondary rounded w-24" />
        <div className="h-5 bg-secondary rounded w-16" />
      </div>
      <div className="flex justify-center py-4">
        <div className="w-40 h-20 bg-secondary rounded-t-full" />
      </div>
      <div className="flex justify-between mt-2">
        <div className="h-3 bg-secondary rounded w-20" />
        <div className="h-3 bg-secondary rounded w-24" />
      </div>
    </Card>
  )
}
