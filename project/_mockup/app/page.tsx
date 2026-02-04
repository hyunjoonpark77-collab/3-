"use client"

import { useState, useEffect, useCallback } from "react"
import { LandingPage } from "@/components/hoops/landing-page"
import { BottomNav } from "@/components/hoops/bottom-nav"
import { ScoreTrend, ScoreTrendSkeleton } from "@/components/hoops/score-trend"
import { AICoach } from "@/components/hoops/ai-coach"
import { HistoryCard, HistoryCardSkeleton } from "@/components/hoops/history-card"
import { AuthModal } from "@/components/hoops/auth-modal"
import { ProfileForm } from "@/components/hoops/profile-form"
import { AnalysisDrawer } from "@/components/hoops/analysis-drawer"
import { RadialGauge, RadialGaugeSkeleton } from "@/components/hoops/radial-gauge"
import { VerticalBarGauge, VerticalBarGaugeSkeleton } from "@/components/hoops/vertical-bar-gauge"
import { TimeMetric, TimeMetricSkeleton } from "@/components/hoops/time-metric"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, TrendingUp, Play } from "lucide-react"
import { cn } from "@/lib/utils"

// Mock data
const mockScoreData = [
  { date: "1/28", score: 72 },
  { date: "1/29", score: 75 },
  { date: "1/30", score: 71 },
  { date: "1/31", score: 78 },
  { date: "2/1", score: 80 },
  { date: "2/2", score: 82 },
  { date: "2/3", score: 85 },
]

const mockCoachMessages = [
  {
    id: "1",
    type: "coach" as const,
    content: "안녕하세요! 오늘의 슈팅 분석 결과를 확인해볼까요? 최근 릴리즈 타이밍이 많이 개선됐네요!",
    timestamp: "오후 2:15",
    highlights: ["릴리즈 개선", "+7점 향상"],
  },
  {
    id: "2",
    type: "user" as const,
    content: "팔꿈치 각도는 어떻게 하면 좋을까요?",
    timestamp: "오후 2:16",
  },
  {
    id: "3",
    type: "coach" as const,
    content: "현재 165도로 프로 평균(170도)에 가깝습니다! 셋포인트에서 팔꿈치를 조금 더 펴주시면 릴리즈가 더 안정적이 됩니다.",
    timestamp: "오후 2:17",
    highlights: ["팔꿈치 165°", "프로 평균 170°"],
  },
]

const mockHistoryItems = [
  {
    id: "1",
    date: "2024년 2월 3일",
    score: 85,
    improvements: ["릴리즈 타이밍", "팔꿈치 각도"],
    duration: "0:32",
  },
  {
    id: "2",
    date: "2024년 2월 2일",
    score: 82,
    improvements: ["무릎 각도", "밸런스"],
    duration: "0:28",
  },
  {
    id: "3",
    date: "2024년 2월 1일",
    score: 80,
    improvements: ["Follow-through"],
    duration: "0:35",
  },
]

const mockAnalysisData = {
  kneeAngle: 105,
  elbowAngle: 165,
  releaseHeight: 2.35,
  releaseTime: 0.85,
}

interface User {
  name: string
  email: string
  height: number
  wingspan: number
  position?: string
}

