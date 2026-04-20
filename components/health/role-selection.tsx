"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Stethoscope, User, Heart, Shield, Clock } from "lucide-react"
import type { Role, Screen } from "@/app/page"

interface RoleSelectionProps {
  setRole: (role: Role) => void
  setScreen: (screen: Screen) => void
}

export function RoleSelection({ setRole, setScreen }: RoleSelectionProps) {
  return (
    <div className="min-h-screen bg-transparent flex flex-col items-center justify-center py-12 px-4">
      {/* Hero Content */}
      <div className="text-center mb-16 relative">
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-emerald-400 flex items-center justify-center shadow-xl shadow-blue-500/20">
            <Heart className="h-10 w-10 text-white" fill="currentColor" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight">
            SmartHealth
          </h1>
        </div>
        <p className="text-xl text-slate-300 max-w-lg mx-auto leading-relaxed">
          Your trusted digital healthcare companion for a healthier tomorrow, powered by AI insights.
        </p>
      </div>

      {/* Features Section */}
      <div className="container max-w-4xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-3 gap-6 mb-12">
          <Card className="border border-white/10 bg-white/5 backdrop-blur-xl">
            <CardContent className="flex flex-col items-center p-6 text-center">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-blue-400" />
              </div>
              <span className="text-sm font-bold text-white uppercase tracking-wider">Secure</span>
            </CardContent>
          </Card>
          <Card className="border border-white/10 bg-white/5 backdrop-blur-xl">
            <CardContent className="flex flex-col items-center p-6 text-center">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-4">
                <Clock className="h-6 w-6 text-emerald-400" />
              </div>
              <span className="text-sm font-bold text-white uppercase tracking-wider">24/7 Access</span>
            </CardContent>
          </Card>
          <Card className="border border-white/10 bg-white/5 backdrop-blur-xl">
            <CardContent className="flex flex-col items-center p-6 text-center">
              <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center mb-4">
                <Heart className="h-6 w-6 text-rose-400" />
              </div>
              <span className="text-sm font-bold text-white uppercase tracking-wider">AI Insights</span>
            </CardContent>
          </Card>
        </div>

        {/* Role Selection Cards */}
        <div className="max-w-xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8 text-white tracking-tight">
            Select Your Role
          </h2>
          <div className="grid gap-6">
            <Card
              className="cursor-pointer border border-white/10 hover:border-blue-500/50 transition-all duration-500 bg-white/5 backdrop-blur-xl group hover:scale-[1.02] hover:bg-white/10"
              onClick={() => {
                setRole("doctor")
                setScreen("login")
              }}
            >
              <CardContent className="flex items-center gap-6 p-8">
                <div className="h-20 w-20 rounded-2xl bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-all duration-500 group-hover:rotate-6 shadow-inner">
                  <Stethoscope className="h-10 w-10 text-blue-400" />
                </div>
                <div className="flex-1">
                   <h3 className="text-2xl font-bold text-white tracking-tight group-hover:text-blue-400 transition-colors">Healthcare Provider</h3>
                  <p className="text-slate-400 mt-1 leading-relaxed">
                    Manage appointments, medical records & AI diagnostics
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card
              className="cursor-pointer border border-white/10 hover:border-emerald-500/50 transition-all duration-500 bg-white/5 backdrop-blur-xl group hover:scale-[1.02] hover:bg-white/10"
              onClick={() => {
                setRole("user")
                setScreen("login")
              }}
            >
              <CardContent className="flex items-center gap-6 p-8">
                <div className="h-20 w-20 rounded-2xl bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-all duration-500 group-hover:-rotate-6 shadow-inner">
                  <User className="h-10 w-10 text-emerald-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white tracking-tight group-hover:text-emerald-400 transition-colors">Patient</h3>
                  <p className="text-slate-400 mt-1 leading-relaxed">
                    Book appointments, track vitals & access health records
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center py-12 mt-8">
          <p className="text-sm text-slate-500 font-medium">
            Join thousands of health professionals and patients worldwide.
          </p>
        </div>
      </div>
    </div>
  )
}
