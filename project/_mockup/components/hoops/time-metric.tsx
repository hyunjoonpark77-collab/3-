"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Timer } from "lucide-react"
import { cn } from "@/lib/utils"

interface TimeMetricProps {
  title: string
  value: number // in seconds
  proAverage: number
  recommendedRange: { min: number; max: number }
  className?: string
}

function getStatus(value: number, min: number, max: number) {
  if (value >= min && value <= max) {
    return { label: "Excellent", color: "bg-[oklch(0.7_0.17_145)]" }
  }
  const diff = value < min ? min - value : value - max
  if (diff <= 0.15) {
    return { label: "Good", color: "bg-[oklch(0.8_0.16_85)]" }
  }
  return { label: "Adjust", color: "bg-[oklch(0.6_0.22_25)]" }
}

export function TimeMetric({ title, value, proAverage, recommendedRange, className }: TimeMetricProps) {
  const [animatedValue, setAnimatedValue] = useState(0)
  const status = getStatus(value, recommendedRange.min, recommendedRange.max)
  const milliseconds = Math.round(value * 1000)
  
  useEffect(() => {
    const duration = 1500
    const startTime = Date.now()
    
    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easeOut = 1 - Math.pow(1 - progress, 3)
      setAnimatedValue(Number((value * easeOut).toFixed(2)))
      
      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }
    
    requestAnimationFrame(animate)
  }, [value])

  // Calculate difference from pro average
  const diffFromPro = value - proAverage
  const diffText = diffFromPro > 0 
    ? `+${(diffFromPro * 1000).toFixed(0)}ms` 
    : `${(diffFromPro * 1000).toFixed(0)}ms`
  const isSlower = diffFromPro > 0

  return (
    <Card className={cn(
      "p-5 border-border relative overflow-hidden",
      "bg-gradient-to-br from-card/80 to-card backdrop-blur-xl",
      "shadow-[0_8px_32px_rgba(0,0,0,0.4)] border border-white/5",
      className
    )}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary/20">
            <Timer className="w-4 h-4 text-primary" />
          </div>
          <span className="text-sm font-medium text-muted-foreground">{title}</span>
        </div>
        <Badge className={cn("text-xs font-semibold border-0 text-white", status.color)}>
          {status.label}
        </Badge>
      </div>
      
      <div className="flex items-baseline gap-2 mb-1">
        <span className="text-4xl font-bold text-foreground tabular-nums">
          {animatedValue.toFixed(2)}
        </span>
        <span className="text-xl text-muted-foreground">초</span>
      </div>
      
      <p className="text-sm text-muted-foreground mb-3">
        = <span className="text-primary font-medium">{Math.round(animatedValue * 1000)}ms</span>
      </p>
      
      {/* Timeline visualization */}
      <div className="relative h-8 bg-secondary rounded-full overflow-hidden mb-3">
        {/* Optimal range indicator */}
        <div 
          className="absolute top-0 bottom-0 bg-[oklch(0.7_0.17_145)]/20"
          style={{ 
            left: `${(recommendedRange.min / 1.5) * 100}%`,
            right: `${100 - (recommendedRange.max / 1.5) * 100}%`
          }}
        />
        {/* Pro average marker */}
        <div 
          className="absolute top-0 bottom-0 w-0.5 bg-[oklch(0.5_0.15_280)]"
          style={{ left: `${(proAverage / 1.5) * 100}%` }}
        >
          <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] text-[oklch(0.6_0.15_280)] whitespace-nowrap">
            PRO
          </span>
        </div>
        {/* Current value marker */}
        <div 
          className="absolute top-1 bottom-1 w-3 bg-primary rounded-full transition-all duration-1000 ease-out"
          style={{ left: `calc(${(animatedValue / 1.5) * 100}% - 6px)` }}
        />
      </div>
      
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">프로 평균: {proAverage}초</span>
        <span className={cn(
          "font-medium",
          isSlower ? "text-[oklch(0.8_0.16_85)]" : "text-[oklch(0.7_0.17_145)]"
        )}>
          {diffText}
        </span>
      </div>
    </Card>
  )
}

export function TimeMetricSkeleton({ className }: { className?: string }) {
  return (
    <Card className={cn(
      "p-5 border-border animate-pulse",
      "bg-gradient-to-br from-card/80 to-card",
      className
    )}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-secondary rounded-lg" />
          <div className="h-4 bg-secondary rounded w-20" />
        </div>
        <div className="h-5 bg-secondary rounded w-16" />
      </div>
      <div className="h-10 bg-secondary rounded w-28 mb-1" />
      <div className="h-4 bg-secondary rounded w-16 mb-3" />
      <div className="h-8 bg-secondary rounded-full mb-3" />
      <div className="flex justify-between">
        <div className="h-3 bg-secondary rounded w-24" />
        <div className="h-3 bg-secondary rounded w-12" />
      </div>
    </Card>
  )
}
