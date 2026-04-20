"use client"

import { CheckCircle } from "lucide-react"

interface NotificationProps {
  message: string
}

export function Notification({ message }: NotificationProps) {
  if (!message) return null

  return (
    <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="flex items-center gap-3 px-6 py-4 rounded-2xl glass bg-white/10 border border-white/20 text-white shadow-2xl backdrop-blur-2xl">
        <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
            <CheckCircle className="h-5 w-5 text-emerald-400" />
        </div>
        <span className="font-bold text-sm tracking-tight">{message}</span>
      </div>
    </div>
  )
}
