"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Camera, Mic, MicOff, AlertTriangle, CheckCircle, User, Clock, ArrowLeft, Eye, Users } from "lucide-react"
import Link from "next/link"

export default function OnlineExamPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [studentName, setStudentName] = useState("")
  const [studentId, setStudentId] = useState("")
  const [examStarted, setExamStarted] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(3600) // 1 hour in seconds
  const [micActive, setMicActive] = useState(true)
  const [alerts, setAlerts] = useState<
    Array<{
      id: number
      type: "warning" | "error" | "info"
      message: string
      timestamp: string
    }>
  >([])

  const videoRef = useRef<HTMLVideoElement>(null)
  const [stream, setStream] = useState<MediaStream | null>(null)

  // Initialize webcam
  useEffect(() => {
    if (isLoggedIn && !stream) {
      navigator.mediaDevices
        .getUserMedia({ video: true, audio: true })
        .then((mediaStream) => {
          setStream(mediaStream)
          if (videoRef.current) {
            videoRef.current.srcObject = mediaStream
          }
        })
        .catch((err) => {
          addAlert("error", "Camera access denied. Please enable camera permissions.")
        })
    }
  }, [isLoggedIn, stream])

  // Timer countdown
  useEffect(() => {
    if (examStarted && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining((prev) => prev - 1)
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [examStarted, timeRemaining])

  // Simulate proctoring alerts
  useEffect(() => {
    if (examStarted) {
      const alertInterval = setInterval(() => {
        const randomAlerts = [
          { type: "warning" as const, message: "Multiple faces detected in frame" },
          { type: "info" as const, message: "Student looking away from screen" },
          { type: "warning" as const, message: "Suspicious object detected" },
          { type: "info" as const, message: "Audio level changed significantly" },
        ]

        if (Math.random() > 0.7) {
          // 30% chance of alert
          const alert = randomAlerts[Math.floor(Math.random() * randomAlerts.length)]
          addAlert(alert.type, alert.message)
        }
      }, 10000) // Check every 10 seconds

      return () => clearInterval(alertInterval)
    }
  }, [examStarted])

  const addAlert = (type: "warning" | "error" | "info", message: string) => {
    const newAlert = {
      id: Date.now(),
      type,
      message,
      timestamp: new Date().toLocaleTimeString(),
    }
    setAlerts((prev) => [newAlert, ...prev.slice(0, 4)]) // Keep only last 5 alerts
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (studentName && studentId) {
      setIsLoggedIn(true)
      addAlert("info", "Student successfully authenticated")
    }
  }

  const handleStartExam = () => {
    setExamStarted(true)
    addAlert("info", "Exam session started - monitoring active")
  }

  const handleSubmitExam = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop())
    }
    addAlert("info", "Exam submitted successfully")
    // In a real app, this would submit the exam
  }

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
        <header className="border-b bg-white/80 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <h1 className="text-xl font-semibold text-gray-900">Online Exam</h1>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-16">
          <div className="max-w-md mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-blue-600" />
                  Student Authentication
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <Label htmlFor="studentName">Full Name</Label>
                    <Input
                      id="studentName"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="studentId">Student ID</Label>
                    <Input
                      id="studentId"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      placeholder="Enter your student ID"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                    Login to Exam
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-semibold text-gray-900">Online Exam - Proctored</h1>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <User className="h-4 w-4" />
                {studentName} ({studentId})
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-lg font-mono">
                <Clock className="h-5 w-5 text-blue-600" />
                <span className={timeRemaining < 300 ? "text-red-600" : "text-gray-900"}>
                  {formatTime(timeRemaining)}
                </span>
              </div>
              {examStarted && (
                <Button onClick={handleSubmitExam} className="bg-green-600 hover:bg-green-700">
                  Submit Exam
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Main Content Area */}
          <div className="lg:col-span-3 space-y-6">
            {/* Webcam Preview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="h-5 w-5 text-blue-600" />
                  Live Proctoring Feed
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative bg-gray-900 rounded-lg overflow-hidden">
                  <video ref={videoRef} autoPlay muted className="w-full h-64 object-cover" />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-white text-sm font-medium">LIVE</span>
                  </div>
                  <div className="absolute top-4 right-4 flex items-center gap-2">
                    <Button
                      size="sm"
                      variant={micActive ? "default" : "destructive"}
                      onClick={() => setMicActive(!micActive)}
                    >
                      {micActive ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Eye className="h-4 w-4" />
                    <span>AI monitoring active</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${micActive ? "bg-green-500" : "bg-red-500"}`}></div>
                    <span>Microphone {micActive ? "active" : "muted"}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Exam Content */}
            <Card>
              <CardHeader>
                <CardTitle>Mathematics Final Exam</CardTitle>
              </CardHeader>
              <CardContent>
                {!examStarted ? (
                  <div className="text-center py-8">
                    <h3 className="text-lg font-semibold mb-4">Ready to Start Your Exam?</h3>
                    <p className="text-gray-600 mb-6">
                      Please ensure your camera and microphone are working properly. You will be monitored throughout
                      the exam.
                    </p>
                    <Button onClick={handleStartExam} size="lg" className="bg-blue-600 hover:bg-blue-700">
                      Start Exam
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-semibold mb-2">Question 1 of 10</h4>
                      <p className="mb-4">Solve for x: 2x + 5 = 13</p>
                      <div className="space-y-2">
                        <label className="flex items-center gap-2">
                          <input type="radio" name="q1" value="a" />
                          <span>x = 4</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input type="radio" name="q1" value="b" />
                          <span>x = 6</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input type="radio" name="q1" value="c" />
                          <span>x = 8</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input type="radio" name="q1" value="d" />
                          <span>x = 9</span>
                        </label>
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <Button variant="outline">Previous</Button>
                      <Button>Next Question</Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Alerts Panel */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-yellow-600" />
                  Real-time Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {alerts.length === 0 ? (
                    <div className="text-center py-4 text-gray-500">
                      <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-500" />
                      <p className="text-sm">No alerts detected</p>
                    </div>
                  ) : (
                    alerts.map((alert) => (
                      <Alert
                        key={alert.id}
                        className={
                          alert.type === "error"
                            ? "border-red-200 bg-red-50"
                            : alert.type === "warning"
                              ? "border-yellow-200 bg-yellow-50"
                              : "border-blue-200 bg-blue-50"
                        }
                      >
                        <AlertTriangle
                          className={`h-4 w-4 ${
                            alert.type === "error"
                              ? "text-red-600"
                              : alert.type === "warning"
                                ? "text-yellow-600"
                                : "text-blue-600"
                          }`}
                        />
                        <AlertDescription>
                          <div className="text-sm">
                            <p className="font-medium">{alert.message}</p>
                            <p className="text-xs text-gray-500 mt-1">{alert.timestamp}</p>
                          </div>
                        </AlertDescription>
                      </Alert>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-green-600" />
                  Exam Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>Camera Status:</span>
                    <span className="text-green-600 font-medium">Active</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Audio Status:</span>
                    <span className={`font-medium ${micActive ? "text-green-600" : "text-red-600"}`}>
                      {micActive ? "Active" : "Muted"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Questions Completed:</span>
                    <span className="font-medium">0/10</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Violations:</span>
                    <span className="text-yellow-600 font-medium">
                      {alerts.filter((a) => a.type === "warning" || a.type === "error").length}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
