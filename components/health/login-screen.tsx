"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Heart, ArrowLeft, Eye, EyeOff, Stethoscope, User } from "lucide-react"
import type { Role, Screen } from "@/app/page"

interface LoginScreenProps {
  role: Role
  username: string
  setUsername: (username: string) => void
  setScreen: (screen: Screen) => void
}

export function LoginScreen({
  role,
  username,
  setUsername,
  setScreen,
}: LoginScreenProps) {
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  const isDoctor = role === "doctor"

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-transparent">
      {/* Left Side - Hero Content */}
      <div className="relative h-64 md:h-auto md:w-1/2 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-transparent" />
        <div className="relative z-10 p-12 flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-500 to-emerald-400 flex items-center justify-center shadow-xl shadow-blue-500/20 mb-8 border border-white/20">
            <Heart className="h-10 w-10 text-white" fill="currentColor" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-tight">
            SmartHealth
          </h1>
          <p className="text-slate-300 text-base md:text-lg max-w-sm leading-relaxed">
            {isDoctor
              ? "Empower your practice with intelligent healthcare management tools."
              : "Access your medical world with one secure platform."}
          </p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12 lg:p-24 relative overflow-hidden">
        <div className="w-full max-w-md relative z-10">
          <Button
            variant="ghost"
            size="sm"
            className="mb-8 text-slate-400 hover:text-white hover:bg-white/5 rounded-xl border border-white/5"
            onClick={() => setScreen("role")}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to roles
          </Button>

          <Card className="border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-6 h-20 w-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-inner">
                {isDoctor ? (
                  <Stethoscope className="h-10 w-10 text-blue-400" />
                ) : (
                  <User className="h-10 w-10 text-emerald-400" />
                )}
              </div>
              <CardTitle className="text-3xl font-bold text-white tracking-tight">
                {isDoctor ? "Doctor portal" : "Patient Login"}
              </CardTitle>
              <p className="text-slate-400 text-sm mt-2">
                Authentication required for secure access
              </p>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-slate-300 font-bold uppercase text-[10px] tracking-widest ml-1">
                  {isDoctor ? "username" : "Username"}
                </Label>
                <Input
                  id="username"
                  placeholder={isDoctor ? "Enter your staff ID" : "Enter username"}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="h-14 glass bg-white/5 border-white/10 rounded-2xl text-white placeholder:text-slate-600 focus:ring-blue-500/50"
                  style={{ color: 'white' }}
                />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center ml-1">
                  <Label htmlFor="password" className="text-slate-300 font-bold uppercase text-[10px] tracking-widest">
                    {isDoctor ? "password" : "Password"}
                  </Label>
                  <button
                    type="button"
                    className="text-[10px] text-blue-400 hover:text-blue-300 uppercase font-extrabold tracking-widest"
                    onClick={() => setScreen("forgot")}
                  >
                    {isDoctor ? "forgotten password?" : "Forgot?"}
                  </button>
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder={isDoctor ? "enter your password" : "••••••••"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-14 glass bg-white/5 border-white/10 rounded-2xl pr-14 text-white placeholder:text-slate-600 focus:ring-blue-500/50"
                    style={{ color: 'white' }}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 text-slate-500 hover:text-white"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </Button>
                </div>
              </div>

              <Button
                className="w-full h-14 text-lg font-bold rounded-2xl bg-blue-500 hover:bg-blue-600 text-white transition-all shadow-lg hover:shadow-blue-500/20 mt-4 border-0"
                onClick={() => setScreen("dashboard")}
              >
                {isDoctor ? "signin" : "Sign In"}
              </Button>

              {!isDoctor && (
                <div className="text-center pt-2">
                  <p className="text-sm text-slate-500">
                    New to the platform?{" "}
                    <button type="button" className="text-emerald-400 hover:text-emerald-300 font-bold">
                      Create Account
                    </button>
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
