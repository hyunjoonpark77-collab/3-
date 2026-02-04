"use client"

import { Home, BarChart3, Clock, User } from "lucide-react"
import { cn } from "@/lib/utils"

interface BottomNavProps {
  activeTab: string
  onTabChange: (tab: string) => void
  onAnalysisClick: () => void
}

const navItems = [
  { id: "home", icon: Home, label: "홈" },
  { id: "analysis", icon: BarChart3, label: "분석", isCenter: true },
  { id: "history", icon: Clock, label: "히스토리" },
  { id: "profile", icon: User, label: "프로필" },
]

export function BottomNav({ activeTab, onTabChange, onAnalysisClick }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-lg border-t border-border">
      <div className="max-w-md mx-auto flex items-center justify-around py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id
          const isCenter = item.isCenter
          
          return (
            <button
              key={item.id}
              onClick={() => {
                if (isCenter) {
                  onAnalysisClick()
                } else {
                  onTabChange(item.id)
                }
              }}
              className={cn(
                "flex flex-col items-center gap-1 px-4 py-2 rounded-2xl transition-all",
                isCenter 
                  ? "bg-primary text-primary-foreground -mt-8 shadow-lg shadow-primary/40 px-6 py-4 rounded-full"
                  : isActive 
                    ? "text-primary" 
                    : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className={cn("w-6 h-6", isCenter && "w-7 h-7")} strokeWidth={isActive || isCenter ? 2.5 : 2} />
              <span className={cn("text-xs font-medium", isCenter && "sr-only")}>
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
