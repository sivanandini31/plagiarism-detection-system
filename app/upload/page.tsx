"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Upload, FileText, AlertTriangle, CheckCircle, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function AssignmentUploadPage() {
  const [file, setFile] = useState<File | null>(null)
  const [isScanning, setIsScanning] = useState(false)
  const [scanProgress, setScanProgress] = useState(0)
  const [results, setResults] = useState<{
    plagiarismPercentage: number
    highlightedText: string[]
    sources: string[]
  } | null>(null)

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFile = event.target.files?.[0]
    if (uploadedFile) {
      setFile(uploadedFile)
      setResults(null)
    }
  }

  const handleScan = async () => {
    if (!file) return

    setIsScanning(true)
    setScanProgress(0)

    // Simulate scanning progress
    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsScanning(false)
          // Mock results
          setResults({
            plagiarismPercentage: 23,
            highlightedText: [
              "The theory of relativity fundamentally changed our understanding of space and time",
              "Machine learning algorithms have revolutionized data analysis",
              "Climate change poses significant challenges to global ecosystems",
            ],
            sources: [
              "Wikipedia - Theory of Relativity",
              "MIT OpenCourseWare - Machine Learning",
              "Nature Climate Change Journal",
            ],
          })
          return 100
        }
        return prev + 10
      })
    }, 300)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <h1 className="text-xl font-semibold text-gray-900">Assignment Upload</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Upload Section */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5 text-blue-600" />
                Upload Assignment for Plagiarism Check
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
                <input
                  type="file"
                  accept=".pdf,.docx,.doc,.txt"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-lg font-medium text-gray-700 mb-2">Drop your file here or click to browse</p>
                  <p className="text-sm text-gray-500">Supports PDF, DOCX, DOC, and TXT files (Max 10MB)</p>
                </label>
              </div>

              {file && (
                <div className="mt-4 p-4 bg-blue-50 rounded-lg flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-medium text-gray-900">{file.name}</p>
                      <p className="text-sm text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                  <Button onClick={handleScan} disabled={isScanning}>
                    {isScanning ? "Scanning..." : "Start Scan"}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Progress Section */}
          {isScanning && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Scanning in Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Progress value={scanProgress} className="w-full" />
                  <p className="text-sm text-gray-600 text-center">
                    Analyzing document for potential plagiarism... {scanProgress}%
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Results Section */}
          {results && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {results.plagiarismPercentage > 30 ? (
                      <AlertTriangle className="h-5 w-5 text-red-600" />
                    ) : (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    )}
                    Plagiarism Detection Results
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-6">
                    <div
                      className={`text-4xl font-bold mb-2 ${
                        results.plagiarismPercentage > 30
                          ? "text-red-600"
                          : results.plagiarismPercentage > 15
                            ? "text-yellow-600"
                            : "text-green-600"
                      }`}
                    >
                      {results.plagiarismPercentage}%
                    </div>
                    <p className="text-gray-600">Similarity detected</p>
                  </div>

                  <div
                    className={`p-4 rounded-lg ${
                      results.plagiarismPercentage > 30
                        ? "bg-red-50 border border-red-200"
                        : results.plagiarismPercentage > 15
                          ? "bg-yellow-50 border border-yellow-200"
                          : "bg-green-50 border border-green-200"
                    }`}
                  >
                    <p className="text-sm font-medium">
                      {results.plagiarismPercentage > 30
                        ? "High Risk"
                        : results.plagiarismPercentage > 15
                          ? "Medium Risk"
                          : "Low Risk"}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      {results.plagiarismPercentage > 30
                        ? "Significant plagiarism detected. Review required."
                        : results.plagiarismPercentage > 15
                          ? "Some similarities found. Manual review recommended."
                          : "Document appears to be original."}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Highlighted Matches</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {results.highlightedText.map((text, index) => (
                      <div key={index} className="p-3 bg-yellow-100 border-l-4 border-yellow-500 rounded">
                        <p className="text-sm text-gray-800">"{text}"</p>
                        <p className="text-xs text-gray-600 mt-1">Source: {results.sources[index]}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
