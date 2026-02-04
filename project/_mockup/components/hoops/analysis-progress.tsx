"use client"

import React from "react"

import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Check, Loader2, Upload, Scan, Target, MessageSquare } from "lucide-react"
import { cn } from "@/lib/utils"

interface AnalysisStep {
  id: string
  label: string
  icon: React.ReactNode
}

const steps: AnalysisStep[] = [
  { id: "upload", label: "영상 업로드 중...", icon: <Upload className="w-5 h-5" /> },
  { id: "pose", label: "관절 좌표 추출 중 (MediaPipe)...", icon: <Scan className="w-5 h-5" /> },
  { id: "analyze", label: "Set-point 및 Release 프레임 분석 중...", icon: <Target className="w-5 h-5" /> },
  { id: "report", label: "AI 코칭 리포트 생성 중...", icon: <MessageSquare className="w-5 h-5" /> },
]

interface AnalysisProgressProps {
  currentStep: number
  progress: number
}

export function AnalysisProgress({ currentStep, progress }: AnalysisProgressProps) {
  return (
    <Card className="p-6 bg-card border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">분석 진행 중</h3>
        <span className="text-sm font-medium text-primary">{Math.round(progress)}%</span>
      </div>
      
      <Progress value={progress} className="h-2 mb-6" />
      
      <div className="space-y-4">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep
          const isCurrent = index === currentStep
          
          return (
            <div 
              key={step.id} 
              className={cn(
                "flex items-center gap-4 p-3 rounded-xl transition-all",
                isCurrent && "bg-primary/10 border border-primary/20",
                isCompleted && "opacity-60"
              )}
            >
              <div 
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                  isCompleted ? "bg-[oklch(0.7_0.17_145)] text-white" : 
                  isCurrent ? "bg-primary text-primary-foreground" : 
                  "bg-secondary text-muted-foreground"
                )}
              >
                {isCompleted ? <Check className="w-5 h-5" /> : 
                 isCurrent ? <Loader2 className="w-5 h-5 animate-spin" /> : 
                 step.icon}
              </div>
              <span className={cn(
                "text-sm font-medium",
                isCurrent ? "text-foreground" : "text-muted-foreground"
              )}>
                {step.label}
              </span>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
