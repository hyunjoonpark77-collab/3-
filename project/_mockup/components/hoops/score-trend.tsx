"use client"

import { Card } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"

interface ScoreData {
  date: string
  score: number
}

interface ScoreTrendProps {
  data: ScoreData[]
  currentScore: number
  previousScore: number
}

export function ScoreTrend({ data, currentScore, previousScore }: ScoreTrendProps) {
  const trend = currentScore - previousScore
  const isPositive = trend >= 0
  const maxScore = Math.max(...data.map(d => d.score), 100)
  
  return (
    <Card className="p-4 bg-card border-border">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm text-muted-foreground mb-1">슈팅 점수</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-foreground">{currentScore}</span>
            <span className="text-sm text-muted-foreground">/ 100</span>
          </div>
        </div>
        <div className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium ${
          isPositive 
            ? "bg-[oklch(0.7_0.17_145)]/20 text-[oklch(0.7_0.17_145)]" 
            : "bg-[oklch(0.6_0.22_25)]/20 text-[oklch(0.6_0.22_25)]"
        }`}>
          {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          <span>{isPositive ? "+" : ""}{trend}</span>
        </div>
      </div>
      
      {/* Mini chart */}
      <div className="h-20 flex items-end gap-1.5">
        {data.map((item, index) => {
          const height = (item.score / maxScore) * 100
          const isLatest = index === data.length - 1
          
          return (
            <div 
              key={item.date}
              className="flex-1 flex flex-col items-center gap-1"
            >
              <div 
                className={`w-full rounded-t-md transition-all ${
                  isLatest ? "bg-primary" : "bg-secondary"
                }`}
                style={{ height: `${height}%` }}
              />
            </div>
          )
        })}
      </div>
      
      <div className="flex justify-between mt-2">
        {data.map((item, index) => (
          <span 
            key={item.date}
            className={`text-xs ${
              index === data.length - 1 ? "text-primary font-medium" : "text-muted-foreground"
            }`}
          >
            {item.date}
          </span>
        ))}
      </div>
    </Card>
  )
}

export function ScoreTrendSkeleton() {
  return (
    <Card className="p-4 bg-card border-border animate-pulse">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="h-4 bg-secondary rounded w-16 mb-2" />
          <div className="h-10 bg-secondary rounded w-24" />
        </div>
        <div className="h-8 bg-secondary rounded-full w-16" />
      </div>
      <div className="h-20 flex items-end gap-1.5">
        {Array.from({ length: 7 }).map((_, i) => (
          <div 
            key={i}
            className="flex-1 bg-secondary rounded-t-md"
            style={{ height: `${Math.random() * 60 + 20}%` }}
          />
        ))}
      </div>
    </Card>
  )
}
