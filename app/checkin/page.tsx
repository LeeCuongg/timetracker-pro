"use client"

import { useState, useEffect } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Clock, LogIn, LogOut, User, Calendar, CheckCircle, AlertCircle } from "lucide-react"
import { toast } from "@/hooks/use-toast"

// Sample employee data
const employees = [
  { id: "EMP001", name: "Sarah Johnson", department: "Engineering" },
  { id: "EMP002", name: "Mike Chen", department: "Marketing" },
  { id: "EMP003", name: "Emily Davis", department: "HR" },
  { id: "EMP004", name: "James Wilson", department: "Sales" },
  { id: "EMP005", name: "Lisa Brown", department: "Finance" },
]

const departments = ["Engineering", "Marketing", "HR", "Sales", "Finance", "Operations"]

interface AttendanceRecord {
  employeeId: string
  checkInTime: string | null
  checkOutTime: string | null
  notes: string
  department: string
  totalHours: number | null
}

export default function CheckInOut() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [selectedEmployee, setSelectedEmployee] = useState("")
  const [checkInTime, setCheckInTime] = useState("")
  const [checkOutTime, setCheckOutTime] = useState("")
  const [notes, setNotes] = useState("")
  const [selectedDepartment, setSelectedDepartment] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([])

  // Real-time clock update
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Auto-fill current time
  useEffect(() => {
    const now = new Date()
    const timeString = now.toTimeString().slice(0, 5)
    setCheckInTime(timeString)
    setCheckOutTime(timeString)
  }, [])

  // Get current employee status
  const getCurrentStatus = () => {
    if (!selectedEmployee) return "Not Selected"

    const record = attendanceRecords.find((r) => r.employeeId === selectedEmployee)
    if (!record) return "Not Started"
    if (record.checkInTime && !record.checkOutTime) return "Checked In"
    if (record.checkInTime && record.checkOutTime) return "Checked Out"
    return "Not Started"
  }

  const getCurrentRecord = () => {
    return attendanceRecords.find((r) => r.employeeId === selectedEmployee)
  }

  const calculateHours = (checkIn: string, checkOut: string) => {
    const [inHour, inMin] = checkIn.split(":").map(Number)
    const [outHour, outMin] = checkOut.split(":").map(Number)

    const inMinutes = inHour * 60 + inMin
    const outMinutes = outHour * 60 + outMin

    const diffMinutes = outMinutes - inMinutes
    return Math.max(0, diffMinutes / 60)
  }

  const handleCheckIn = async () => {
    if (!selectedEmployee || !selectedDepartment) {
      toast({
        title: "Missing Information",
        description: "Please select an employee and department.",
        variant: "destructive",
      })
      return
    }

    const status = getCurrentStatus()
    if (status === "Checked In") {
      toast({
        title: "Already Checked In",
        description: "This employee is already checked in today.",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const newRecord: AttendanceRecord = {
      employeeId: selectedEmployee,
      checkInTime: checkInTime,
      checkOutTime: null,
      notes: notes,
      department: selectedDepartment,
      totalHours: null,
    }

    setAttendanceRecords((prev) => {
      const filtered = prev.filter((r) => r.employeeId !== selectedEmployee)
      return [...filtered, newRecord]
    })

    toast({
      title: "Check-In Successful",
      description: `${employees.find((e) => e.id === selectedEmployee)?.name} checked in at ${checkInTime}`,
    })

    setNotes("")
    setIsLoading(false)
  }

  const handleCheckOut = async () => {
    if (!selectedEmployee) {
      toast({
        title: "Missing Information",
        description: "Please select an employee.",
        variant: "destructive",
      })
      return
    }

    const status = getCurrentStatus()
    if (status !== "Checked In") {
      toast({
        title: "Not Checked In",
        description: "This employee must check in first.",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const currentRecord = getCurrentRecord()
    if (currentRecord) {
      const totalHours = calculateHours(currentRecord.checkInTime!, checkOutTime)

      const updatedRecord: AttendanceRecord = {
        ...currentRecord,
        checkOutTime: checkOutTime,
        notes: notes || currentRecord.notes,
        totalHours: totalHours,
      }

      setAttendanceRecords((prev) => prev.map((r) => (r.employeeId === selectedEmployee ? updatedRecord : r)))

      toast({
        title: "Check-Out Successful",
        description: `${employees.find((e) => e.id === selectedEmployee)?.name} checked out. Total hours: ${totalHours.toFixed(2)}`,
      })
    }

    setNotes("")
    setIsLoading(false)
  }

  const currentStatus = getCurrentStatus()
  const currentRecord = getCurrentRecord()
  const selectedEmployeeName = employees.find((e) => e.id === selectedEmployee)?.name

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-sans font-bold text-foreground">Check In/Out</h1>
            <p className="text-muted-foreground font-serif mt-1">Manage employee attendance and time tracking</p>
          </div>

          {/* Real-time Clock */}
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-primary" />
                <div className="text-right">
                  <div className="text-2xl font-sans font-bold text-foreground">{currentTime.toLocaleTimeString()}</div>
                  <div className="text-sm text-muted-foreground font-serif">{currentTime.toLocaleDateString()}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Employee Selection & Status */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="font-sans flex items-center">
                <User className="w-5 h-5 mr-2" />
                Employee Selection
              </CardTitle>
              <CardDescription className="font-serif">Select employee and view current status</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="employee" className="font-serif">
                  Employee
                </Label>
                <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select employee..." />
                  </SelectTrigger>
                  <SelectContent>
                    {employees.map((employee) => (
                      <SelectItem key={employee.id} value={employee.id}>
                        {employee.name} ({employee.id})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="department" className="font-serif">
                  Department
                </Label>
                <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select department..." />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((dept) => (
                      <SelectItem key={dept} value={dept}>
                        {dept}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedEmployee && (
                <div className="p-4 bg-muted rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-sm">Status:</span>
                    <Badge
                      variant={
                        currentStatus === "Checked In"
                          ? "default"
                          : currentStatus === "Checked Out"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {currentStatus === "Checked In" && <CheckCircle className="w-3 h-3 mr-1" />}
                      {currentStatus === "Not Started" && <AlertCircle className="w-3 h-3 mr-1" />}
                      {currentStatus}
                    </Badge>
                  </div>

                  {currentRecord?.checkInTime && (
                    <div className="text-sm font-serif">
                      <div>Check-in: {currentRecord.checkInTime}</div>
                      {currentRecord.checkOutTime && (
                        <>
                          <div>Check-out: {currentRecord.checkOutTime}</div>
                          <div className="font-semibold">Total: {currentRecord.totalHours?.toFixed(2)} hours</div>
                        </>
                      )}
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Check In/Out Forms */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="font-sans flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Time Entry
              </CardTitle>
              <CardDescription className="font-serif">Record check-in and check-out times</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Check In Section */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-2 mb-4">
                    <LogIn className="w-5 h-5 text-green-600" />
                    <h3 className="font-sans font-semibold text-lg">Check In</h3>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="checkin-time" className="font-serif">
                      Check-in Time
                    </Label>
                    <Input
                      id="checkin-time"
                      type="time"
                      value={checkInTime}
                      onChange={(e) => setCheckInTime(e.target.value)}
                      className="font-mono"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="checkin-notes" className="font-serif">
                      Notes (Optional)
                    </Label>
                    <Textarea
                      id="checkin-notes"
                      placeholder="Reason for late arrival, etc..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="font-serif"
                      rows={3}
                    />
                  </div>

                  <Button
                    onClick={handleCheckIn}
                    disabled={isLoading || currentStatus === "Checked In"}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-serif"
                    size="lg"
                  >
                    <LogIn className="w-4 h-4 mr-2" />
                    {isLoading ? "Processing..." : "Check In"}
                  </Button>
                </div>

                {/* Check Out Section */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-2 mb-4">
                    <LogOut className="w-5 h-5 text-red-600" />
                    <h3 className="font-sans font-semibold text-lg">Check Out</h3>
                  </div>

                  {currentRecord?.checkInTime && (
                    <div className="p-3 bg-blue-50 rounded-lg mb-4">
                      <div className="text-sm font-serif text-blue-800">
                        <div>Checked in at: {currentRecord.checkInTime}</div>
                        <div className="font-semibold">
                          Hours worked: {calculateHours(currentRecord.checkInTime, checkOutTime).toFixed(2)}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="checkout-time" className="font-serif">
                      Check-out Time
                    </Label>
                    <Input
                      id="checkout-time"
                      type="time"
                      value={checkOutTime}
                      onChange={(e) => setCheckOutTime(e.target.value)}
                      className="font-mono"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="checkout-notes" className="font-serif">
                      Notes (Optional)
                    </Label>
                    <Textarea
                      id="checkout-notes"
                      placeholder="Overtime reason, project notes, etc..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="font-serif"
                      rows={3}
                    />
                  </div>

                  <Button
                    onClick={handleCheckOut}
                    disabled={isLoading || currentStatus !== "Checked In"}
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-serif"
                    size="lg"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    {isLoading ? "Processing..." : "Check Out"}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Today's Activity Summary */}
        {attendanceRecords.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="font-sans">Today's Activity</CardTitle>
              <CardDescription className="font-serif">Current attendance records for today</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {attendanceRecords.map((record) => {
                  const employee = employees.find((e) => e.id === record.employeeId)
                  return (
                    <div key={record.employeeId} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <div className="font-serif font-medium">{employee?.name}</div>
                          <div className="text-sm text-muted-foreground font-serif">{record.department}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-serif">
                          {record.checkInTime && `In: ${record.checkInTime}`}
                          {record.checkOutTime && ` | Out: ${record.checkOutTime}`}
                        </div>
                        {record.totalHours && (
                          <div className="text-sm font-semibold text-primary">{record.totalHours.toFixed(2)} hours</div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </MainLayout>
  )
}
