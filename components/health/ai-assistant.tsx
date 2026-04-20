"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  Brain,
  Search,
  Sparkles,
  AlertTriangle,
  CheckCircle,
  Activity,
  Thermometer,
  HeartPulse,
  Pill,
} from "lucide-react"
import type { Screen } from "@/app/page"

interface AIAssistantProps {
  setScreen: (screen: Screen) => void
}

interface AnalysisResult {
  condition: string
  confidence: "high" | "medium" | "low"
  description: string
  recommendations: string[]
}

export function AIAssistant({ setScreen }: AIAssistantProps) {
  const [symptom, setSymptom] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)

  const commonSymptoms = [
    { icon: Thermometer, label: "Fever", symptom: "fever" },
    { icon: HeartPulse, label: "Chest Pain", symptom: "chest pain" },
    { icon: Activity, label: "Fatigue", symptom: "fatigue" },
    { icon: Brain, label: "Headache", symptom: "headache" },
  ]

  const analyzeSymptom = (input: string) => {
    setIsAnalyzing(true)

    // Simulated AI analysis
    setTimeout(() => {
      const lowerInput = input.toLowerCase()

      let analysis: AnalysisResult

      if (lowerInput.includes("fever")) {
        analysis = {
          condition: "Possible Viral Infection / Malaria",
          confidence: "high",
          description:
            "Fever is commonly associated with viral infections, including influenza, COVID-19, or in endemic areas, malaria. Further tests recommended.",
          recommendations: [
            "Complete Blood Count (CBC)",
            "Malaria Rapid Diagnostic Test",
            "Rest and adequate hydration",
            "Monitor temperature regularly",
          ],
        }
      } else if (lowerInput.includes("chest") || lowerInput.includes("heart")) {
        analysis = {
          condition: "Cardiac Evaluation Recommended",
          confidence: "medium",
          description:
            "Chest pain can have various causes ranging from musculoskeletal issues to cardiac conditions. Immediate evaluation advised.",
          recommendations: [
            "ECG / Electrocardiogram",
            "Cardiac enzyme markers",
            "Stress test if indicated",
            "Avoid strenuous activity until evaluated",
          ],
        }
      } else if (lowerInput.includes("headache")) {
        analysis = {
          condition: "Tension Headache / Migraine",
          confidence: "medium",
          description:
            "Headaches can be primary (tension, migraine) or secondary to other conditions. Pattern and duration help determine the cause.",
          recommendations: [
            "Note frequency and triggers",
            "Adequate rest and hydration",
            "OTC pain relievers as needed",
            "Consult if persistent or severe",
          ],
        }
      } else if (lowerInput.includes("fatigue") || lowerInput.includes("tired")) {
        analysis = {
          condition: "Multiple Possible Causes",
          confidence: "low",
          description:
            "Persistent fatigue can indicate various conditions including anemia, thyroid disorders, or lifestyle factors. Comprehensive evaluation recommended.",
          recommendations: [
            "Thyroid function tests",
            "Complete metabolic panel",
            "Sleep quality assessment",
            "Lifestyle modification review",
          ],
        }
      } else {
        analysis = {
          condition: "Further Assessment Needed",
          confidence: "low",
          description:
            "The provided symptoms require additional context for accurate analysis. Please provide more specific details or consult directly with a healthcare provider.",
          recommendations: [
            "Detailed symptom history",
            "Physical examination",
            "Basic laboratory workup",
            "Follow-up consultation",
          ],
        }
      }

      setResult(analysis)
      setIsAnalyzing(false)
    }, 1500)
  }

  const handleAnalyze = () => {
    if (!symptom.trim()) return
    analyzeSymptom(symptom)
  }

  const confidenceColors = {
    high: "bg-accent/20 text-accent",
    medium: "bg-amber-500/20 text-amber-600",
    low: "bg-muted text-muted-foreground",
  }

  return (
    <div className="min-h-screen bg-transparent">
      {/* Header */}
      <div className="relative h-56 overflow-hidden pt-12">
        <div className="absolute inset-0 bg-transparent" />
        <div className="relative z-10 p-8 flex flex-col justify-between h-full">
          <Button
            variant="ghost"
            size="sm"
            className="w-fit glass bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10 mb-6"
            onClick={() => setScreen("dashboard")}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Hub
          </Button>
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/20 backdrop-blur-md">
                   <span className="text-blue-300 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                     <Sparkles className="h-3 w-3" /> Core AI Active
                   </span>
                </div>
              </div>
              <h1 className="text-5xl font-bold text-white tracking-tighter flex items-center gap-4 drop-shadow-2xl">
                <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 flex items-center justify-center border border-indigo-400/20">
                  <Brain className="h-8 w-8 text-indigo-400" />
                </div>
                Diagnostic Assistant
              </h1>
            </div>
            <div className="hidden md:block">
               <div className="w-24 h-24 rounded-full bg-blue-500/10 blur-3xl absolute animate-pulse" />
               <Brain className="h-20 w-20 text-blue-400/20" />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10 pb-16">
        {/* Search Card */}
        <Card className="border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl overflow-hidden mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="relative flex-1 group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
                <Input
                  placeholder="Describe patient symptoms in detail..."
                  value={symptom}
                  onChange={(e) => setSymptom(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAnalyze()}
                  className="pl-14 h-16 glass bg-white/5 border-white/10 rounded-[20px] text-xl text-white placeholder:text-slate-600 focus:ring-4 focus:ring-blue-500/20 transition-all"
                />
              </div>
              <Button
                className="h-16 px-10 rounded-[20px] bg-blue-500 hover:bg-blue-600 border-0 text-white text-lg font-bold shadow-xl shadow-blue-500/20 transition-all shrink-0"
                onClick={handleAnalyze}
                disabled={isAnalyzing}
              >
                {isAnalyzing ? (
                  <>
                    <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5 mr-3" />
                    Deep Analysis
                  </>
                )}
              </Button>
            </div>

            {/* Quick Symptoms */}
            <div className="flex flex-wrap gap-4 mt-8">
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest w-full mb-1">Common Patterns</p>
              {commonSymptoms.map((item) => (
                <Button
                  key={item.label}
                  variant="outline"
                  size="lg"
                  className="glass bg-white/5 border-white/10 rounded-xl text-slate-300 hover:bg-white/10 hover:text-white hover:border-white/20 px-6 h-12 transition-all"
                  onClick={() => {
                    setSymptom(item.symptom)
                    analyzeSymptom(item.symptom)
                  }}
                >
                  <item.icon className="h-4 w-4 mr-2 opacity-70" />
                  {item.label}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Analysis Result */}
        {result && (
          <Card className="border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
            <CardHeader className="border-b border-white/5 pb-6">
              <div className="flex items-center justify-between">
                <CardTitle className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                    <CheckCircle className="h-6 w-6 text-emerald-400" />
                  </div>
                  Assessment Overview
                </CardTitle>
                <div className={cn("px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border", 
                  result.confidence === 'high' ? "bg-emerald-400/20 text-emerald-400 border-emerald-400/20" : 
                  result.confidence === 'medium' ? "bg-amber-400/20 text-amber-400 border-amber-400/20" : 
                  "bg-slate-400/20 text-slate-400 border-slate-400/20"
                )}>
                  {result.confidence} CONFIDENCE
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-8 pt-8 p-8">
              {/* Condition */}
              <div className="p-8 rounded-[32px] bg-gradient-to-br from-indigo-500/10 to-blue-500/10 border border-white/5 shadow-inner">
                <div className="flex items-center gap-4 mb-4">
                  <AlertTriangle className="h-8 w-8 text-indigo-400" />
                  <span className="text-3xl font-black text-white tracking-tighter">
                    {result.condition}
                  </span>
                </div>
                <p className="text-slate-400 text-lg leading-relaxed font-medium">
                  {result.description}
                </p>
              </div>

              {/* Recommendations */}
              <div>
                <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                  <Pill className="h-6 w-6 text-blue-400" />
                  Strategic Recommendations
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {result.recommendations.map((rec, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-5 p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors group"
                    >
                      <div className="h-10 w-10 shrink-0 rounded-xl bg-blue-500/10 flex items-center justify-center text-sm font-black text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all">
                        {index + 1}
                      </div>
                      <span className="text-slate-300 font-medium group-hover:text-white transition-colors">{rec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Disclaimer */}
              <div className="p-6 rounded-2xl bg-amber-400/5 border border-amber-400/20">
                <p className="text-sm text-amber-300/80 leading-relaxed italic">
                  <strong className="text-amber-400 uppercase tracking-widest text-[10px] block mb-1">Safety Advisory</strong>
                  This AI analysis is provided for rapid clinical orientation only. It is not an alternative to a formal medical evaluation. Urgent cases should proceed immediately to emergency assessment.
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
