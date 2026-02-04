"use client"

import React from "react"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface MetricCardProps {
  title: string
  value: number
  unit: string
  recommendedRange: { min: number; max: number }
  icon?: React.ReactNode
  className?: string
}

function getStatus(value: number, min: number, max: number) {
  if (value >= min && value <= max) {
    return { label: "Optimal", color: "bg-[oklch(0.7_0.17_145)] text-white" }
  }
  const diff = value < min ? min - value : value - max
  if (diff <= 10) {
    return { label: "Adjust", color: "bg-[oklch(0.8_0.16_85)] text-black" }
  }
  return { label: "Needs Work", color: "bg-[oklch(0.6_0.22_25)] text-white" }
}

export function MetricCard({ title, value, unit, recommendedRange, icon, className }: MetricCardProps) {
  const status = getStatus(value, recommendedRange.min, recommendedRange.max)
  const percentage = Math.min(100, Math.max(0, ((value - recommendedRange.min + 20) / (recommendedRange.max - recommendedRange.min + 40)) * 100))
  
  return (
    <Card className={cn("p-4 bg-card border-border relative overflow-hidden", className)}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          {icon && <span className="text-primary">{icon}</span>}
          <span className="text-sm font-medium text-muted-foreground">{title}</span>
        </div>
        <Badge className={cn("text-xs font-semibold border-0", status.color)}>
          {status.label}
        </Badge>
      </div>
      
      <div className="flex items-baseline gap-1 mb-3">
        <span className="text-3xl font-bold text-foreground tracking-tight">{value}</span>
        <span className="text-lg text-muted-foreground">{unit}</span>
      </div>
      
      <div className="space-y-2">
        <div className="h-2 bg-secondary rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>권장: {recommendedRange.min}{unit}</span>
          <span>{recommendedRange.max}{unit}</span>
        </div>
      </div>
    </Card>
  )
}

export function MetricCardSkeleton({ className }: { className?: string }) {
  return (
    <Card className={cn("p-4 bg-card border-border animate-pulse", className)}>
      <div className="flex items-start justify-between mb-3">
        <div className="h-4 bg-secondary rounded w-20" />
        <div className="h-5 bg-secondary rounded w-16" />
      </div>
      <div className="h-9 bg-secondary rounded w-24 mb-3" />
      <div className="space-y-2">
        <div className="h-2 bg-secondary rounded-full" />
        <div className="flex justify-between">
          <div className="h-3 bg-secondary rounded w-16" />
          <div className="h-3 bg-secondary rounded w-12" />
        </div>
      </div>
    </Card>
  )
}
