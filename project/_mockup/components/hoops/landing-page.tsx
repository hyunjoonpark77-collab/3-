"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Play, ChevronRight, Target, Zap, TrendingUp, Smartphone } from "lucide-react"
import { cn } from "@/lib/utils"

interface LandingPageProps {
  onGetStarted: () => void
  shotsAnalyzedToday?: number
}

function CountUp({ end, duration = 2000, suffix = "" }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime: number | null = null
    let animationFrame: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      
      setCount(Math.floor(progress * end))
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [end, duration])

  return <span>{count.toLocaleString()}{suffix}</span>
}

export function LandingPage({ onGetStarted, shotsAnalyzedToday = 1309 }: LandingPageProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const features = [
    {
      icon: Target,
      title: "정밀 관절 추적",
      description: "MediaPipe 기반 17개 관절 좌표 실시간 추출",
    },
    {
      icon: Zap,
      title: "AI 물리 분석",
      description: "무릎, 팔꿈치 각도 및 릴리즈 타이밍 분석",
    },
    {
      icon: TrendingUp,
      title: "프로 선수 비교",
      description: "NBA 선수들의 평균 데이터와 실시간 비교",
    },
    {
      icon: Smartphone,
      title: "모바일 최적화",
      description: "어디서든 영상 촬영 후 즉시 분석",
    },
  ]

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10 px-6 py-4">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <span className="text-xl">🏀</span>
            </div>
            <span className="font-bold text-lg text-foreground">Hoops AI</span>
          </div>
          
          {/* Live Badge */}
          <div className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-full",
            "bg-card/80 backdrop-blur-sm border border-border",
            "transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
          )}>
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-muted-foreground">
              <CountUp end={shotsAnalyzedToday} /> shots today
            </span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 px-6 pt-8 pb-32">
        <div className="max-w-md mx-auto">
          {/* Hero Content */}
          <div className={cn(
            "text-center space-y-6 transition-all duration-1000",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl font-black text-foreground leading-tight tracking-tight text-balance">
              MASTER YOUR
              <br />
              <span className="text-primary">3-POINT SHOT</span>
              <br />
              WITH AI PHYSICS
            </h1>

            {/* Subtitle */}
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-sm mx-auto text-pretty">
              Analyze. Compare. Improve.
              <br />
              Every shot, every angle.
              <br />
              <span className="text-foreground/80">AI-powered pose detection</span> compares your form against professional standards.
            </p>

            {/* CTA Buttons */}
            <div className={cn(
              "flex flex-col sm:flex-row gap-3 pt-4 justify-center",
              "transition-all duration-1000 delay-300",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}>
              <Button 
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-base rounded-xl"
                onClick={onGetStarted}
              >
                Start Free Analysis
                <ChevronRight className="w-5 h-5 ml-1" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-border text-foreground hover:bg-card font-semibold px-8 py-6 text-base rounded-xl bg-transparent"
              >
                <Play className="w-5 h-5 mr-2" />
                Watch Demo
              </Button>
            </div>
          </div>

          {/* Feature Cards */}
          <div className={cn(
            "grid grid-cols-2 gap-3 mt-12",
            "transition-all duration-1000 delay-500",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={cn(
                  "p-4 rounded-2xl",
                  "bg-card/60 backdrop-blur-sm border border-border/50",
                  "hover:bg-card/80 hover:border-border transition-all duration-300",
                  "group cursor-default"
                )}
                style={{
                  transitionDelay: `${600 + index * 100}ms`,
                }}
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground text-sm mb-1">
                  {feature.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Stats Section */}
          <div className={cn(
            "mt-12 p-6 rounded-2xl",
            "bg-gradient-to-br from-primary/10 to-primary/5",
            "border border-primary/20",
            "transition-all duration-1000 delay-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-foreground">
                  <CountUp end={50000} suffix="+" />
                </div>
                <div className="text-xs text-muted-foreground mt-1">분석 완료</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">
                  <CountUp end={94} suffix="%" />
                </div>
                <div className="text-xs text-muted-foreground mt-1">정확도</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">
                  <CountUp end={12} suffix="+" />
                </div>
                <div className="text-xs text-muted-foreground mt-1">프로 비교군</div>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className={cn(
            "mt-8 text-center",
            "transition-all duration-1000 delay-800",
            isVisible ? "opacity-100" : "opacity-0"
          )}>
            <p className="text-sm text-muted-foreground">
              무료로 시작하세요. 신용카드 불필요.
            </p>
          </div>
        </div>
      </main>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </div>
  )
}
