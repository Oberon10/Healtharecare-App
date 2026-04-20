"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Heart, ArrowLeft, Mail, CheckCircle } from "lucide-react"
import type { Screen } from "@/app/page"

interface ForgotPasswordProps {
  setScreen: (screen: Screen) => void
}

export function ForgotPassword({ setScreen }: ForgotPasswordProps) {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (email) {
      setSubmitted(true)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-transparent">
      <div className="w-full max-w-lg">
        <Button
          variant="ghost"
          size="sm"
          className="glass bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10 mb-8"
          onClick={() => setScreen("login")}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Login
        </Button>

        <Card className="border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl overflow-hidden rounded-[32px]">
          <CardHeader className="text-center pb-6 pt-12">
            <div className="mx-auto mb-6 h-20 w-20 rounded-3xl bg-blue-500/20 border border-blue-400/20 flex items-center justify-center shadow-xl">
              {submitted ? (
                <CheckCircle className="h-10 w-10 text-emerald-400" />
              ) : (
                <Mail className="h-10 w-10 text-blue-400" />
              )}
            </div>
            <CardTitle className="text-3xl font-bold text-white tracking-tight">
              {submitted ? "Protocol Initiated" : "Identity Recovery"}
            </CardTitle>
            <p className="text-slate-400 text-sm mt-3 font-medium px-6 leading-relaxed">
              {submitted
                ? "We've dispatched a secure recovery link to your registered terminal."
                : "Enter your official email address to begin the password reset protocol."}
            </p>
          </CardHeader>
          <CardContent className="space-y-6 pt-4 p-8 pb-12">
            {!submitted ? (
              <>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-300 font-bold uppercase text-[10px] tracking-widest ml-1">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your system email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-14 glass bg-white/5 border-white/10 rounded-2xl text-white placeholder:text-slate-600 focus:ring-blue-500/50"
                  />
                </div>
                <Button className="w-full h-16 text-lg font-bold rounded-2xl bg-blue-500 hover:bg-blue-600 border-0 text-white transition-all shadow-lg hover:shadow-blue-500/20" onClick={handleSubmit}>
                  Generate Recovery Link
                </Button>
              </>
            ) : (
              <>
                <div className="text-center p-6 bg-emerald-500/10 border border-emerald-400/20 rounded-2xl mb-4">
                  <p className="text-sm text-emerald-300 font-medium">
                    Reset link transmitted successfully to:
                    <span className="block font-bold text-white mt-1 text-lg">{email}</span>
                  </p>
                </div>
                <Button
                   className="w-full h-16 text-lg font-bold rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 text-white transition-all"
                  onClick={() => setScreen("login")}
                >
                  Return to Dashboard
                </Button>
              </>
            )}
          </CardContent>
        </Card>

        <div className="flex items-center justify-center gap-2 mt-12 text-slate-500 font-bold uppercase text-[10px] tracking-[0.2em]">
           <Heart className="h-4 w-4 text-rose-500" fill="currentColor" />
           SmartHealth Terminal
        </div>
      </div>
    </div>
  )
}
