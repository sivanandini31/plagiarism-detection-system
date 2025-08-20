"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Users,
  FileText,
  AlertTriangle,
  Search,
  Download,
  Eye,
  Calendar,
  TrendingUp,
  Shield,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react"

// Mock data
const students = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice.johnson@university.edu",
    plagiarismPercentage: 12,
    examAlerts: 2,
    lastSubmission: "2024-01-15",
    status: "active",
    assignments: 8,
    exams: 3,
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob.smith@university.edu",
    plagiarismPercentage: 34,
    examAlerts: 7,
    lastSubmission: "2024-01-14",
    status: "flagged",
    assignments: 6,
    exams: 2,
  },
  {
    id: 3,
    name: "Carol Davis",
    email: "carol.davis@university.edu",
    plagiarismPercentage: 8,
    examAlerts: 1,
    lastSubmission: "2024-01-16",
    status: "active",
    assignments: 9,
    exams: 4,
  },
  {
    id: 4,
    name: "David Wilson",
    email: "david.wilson@university.edu",
    plagiarismPercentage: 45,
    examAlerts: 12,
    lastSubmission: "2024-01-13",
    status: "flagged",
    assignments: 4,
    exams: 1,
  },
  {
    id: 5,
    name: "Emma Brown",
    email: "emma.brown@university.edu",
    plagiarismPercentage: 6,
    examAlerts: 0,
    lastSubmission: "2024-01-16",
    status: "active",
    assignments: 10,
    exams: 4,
  },
]

const recentAssignments = [
  {
    id: 1,
    title: "Mathematics Assignment 1",
    submissions: 24,
    avgPlagiarism: 18,
    dueDate: "2024-01-20",
    status: "active",
  },
  {
    id: 2,
    title: "Physics Lab Report",
    submissions: 22,
    avgPlagiarism: 12,
    dueDate: "2024-01-18",
    status: "graded",
  },
  {
    id: 3,
    title: "Chemistry Essay",
    submissions: 26,
    avgPlagiarism: 25,
    dueDate: "2024-01-22",
    status: "active",
  },
]

const examReports = [
  {
    id: 1,
    title: "Midterm Exam - Mathematics",
    students: 28,
    violations: 5,
    date: "2024-01-15",
    duration: "2 hours",
    status: "completed",
  },
  {
    id: 2,
    title: "Quiz - Physics Chapter 3",
    students: 25,
    violations: 2,
    date: "2024-01-14",
    duration: "45 minutes",
    status: "completed",
  },
  {
    id: 3,
    title: "Final Exam - Chemistry",
    students: 30,
    violations: 8,
    date: "2024-01-16",
    duration: "3 hours",
    status: "in-progress",
  },
]

