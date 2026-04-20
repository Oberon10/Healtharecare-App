"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import {
  Clock,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  FileText,
  Brain,
  Heart,
  Bell,
  LogOut,
  ChevronRight,
  Users,
} from "lucide-react"
import type { Screen } from "@/app/page"

interface DoctorDashboardProps {
  username: string
  pending: number
  active: number
  seen: number
  rescheduled: number
  setScreen: (screen: Screen) => void
}

export function DoctorDashboard({
  username,
  pending,
  active,
  seen,
  rescheduled,
  setScreen,
}: DoctorDashboardProps) {
  const stats = [
    {
      label: "Pending",
      value: pending,
      icon: Clock,
      color: "text-amber-400",
      bg: "bg-amber-400/10",
      border: "border-amber-400/20",
    },
    {
      label: "Active",
      value: active,
      icon: AlertCircle,
      color: "text-blue-400",
      bg: "bg-blue-400/10",
      border: "border-blue-400/20",
    },
    {
      label: "Seen",
      value: seen,
      icon: CheckCircle,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
      border: "border-emerald-400/20",
    },
    {
      label: "Reschedule",
      value: rescheduled,
      icon: RefreshCw,
      color: "text-slate-400",
      bg: "bg-white/5",
      border: "border-white/10",
    },
  ]

  const menuItems = [
    {
      label: "Pending Appointments",
      screen: "pending" as Screen,
      icon: Clock,
      count: pending,
      color: "text-amber-400",
    },
    {
      label: "Active Consultations",
      screen: "active" as Screen,
      icon: AlertCircle,
      count: active,
      color: "text-blue-400",
    },
    {
      label: "Completed Today",
      screen: "seen" as Screen,
      icon: CheckCircle,
      count: seen,
      color: "text-emerald-400",
    },
    {
      label: "Rescheduled",
      screen: "rescheduled" as Screen,
      icon: RefreshCw,
      count: rescheduled,
      color: "text-slate-400",
    },
  ]

  return (
    <div className="min-h-screen bg-transparent">
      {/* Header */}
      <div className="relative h-64 overflow-hidden pt-12">
        <div className="absolute inset-0 bg-transparent" />
        <div className="relative z-10 p-8 flex flex-col justify-between h-full">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-400 flex items-center justify-center">
                <Heart className="h-6 w-6 text-white" fill="currentColor" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">SmartHealth</span>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="glass bg-white/5 border border-white/10 rounded-2xl h-12 w-12 text-white hover:bg-white/10">
                <Bell className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="glass bg-white/5 border border-white/10 rounded-2xl h-12 w-12 text-white hover:bg-white/10"
                onClick={() => setScreen("role")}
              >
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
          <div className="mt-8">
            <h1 className="text-4xl font-bold text-white tracking-tight drop-shadow-md capitalize">
              Welcome, Dr. {username || "Doctor"}
            </h1>
            <p className="text-slate-400 mt-2">Overseeing patient care for Oct 24, 2026</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 relative z-10 pb-12 pt-4">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <Card key={stat.label} className={cn("border bg-white/5 backdrop-blur-xl", stat.border)}>
              <CardContent className="p-6 flex flex-col items-center justify-center text-center">
                <div className={cn("h-12 w-12 rounded-2xl flex items-center justify-center mb-3", stat.bg)}>
                  <stat.icon className={cn("h-6 w-6", stat.color)} />
                </div>
                <span className={cn("text-3xl font-extrabold", stat.color)}>{stat.value}</span>
                <span className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">{stat.label}</span>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Access Menu */}
        <Card className="border border-white/10 mb-8 bg-white/5 backdrop-blur-xl shadow-2xl">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-2xl text-white">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                <Users className="h-5 w-5 text-indigo-400" />
              </div>
              Patient Queues
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {menuItems.map((item) => (
              <button
                key={item.screen}
                type="button"
                className="flex items-center justify-between p-5 rounded-[24px] bg-white/5 border border-white/5 hover:bg-white/10 transition-all cursor-pointer group text-left"
                onClick={() => setScreen(item.screen)}
              >
                <div className="flex items-center gap-5">
                  <div className={cn("h-14 w-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform bg-white/5", item.color)}>
                    <item.icon className="h-7 w-7" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-white leading-tight">{item.label}</p>
                    <p className="text-sm text-slate-400 mt-1">
                      Current workload: <span className={cn("font-bold", item.color)}>{item.count} patients</span>
                    </p>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 text-slate-400 group-hover:text-white transition-colors">
                  <ChevronRight className="h-6 w-6" />
                </div>
              </button>
            ))}
          </CardContent>
        </Card>

        {/* Tools Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card
            className="border border-white/10 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 backdrop-blur-xl cursor-pointer hover:from-blue-500/20 hover:to-indigo-500/20 transition-all duration-500 group"
            onClick={() => setScreen("records")}
          >
            <CardContent className="p-8 flex items-center gap-6">
              <div className="h-20 w-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform text-white">
                <FileText className="h-10 w-10" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white tracking-tight">Medical Records</h3>
                <p className="text-slate-400 mt-1">Review comprehensive patient histories</p>
              </div>
            </CardContent>
          </Card>

          <Card
            className="border border-white/10 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 backdrop-blur-xl cursor-pointer hover:from-emerald-500/20 hover:to-teal-500/20 transition-all duration-500 group"
            onClick={() => setScreen("ai")}
          >
            <CardContent className="p-8 flex items-center gap-6">
              <div className="h-20 w-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform text-white">
                <Brain className="h-10 w-10 " />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white tracking-tight">AI Diagnostic Hub</h3>
                <p className="text-slate-400 mt-1">Analyze complex biomarkers with AI</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
