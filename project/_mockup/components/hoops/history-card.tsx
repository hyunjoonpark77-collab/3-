"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Play, ChevronRight } from "lucide-react"

interface HistoryItem {
  id: string
  date: string
  score: number
  improvements: string[]
  thumbnailUrl?: string
  duration: string
}

interface HistoryCardProps {
  item: HistoryItem
  onClick?: () => void
}

export function HistoryCard({ item, onClick }: HistoryCardProps) {
  return (
    <Card 
      className="bg-card border-border overflow-hidden cursor-pointer hover:border-primary/50 transition-all"
      onClick={onClick}
    >
      <div className="flex gap-4 p-4">
        {/* Thumbnail */}
        <div className="relative w-24 h-24 rounded-xl bg-secondary flex-shrink-0 overflow-hidden">
          {item.thumbnailUrl ? (
            <img 
              src={item.thumbnailUrl || "/placeholder.svg"} 
              alt="분석 영상 썸네일"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Play className="w-8 h-8 text-muted-foreground" />
            </div>
          )}
          <div className="absolute bottom-1 right-1 bg-black/70 text-white text-xs px-1.5 py-0.5 rounded">
            {item.duration}
          </div>
        </div>
        
        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <p className="text-sm text-muted-foreground">{item.date}</p>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-bold text-foreground">{item.score}</span>
              <span className="text-sm text-muted-foreground">점</span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-1.5 mb-2">
            {item.improvements.slice(0, 2).map((improvement) => (
              <Badge 
                key={improvement}
                variant="secondary" 
                className="text-xs bg-secondary text-secondary-foreground"
              >
                {improvement}
              </Badge>
            ))}
            {item.improvements.length > 2 && (
              <Badge variant="secondary" className="text-xs">
                +{item.improvements.length - 2}
              </Badge>
            )}
          </div>
        </div>
        
        <ChevronRight className="w-5 h-5 text-muted-foreground self-center flex-shrink-0" />
      </div>
    </Card>
  )
}

export function HistoryCardSkeleton() {
  return (
    <Card className="bg-card border-border overflow-hidden animate-pulse">
      <div className="flex gap-4 p-4">
        <div className="w-24 h-24 rounded-xl bg-secondary flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="flex justify-between">
            <div className="h-4 bg-secondary rounded w-20" />
            <div className="h-6 bg-secondary rounded w-12" />
          </div>
          <div className="flex gap-1.5">
            <div className="h-5 bg-secondary rounded-full w-16" />
            <div className="h-5 bg-secondary rounded-full w-20" />
          </div>
        </div>
      </div>
    </Card>
  )
}
