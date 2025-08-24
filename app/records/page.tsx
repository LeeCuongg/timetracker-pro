"use client"

import { useState, useMemo } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Search,
  Filter,
  Download,
  Edit,
  Trash2,
  Plus,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  FileText,
} from "lucide-react"
import { toast } from "@/hooks/use-toast"

// Sample Vietnamese employees
const employees = [
  { id: "EMP001", name: "Nguyễn Văn An", department: "Phát triển phần mềm" },
  { id: "EMP002", name: "Trần Thị Bình", department: "Kế toán" },
  { id: "EMP003", name: "Lê Minh Cường", department: "Marketing" },
  { id: "EMP004", name: "Phạm Thị Dung", department: "Nhân sự" },
  { id: "EMP005", name: "Hoàng Văn Em", department: "Phát triển phần mềm" },
  { id: "EMP006", name: "Vũ Thị Phương", department: "Thiết kế" },
  { id: "EMP007", name: "Đỗ Văn Giang", department: "Bán hàng" },
  { id: "EMP008", name: "Ngô Thị Hạnh", department: "Marketing" },
  { id: "EMP009", name: "Bùi Văn Inh", department: "Kế toán" },
  { id: "EMP010", name: "Lý Thị Kim", department: "Nhân sự" },
  { id: "EMP011", name: "Trương Văn Long", department: "Phát triển phần mềm" },
  { id: "EMP012", name: "Phan Thị Mai", department: "Thiết kế" },
  { id: "EMP013", name: "Võ Văn Nam", department: "Bán hàng" },
  { id: "EMP014", name: "Đinh Thị Oanh", department: "Marketing" },
  { id: "EMP015", name: "Hồ Văn Phúc", department: "Kế toán" },
  { id: "EMP016", name: "Lại Thị Quỳnh", department: "Nhân sự" },
  { id: "EMP017", name: "Tô Văn Rồng", department: "Phát triển phần mềm" },
  { id: "EMP018", name: "Chu Thị Sương", department: "Thiết kế" },
  { id: "EMP019", name: "Đặng Văn Tài", department: "Bán hàng" },
  { id: "EMP020", name: "Mai Thị Uyên", department: "Marketing" },
]

const departments = ["Phát triển phần mềm", "Marketing", "Kế toán", "Nhân sự", "Thiết kế", "Bán hàng"]

