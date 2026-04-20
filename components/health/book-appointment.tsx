"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ArrowLeft,
  Calendar,
  User,
  Building2,
  Droplets,
  Clock,
  FileText,
} from "lucide-react"
import type { Screen, Appointment } from "@/app/page"

interface BookAppointmentProps {
  appointments: Appointment[]
  setAppointments: (appointments: Appointment[]) => void
  setScreen: (screen: Screen) => void
  showNotification: (message: string) => void
}

export function BookAppointment({
  appointments,
  setAppointments,
  setScreen,
  showNotification,
}: BookAppointmentProps) {
  const [patientName, setPatientName] = useState("")
  const [ward, setWard] = useState("")
  const [bloodGroup, setBloodGroup] = useState("")
  const [age, setAge] = useState("")
  const [complaint, setComplaint] = useState("")

  const handleSubmit = () => {
    if (!patientName || !ward || !complaint) {
      showNotification("Please fill in all required fields")
      return
    }

    const newAppointment: Appointment = {
      id: Date.now(),
      patientName,
      ward,
      bloodGroup,
      age,
      complaint,
      status: "pending",
    }

    setAppointments([...appointments, newAppointment])
    showNotification("Appointment booked successfully!")
    setScreen("dashboard")
  }

  const wards = [
    { value: "general", label: "General Medicine" },
    { value: "cardiology", label: "Cardiology" },
    { value: "pediatrics", label: "Pediatrics" },
    { value: "orthopedics", label: "Orthopedics" },
    { value: "neurology", label: "Neurology" },
    { value: "dermatology", label: "Dermatology" },
  ]

  const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]

  return (
    <div className="min-h-screen bg-transparent">
      {/* Header */}
      <div className="relative h-48 overflow-hidden pt-12">
        <div className="absolute inset-0 bg-transparent" />
        <div className="relative z-10 p-8 flex flex-col justify-between h-full">
          <Button
            variant="ghost"
            size="sm"
            className="w-fit glass bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10 mb-4"
            onClick={() => setScreen("dashboard")}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-4xl font-bold text-white tracking-tight drop-shadow-md flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center">
                 <Calendar className="h-6 w-6 text-blue-400" />
              </div>
              Book Appointment
            </h1>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="container mx-auto px-6 relative z-10 pb-12">
        <Card className="border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
          <CardHeader className="border-b border-white/5 pb-6">
            <CardTitle className="text-2xl font-bold text-white tracking-tight">Patient Information</CardTitle>
            <p className="text-slate-400 text-sm">Please provide accurate details for the healthcare team</p>
          </CardHeader>
          <CardContent className="space-y-6 pt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Patient Name */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-slate-300 font-bold uppercase text-[10px] tracking-widest ml-1">
                  Full Name <span className="text-blue-400">*</span>
                </Label>
                <div className="relative">
                  <Input
                    id="name"
                    placeholder="e.g. John Doe"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="h-14 glass bg-white/5 border-white/10 rounded-2xl text-white pl-12 placeholder:text-slate-600 focus:ring-blue-500/50"
                  />
                  <User className="absolute left-4 top-4 h-5 w-5 text-slate-500" />
                </div>
              </div>

              {/* Ward Selection */}
              <div className="space-y-2">
                <Label htmlFor="ward" className="text-slate-300 font-bold uppercase text-[10px] tracking-widest ml-1">
                  Department <span className="text-blue-400">*</span>
                </Label>
                <div className="relative">
                  <Select value={ward} onValueChange={setWard}>
                    <SelectTrigger className="h-14 glass bg-white/5 border-white/10 rounded-2xl text-white pl-12 focus:ring-blue-500/50">
                      <SelectValue placeholder="Choosing a specialty..." />
                    </SelectTrigger>
                    <SelectContent className="glass border-white/10 bg-slate-900/90 text-white">
                      {wards.map((w) => (
                        <SelectItem key={w.value} value={w.label} className="focus:bg-blue-500/20 focus:text-white">
                          {w.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Building2 className="absolute left-4 top-4 h-5 w-5 text-slate-500 z-10" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
               {/* Blood Group */}
              <div className="space-y-2">
                <Label htmlFor="blood" className="text-slate-300 font-bold uppercase text-[10px] tracking-widest ml-1">
                  Blood Group
                </Label>
                <div className="relative">
                  <Select value={bloodGroup} onValueChange={setBloodGroup}>
                    <SelectTrigger className="h-14 glass bg-white/5 border-white/10 rounded-2xl text-white pl-12 focus:ring-blue-500/50 text-left">
                      <SelectValue placeholder="Type..." />
                    </SelectTrigger>
                    <SelectContent className="glass border-white/10 bg-slate-900/90 text-white text-left">
                      {bloodGroups.map((bg) => (
                        <SelectItem key={bg} value={bg} className="focus:bg-blue-500/20 focus:text-white">
                          {bg}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Droplets className="absolute left-4 top-4 h-5 w-5 text-slate-500 z-10" />
                </div>
              </div>

              {/* Age */}
              <div className="space-y-2">
                <Label htmlFor="age" className="text-slate-300 font-bold uppercase text-[10px] tracking-widest ml-1">
                  Age
                </Label>
                <div className="relative">
                  <Input
                    id="age"
                    type="number"
                    placeholder="Years"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="h-14 glass bg-white/5 border-white/10 rounded-2xl text-white pl-12 placeholder:text-slate-600 focus:ring-blue-500/50"
                  />
                  <Clock className="absolute left-4 top-4 h-5 w-5 text-slate-500" />
                </div>
              </div>
            </div>

            {/* Complaint */}
            <div className="space-y-2">
              <Label htmlFor="complaint" className="text-slate-300 font-bold uppercase text-[10px] tracking-widest ml-1">
                Chief Complaint <span className="text-blue-400">*</span>
              </Label>
              <div className="relative">
                <Textarea
                  id="complaint"
                  placeholder="Describe your current medical situation..."
                  value={complaint}
                  onChange={(e) => setComplaint(e.target.value)}
                  className="min-h-32 glass bg-white/5 border-white/10 rounded-2xl text-white pl-12 pt-4 placeholder:text-slate-600 focus:ring-blue-500/50 resize-none"
                />
                <FileText className="absolute left-4 top-4 h-5 w-5 text-slate-500" />
              </div>
            </div>

            {/* Submit Button */}
            <Button
              className="w-full h-16 text-xl font-bold mt-6 rounded-[24px] bg-emerald-500 hover:bg-emerald-600 border-0 text-white transition-all shadow-lg hover:shadow-emerald-500/20 translate-y-0 active:translate-y-1"
              onClick={handleSubmit}
            >
              <Calendar className="h-6 w-6 mr-3" />
              Confirm Booking
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
