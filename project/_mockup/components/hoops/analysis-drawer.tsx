"use client"

import { useState, useEffect } from "react"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { RadialGauge, RadialGaugeSkeleton } from "./radial-gauge"
import { VerticalBarGauge, VerticalBarGaugeSkeleton } from "./vertical-bar-gauge"
import { TimeMetric, TimeMetricSkeleton } from "./time-metric"
import { X, Share2, Download, TrendingUp } from "lucide-react"
import { cn } from "@/lib/utils"

interface AnalysisData {
  kneeAngle: number
  elbowAngle: number
  releaseHeight: number
  releaseTime: number
}

interface AnalysisDrawerProps {
  isOpen: boolean
  onClose: () => void
  isAnalyzing: boolean
  progress: number
  userHeight: number
  data?: AnalysisData
}

const analysisSteps = [
  { label: "영상 업로드", icon: "1" },
  { label: "MediaPipe 추출", icon: "2" },
  { label: "프레임 분석", icon: "3" },
  { label: "AI 리포트", icon: "4" },
]

export function AnalysisDrawer({ 
  isOpen, 
  onClose, 
  isAnalyzing, 
  progress, 
  userHeight,
  data 
}: AnalysisDrawerProps) {
  const [showResults, setShowResults] = useState(false)
  const currentStep = Math.floor(progress / 25)

  useEffect(() => {
    if (progress >= 100) {
      setTimeout(() => setShowResults(true), 500)
    }
  }, [progress])

  useEffect(() => {
    if (!isOpen) {
      setShowResults(false)
    }
  }, [isOpen])

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent 
        side="bottom" 
        className={cn(
          "h-[90vh] rounded-t-3xl border-t border-border",
          "bg-gradient-to-b from-card to-background"
        )}
      >
        <div className="w-12 h-1.5 bg-muted-foreground/30 rounded-full mx-auto mb-4" />
        
        <SheetHeader className="flex-row items-center justify-between space-y-0 pb-4">
          <SheetTitle className="text-xl font-bold">
            {isAnalyzing ? "분석 중..." : "분석 결과"}
          </SheetTitle>
          <div className="flex items-center gap-2">
            {showResults && (
              <>
                <Button variant="ghost" size="icon" className="text-muted-foreground">
                  <Share2 className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-muted-foreground">
                  <Download className="w-5 h-5" />
                </Button>
              </>
            )}
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>
        </SheetHeader>

        <div className="overflow-y-auto h-[calc(90vh-100px)] pb-8">
          {/* Analysis Progress */}
          {isAnalyzing && !showResults && (
            <div className="space-y-6 px-1">
              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">진행률</span>
                  <span className="text-primary font-medium">{progress}%</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-primary to-primary/70 transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Steps */}
              <div className="grid grid-cols-4 gap-2">
                {analysisSteps.map((step, index) => (
                  <div 
                    key={step.label}
                    className={cn(
                      "flex flex-col items-center gap-2 p-3 rounded-xl transition-all",
                      index <= currentStep 
                        ? "bg-primary/20 border border-primary/30" 
                        : "bg-secondary/50"
                    )}
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold",
                      index < currentStep 
                        ? "bg-primary text-primary-foreground"
                        : index === currentStep
                          ? "bg-primary/50 text-primary-foreground animate-pulse"
                          : "bg-muted text-muted-foreground"
                    )}>
                      {index < currentStep ? "✓" : step.icon}
                    </div>
                    <span className={cn(
                      "text-xs text-center",
                      index <= currentStep ? "text-foreground" : "text-muted-foreground"
                    )}>
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Skeleton Preview */}
              <div className="space-y-4 mt-6">
                <div className="grid grid-cols-2 gap-3">
                  <RadialGaugeSkeleton />
                  <RadialGaugeSkeleton />
                </div>
                <VerticalBarGaugeSkeleton />
                <TimeMetricSkeleton />
              </div>
            </div>
          )}

          {/* Analysis Results */}
          {showResults && data && (
            <div className="space-y-4 px-1">
              {/* Overall Score */}
              <div className={cn(
                "p-5 rounded-2xl text-center",
                "bg-gradient-to-br from-primary/20 to-primary/5",
                "border border-primary/20"
              )}>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <span className="text-sm text-muted-foreground">종합 점수</span>
                </div>
                <p className="text-5xl font-bold text-foreground mb-1">85</p>
                <p className="text-sm text-[oklch(0.7_0.17_145)]">+7점 상승</p>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-3">
                <RadialGauge
                  title="무릎 각도"
                  value={data.kneeAngle}
                  unit="°"
                  proAverage={100}
                  recommendedRange={{ min: 90, max: 115 }}
                />
                <RadialGauge
                  title="팔꿈치 각도"
                  value={data.elbowAngle}
                  unit="°"
                  proAverage={170}
                  recommendedRange={{ min: 160, max: 180 }}
                />
              </div>

              <VerticalBarGauge
                title="릴리즈 높이"
                value={data.releaseHeight}
                unit="m"
                proAverage={2.45}
                userHeight={userHeight / 100}
                recommendedRange={{ min: 2.2, max: 2.6 }}
              />

              <TimeMetric
                title="릴리즈 시간"
                value={data.releaseTime}
                proAverage={0.75}
                recommendedRange={{ min: 0.6, max: 0.9 }}
              />

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-4">
                <Button
                  variant="outline"
                  className="bg-transparent border-border hover:bg-secondary"
                  onClick={onClose}
                >
                  닫기
                </Button>
                <Button className="bg-primary hover:bg-primary/90">
                  AI 코칭 받기
                </Button>
              </div>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
