"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, ChevronUp, ChevronDown, Sparkles, Send } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface CoachMessage {
  id: string
  type: "coach" | "user"
  content: string
  timestamp: string
  highlights?: string[]
}

interface AICoachProps {
  messages: CoachMessage[]
  isExpanded?: boolean
  onToggleExpand?: () => void
}

export function AICoach({ messages, isExpanded = false, onToggleExpand }: AICoachProps) {
  const [inputValue, setInputValue] = useState("")
  const latestMessage = messages[messages.length - 1]
  
  return (
    <Card className={cn(
      "bg-card border-border overflow-hidden transition-all duration-300",
      isExpanded ? "h-auto" : "h-auto"
    )}>
      {/* Header */}
      <button 
        onClick={onToggleExpand}
        className="w-full p-4 flex items-center justify-between hover:bg-secondary/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <div className="text-left">
            <h3 className="font-semibold text-foreground">AI 슈팅 코치</h3>
            <p className="text-xs text-muted-foreground">개인화된 피드백 제공</p>
          </div>
        </div>
        {isExpanded ? (
          <ChevronDown className="w-5 h-5 text-muted-foreground" />
        ) : (
          <ChevronUp className="w-5 h-5 text-muted-foreground" />
        )}
      </button>
      
      {/* Preview message (always visible) */}
      {!isExpanded && latestMessage && (
        <div className="px-4 pb-4">
          <div className="p-3 bg-primary/10 rounded-xl border border-primary/20">
            <p className="text-sm text-foreground line-clamp-2">{latestMessage.content}</p>
            {latestMessage.highlights && latestMessage.highlights.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {latestMessage.highlights.slice(0, 2).map((highlight) => (
                  <Badge 
                    key={highlight}
                    variant="secondary" 
                    className="text-xs bg-secondary text-secondary-foreground"
                  >
                    {highlight}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
      
      {/* Expanded chat view */}
      {isExpanded && (
        <>
          <div className="max-h-80 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div 
                key={message.id}
                className={cn(
                  "flex gap-3",
                  message.type === "user" && "flex-row-reverse"
                )}
              >
                {message.type === "coach" && (
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-4 h-4 text-primary" />
                  </div>
                )}
                <div 
                  className={cn(
                    "flex-1 p-3 rounded-2xl max-w-[85%]",
                    message.type === "coach" 
                      ? "bg-secondary rounded-tl-none" 
                      : "bg-primary text-primary-foreground rounded-tr-none ml-auto"
                  )}
                >
                  <p className="text-sm">{message.content}</p>
                  {message.highlights && message.highlights.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {message.highlights.map((highlight) => (
                        <Badge 
                          key={highlight}
                          variant="secondary" 
                          className="text-xs"
                        >
                          {highlight}
                        </Badge>
                      ))}
                    </div>
                  )}
                  <p className="text-xs opacity-60 mt-1.5">{message.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Input */}
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="코치에게 질문하세요..."
                className="flex-1 bg-secondary rounded-full px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button size="icon" className="rounded-full w-10 h-10 bg-primary hover:bg-primary/90">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </>
      )}
    </Card>
  )
}
