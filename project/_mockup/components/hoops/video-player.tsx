"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play, Pause, SkipBack, SkipForward, Maximize2 } from "lucide-react"
import { useState } from "react"

interface VideoPlayerProps {
  videoUrl?: string
  currentFrame?: number
  totalFrames?: number
  onFrameChange?: (frame: number) => void
}

export function VideoPlayer({ 
  videoUrl, 
  currentFrame = 0, 
  totalFrames = 100,
  onFrameChange 
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  
  return (
    <Card className="bg-card border-border overflow-hidden">
      <div className="relative aspect-video bg-secondary">
        {videoUrl ? (
          <video 
            src={videoUrl} 
            className="w-full h-full object-cover"
            controls={false}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3">
                <Play className="w-10 h-10 text-primary ml-1" />
              </div>
              <p className="text-sm text-muted-foreground">분석할 영상을 업로드하세요</p>
            </div>
          </div>
        )}
        
        {/* Skeleton overlay markers */}
        {videoUrl && (
          <div className="absolute inset-0 pointer-events-none">
            {/* Example skeleton points - would be dynamic in real implementation */}
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <circle cx="50" cy="20" r="2" fill="#FF5733" />
              <circle cx="45" cy="35" r="1.5" fill="#FF5733" />
              <circle cx="55" cy="35" r="1.5" fill="#FF5733" />
              <line x1="50" y1="20" x2="45" y2="35" stroke="#FF5733" strokeWidth="0.5" />
              <line x1="50" y1="20" x2="55" y2="35" stroke="#FF5733" strokeWidth="0.5" />
            </svg>
          </div>
        )}
        
        <Button 
          size="icon" 
          variant="ghost" 
          className="absolute top-3 right-3 bg-black/50 hover:bg-black/70 text-white"
        >
          <Maximize2 className="w-4 h-4" />
        </Button>
      </div>
      
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-center gap-4">
          <Button 
            size="icon" 
            variant="ghost" 
            className="text-muted-foreground hover:text-foreground"
            onClick={() => onFrameChange?.(Math.max(0, currentFrame - 10))}
          >
            <SkipBack className="w-5 h-5" />
          </Button>
          <Button 
            size="icon" 
            className="w-14 h-14 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
          </Button>
          <Button 
            size="icon" 
            variant="ghost" 
            className="text-muted-foreground hover:text-foreground"
            onClick={() => onFrameChange?.(Math.min(totalFrames, currentFrame + 10))}
          >
            <SkipForward className="w-5 h-5" />
          </Button>
        </div>
        
        <div className="space-y-1">
          <input 
            type="range"
            min={0}
            max={totalFrames}
            value={currentFrame}
            onChange={(e) => onFrameChange?.(Number(e.target.value))}
            className="w-full h-2 bg-secondary rounded-full appearance-none cursor-pointer
                       [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 
                       [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full 
                       [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:cursor-pointer
                       [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-primary/30"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>프레임 {currentFrame}</span>
            <span>{totalFrames} 프레임</span>
          </div>
        </div>
      </div>
    </Card>
  )
}

export function VideoPlayerSkeleton() {
  return (
    <Card className="bg-card border-border overflow-hidden animate-pulse">
      <div className="aspect-video bg-secondary" />
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-center gap-4">
          <div className="w-10 h-10 bg-secondary rounded-full" />
          <div className="w-14 h-14 bg-secondary rounded-full" />
          <div className="w-10 h-10 bg-secondary rounded-full" />
        </div>
        <div className="h-2 bg-secondary rounded-full" />
      </div>
    </Card>
  )
}
