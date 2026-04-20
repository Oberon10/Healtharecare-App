"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Calendar,
  Clock,
  Heart,
  FileText,
  Bell,
  LogOut,
  ChevronRight,
  User,
  Phone,
  Mail,
  Droplet,
} from "lucide-react"
import type { Screen, Appointment } from "@/app/page"

interface PatientDashboardProps {
  username: string
  appointments: Appointment[]
  setScreen: (screen: Screen) => void
}

export function PatientDashboard({
  username,
  appointments,
  setScreen,
}: PatientDashboardProps) {
  const userAppointments = appointments.filter(
    (a) => a.status === "pending" || a.status === "active"
  )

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
              <div className="relative w-48 md:w-64 hidden sm:block">
                <input type="text" placeholder="Search vitals..." className="w-full glass bg-white/5 border border-white/10 rounded-2xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-white placeholder:text-white/40" />
                <div className="absolute left-3 top-2.5">
                   <svg className="w-4 h-4 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                </div>
              </div>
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
            <h1 className="text-4xl font-bold text-white tracking-tight drop-shadow-md">
              Good morning, {username || "Patient"}
            </h1>
            <p className="text-slate-400 mt-2">Here's your health summary for today</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 relative z-10 pb-12">
        {/* Quick Actions */}
        <Card className="border border-white/10 mb-8 bg-white/5 backdrop-blur-xl">
          <CardContent className="p-4">
            <Button
              className="w-full h-14 text-lg font-bold gap-3 rounded-2xl bg-blue-500 hover:bg-blue-600 border-0 text-white transition-all shadow-lg hover:shadow-blue-500/20"
              onClick={() => setScreen("book")}
            >
              <Calendar className="h-5 w-5" />
              Book New Appointment
            </Button>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Patient Information */}
          <Card className="border border-white/10 bg-white/5 backdrop-blur-xl h-full">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3 text-2xl text-white">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                  <User className="h-5 w-5 text-blue-400" />
                </div>
                Your Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="p-5 rounded-2xl bg-white/5 border border-white/5">
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1">Full Name</p>
                  <p className="text-lg font-semibold text-white capitalize">
                    {username || "Patient"}
                  </p>
                </div>

                {/* Email */}
                <div className="p-5 rounded-2xl bg-white/5 border border-white/5">
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest flex items-center gap-2 mb-1">
                    <Mail className="h-3 w-3" />
                    Email
                  </p>
                  <p className="text-lg font-semibold text-white truncate">
                    {username?.toLowerCase() || "patient"}@health.com
                  </p>
                </div>

                {/* Phone */}
                <div className="p-5 rounded-2xl bg-white/5 border border-white/5">
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest flex items-center gap-2 mb-1">
                    <Phone className="h-3 w-3" />
                    Phone
                  </p>
                  <p className="text-lg font-semibold text-white">+1 (555) 000-0000</p>
                </div>

                {/* Blood Type */}
                <div className="p-5 rounded-2xl bg-white/5 border border-white/5">
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest flex items-center gap-2 mb-1">
                    <Droplet className="h-3 w-3" />
                    Blood Type
                  </p>
                  <p className="text-lg font-semibold text-white">O+</p>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full h-12 rounded-xl border-white/10 text-white hover:bg-white/5"
                onClick={() => setScreen("records")}
              >
                View Medical Records
              </Button>
            </CardContent>
          </Card>

          {/* Upcoming Appointments */}
          <Card className="border border-white/10 bg-white/5 backdrop-blur-xl h-full">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3 text-2xl text-white">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-emerald-400" />
                </div>
                Next Visit
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {userAppointments.length === 0 ? (
                <div className="text-center py-12 glass bg-white/5 rounded-3xl border border-white/5">
                  <Calendar className="h-16 w-16 text-slate-500 mx-auto mb-4 opacity-50" />
                  <p className="text-slate-400 font-medium">No upcoming appointments</p>
                  <Button
                    variant="link"
                    className="mt-2 text-blue-400 hover:text-blue-300"
                    onClick={() => setScreen("book")}
                  >
                    Set your first schedule
                  </Button>
                </div>
              ) : (
                userAppointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="flex items-center justify-between p-5 rounded-[24px] bg-white/5 border border-white/5 hover:bg-white/10 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-5">
                      <div className="h-14 w-14 rounded-2xl bg-indigo-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <FileText className="h-7 w-7 text-indigo-400" />
                      </div>
                      <div>
                        <p className="text-lg font-bold text-white leading-tight">{apt.ward}</p>
                        <p className="text-sm text-slate-400 mt-1">
                          Status:{" "}
                          <span
                            className={
                              apt.status === "active"
                                ? "text-emerald-400 font-bold"
                                : "text-blue-400 font-bold"
                            }
                          >
                            {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                          </span>
                        </p>
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 text-slate-400 group-hover:text-white transition-colors">
                      <ChevronRight className="h-6 w-6" />
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>

        {/* Health Insights */}
        <Card className="border border-white/10 bg-white/5 backdrop-blur-xl mt-8">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-2xl text-white">
              <div className="w-10 h-10 rounded-xl bg-rose-500/20 flex items-center justify-center">
                <Heart className="h-5 w-5 text-rose-500" />
              </div>
              Immune Health Check
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col md:flex-row gap-8 items-center">
             <div className="flex-1">
                <p className="text-lg text-slate-200 leading-relaxed">
                  System analysis: <span className="text-emerald-400 font-bold">Optimal</span>. All your biomarkers are within the expected range for your age group and lifestyle.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <div className="px-4 py-2 rounded-full glass bg-white/5 border border-white/10 text-slate-300 text-sm font-medium">Hydration: High</div>
                  <div className="px-4 py-2 rounded-full glass bg-white/5 border border-white/10 text-slate-300 text-sm font-medium">Steps: On track</div>
                  <div className="px-4 py-2 rounded-full glass bg-white/5 border border-white/10 text-slate-300 text-sm font-medium">Sleep: Improved</div>
                </div>
             </div>
             <div className="w-full md:w-64 aspect-video rounded-3xl overflow-hidden glass border border-white/10 relative">
                <div className="absolute inset-0 bg-blue-500/10 flex items-center justify-center">
                  <div className="flex items-end gap-2 h-16 w-32">
                    <div className="w-full bg-blue-500/40 rounded-t-lg h-[40%]" />
                    <div className="w-full bg-blue-500/40 rounded-t-lg h-[60%]" />
                    <div className="w-full bg-blue-500/60 rounded-t-lg h-[80%]" />
                    <div className="w-full bg-blue-500/40 rounded-t-lg h-[50%]" />
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-4 text-center">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Live Activity</span>
                </div>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