export default function TeacherDashboard() {
  const [selectedStudent, setSelectedStudent] = useState<number | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [activeTab, setActiveTab] = useState("overview")

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const selectedStudentData = students.find((s) => s.id === selectedStudent)

  const getPlagiarismBadge = (percentage: number) => {
    if (percentage > 30) return <Badge variant="destructive">High Risk</Badge>
    if (percentage > 15) return <Badge variant="secondary">Medium Risk</Badge>
    return (
      <Badge variant="default" className="bg-green-100 text-green-800">
        Low Risk
      </Badge>
    )
  }

  const getAlertsBadge = (alerts: number) => {
    if (alerts > 5) return <Badge variant="destructive">{alerts} alerts</Badge>
    if (alerts > 0) return <Badge variant="secondary">{alerts} alerts</Badge>
    return (
      <Badge variant="default" className="bg-green-100 text-green-800">
        No alerts
      </Badge>
    )
  }

  if (selectedStudent && selectedStudentData) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="border-b bg-white shadow-sm">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button variant="ghost" onClick={() => setSelectedStudent(null)}>
                  ← Back to Dashboard
                </Button>
                <h1 className="text-2xl font-semibold text-gray-900">Student Report</h1>
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-6 py-8">
          {/* Student Info Header */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedStudentData.name}</h2>
                  <p className="text-gray-600">{selectedStudentData.email}</p>
                  <div className="flex items-center gap-4 mt-2">
                    {getPlagiarismBadge(selectedStudentData.plagiarismPercentage)}
                    {getAlertsBadge(selectedStudentData.examAlerts)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-blue-600">{selectedStudentData.plagiarismPercentage}%</div>
                  <p className="text-sm text-gray-600">Avg. Plagiarism</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Detailed Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <FileText className="h-8 w-8 text-blue-600" />
                  <div>
                    <p className="text-2xl font-bold">{selectedStudentData.assignments}</p>
                    <p className="text-sm text-gray-600">Assignments</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <Clock className="h-8 w-8 text-green-600" />
                  <div>
                    <p className="text-2xl font-bold">{selectedStudentData.exams}</p>
                    <p className="text-sm text-gray-600">Exams Taken</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="h-8 w-8 text-yellow-600" />
                  <div>
                    <p className="text-2xl font-bold">{selectedStudentData.examAlerts}</p>
                    <p className="text-sm text-gray-600">Total Alerts</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <Calendar className="h-8 w-8 text-purple-600" />
                  <div>
                    <p className="text-lg font-bold">{selectedStudentData.lastSubmission}</p>
                    <p className="text-sm text-gray-600">Last Submission</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity & Violations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                  <div className="flex items-center gap-3">
                    <XCircle className="h-5 w-5 text-red-600" />
                    <div>
                      <p className="font-medium">High plagiarism detected</p>
                      <p className="text-sm text-gray-600">Mathematics Assignment 1 - 45% similarity</p>
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">2 days ago</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="h-5 w-5 text-yellow-600" />
                    <div>
                      <p className="font-medium">Multiple faces detected during exam</p>
                      <p className="text-sm text-gray-600">Midterm Exam - Physics</p>
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">3 days ago</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="font-medium">Assignment submitted successfully</p>
                      <p className="text-sm text-gray-600">Chemistry Lab Report - 8% similarity</p>
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">5 days ago</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold text-gray-900">Teacher Dashboard</h1>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search students..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="assignments">Assignments</TabsTrigger>
            <TabsTrigger value="exams">Exam Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <Users className="h-8 w-8 text-blue-600" />
                    <div>
                      <p className="text-2xl font-bold">{students.length}</p>
                      <p className="text-sm text-gray-600">Total Students</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <Shield className="h-8 w-8 text-red-600" />
                    <div>
                      <p className="text-2xl font-bold">{students.filter((s) => s.status === "flagged").length}</p>
                      <p className="text-sm text-gray-600">Flagged Students</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="h-8 w-8 text-green-600" />
                    <div>
                      <p className="text-2xl font-bold">
                        {Math.round(students.reduce((acc, s) => acc + s.plagiarismPercentage, 0) / students.length)}%
                      </p>
                      <p className="text-sm text-gray-600">Avg. Plagiarism</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="h-8 w-8 text-yellow-600" />
                    <div>
                      <p className="text-2xl font-bold">{students.reduce((acc, s) => acc + s.examAlerts, 0)}</p>
                      <p className="text-sm text-gray-600">Total Alerts</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Students Table */}
            <Card>
              <CardHeader>
                <CardTitle>Student Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Plagiarism %</TableHead>
                      <TableHead>Exam Alerts</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredStudents.map((student) => (
                      <TableRow key={student.id}>
                        <TableCell className="font-medium">{student.name}</TableCell>
                        <TableCell className="text-gray-600">{student.email}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span
                              className={`font-medium ${
                                student.plagiarismPercentage > 30
                                  ? "text-red-600"
                                  : student.plagiarismPercentage > 15
                                    ? "text-yellow-600"
                                    : "text-green-600"
                              }`}
                            >
                              {student.plagiarismPercentage}%
                            </span>
                            {getPlagiarismBadge(student.plagiarismPercentage)}
                          </div>
                        </TableCell>
                        <TableCell>{getAlertsBadge(student.examAlerts)}</TableCell>
                        <TableCell>
                          <Badge variant={student.status === "flagged" ? "destructive" : "default"}>
                            {student.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button size="sm" variant="outline" onClick={() => setSelectedStudent(student.id)}>
                            <Eye className="h-4 w-4 mr-1" />
                            View Details
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="assignments" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Assignment Reports</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Assignment Title</TableHead>
                      <TableHead>Submissions</TableHead>
                      <TableHead>Avg. Plagiarism</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentAssignments.map((assignment) => (
                      <TableRow key={assignment.id}>
                        <TableCell className="font-medium">{assignment.title}</TableCell>
                        <TableCell>{assignment.submissions}</TableCell>
                        <TableCell>
                          <span
                            className={`font-medium ${
                              assignment.avgPlagiarism > 30
                                ? "text-red-600"
                                : assignment.avgPlagiarism > 15
                                  ? "text-yellow-600"
                                  : "text-green-600"
                            }`}
                          >
                            {assignment.avgPlagiarism}%
                          </span>
                        </TableCell>
                        <TableCell>{assignment.dueDate}</TableCell>
                        <TableCell>
                          <Badge variant={assignment.status === "active" ? "default" : "secondary"}>
                            {assignment.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4 mr-1" />
                            View Report
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="exams" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Exam Proctoring Reports</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Exam Title</TableHead>
                      <TableHead>Students</TableHead>
                      <TableHead>Violations</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {examReports.map((exam) => (
                      <TableRow key={exam.id}>
                        <TableCell className="font-medium">{exam.title}</TableCell>
                        <TableCell>{exam.students}</TableCell>
                        <TableCell>
                          <span className={`font-medium ${exam.violations > 5 ? "text-red-600" : "text-yellow-600"}`}>
                            {exam.violations}
                          </span>
                        </TableCell>
                        <TableCell>{exam.date}</TableCell>
                        <TableCell>{exam.duration}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              exam.status === "completed"
                                ? "default"
                                : exam.status === "in-progress"
                                  ? "secondary"
                                  : "destructive"
                            }
                          >
                            {exam.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4 mr-1" />
                            View Report
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
