"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  User,
  Stethoscope,
  Pill,
  FileText,
  Send,
  MessageSquare,
} from "lucide-react"
import type { Screen, Patient } from "@/app/page"

interface PatientChatProps {
  selectedPatient: Patient
  patients: Patient[]
  setPatients: (patients: Patient[]) => void
  setScreen: (screen: Screen) => void
}

export function PatientChat({
  selectedPatient,
  patients,
  setPatients,
  setScreen,
}: PatientChatProps) {
  const [message, setMessage] = useState("")
  const chatEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [selectedPatient.chat])

  const handleSend = () => {
    if (!message.trim()) return

    const updated = patients.map((p) =>
      p.id === selectedPatient.id
        ? { ...p, chat: [...p.chat, `Dr: ${message}`] }
        : p
    )
    setPatients(updated)
    setMessage("")
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="min-h-screen bg-transparent flex flex-col">
      {/* Header */}
      <div className="relative h-48 overflow-hidden pt-12 shrink-0">
        <div className="container mx-auto px-6 h-full flex flex-col justify-between">
          <Button
            variant="ghost"
            size="sm"
            className="w-fit glass bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10 mb-4"
            onClick={() => setScreen("records")}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Medical Records
          </Button>
          <div className="flex items-center gap-6 pb-4">
            <div className="h-16 w-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <User className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white tracking-tight">{selectedPatient.name}</h1>
              <div className="flex items-center gap-2 mt-1">
                 <Badge className="bg-blue-500/10 text-blue-400 border border-blue-400/20 rounded-lg px-2 py-0 font-bold uppercase text-[10px] tracking-widest leading-none h-5">
                  {selectedPatient.diagnosis}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Patient Details & Chat */}
      <div className="flex-1 container mx-auto px-6 py-4 flex flex-col gap-6 overflow-hidden">
        {/* Quick Summary Card */}
        <Card className="border border-white/10 bg-white/5 backdrop-blur-xl shrink-0">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
                   <Stethoscope className="h-5 w-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Clinical Diagnosis</p>
                  <p className="text-white font-medium">
                    {selectedPatient.diagnosis}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
                  <Pill className="h-5 w-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Prescription Status</p>
                  <p className="text-white font-medium">
                    {selectedPatient.drugs || "No active medications"}
                  </p>
                </div>
              </div>
            </div>
            {selectedPatient.notes && (
              <div className="mt-6 pt-6 border-t border-white/5">
                <div className="flex items-start gap-4">
                   <div className="w-10 h-10 rounded-xl bg-slate-500/10 flex items-center justify-center shrink-0">
                    <FileText className="h-5 w-5 text-slate-400" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Physician Notes</p>
                    <p className="text-slate-300 text-sm leading-relaxed">{selectedPatient.notes}</p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Chat Messages */}
        <Card className="border border-white/10 bg-white/5 backdrop-blur-xl flex-1 flex flex-col min-h-0">
          <CardHeader className="border-b border-white/5 py-4 px-6 shrink-0">
            <CardTitle className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-blue-400" />
              Patient Consultation Thread
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
            {selectedPatient.chat.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center py-10">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                  <MessageSquare className="h-8 w-8 text-slate-600" />
                </div>
                <p className="text-slate-400 font-medium text-center">
                  No consultation logs available.
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Begin documenting physical rounds below.
                </p>
              </div>
            ) : (
              selectedPatient.chat.map((msg, index) => {
                const isDoc = msg.startsWith("Dr:")
                return (
                  <div
                    key={index}
                    className={`flex ${isDoc ? "justify-end" : "justify-start"}`}
                  >
                    <div className={cn(
                      "p-4 rounded-2xl max-w-[80%] shadow-sm",
                      isDoc 
                        ? "bg-blue-500 text-white rounded-tr-none" 
                        : "bg-white/5 border border-white/10 text-white rounded-tl-none"
                    )}>
                      <p className="text-sm font-medium leading-relaxed">
                        {msg.replace(/^Dr: /, "")}
                      </p>
                    </div>
                  </div>
                )
              })
            )}
            <div ref={chatEndRef} />
          </CardContent>
          
          {/* Message Input */}
          <div className="p-6 border-t border-white/5 bg-black/20 shrink-0">
            <div className="flex gap-4">
              <Input
                placeholder="Log clinical observation or note..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                className="h-14 flex-1 glass bg-white/5 border-white/10 rounded-2xl text-white placeholder:text-slate-600 focus:ring-blue-500/50"
              />
              <Button size="icon" className="h-14 w-14 rounded-2xl bg-blue-500 hover:bg-blue-600 text-white transition-all shadow-lg hover:shadow-blue-500/20" onClick={handleSend}>
                <Send className="h-6 w-6" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
      
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  )
}