// Generate 3 months of sample data
const generateSampleData = () => {
  const records = []
  const today = new Date()
  const threeMonthsAgo = new Date(today.getFullYear(), today.getMonth() - 3, today.getDate())

  for (let d = new Date(threeMonthsAgo); d <= today; d.setDate(d.getDate() + 1)) {
    // Skip weekends for most employees
    if (d.getDay() === 0 || d.getDay() === 6) continue

    employees.forEach((employee, index) => {
      // Random chance of absence (10%)
      if (Math.random() < 0.1) return

      const baseCheckIn = 8 + Math.random() * 2 // 8:00-10:00
      const checkInHour = Math.floor(baseCheckIn)
      const checkInMin = Math.floor((baseCheckIn % 1) * 60)
      const checkInTime = `${checkInHour.toString().padStart(2, "0")}:${checkInMin.toString().padStart(2, "0")}`

      const workHours = 8 + Math.random() * 2 // 8-10 hours
      const checkOutHour = checkInHour + Math.floor(workHours)
      const checkOutMin = checkInMin + Math.floor((workHours % 1) * 60)
      const adjustedCheckOutHour = checkOutHour + Math.floor(checkOutMin / 60)
      const adjustedCheckOutMin = checkOutMin % 60
      const checkOutTime = `${adjustedCheckOutHour.toString().padStart(2, "0")}:${adjustedCheckOutMin.toString().padStart(2, "0")}`

      const isLate = baseCheckIn > 9
      const lateMinutes = isLate ? Math.floor((baseCheckIn - 9) * 60) : 0
      const overtimeHours = workHours > 8 ? workHours - 8 : 0

      let status = "On-time"
      if (isLate) status = "Late"
      if (overtimeHours > 0) status = "Overtime"
      if (Math.random() < 0.05) status = "Incomplete" // 5% incomplete records

      records.push({
        id: `${employee.id}-${d.toISOString().split("T")[0]}`,
        date: d.toISOString().split("T")[0],
        employeeId: employee.id,
        employeeName: employee.name,
        department: employee.department,
        checkInTime: status === "Incomplete" ? checkInTime : checkInTime,
        checkOutTime: status === "Incomplete" ? null : checkOutTime,
        totalHours: status === "Incomplete" ? 0 : Number(workHours.toFixed(2)),
        lateMinutes,
        overtimeHours: Number(overtimeHours.toFixed(2)),
        status,
        notes: isLate ? "Đi muộn do kẹt xe" : overtimeHours > 0 ? "Tăng ca dự án" : "",
      })
    })
  }

  return records.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

interface TimeRecord {
  id: string
  date: string
  employeeId: string
  employeeName: string
  department: string
  checkInTime: string
  checkOutTime: string | null
  totalHours: number
  lateMinutes: number
  overtimeHours: number
  status: "On-time" | "Late" | "Incomplete" | "Overtime"
  notes: string
}

type SortField = "date" | "employeeName" | "totalHours" | "lateMinutes" | "overtimeHours"
type SortDirection = "asc" | "desc"

export default function TimeRecords() {
  const [records, setRecords] = useState<TimeRecord[]>(generateSampleData())
  const [selectedRecords, setSelectedRecords] = useState<string[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [recordsPerPage] = useState(20)
  const [searchTerm, setSearchTerm] = useState("")
  const [sortField, setSortField] = useState<SortField>("date")
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc")

  // Filters
  const [dateFrom, setDateFrom] = useState("")
  const [dateTo, setDateTo] = useState("")
  const [selectedEmployee, setSelectedEmployee] = useState("")
  const [selectedDepartment, setSelectedDepartment] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("")

  // Edit dialog
  const [editingRecord, setEditingRecord] = useState<TimeRecord | null>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  // Add record dialog
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newRecord, setNewRecord] = useState({
    date: "",
    employeeId: "",
    checkInTime: "",
    checkOutTime: "",
    notes: "",
  })

  // Filter and search records
  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const matchesSearch =
        searchTerm === "" ||
        record.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.notes.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesDateFrom = dateFrom === "" || record.date >= dateFrom
      const matchesDateTo = dateTo === "" || record.date <= dateTo
      const matchesEmployee = selectedEmployee === "" || record.employeeId === selectedEmployee
      const matchesDepartment = selectedDepartment === "" || record.department === selectedDepartment
      const matchesStatus = selectedStatus === "" || record.status === selectedStatus

      return matchesSearch && matchesDateFrom && matchesDateTo && matchesEmployee && matchesDepartment && matchesStatus
    })
  }, [records, searchTerm, dateFrom, dateTo, selectedEmployee, selectedDepartment, selectedStatus])

  // Sort records
  const sortedRecords = useMemo(() => {
    return [...filteredRecords].sort((a, b) => {
      let aValue: any = a[sortField]
      let bValue: any = b[sortField]

      if (sortField === "date") {
        aValue = new Date(aValue).getTime()
        bValue = new Date(bValue).getTime()
      }

      if (sortDirection === "asc") {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0
      }
    })
  }, [filteredRecords, sortField, sortDirection])

  // Pagination
  const totalPages = Math.ceil(sortedRecords.length / recordsPerPage)
  const paginatedRecords = sortedRecords.slice((currentPage - 1) * recordsPerPage, currentPage * recordsPerPage)

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const handleSelectRecord = (recordId: string) => {
    setSelectedRecords((prev) => (prev.includes(recordId) ? prev.filter((id) => id !== recordId) : [...prev, recordId]))
  }

  const handleSelectAll = () => {
    if (selectedRecords.length === paginatedRecords.length && paginatedRecords.length > 0) {
      setSelectedRecords([])
    } else {
      setSelectedRecords(paginatedRecords.map((record) => record.id))
    }
  }

  const handleDeleteRecord = (recordId: string) => {
    setRecords((prev) => prev.filter((record) => record.id !== recordId))
    toast({
      title: "Record Deleted",
      description: "Time record has been successfully deleted.",
    })
  }

  const handleBulkDelete = () => {
    setRecords((prev) => prev.filter((record) => !selectedRecords.includes(record.id)))
    setSelectedRecords([])
    toast({
      title: "Records Deleted",
      description: `${selectedRecords.length} records have been deleted.`,
    })
  }

  const handleEditRecord = (record: TimeRecord) => {
    setEditingRecord({ ...record })
    setIsEditDialogOpen(true)
  }

  const handleSaveEdit = () => {
    if (!editingRecord) return

    setRecords((prev) => prev.map((record) => (record.id === editingRecord.id ? editingRecord : record)))
    setIsEditDialogOpen(false)
    setEditingRecord(null)
    toast({
      title: "Record Updated",
      description: "Time record has been successfully updated.",
    })
  }

  const handleAddRecord = () => {
    if (!newRecord.date || !newRecord.employeeId || !newRecord.checkInTime) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    const employee = employees.find((e) => e.id === newRecord.employeeId)
    if (!employee) return

    const checkInTime = newRecord.checkInTime
    const checkOutTime = newRecord.checkOutTime || null
    let totalHours = 0
    let status: TimeRecord["status"] = "Incomplete"

    if (checkOutTime) {
      const [inHour, inMin] = checkInTime.split(":").map(Number)
      const [outHour, outMin] = checkOutTime.split(":").map(Number)
      const inMinutes = inHour * 60 + inMin
      const outMinutes = outHour * 60 + outMin
      totalHours = Math.max(0, (outMinutes - inMinutes) / 60)

      const isLate = inHour > 9 || (inHour === 9 && inMin > 0)
      const hasOvertime = totalHours > 8

      if (isLate) status = "Late"
      else if (hasOvertime) status = "Overtime"
      else status = "On-time"
    }

    const record: TimeRecord = {
      id: `${newRecord.employeeId}-${newRecord.date}`,
      date: newRecord.date,
      employeeId: newRecord.employeeId,
      employeeName: employee.name,
      department: employee.department,
      checkInTime,
      checkOutTime,
      totalHours: Number(totalHours.toFixed(2)),
      lateMinutes:
        status === "Late"
          ? Math.max(
              0,
              (Number.parseInt(checkInTime.split(":")[0]) - 9) * 60 + Number.parseInt(checkInTime.split(":")[1]),
            )
          : 0,
      overtimeHours: Math.max(0, totalHours - 8),
      status,
      notes: newRecord.notes,
    }

    setRecords((prev) => [record, ...prev])
    setIsAddDialogOpen(false)
    setNewRecord({ date: "", employeeId: "", checkInTime: "", checkOutTime: "", notes: "" })
    toast({
      title: "Record Added",
      description: "New time record has been successfully added.",
    })
  }

  const handleExport = () => {
    const csvContent = [
      [
        "Date",
        "Employee",
        "Department",
        "Check In",
        "Check Out",
        "Total Hours",
        "Late Minutes",
        "Overtime",
        "Status",
        "Notes",
      ],
      ...filteredRecords.map((record) => [
        record.date,
        record.employeeName,
        record.department,
        record.checkInTime,
        record.checkOutTime || "",
        record.totalHours.toString(),
        record.lateMinutes.toString(),
        record.overtimeHours.toString(),
        record.status,
        record.notes,
      ]),
    ]
      .map((row) => row.map((field) => `"${field}"`).join(","))
      .join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `time-records-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)

    toast({
      title: "Export Successful",
      description: "Time records have been exported to CSV.",
    })
  }

  const clearFilters = () => {
    setDateFrom("")
    setDateTo("")
    setSelectedEmployee("")
    setSelectedDepartment("")
    setSelectedStatus("")
    setSearchTerm("")
  }

  const setQuickFilter = (days: number) => {
    const today = new Date()
    const fromDate = new Date(today.getTime() - days * 24 * 60 * 60 * 1000)
    setDateFrom(fromDate.toISOString().split("T")[0])
    setDateTo(today.toISOString().split("T")[0])
  }

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) return <ArrowUpDown className="w-4 h-4" />
    return sortDirection === "asc" ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />
  }

  const getStatusBadge = (status: TimeRecord["status"]) => {
    const variants = {
      "On-time": "default",
      Late: "destructive",
      Incomplete: "secondary",
      Overtime: "outline",
    } as const

    return (
      <Badge variant={variants[status]} className="text-xs">
        {status}
      </Badge>
    )
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-sans font-bold text-foreground">Time Records</h1>
            <p className="text-muted-foreground font-serif mt-1">
              Comprehensive attendance records and time tracking data
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleExport} className="font-serif bg-transparent">
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary hover:bg-primary/90 font-serif">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Record
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="font-sans">Add Time Record</DialogTitle>
                  <DialogDescription className="font-serif">Add a new attendance record manually.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="font-serif">Date</Label>
                      <Input
                        type="date"
                        value={newRecord.date}
                        onChange={(e) => setNewRecord({ ...newRecord, date: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="font-serif">Employee</Label>
                      <Select
                        value={newRecord.employeeId}
                        onValueChange={(value) => setNewRecord({ ...newRecord, employeeId: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select employee" />
                        </SelectTrigger>
                        <SelectContent>
                          {employees.map((employee) => (
                            <SelectItem key={employee.id} value={employee.id}>
                              {employee.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="font-serif">Check In</Label>
                      <Input
                        type="time"
                        value={newRecord.checkInTime}
                        onChange={(e) => setNewRecord({ ...newRecord, checkInTime: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="font-serif">Check Out</Label>
                      <Input
                        type="time"
                        value={newRecord.checkOutTime}
                        onChange={(e) => setNewRecord({ ...newRecord, checkOutTime: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="font-serif">Notes</Label>
                    <Textarea
                      value={newRecord.notes}
                      onChange={(e) => setNewRecord({ ...newRecord, notes: e.target.value })}
                      placeholder="Optional notes..."
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddRecord}>Add Record</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="font-sans flex items-center">
              <Filter className="w-5 h-5 mr-2" />
              Filters & Search
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <div className="space-y-2">
                <Label className="font-serif">Search</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search records..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="font-serif">From Date</Label>
                <Input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label className="font-serif">To Date</Label>
                <Input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label className="font-serif">Employee</Label>
                <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                  <SelectTrigger>
                    <SelectValue placeholder="All employees" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All employees</SelectItem>
                    {employees.map((employee) => (
                      <SelectItem key={employee.id} value={employee.id}>
                        {employee.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="space-y-2">
                <Label className="font-serif">Department</Label>
                <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                  <SelectTrigger>
                    <SelectValue placeholder="All departments" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All departments</SelectItem>
                    {departments.map((dept) => (
                      <SelectItem key={dept} value={dept}>
                        {dept}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="font-serif">Status</Label>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger>
                    <SelectValue placeholder="All statuses" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All statuses</SelectItem>
                    <SelectItem value="On-time">On-time</SelectItem>
                    <SelectItem value="Late">Late</SelectItem>
                    <SelectItem value="Incomplete">Incomplete</SelectItem>
                    <SelectItem value="Overtime">Overtime</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={() => setQuickFilter(1)}>
                Today
              </Button>
              <Button variant="outline" size="sm" onClick={() => setQuickFilter(7)}>
                This Week
              </Button>
              <Button variant="outline" size="sm" onClick={() => setQuickFilter(30)}>
                This Month
              </Button>
              <Button variant="outline" size="sm" onClick={clearFilters}>
                Clear All
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Bulk Actions */}
        {selectedRecords.length > 0 && (
          <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
            <CardContent className="py-4">
              <div className="flex items-center justify-between">
                <span className="font-serif text-sm">
                  {selectedRecords.length} record{selectedRecords.length > 1 ? "s" : ""} selected
                </span>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => setSelectedRecords([])}>
                    Clear Selection
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="destructive" size="sm">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete Selected
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Records</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete {selectedRecords.length} selected record
                          {selectedRecords.length > 1 ? "s" : ""}? This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleBulkDelete}>Delete</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Records Table */}
        <Card>
          <CardHeader>
            <CardTitle className="font-sans flex items-center justify-between">
              <div className="flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                Time Records ({filteredRecords.length} total)
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-2">
                      <Checkbox
                        checked={selectedRecords.length === paginatedRecords.length && paginatedRecords.length > 0}
                        onCheckedChange={handleSelectAll}
                      />
                    </th>
                    <th className="text-left p-2">
                      <Button variant="ghost" size="sm" onClick={() => handleSort("date")} className="font-serif">
                        Date {getSortIcon("date")}
                      </Button>
                    </th>
                    <th className="text-left p-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSort("employeeName")}
                        className="font-serif"
                      >
                        Employee {getSortIcon("employeeName")}
                      </Button>
                    </th>
                    <th className="text-left p-2 font-serif">Department</th>
                    <th className="text-left p-2 font-serif">Check In</th>
                    <th className="text-left p-2 font-serif">Check Out</th>
                    <th className="text-left p-2">
                      <Button variant="ghost" size="sm" onClick={() => handleSort("totalHours")} className="font-serif">
                        Total Hours {getSortIcon("totalHours")}
                      </Button>
                    </th>
                    <th className="text-left p-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSort("lateMinutes")}
                        className="font-serif"
                      >
                        Late Min {getSortIcon("lateMinutes")}
                      </Button>
                    </th>
                    <th className="text-left p-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSort("overtimeHours")}
                        className="font-serif"
                      >
                        Overtime {getSortIcon("overtimeHours")}
                      </Button>
                    </th>
                    <th className="text-left p-2 font-serif">Status</th>
                    <th className="text-left p-2 font-serif">Notes</th>
                    <th className="text-left p-2 font-serif">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedRecords.map((record) => (
                    <tr key={record.id} className="border-b hover:bg-muted/50">
                      <td className="p-2">
                        <Checkbox
                          checked={selectedRecords.includes(record.id)}
                          onCheckedChange={() => handleSelectRecord(record.id)}
                        />
                      </td>
                      <td className="p-2 font-mono text-sm">{record.date}</td>
                      <td className="p-2 font-serif">{record.employeeName}</td>
                      <td className="p-2 font-serif text-sm">{record.department}</td>
                      <td className="p-2 font-mono text-sm">{record.checkInTime}</td>
                      <td className="p-2 font-mono text-sm">{record.checkOutTime || "-"}</td>
                      <td className="p-2 font-mono text-sm">{record.totalHours.toFixed(2)}h</td>
                      <td className="p-2 font-mono text-sm">
                        {record.lateMinutes > 0 ? `${record.lateMinutes}m` : "-"}
                      </td>
                      <td className="p-2 font-mono text-sm">
                        {record.overtimeHours > 0 ? `${record.overtimeHours.toFixed(2)}h` : "-"}
                      </td>
                      <td className="p-2">{getStatusBadge(record.status)}</td>
                      <td className="p-2 font-serif text-sm max-w-32 truncate" title={record.notes}>
                        {record.notes || "-"}
                      </td>
                      <td className="p-2">
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm" onClick={() => handleEditRecord(record)}>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Record</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to delete this time record for {record.employeeName} on{" "}
                                  {record.date}? This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleDeleteRecord(record.id)}>
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-4">
              <div className="text-sm text-muted-foreground font-serif">
                Showing {(currentPage - 1) * recordsPerPage + 1} to{" "}
                {Math.min(currentPage * recordsPerPage, filteredRecords.length)} of {filteredRecords.length} records
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </Button>
                <span className="text-sm font-serif">
                  Page {currentPage} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Edit Record Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="font-sans">Edit Time Record</DialogTitle>
              <DialogDescription className="font-serif">
                Modify the attendance record for {editingRecord?.employeeName}.
              </DialogDescription>
            </DialogHeader>
            {editingRecord && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="font-serif">Check In Time</Label>
                    <Input
                      type="time"
                      value={editingRecord.checkInTime}
                      onChange={(e) => setEditingRecord({ ...editingRecord, checkInTime: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="font-serif">Check Out Time</Label>
                    <Input
                      type="time"
                      value={editingRecord.checkOutTime || ""}
                      onChange={(e) => setEditingRecord({ ...editingRecord, checkOutTime: e.target.value || null })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="font-serif">Notes</Label>
                  <Textarea
                    value={editingRecord.notes}
                    onChange={(e) => setEditingRecord({ ...editingRecord, notes: e.target.value })}
                    placeholder="Optional notes..."
                  />
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveEdit}>Save Changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </MainLayout>
  )
}
