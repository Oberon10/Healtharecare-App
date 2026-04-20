"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  ArrowLeft,
  FileText,
  User,
  Stethoscope,
  Pill,
  MessageSquare,
  Plus,
  ChevronRight,
  Search,
} from "lucide-react"
import type { Screen, Patient } from "@/app/page"

interface MedicalRecordsProps {
  patients: Patient[]
  setPatients: (patients: Patient[]) => void
  setSelectedPatient: (patient: Patient) => void
  setScreen: (screen: Screen) => void
  showNotification: (message: string) => void
}

export function MedicalRecords({
  patients,
  setPatients,
  setSelectedPatient,
  setScreen,
  showNotification,
}: MedicalRecordsProps) {
  const [isAdding, setIsAdding] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [patientName, setPatientName] = useState("")
  const [diagnosis, setDiagnosis] = useState("")
  const [drugs, setDrugs] = useState("")
  const [notes, setNotes] = useState("")

  const filteredPatients = patients.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSave = () => {
    if (!patientName || !diagnosis) {
      showNotification("Please fill in required fields")
      return
    }

    const newPatient: Patient = {
      id: Date.now(),
      name: patientName,
      diagnosis,
      drugs,
      notes,
      chat: [],
    }

    setPatients([...patients, newPatient])
    setPatientName("")
    setDiagnosis("")
    setDrugs("")
    setNotes("")
    setIsAdding(false)
    showNotification("Medical record saved successfully")
  }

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
            Control Hub
          </Button>
          <div className="flex items-center justify-between">
            <h1 className="text-4xl font-bold text-white tracking-tight drop-shadow-md flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center">
                 <FileText className="h-6 w-6 text-blue-400" />
              </div>
              Medical Vault
            </h1>
            <Button
              size="lg"
              variant="secondary"
              className={cn("rounded-2xl font-bold transition-all", isAdding ? "bg-rose-500 hover:bg-rose-600 text-white" : "bg-emerald-500 hover:bg-emerald-600 text-white")}
              onClick={() => setIsAdding(!isAdding)}
            >
              {isAdding ? "Cancel" : <><Plus className="h-5 w-5 mr-2" />New Patient</>}
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10 pb-12">
        {/* Add New Record Form */}
        {isAdding && (
          <Card className="border border-white/10 mb-8 bg-white/5 backdrop-blur-xl shadow-2xl">
            <CardHeader className="border-b border-white/5 pb-6">
              <CardTitle className="text-2xl font-bold text-white tracking-tight">Register New Profile</CardTitle>
              <p className="text-slate-400 text-sm">Create a permanent medical identity for a new patient</p>
            </CardHeader>
            <CardContent className="space-y-6 pt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <Label className="text-slate-300 font-bold uppercase text-[10px] tracking-widest ml-1">
                    Patient Identity <span className="text-blue-400">*</span>
                  </Label>
                  <div className="relative">
                    <Input
                      placeholder="e.g. Alice Smith"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      className="h-14 glass bg-white/5 border-white/10 rounded-2xl text-white pl-12 placeholder:text-slate-600 focus:ring-blue-500/50"
                    />
                    <User className="absolute left-4 top-4 h-5 w-5 text-slate-500" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300 font-bold uppercase text-[10px] tracking-widest ml-1">
                    Primary Diagnosis <span className="text-blue-400">*</span>
                  </Label>
                  <div className="relative">
                    <Input
                      placeholder="e.g. Hypertension"
                      value={diagnosis}
                      onChange={(e) => setDiagnosis(e.target.value)}
                      className="h-14 glass bg-white/5 border-white/10 rounded-2xl text-white pl-12 placeholder:text-slate-600 focus:ring-blue-500/50"
                    />
                    <Stethoscope className="absolute left-4 top-4 h-5 w-5 text-slate-500" />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300 font-bold uppercase text-[10px] tracking-widest ml-1">
                  Active Medications
                </Label>
                <div className="relative">
                   <Input
                    placeholder="Enter medications separated by commas"
                    value={drugs}
                    onChange={(e) => setDrugs(e.target.value)}
                    className="h-14 glass bg-white/5 border-white/10 rounded-2xl text-white pl-12 placeholder:text-slate-600 focus:ring-blue-500/50"
                  />
                  <Pill className="absolute left-4 top-4 h-5 w-5 text-slate-500" />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300 font-bold uppercase text-[10px] tracking-widest ml-1">
                  Clinical Observations
                </Label>
                <div className="relative">
                  <Textarea
                    placeholder="Document symptoms, allergy warnings, or specific patient needs..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="min-h-32 glass bg-white/5 border-white/10 rounded-2xl text-white pl-12 pt-4 placeholder:text-slate-600 focus:ring-blue-500/50 resize-none"
                  />
                  <MessageSquare className="absolute left-4 top-4 h-5 w-5 text-slate-500" />
                </div>
              </div>
              <Button className="w-full h-16 text-xl font-bold mt-4 rounded-2xl bg-blue-500 hover:bg-blue-600 border-0 text-white transition-all shadow-lg hover:shadow-blue-500/20" onClick={handleSave}>
                Store Medical Profile
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Search */}
        <div className="relative mb-8 max-w-2xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <Input
            placeholder="Search patient records system..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-14 glass bg-white/5 border-white/10 rounded-2xl text-white placeholder:text-slate-500 focus:ring-blue-500/50"
          />
        </div>

        {/* Patient List */}
        <Card className="border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
          <CardHeader className="border-b border-white/5 pb-4">
            <CardTitle className="text-xl font-bold text-white tracking-tight flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                <User className="h-4 w-4 text-indigo-400" />
              </div>
              Database Archives ({patients.length} records)
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            {filteredPatients.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-20 h-20 rounded-full bg-white/5 border border-white/5 flex items-center justify-center mx-auto mb-6">
                  <FileText className="h-10 w-10 text-slate-600" />
                </div>
                <p className="text-slate-400 font-medium text-lg">
                  {patients.length === 0
                    ? "No digital profiles found in the system."
                    : "No matches found for your search query."}
                </p>
                <Button variant="link" className="text-blue-400 mt-2" onClick={() => setIsAdding(true)}>Register new patient</Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredPatients.map((patient) => (
                  <button
                    key={patient.id}
                    type="button"
                    className="flex items-center justify-between p-5 rounded-[24px] bg-white/5 border border-white/5 hover:bg-white/10 transition-all cursor-pointer group text-left"
                    onClick={() => {
                      setSelectedPatient(patient)
                      setScreen("chat")
                    }}
                  >
                    <div className="flex items-center gap-5">
                      <div className="h-14 w-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <User className="h-7 w-7 text-white" />
                      </div>
                      <div>
                        <p className="text-lg font-bold text-white leading-tight group-hover:text-blue-400 transition-colors uppercase tracking-tight">{patient.name}</p>
                        <p className="text-sm text-slate-400 mt-1 flex items-center gap-2">
                           <Stethoscope className="w-3 h-3" />
                           {patient.diagnosis}
                        </p>
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 text-slate-400 group-hover:text-white transition-colors">
                      <ChevronRight className="h-6 w-6" />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
