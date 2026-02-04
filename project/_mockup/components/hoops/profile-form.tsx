"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { User, Ruler, Activity, Info, Check, LogOut } from "lucide-react"
import { cn } from "@/lib/utils"

interface UserProfile {
  name: string
  email: string
  height: number
  wingspan: number
  position?: string
}

interface ProfileFormProps {
  user: UserProfile
  onSave: (profile: UserProfile) => void
  onLogout: () => void
}

export function ProfileForm({ user, onSave, onLogout }: ProfileFormProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState<UserProfile>(user)
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    await new Promise(resolve => setTimeout(resolve, 800))
    onSave(profile)
    setIsSaving(false)
    setIsEditing(false)
  }

  const positions = ["포인트 가드", "슈팅 가드", "스몰 포워드", "파워 포워드", "센터"]

  return (
    <div className="space-y-4">
      {/* Profile Header */}
      <Card className={cn(
        "p-6 border-border",
        "bg-gradient-to-br from-card/80 to-card backdrop-blur-xl",
        "shadow-[0_8px_32px_rgba(0,0,0,0.4)] border border-white/5"
      )}>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
            <User className="w-8 h-8 text-primary" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-foreground">{profile.name}</h2>
            <p className="text-sm text-muted-foreground">{profile.email}</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onLogout}
            className="text-muted-foreground hover:text-foreground"
          >
            <LogOut className="w-5 h-5" />
          </Button>
        </div>
      </Card>

      {/* Body Specs */}
      <Card className={cn(
        "p-5 border-border",
        "bg-gradient-to-br from-card/80 to-card backdrop-blur-xl",
        "shadow-[0_8px_32px_rgba(0,0,0,0.4)] border border-white/5"
      )}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Ruler className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-foreground">신체 스펙</h3>
          </div>
          {!isEditing && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsEditing(true)}
              className="text-primary hover:text-primary/80"
            >
              수정
            </Button>
          )}
        </div>

        <div className="flex items-start gap-2 p-3 mb-4 rounded-lg bg-primary/10 border border-primary/20">
          <Info className="w-4 h-4 text-primary mt-0.5 shrink-0" />
          <p className="text-xs text-muted-foreground">
            정확한 신체 정보는 릴리즈 높이 계산의 기준이 됩니다. 실측값을 입력해주세요.
          </p>
        </div>

        {isEditing ? (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="height">키 (cm)</Label>
                <Input
                  id="height"
                  type="number"
                  value={profile.height}
                  onChange={(e) => setProfile({ ...profile, height: Number(e.target.value) })}
                  className="bg-secondary border-border"
                  min={100}
                  max={250}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="wingspan">윙스팬 (cm)</Label>
                <Input
                  id="wingspan"
                  type="number"
                  value={profile.wingspan}
                  onChange={(e) => setProfile({ ...profile, wingspan: Number(e.target.value) })}
                  className="bg-secondary border-border"
                  min={100}
                  max={280}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>포지션 (선택)</Label>
              <div className="flex flex-wrap gap-2">
                {positions.map((pos) => (
                  <Badge
                    key={pos}
                    variant={profile.position === pos ? "default" : "outline"}
                    className={cn(
                      "cursor-pointer transition-colors",
                      profile.position === pos 
                        ? "bg-primary text-primary-foreground" 
                        : "bg-transparent border-border hover:bg-secondary"
                    )}
                    onClick={() => setProfile({ ...profile, position: pos })}
                  >
                    {pos}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <Button
                variant="outline"
                className="flex-1 bg-transparent border-border"
                onClick={() => {
                  setProfile(user)
                  setIsEditing(false)
                }}
              >
                취소
              </Button>
              <Button
                className="flex-1 bg-primary hover:bg-primary/90"
                onClick={handleSave}
                disabled={isSaving}
              >
                {isSaving ? "저장 중..." : (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    저장
                  </>
                )}
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 rounded-lg bg-secondary/50">
              <p className="text-xs text-muted-foreground mb-1">키</p>
              <p className="text-lg font-semibold text-foreground">{profile.height} cm</p>
            </div>
            <div className="p-3 rounded-lg bg-secondary/50">
              <p className="text-xs text-muted-foreground mb-1">윙스팬</p>
              <p className="text-lg font-semibold text-foreground">{profile.wingspan} cm</p>
            </div>
            {profile.position && (
              <div className="col-span-2 p-3 rounded-lg bg-secondary/50">
                <p className="text-xs text-muted-foreground mb-1">포지션</p>
                <p className="text-lg font-semibold text-foreground">{profile.position}</p>
              </div>
            )}
          </div>
        )}
      </Card>

      {/* Stats Summary */}
      <Card className={cn(
        "p-5 border-border",
        "bg-gradient-to-br from-card/80 to-card backdrop-blur-xl",
        "shadow-[0_8px_32px_rgba(0,0,0,0.4)] border border-white/5"
      )}>
        <div className="flex items-center gap-2 mb-4">
          <Activity className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-foreground">분석 통계</h3>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="text-center p-3 rounded-lg bg-secondary/50">
            <p className="text-2xl font-bold text-primary">24</p>
            <p className="text-xs text-muted-foreground">총 분석</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-secondary/50">
            <p className="text-2xl font-bold text-foreground">82</p>
            <p className="text-xs text-muted-foreground">평균 점수</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-secondary/50">
            <p className="text-2xl font-bold text-[oklch(0.7_0.17_145)]">+12</p>
            <p className="text-xs text-muted-foreground">향상도</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
