"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface VerticalBarGaugeProps {
  title: string
  value: number
  unit: string
  proAverage: number
  userHeight: number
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

export function VerticalBarGauge({ 
  title, 
  value, 
  unit, 
  proAverage, 
  userHeight, 
  recommendedRange, 
  className 
}: VerticalBarGaugeProps) {
  const [animatedValue, setAnimatedValue] = useState(0)
  const status = getStatus(value, recommendedRange.min, recommendedRange.max)
  
  // Calculate percentage of max height (3m as reference)
  const maxHeight = 3
  const percentage = (value / maxHeight) * 100
  const proPercentage = (proAverage / maxHeight) * 100
  const userHeightPercentage = (userHeight / maxHeight) * 100
  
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

  return (
    <Card className={cn(
      "p-5 border-border relative overflow-hidden",
      "bg-gradient-to-br from-card/80 to-card backdrop-blur-xl",
      "shadow-[0_8px_32px_rgba(0,0,0,0.4)] border border-white/5",
      className
    )}>
      <div className="flex items-start justify-between mb-3">
        <span className="text-sm font-medium text-muted-foreground">{title}</span>
        <Badge className={cn("text-xs font-semibold border-0 text-white", status.color)}>
          {status.label}
        </Badge>
      </div>
      
      <div className="flex items-end gap-4">
        {/* Vertical Bar */}
        <div className="relative h-32 w-12 bg-secondary rounded-lg overflow-hidden">
          {/* User height marker */}
          <div 
            className="absolute left-0 right-0 border-t-2 border-dashed border-muted-foreground/50 z-10"
            style={{ bottom: `${userHeightPercentage}%` }}
          >
            <span className="absolute -right-1 -top-4 text-[10px] text-muted-foreground whitespace-nowrap">
              키 {userHeight}m
            </span>
          </div>
          
          {/* Pro average marker */}
          <div 
            className="absolute left-0 right-0 border-t-2 border-[oklch(0.5_0.15_280)] z-10"
            style={{ bottom: `${proPercentage}%` }}
          >
            <span className="absolute -left-1 -top-4 text-[10px] text-[oklch(0.6_0.15_280)] whitespace-nowrap">
              PRO
            </span>
          </div>
          
          {/* Value bar */}
          <div 
            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary to-primary/70 transition-all duration-1000 ease-out rounded-t-sm"
            style={{ height: `${(animatedValue / maxHeight) * 100}%` }}
          />
        </div>
        
        {/* Value display */}
        <div className="flex-1">
          <div className="flex items-baseline gap-1 mb-1">
            <span className="text-3xl font-bold text-foreground">{animatedValue}</span>
            <span className="text-lg text-muted-foreground">{unit}</span>
          </div>
          <p className="text-xs text-muted-foreground">
            키 대비 <span className="text-primary font-medium">{((value / userHeight) * 100).toFixed(0)}%</span> 높이
          </p>
        </div>
      </div>
      
      <div className="flex items-center justify-between text-xs text-muted-foreground mt-3 pt-3 border-t border-border">
        <span>프로 평균: {proAverage}{unit}</span>
        <span>권장: {recommendedRange.min}-{recommendedRange.max}{unit}</span>
      </div>
    </Card>
  )
}

export function VerticalBarGaugeSkeleton({ className }: { className?: string }) {
  return (
    <Card className={cn(
      "p-5 border-border animate-pulse",
      "bg-gradient-to-br from-card/80 to-card",
      className
    )}>
      <div className="flex items-start justify-between mb-3">
        <div className="h-4 bg-secondary rounded w-20" />
        <div className="h-5 bg-secondary rounded w-16" />
      </div>
      <div className="flex items-end gap-4">
        <div className="h-32 w-12 bg-secondary rounded-lg" />
        <div className="flex-1">
          <div className="h-9 bg-secondary rounded w-24 mb-1" />
          <div className="h-3 bg-secondary rounded w-20" />
        </div>
      </div>
      <div className="flex justify-between mt-3 pt-3 border-t border-border">
        <div className="h-3 bg-secondary rounded w-20" />
        <div className="h-3 bg-secondary rounded w-24" />
      </div>
    </Card>
  )
}
