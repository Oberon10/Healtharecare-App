"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import {
  ArrowLeft,
  Clock,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  User,
  Building2,
  Droplets,
  Calendar,
  FileText,
} from "lucide-react"
import type { Screen, Appointment } from "@/app/page"

interface AppointmentListProps {
  screen: Screen
  appointments: Appointment[]
  setAppointments: (appointments: Appointment[]) => void
  setScreen: (screen: Screen) => void
  showNotification: (message: string) => void
}

export function AppointmentList({
  screen,
  appointments,
  setAppointments,
  setScreen,
  showNotification,
}: AppointmentListProps) {
  const categories: { id: "pending" | "active" | "seen" | "rescheduled"; label: string; icon: any; color: string }[] = [
    { id: "pending", label: "Pending", icon: Clock, color: "text-amber-400" },
    { id: "active", label: "Active", icon: AlertCircle, color: "text-blue-400" },
    { id: "seen", label: "Seen", icon: CheckCircle, color: "text-emerald-400" },
    { id: "rescheduled", label: "Rescheduled", icon: RefreshCw, color: "text-slate-400" },
  ]

  const screenConfig = {
    pending: {
      title: "Pending Queue",
      icon: Clock,
      color: "text-amber-400",
      bg: "bg-amber-400/10",
      border: "border-amber-400/20",
    },
    active: {
      title: "Active Consultations",
      icon: AlertCircle,
      color: "text-blue-400",
      bg: "bg-blue-400/10",
      border: "border-blue-400/20",
    },
    seen: {
      title: "Completed Rounds",
      icon: CheckCircle,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
      border: "border-emerald-400/20",
    },
    rescheduled: {
      title: "Rescheduled Visits",
      icon: RefreshCw,
      color: "text-slate-400",
      bg: "bg-white/5",
      border: "border-white/10",
    },
  }

  const activeConfig = screenConfig[screen as keyof typeof screenConfig]
  const filteredAppointments = appointments.filter((a) => a.status === screen)

  const handleStatusChange = (
    id: number,
    newStatus: "active" | "seen" | "rescheduled" | "pending"
  ) => {
    setAppointments(
      appointments.map((a) =>
        a.id === id ? { ...a, status: newStatus } : a
      )
    )
    const statusMessages = {
      pending: "Patient returned to pending queue",
      active: "Patient transition to active status confirmed",
      seen: "Patient medical round completed",
      rescheduled: "Patient timeline updated",
    }
    showNotification(statusMessages[newStatus])
    
    // Automatically switch to the tab we just moved the patient to
    setScreen(newStatus as Screen)
  }

  return (
    <div className="min-h-screen bg-transparent">
      {/* Header */}
      <div className="relative h-64 overflow-hidden pt-12 shrink-0">
        <div className="container mx-auto px-6 h-full flex flex-col justify-between">
          <Button
            variant="ghost"
            size="sm"
            className="w-fit glass bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10 mb-4"
            onClick={() => setScreen("dashboard")}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Control Hub
          </Button>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6">
            <div className="flex items-center gap-5">
              <div className={cn("h-16 w-16 rounded-2xl flex items-center justify-center shadow-inner", activeConfig.bg, activeConfig.border)}>
                <activeConfig.icon className={cn("h-8 w-8", activeConfig.color)} />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white tracking-tight">{activeConfig.title}</h1>
                <p className="text-slate-400 mt-1 font-medium italic">
                  Refining healthcare delivery protocols
                </p>
              </div>
            </div>

            {/* Category Switcher (Tabs) */}
            <div className="flex p-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-x-auto no-scrollbar">
              {categories.map((cat) => {
                const isActive = screen === cat.id
                const count = appointments.filter(a => a.status === cat.id).length
                return (
                  <button
                    key={cat.id}
                    onClick={() => setScreen(cat.id as Screen)}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 min-w-fit whitespace-nowrap",
                      isActive 
                        ? "bg-blue-500 text-white shadow-lg shadow-blue-500/20" 
                        : "text-slate-400 hover:text-white"
                    )}
                  >
                    <cat.icon className={cn("h-4 w-4", !isActive && cat.color)} />
                    <span className="text-xs font-bold uppercase tracking-widest">{cat.label}</span>
                    <span className={cn(
                      "text-[10px] px-1.5 py-0.5 rounded-md font-mono",
                      isActive ? "bg-white/20" : "bg-white/5 text-slate-500"
                    )}>
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Appointments List */}
      <div className="container mx-auto px-6 py-8">
        <div className="space-y-6">
          {filteredAppointments.length === 0 ? (
            <Card className="border border-white/10 bg-white/5 backdrop-blur-xl">
              <CardContent className="flex flex-col items-center justify-center py-24">
                <div className={cn("h-24 w-24 rounded-[32px] flex items-center justify-center mb-6", activeConfig.bg)}>
                  <Calendar className={cn("h-12 w-12 opacity-50", activeConfig.color)} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  No {activeConfig.title.split(' ')[0]} Records
                </h3>
                <p className="text-slate-400 text-center max-w-sm leading-relaxed">
                  The clinical queue for <span className={cn("font-bold", activeConfig.color)}>{screen}</span> patients is currently clear. Status updates will synchronize automatically.
                </p>
                <Button 
                  variant="outline" 
                  className="mt-8 border-white/10 text-white hover:bg-white/5 rounded-xl px-6"
                  onClick={() => setScreen("dashboard")}
                >
                  Return to Hub
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {filteredAppointments.map((apt) => (
                <Card key={apt.id} className="border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden group hover:bg-white/10 transition-all duration-500 shadow-xl">
                  <CardHeader className={cn("border-b border-white/5 pb-4 transition-colors", activeConfig.bg)}>
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center">
                           <User className={cn("h-6 w-6 text-white")} />
                        </div>
                        <div>
                          <span className="text-xl font-bold text-white tracking-tight block">{apt.patientName}</span>
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">PATIENT ID: #{apt.id.toString().padStart(4, '0')}</span>
                        </div>
                      </div>
                      <Badge className={cn(
                        "rounded-lg px-3 py-1 font-bold uppercase text-[10px] tracking-widest border border-white/10", 
                        isActiveStatus(apt.status, "pending") && "bg-amber-500 text-white",
                        isActiveStatus(apt.status, "active") && "bg-blue-500 text-white",
                        isActiveStatus(apt.status, "seen") && "bg-emerald-500 text-white",
                        isActiveStatus(apt.status, "rescheduled") && "bg-slate-500 text-white",
                      )}>
                        {apt.status}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-6">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="flex flex-col items-center p-4 rounded-2xl bg-white/5 border border-white/5 group-hover:bg-white/10 transition-all">
                        <Building2 className="h-5 w-5 text-blue-400 mb-2" />
                        <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest text-center mb-1">Unit</span>
                        <span className="font-bold text-white text-sm text-center">{apt.ward}</span>
                      </div>
                      <div className="flex flex-col items-center p-4 rounded-2xl bg-white/5 border border-white/5 group-hover:bg-white/10 transition-all">
                        <Droplets className="h-5 w-5 text-rose-400 mb-2" />
                        <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest text-center mb-1">Group</span>
                        <span className="font-bold text-white text-sm">{apt.bloodGroup || "N/A"}</span>
                      </div>
                      <div className="flex flex-col items-center p-4 rounded-2xl bg-white/5 border border-white/5 group-hover:bg-white/10 transition-all">
                        <Clock className="h-5 w-5 text-indigo-400 mb-2" />
                        <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest text-center mb-1">Age</span>
                        <span className="font-bold text-white text-sm font-mono">{apt.age || "N/A"}y</span>
                      </div>
                    </div>

                    {apt.complaint && (
                      <div className="p-5 rounded-2xl bg-black/40 border border-white/5">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="w-6 h-6 rounded-lg bg-blue-500/20 flex items-center justify-center">
                            <FileText className="h-3 w-3 text-blue-400" />
                          </div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Medical Narrative</span>
                        </div>
                        <p className="text-slate-300 text-sm leading-relaxed">{apt.complaint}</p>
                      </div>
                    )}

                    {/* Action Buttons - Contextual */}
                    <div className="flex flex-wrap gap-3 pt-2">
                      {apt.status === "pending" && (
                        <>
                          <Button
                            className="flex-1 h-14 rounded-2xl bg-blue-500 hover:bg-blue-600 text-white font-bold border-0 shadow-lg shadow-blue-500/20 transition-all"
                            onClick={() => handleStatusChange(apt.id, "active")}
                          >
                            <CheckCircle className="h-5 w-5 mr-3" />
                            Accept Entry
                          </Button>
                          <Button
                            variant="ghost"
                            className="h-14 px-4 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-rose-500/20 hover:text-rose-400"
                            onClick={() => handleStatusChange(apt.id, "rescheduled")}
                          >
                            <RefreshCw className="h-5 w-5" />
                          </Button>
                        </>
                      )}
                      
                      {apt.status === "active" && (
                        <>
                          <Button
                            className="flex-1 h-14 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold border-0 shadow-lg shadow-emerald-500/20 transition-all"
                            onClick={() => handleStatusChange(apt.id, "seen")}
                          >
                            <CheckCircle className="h-5 w-5 mr-3" />
                            Finalize Round
                          </Button>
                          <Button
                            className="flex-1 h-14 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 text-white font-bold transition-all"
                            onClick={() => handleStatusChange(apt.id, "rescheduled")}
                          >
                            <RefreshCw className="h-5 w-5 mr-3" />
                            Defer Round
                          </Button>
                        </>
                      )}

                      {apt.status === "rescheduled" && (
                        <>
                          <Button
                            className="flex-1 h-14 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold border-0 shadow-lg shadow-amber-500/20 transition-all"
                            onClick={() => handleStatusChange(apt.id, "pending")}
                          >
                            <Clock className="h-5 w-5 mr-3" />
                            Queue Again
                          </Button>
                          <Button
                            variant="outline"
                            className="flex-1 h-14 rounded-2xl border-blue-500/30 text-blue-400 font-bold hover:bg-blue-500/10 transition-all"
                            onClick={() => handleStatusChange(apt.id, "active")}
                          >
                            <AlertCircle className="h-5 w-5 mr-3" />
                            Immediate Active
                          </Button>
                        </>
                      )}

                      {apt.status === "seen" && (
                        <div className="w-full flex items-center justify-center p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                           <CheckCircle className="h-5 w-5 text-emerald-400 mr-2" />
                           <span className="text-emerald-400 font-bold uppercase text-[10px] tracking-widest">Medical Protocol Concluded</span>
                           <Button 
                            variant="ghost" 
                            size="sm" 
                            className="ml-auto text-[10px] text-slate-500 hover:text-white"
                            onClick={() => handleStatusChange(apt.id, "active")}
                           >
                            RE-OPEN
                           </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
      
      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  )
}

function isActiveStatus(current: string, target: string) {
  return current === target
}
