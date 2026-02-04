"use client"

import React from "react"

import { Button } from "@/components/ui/button"
import { Upload, Video } from "lucide-react"
import { useRef } from "react"

interface UploadButtonProps {
  onFileSelect: (file: File) => void
  isAnalyzing?: boolean
}

export function UploadButton({ onFileSelect, isAnalyzing }: UploadButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  
  const handleClick = () => {
    inputRef.current?.click()
  }
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onFileSelect(file)
    }
  }
  
  return (
    <div className="fixed bottom-20 left-0 right-0 z-40 px-4 pb-2 safe-area-pb">
      <div className="max-w-md mx-auto">
        <input
          ref={inputRef}
          type="file"
          accept="video/*"
          onChange={handleFileChange}
          className="hidden"
        />
        <Button 
          onClick={handleClick}
          disabled={isAnalyzing}
          className="w-full h-14 rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-lg shadow-lg shadow-primary/30"
        >
          {isAnalyzing ? (
            <>
              <Video className="w-6 h-6 mr-2 animate-pulse" />
              분석 중...
            </>
          ) : (
            <>
              <Upload className="w-6 h-6 mr-2" />
              영상 업로드 및 분석 시작
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