export default function HoopsAIDashboard() {
  const [showLanding, setShowLanding] = useState(true)
  const [activeTab, setActiveTab] = useState("home")
  const [isLoading, setIsLoading] = useState(true)
  const [isCoachExpanded, setIsCoachExpanded] = useState(false)
  const [user, setUser] = useState<User | null>(null)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [isAnalysisDrawerOpen, setIsAnalysisDrawerOpen] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisProgress, setAnalysisProgress] = useState(0)
  
  // Simulate initial loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  // Analysis progress simulation
  useEffect(() => {
    if (!isAnalyzing) return
    
    const interval = setInterval(() => {
      setAnalysisProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsAnalyzing(false)
          return 100
        }
        return prev + 2
      })
    }, 120)

    return () => clearInterval(interval)
  }, [isAnalyzing])

  const handleAnalysisClick = useCallback(() => {
    if (!user) {
      setShowAuthModal(true)
      return
    }
    setIsAnalysisDrawerOpen(true)
    setIsAnalyzing(true)
    setAnalysisProgress(0)
  }, [user])

  const handleAuthSuccess = (userData: { email: string; name: string }) => {
    setUser({
      ...userData,
      height: 180,
      wingspan: 185,
    })
  }

  const handleProfileSave = (profile: User) => {
    setUser(profile)
  }

  const handleLogout = () => {
    setUser(null)
    setActiveTab("home")
  }

  const handleFileUpload = () => {
    if (!user) {
      setShowAuthModal(true)
      return
    }
    setIsAnalysisDrawerOpen(true)
    setIsAnalyzing(true)
    setAnalysisProgress(0)
  }

  const handleGetStarted = () => {
    setShowLanding(false)
    setShowAuthModal(true)
  }

  // Show Landing Page
  if (showLanding) {
    return <LandingPage onGetStarted={handleGetStarted} shotsAnalyzedToday={1309} />
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-foreground">
                {user ? `Hi, ${user.name}` : "Hoops AI"}
              </h1>
              <p className="text-sm text-muted-foreground">
                {user ? "Shooting Analyst" : "AI 슈팅 분석"}
              </p>
            </div>
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="text-lg">🏀</span>
            </div>
          </div>
        </div>
      </header>
      
      <main className="max-w-md mx-auto px-4 py-4 space-y-4">
        {/* Home Tab */}
        {activeTab === "home" && (
          <>
            {/* Quick Upload Card */}
            <Card className={cn(
              "p-5 border-border cursor-pointer group",
              "bg-gradient-to-br from-primary/20 to-primary/5",
              "border border-primary/20 hover:border-primary/40 transition-colors"
            )} onClick={handleFileUpload}>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Upload className="w-7 h-7 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-1">새 영상 분석하기</h3>
                  <p className="text-sm text-muted-foreground">슈팅 영상을 업로드하고 AI 분석을 받으세요</p>
                </div>
                <Play className="w-5 h-5 text-primary" />
              </div>
            </Card>

            {/* Score Trend */}
            {isLoading ? (
              <ScoreTrendSkeleton />
            ) : (
              <ScoreTrend 
                data={mockScoreData} 
                currentScore={85} 
                previousScore={78} 
              />
            )}

            {/* Latest Metrics Preview */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-foreground">최근 분석 지표</h2>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-primary hover:text-primary/80"
                  onClick={() => setActiveTab("history")}
                >
                  전체 보기
                </Button>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                {isLoading ? (
                  <>
                    <RadialGaugeSkeleton />
                    <RadialGaugeSkeleton />
                  </>
                ) : (
                  <>
                    <RadialGauge
                      title="무릎 각도"
                      value={105}
                      unit="°"
                      proAverage={100}
                      recommendedRange={{ min: 90, max: 115 }}
                    />
                    <RadialGauge
                      title="팔꿈치 각도"
                      value={165}
                      unit="°"
                      proAverage={170}
                      recommendedRange={{ min: 160, max: 180 }}
                    />
                  </>
                )}
              </div>
            </div>
            
            {/* AI Coach */}
            <AICoach 
              messages={mockCoachMessages}
              isExpanded={isCoachExpanded}
              onToggleExpand={() => setIsCoachExpanded(!isCoachExpanded)}
            />
          </>
        )}

        {/* History Tab */}
        {activeTab === "history" && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">분석 히스토리</h2>
            </div>
            
            {/* Full Metrics View */}
            <div className="space-y-3">
              {isLoading ? (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <RadialGaugeSkeleton />
                    <RadialGaugeSkeleton />
                  </div>
                  <VerticalBarGaugeSkeleton />
                  <TimeMetricSkeleton />
                </>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <RadialGauge
                      title="무릎 각도"
                      value={105}
                      unit="°"
                      proAverage={100}
                      recommendedRange={{ min: 90, max: 115 }}
                    />
                    <RadialGauge
                      title="팔꿈치 각도"
                      value={165}
                      unit="°"
                      proAverage={170}
                      recommendedRange={{ min: 160, max: 180 }}
                    />
                  </div>
                  <VerticalBarGauge
                    title="릴리즈 높이"
                    value={2.35}
                    unit="m"
                    proAverage={2.45}
                    userHeight={user?.height ? user.height / 100 : 1.8}
                    recommendedRange={{ min: 2.2, max: 2.6 }}
                  />
                  <TimeMetric
                    title="릴리즈 시간"
                    value={0.85}
                    proAverage={0.75}
                    recommendedRange={{ min: 0.6, max: 0.9 }}
                  />
                </>
              )}
            </div>

            {/* History List */}
            <div className="space-y-3 pt-4">
              <h3 className="text-sm font-medium text-muted-foreground">이전 기록</h3>
              {isLoading ? (
                <>
                  <HistoryCardSkeleton />
                  <HistoryCardSkeleton />
                </>
              ) : (
                mockHistoryItems.map((item) => (
                  <HistoryCard key={item.id} item={item} />
                ))
              )}
            </div>
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <>
            {user ? (
              <ProfileForm 
                user={user} 
                onSave={handleProfileSave} 
                onLogout={handleLogout}
              />
            ) : (
              <Card className={cn(
                "p-8 border-border text-center",
                "bg-gradient-to-br from-card/80 to-card backdrop-blur-xl"
              )}>
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🏀</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  로그인이 필요합니다
                </h3>
                <p className="text-sm text-muted-foreground mb-6">
                  프로필을 설정하고 맞춤 분석을 받으세요
                </p>
                <Button 
                  className="bg-primary hover:bg-primary/90"
                  onClick={() => setShowAuthModal(true)}
                >
                  로그인 / 회원가입
                </Button>
              </Card>
            )}
          </>
        )}
      </main>
      
      {/* Auth Modal */}
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)}
        onSuccess={handleAuthSuccess}
      />
      
      {/* Analysis Drawer */}
      <AnalysisDrawer
        isOpen={isAnalysisDrawerOpen}
        onClose={() => {
          setIsAnalysisDrawerOpen(false)
          setIsAnalyzing(false)
          setAnalysisProgress(0)
        }}
        isAnalyzing={isAnalyzing}
        progress={analysisProgress}
        userHeight={user?.height || 180}
        data={mockAnalysisData}
      />
      
      {/* Bottom Navigation */}
      <BottomNav 
        activeTab={activeTab} 
        onTabChange={setActiveTab}
        onAnalysisClick={handleAnalysisClick}
      />
    </div>
  )
}
