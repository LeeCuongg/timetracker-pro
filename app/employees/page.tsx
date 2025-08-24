"use client"

import { useState, useMemo } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  Users,
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  Edit,
  Trash2,
  Eye,
  Grid3X3,
  List,
  Building2,
  Mail,
  Phone,
  Calendar,
  Clock,
  TrendingUp,
  User,
} from "lucide-react"
import { toast } from "@/hooks/use-toast"
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"

// Sample Vietnamese employees with comprehensive data
const generateEmployees = () => {
  const firstNames = [
    "Nguyễn",
    "Trần",
    "Lê",
    "Phạm",
    "Hoàng",
    "Vũ",
    "Đỗ",
    "Ngô",
    "Bùi",
    "Lý",
    "Trương",
    "Phan",
    "Võ",
    "Đinh",
    "Hồ",
    "Lại",
    "Tô",
    "Chu",
    "Đặng",
    "Mai",
    "Dương",
    "Cao",
    "Tạ",
    "Đào",
    "Hà",
    "Lưu",
    "Huỳnh",
    "Kiều",
    "Thái",
    "Vương",
  ]

  const middleNames = ["Văn", "Thị", "Minh", "Hữu", "Quang", "Thanh", "Xuân", "Hồng", "Kim", "Bảo"]

  const lastNames = [
    "An",
    "Bình",
    "Cường",
    "Dung",
    "Em",
    "Phương",
    "Giang",
    "Hạnh",
    "Inh",
    "Kim",
    "Long",
    "Mai",
    "Nam",
    "Oanh",
    "Phúc",
    "Quỳnh",
    "Rồng",
    "Sương",
    "Tài",
    "Uyên",
    "Việt",
    "Xuân",
    "Yến",
    "Zung",
    "Anh",
    "Bảo",
    "Chi",
    "Đức",
    "Hoa",
    "Linh",
  ]

  const departments = [
    { name: "Phát triển phần mềm", manager: "Nguyễn Văn An" },
    { name: "Marketing", manager: "Trần Thị Bình" },
    { name: "Kế toán", manager: "Lê Minh Cường" },
    { name: "Nhân sự", manager: "Phạm Thị Dung" },
    { name: "Thiết kế", manager: "Hoàng Văn Em" },
    { name: "Bán hàng", manager: "Vũ Thị Phương" },
    { name: "Vận hành", manager: "Đỗ Văn Giang" },
  ]

  const positions = [
    "Nhân viên",
    "Chuyên viên",
    "Trưởng nhóm",
    "Phó phòng",
    "Trưởng phòng",
    "Giám đốc",
    "Thực tập sinh",
    "Chuyên gia",
    "Tư vấn",
  ]

  const employees = []

  for (let i = 1; i <= 30; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)]
    const middleName = middleNames[Math.floor(Math.random() * middleNames.length)]
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)]
    const department = departments[Math.floor(Math.random() * departments.length)]
    const position = positions[Math.floor(Math.random() * positions.length)]

    const startDate = new Date(
      2020 + Math.floor(Math.random() * 4),
      Math.floor(Math.random() * 12),
      Math.floor(Math.random() * 28),
    )
    const monthsWorked = Math.floor((new Date().getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 30))
    const totalHours = 160 + Math.floor(Math.random() * 40) // 160-200 hours per month
    const attendanceRate = 85 + Math.floor(Math.random() * 15) // 85-100%

    const statuses = ["Active", "Inactive", "On Leave"]
    const status = i <= 25 ? "Active" : statuses[Math.floor(Math.random() * statuses.length)]

    employees.push({
      id: `EMP${i.toString().padStart(3, "0")}`,
      name: `${firstName} ${middleName} ${lastName}`,
      email: `${lastName.toLowerCase()}.${middleName.toLowerCase()}@company.com`,
      phone: `0${Math.floor(Math.random() * 9) + 1}${Math.floor(Math.random() * 90000000) + 10000000}`,
      department: department.name,
      position,
      manager: department.manager,
      startDate: startDate.toISOString().split("T")[0],
      status,
      workSchedule: {
        startTime: "08:00",
        endTime: "17:00",
        workDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      },
      monthlyHours: totalHours,
      attendanceRate,
      avatar: `/placeholder.svg?height=40&width=40&query=Vietnamese employee ${firstName} ${lastName}`,
      permissions: ["basic_access", "time_tracking"],
      recentActivity: [
        { date: "2024-01-15", action: "Checked in", time: "08:30" },
        { date: "2024-01-14", action: "Checked out", time: "17:15" },
        { date: "2024-01-13", action: "Checked in late", time: "09:15" },
      ],
    })
  }

  return employees
}

interface Employee {
  id: string
  name: string
  email: string
  phone: string
  department: string
  position: string
  manager: string
  startDate: string
  status: "Active" | "Inactive" | "On Leave"
  workSchedule: {
    startTime: string
    endTime: string
    workDays: string[]
  }
  monthlyHours: number
  attendanceRate: number
  avatar: string
  permissions: string[]
  recentActivity: Array<{
    date: string
    action: string
    time: string
  }>
}

const departments = [
  { name: "Phát triển phần mềm", count: 8, manager: "Nguyễn Văn An" },
  { name: "Marketing", count: 5, manager: "Trần Thị Bình" },
  { name: "Kế toán", count: 4, manager: "Lê Minh Cường" },
  { name: "Nhân sự", count: 3, manager: "Phạm Thị Dung" },
  { name: "Thiết kế", count: 4, manager: "Hoàng Văn Em" },
  { name: "Bán hàng", count: 6, manager: "Vũ Thị Phương" },
  { name: "Vận hành", count: 3, manager: "Đỗ Văn Giang" },
]

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>(generateEmployees())
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDepartment, setSelectedDepartment] = useState("All departments")
  const [selectedStatus, setSelectedStatus] = useState("All statuses")
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)
  const [isProfileDialogOpen, setIsProfileDialogOpen] = useState(false)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null)

  // New employee form state
  const [newEmployee, setNewEmployee] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    position: "",
    manager: "",
    startDate: "",
    startTime: "08:00",
    endTime: "17:00",
    workDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    permissions: ["basic_access", "time_tracking"],
  })

  // Filter employees
  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const matchesSearch =
        searchTerm === "" ||
        employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.position.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesDepartment = selectedDepartment === "All departments" || employee.department === selectedDepartment
      const matchesStatus = selectedStatus === "All statuses" || employee.status === selectedStatus

      return matchesSearch && matchesDepartment && matchesStatus
    })
  }, [employees, searchTerm, selectedDepartment, selectedStatus])

  const handleViewProfile = (employee: Employee) => {
    setSelectedEmployee(employee)
    setIsProfileDialogOpen(true)
  }

  const handleEditEmployee = (employee: Employee) => {
    setEditingEmployee({ ...employee })
    setIsEditDialogOpen(true)
  }

  const handleDeleteEmployee = (employeeId: string) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== employeeId))
    toast({
      title: "Employee Deleted",
      description: "Employee has been successfully removed from the system.",
    })
  }

  const handleAddEmployee = () => {
    if (!newEmployee.name || !newEmployee.email || !newEmployee.department) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    const employee: Employee = {
      id: `EMP${(employees.length + 1).toString().padStart(3, "0")}`,
      name: newEmployee.name,
      email: newEmployee.email,
      phone: newEmployee.phone,
      department: newEmployee.department,
      position: newEmployee.position,
      manager: newEmployee.manager,
      startDate: newEmployee.startDate,
      status: "Active",
      workSchedule: {
        startTime: newEmployee.startTime,
        endTime: newEmployee.endTime,
        workDays: newEmployee.workDays,
      },
      monthlyHours: 160,
      attendanceRate: 100,
      avatar: `/placeholder.svg?height=40&width=40&query=Vietnamese employee ${newEmployee.name}`,
      permissions: newEmployee.permissions,
      recentActivity: [],
    }

    setEmployees((prev) => [...prev, employee])
    setIsAddDialogOpen(false)
    setNewEmployee({
      name: "",
      email: "",
      phone: "",
      department: "",
      position: "",
      manager: "",
      startDate: "",
      startTime: "08:00",
      endTime: "17:00",
      workDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      permissions: ["basic_access", "time_tracking"],
    })

    toast({
      title: "Employee Added",
      description: "New employee has been successfully added to the system.",
    })
  }

  const handleSaveEdit = () => {
    if (!editingEmployee) return

    setEmployees((prev) => prev.map((emp) => (emp.id === editingEmployee.id ? editingEmployee : emp)))
    setIsEditDialogOpen(false)
    setEditingEmployee(null)

    toast({
      title: "Employee Updated",
      description: "Employee information has been successfully updated.",
    })
  }

  const handleExportEmployees = () => {
    const csvContent = [
      ["ID", "Name", "Email", "Phone", "Department", "Position", "Manager", "Start Date", "Status"],
      ...filteredEmployees.map((emp) => [
        emp.id,
        emp.name,
        emp.email,
        emp.phone,
        emp.department,
        emp.position,
        emp.manager,
        emp.startDate,
        emp.status,
      ]),
    ]
      .map((row) => row.map((field) => `"${field}"`).join(","))
      .join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `employees-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)

    toast({
      title: "Export Successful",
      description: "Employee list has been exported to CSV.",
    })
  }

  const getStatusBadge = (status: Employee["status"]) => {
    const variants = {
      Active: "default",
      Inactive: "secondary",
      "On Leave": "outline",
    } as const

    const colors = {
      Active: "text-green-700 bg-green-50 border-green-200",
      Inactive: "text-gray-700 bg-gray-50 border-gray-200",
      "On Leave": "text-orange-700 bg-orange-50 border-orange-200",
    }

    return (
      <Badge variant={variants[status]} className={`${colors[status]} text-xs`}>
        {status}
      </Badge>
    )
  }

  // Generate sample attendance data for profile view
  const generateAttendanceData = () => {
    const data = []
    for (let i = 6; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      data.push({
        date: date.toLocaleDateString("vi-VN", { weekday: "short" }),
        hours: 7 + Math.random() * 2,
      })
    }
    return data
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-sans font-bold text-foreground">Employee Management</h1>
            <p className="text-muted-foreground font-serif mt-1">Quản lý thông tin nhân viên và cấu trúc tổ chức</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleExportEmployees} className="font-serif bg-transparent">
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
            <Button variant="outline" className="font-serif bg-transparent">
              <Upload className="w-4 h-4 mr-2" />
              Import CSV
            </Button>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary hover:bg-primary/90 font-serif">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Employee
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="font-sans">Add New Employee</DialogTitle>
                  <DialogDescription className="font-serif">
                    Create a new employee profile with complete information.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="font-serif">Full Name *</Label>
                      <Input
                        value={newEmployee.name}
                        onChange={(e) => setNewEmployee({ ...newEmployee, name: e.target.value })}
                        placeholder="Nguyễn Văn An"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="font-serif">Employee ID</Label>
                      <Input
                        value={`EMP${(employees.length + 1).toString().padStart(3, "0")}`}
                        disabled
                        className="bg-muted"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="font-serif">Email *</Label>
                      <Input
                        type="email"
                        value={newEmployee.email}
                        onChange={(e) => setNewEmployee({ ...newEmployee, email: e.target.value })}
                        placeholder="nguyen.van.an@company.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="font-serif">Phone</Label>
                      <Input
                        value={newEmployee.phone}
                        onChange={(e) => setNewEmployee({ ...newEmployee, phone: e.target.value })}
                        placeholder="0901234567"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="font-serif">Department *</Label>
                      <Select
                        value={newEmployee.department}
                        onValueChange={(value) => setNewEmployee({ ...newEmployee, department: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select department" />
                        </SelectTrigger>
                        <SelectContent>
                          {departments.map((dept) => (
                            <SelectItem key={dept.name} value={dept.name}>
                              {dept.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="font-serif">Position</Label>
                      <Input
                        value={newEmployee.position}
                        onChange={(e) => setNewEmployee({ ...newEmployee, position: e.target.value })}
                        placeholder="Nhân viên"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="font-serif">Manager</Label>
                      <Input
                        value={newEmployee.manager}
                        onChange={(e) => setNewEmployee({ ...newEmployee, manager: e.target.value })}
                        placeholder="Nguyễn Văn Manager"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="font-serif">Start Date</Label>
                      <Input
                        type="date"
                        value={newEmployee.startDate}
                        onChange={(e) => setNewEmployee({ ...newEmployee, startDate: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-sans font-semibold">Work Schedule</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="font-serif">Start Time</Label>
                        <Input
                          type="time"
                          value={newEmployee.startTime}
                          onChange={(e) => setNewEmployee({ ...newEmployee, startTime: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="font-serif">End Time</Label>
                        <Input
                          type="time"
                          value={newEmployee.endTime}
                          onChange={(e) => setNewEmployee({ ...newEmployee, endTime: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddEmployee}>Add Employee</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-serif text-muted-foreground">Total Employees</p>
                  <p className="text-2xl font-sans font-bold">{employees.length}</p>
                </div>
                <Users className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-serif text-muted-foreground">Active</p>
                  <p className="text-2xl font-sans font-bold text-green-600">
                    {employees.filter((e) => e.status === "Active").length}
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-serif text-muted-foreground">Departments</p>
                  <p className="text-2xl font-sans font-bold">{departments.length}</p>
                </div>
                <Building2 className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-serif text-muted-foreground">Avg Attendance</p>
                  <p className="text-2xl font-sans font-bold">
                    {Math.round(employees.reduce((acc, emp) => acc + emp.attendanceRate, 0) / employees.length)}%
                  </p>
                </div>
                <Clock className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="employees" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="employees" className="font-serif">
              Employees
            </TabsTrigger>
            <TabsTrigger value="departments" className="font-serif">
              Departments
            </TabsTrigger>
          </TabsList>

          <TabsContent value="employees" className="space-y-6">
            {/* Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="font-sans flex items-center">
                  <Filter className="w-5 h-5 mr-2" />
                  Filters & Search
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                  <div className="space-y-2">
                    <Label className="font-serif">Search</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search employees..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-9"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="font-serif">Department</Label>
                    <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                      <SelectTrigger>
                        <SelectValue placeholder="All departments" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All departments">All departments</SelectItem>
                        {departments.map((dept) => (
                          <SelectItem key={dept.name} value={dept.name}>
                            {dept.name}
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
                        <SelectItem value="All statuses">All statuses</SelectItem>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                        <SelectItem value="On Leave">On Leave</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="font-serif">View Mode</Label>
                    <div className="flex gap-2">
                      <Button
                        variant={viewMode === "cards" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setViewMode("cards")}
                      >
                        <Grid3X3 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant={viewMode === "table" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setViewMode("table")}
                      >
                        <List className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Employee List */}
            <Card>
              <CardHeader>
                <CardTitle className="font-sans">Employees ({filteredEmployees.length})</CardTitle>
              </CardHeader>
              <CardContent>
                {viewMode === "cards" ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredEmployees.map((employee) => (
                      <Card key={employee.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center space-x-3">
                              <Avatar>
                                <AvatarImage src={employee.avatar || "/placeholder.svg"} />
                                <AvatarFallback className="bg-primary/10 text-primary">
                                  {employee.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")
                                    .slice(0, 2)}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <h3 className="font-serif font-semibold">{employee.name}</h3>
                                <p className="text-sm text-muted-foreground font-serif">{employee.position}</p>
                              </div>
                            </div>
                            {getStatusBadge(employee.status)}
                          </div>

                          <div className="space-y-2 mb-4">
                            <div className="flex items-center text-sm">
                              <Building2 className="w-4 h-4 mr-2 text-muted-foreground" />
                              <span className="font-serif">{employee.department}</span>
                            </div>
                            <div className="flex items-center text-sm">
                              <Mail className="w-4 h-4 mr-2 text-muted-foreground" />
                              <span className="font-serif">{employee.email}</span>
                            </div>
                            <div className="flex items-center text-sm">
                              <Phone className="w-4 h-4 mr-2 text-muted-foreground" />
                              <span className="font-serif">{employee.phone}</span>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4 mb-4">
                            <div className="text-center p-2 bg-muted rounded">
                              <p className="text-lg font-sans font-bold">{employee.monthlyHours}h</p>
                              <p className="text-xs text-muted-foreground font-serif">This Month</p>
                            </div>
                            <div className="text-center p-2 bg-muted rounded">
                              <p className="text-lg font-sans font-bold">{employee.attendanceRate}%</p>
                              <p className="text-xs text-muted-foreground font-serif">Attendance</p>
                            </div>
                          </div>

                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleViewProfile(employee)}
                              className="flex-1"
                            >
                              <Eye className="w-4 h-4 mr-1" />
                              View
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => handleEditEmployee(employee)}>
                              <Edit className="w-4 h-4" />
                            </Button>
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button variant="outline" size="sm">
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Delete Employee</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    Are you sure you want to delete {employee.name}? This action cannot be undone.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => handleDeleteEmployee(employee.id)}>
                                    Delete
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left p-3 font-serif">Employee</th>
                          <th className="text-left p-3 font-serif">Department</th>
                          <th className="text-left p-3 font-serif">Position</th>
                          <th className="text-left p-3 font-serif">Status</th>
                          <th className="text-left p-3 font-serif">Hours</th>
                          <th className="text-left p-3 font-serif">Attendance</th>
                          <th className="text-left p-3 font-serif">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredEmployees.map((employee) => (
                          <tr key={employee.id} className="border-b hover:bg-muted/50">
                            <td className="p-3">
                              <div className="flex items-center space-x-3">
                                <Avatar className="w-8 h-8">
                                  <AvatarImage src={employee.avatar || "/placeholder.svg"} />
                                  <AvatarFallback className="bg-primary/10 text-primary text-xs">
                                    {employee.name
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")
                                      .slice(0, 2)}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="font-serif font-medium">{employee.name}</p>
                                  <p className="text-sm text-muted-foreground font-serif">{employee.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="p-3 font-serif">{employee.department}</td>
                            <td className="p-3 font-serif">{employee.position}</td>
                            <td className="p-3">{getStatusBadge(employee.status)}</td>
                            <td className="p-3 font-mono">{employee.monthlyHours}h</td>
                            <td className="p-3 font-mono">{employee.attendanceRate}%</td>
                            <td className="p-3">
                              <div className="flex gap-1">
                                <Button variant="ghost" size="sm" onClick={() => handleViewProfile(employee)}>
                                  <Eye className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="sm" onClick={() => handleEditEmployee(employee)}>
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
                                      <AlertDialogTitle>Delete Employee</AlertDialogTitle>
                                      <AlertDialogDescription>
                                        Are you sure you want to delete {employee.name}? This action cannot be undone.
                                      </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                                      <AlertDialogAction onClick={() => handleDeleteEmployee(employee.id)}>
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
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="departments" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-sans">Department Management</CardTitle>
                <CardDescription className="font-serif">
                  Manage departments and organizational structure
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {departments.map((dept) => (
                    <Card key={dept.name} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <Building2 className="w-8 h-8 text-primary" />
                          <Badge variant="outline">{dept.count} employees</Badge>
                        </div>
                        <h3 className="font-serif font-semibold mb-2">{dept.name}</h3>
                        <p className="text-sm text-muted-foreground font-serif mb-4">Manager: {dept.manager}</p>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                            <Edit className="w-4 h-4 mr-1" />
                            Edit
                          </Button>
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Employee Profile Dialog */}
        <Dialog open={isProfileDialogOpen} onOpenChange={setIsProfileDialogOpen}>
          <DialogContent className="sm:max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="font-sans">Employee Profile</DialogTitle>
              <DialogDescription className="font-serif">Detailed information and attendance patterns</DialogDescription>
            </DialogHeader>
            {selectedEmployee && (
              <div className="space-y-6">
                <div className="flex items-start space-x-6">
                  <Avatar className="w-20 h-20">
                    <AvatarImage src={selectedEmployee.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="bg-primary/10 text-primary text-lg">
                      {selectedEmployee.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h2 className="text-2xl font-sans font-bold">{selectedEmployee.name}</h2>
                    <p className="text-lg text-muted-foreground font-serif">{selectedEmployee.position}</p>
                    <div className="flex items-center gap-4 mt-2">
                      {getStatusBadge(selectedEmployee.status)}
                      <span className="text-sm text-muted-foreground font-serif">ID: {selectedEmployee.id}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="font-sans text-lg">Personal Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center">
                        <Mail className="w-4 h-4 mr-3 text-muted-foreground" />
                        <span className="font-serif">{selectedEmployee.email}</span>
                      </div>
                      <div className="flex items-center">
                        <Phone className="w-4 h-4 mr-3 text-muted-foreground" />
                        <span className="font-serif">{selectedEmployee.phone}</span>
                      </div>
                      <div className="flex items-center">
                        <Building2 className="w-4 h-4 mr-3 text-muted-foreground" />
                        <span className="font-serif">{selectedEmployee.department}</span>
                      </div>
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-3 text-muted-foreground" />
                        <span className="font-serif">Manager: {selectedEmployee.manager}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-3 text-muted-foreground" />
                        <span className="font-serif">Started: {selectedEmployee.startDate}</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="font-sans text-lg">Work Schedule</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-3 text-muted-foreground" />
                        <span className="font-serif">
                          {selectedEmployee.workSchedule.startTime} - {selectedEmployee.workSchedule.endTime}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground font-serif mb-2">Work Days:</p>
                        <div className="flex flex-wrap gap-1">
                          {selectedEmployee.workSchedule.workDays.map((day) => (
                            <Badge key={day} variant="outline" className="text-xs">
                              {day.slice(0, 3)}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-2xl font-sans font-bold text-primary">{selectedEmployee.monthlyHours}h</p>
                      <p className="text-sm text-muted-foreground font-serif">Monthly Hours</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-2xl font-sans font-bold text-green-600">{selectedEmployee.attendanceRate}%</p>
                      <p className="text-sm text-muted-foreground font-serif">Attendance Rate</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-2xl font-sans font-bold text-orange-600">{Math.floor(Math.random() * 10)}</p>
                      <p className="text-sm text-muted-foreground font-serif">Late Days</p>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="font-sans text-lg">Weekly Attendance Pattern</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={200}>
                      <BarChart data={generateAttendanceData()}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="hours" fill="#3b82f6" name="Hours Worked" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="font-sans text-lg">Recent Activity</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {selectedEmployee.recentActivity.map((activity, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <div>
                            <p className="font-serif font-medium">{activity.action}</p>
                            <p className="text-sm text-muted-foreground font-serif">{activity.date}</p>
                          </div>
                          <span className="font-mono text-sm">{activity.time}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Edit Employee Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="font-sans">Edit Employee</DialogTitle>
              <DialogDescription className="font-serif">Update employee information and settings.</DialogDescription>
            </DialogHeader>
            {editingEmployee && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="font-serif">Full Name</Label>
                    <Input
                      value={editingEmployee.name}
                      onChange={(e) => setEditingEmployee({ ...editingEmployee, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="font-serif">Employee ID</Label>
                    <Input value={editingEmployee.id} disabled className="bg-muted" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="font-serif">Email</Label>
                    <Input
                      type="email"
                      value={editingEmployee.email}
                      onChange={(e) => setEditingEmployee({ ...editingEmployee, email: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="font-serif">Phone</Label>
                    <Input
                      value={editingEmployee.phone}
                      onChange={(e) => setEditingEmployee({ ...editingEmployee, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="font-serif">Department</Label>
                    <Select
                      value={editingEmployee.department}
                      onValueChange={(value) => setEditingEmployee({ ...editingEmployee, department: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {departments.map((dept) => (
                          <SelectItem key={dept.name} value={dept.name}>
                            {dept.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="font-serif">Position</Label>
                    <Input
                      value={editingEmployee.position}
                      onChange={(e) => setEditingEmployee({ ...editingEmployee, position: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="font-serif">Status</Label>
                    <Select
                      value={editingEmployee.status}
                      onValueChange={(value: Employee["status"]) =>
                        setEditingEmployee({ ...editingEmployee, status: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                        <SelectItem value="On Leave">On Leave</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="font-serif">Manager</Label>
                    <Input
                      value={editingEmployee.manager}
                      onChange={(e) => setEditingEmployee({ ...editingEmployee, manager: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-sans font-semibold">Work Schedule</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="font-serif">Start Time</Label>
                      <Input
                        type="time"
                        value={editingEmployee.workSchedule.startTime}
                        onChange={(e) =>
                          setEditingEmployee({
                            ...editingEmployee,
                            workSchedule: { ...editingEmployee.workSchedule, startTime: e.target.value },
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="font-serif">End Time</Label>
                      <Input
                        type="time"
                        value={editingEmployee.workSchedule.endTime}
                        onChange={(e) =>
                          setEditingEmployee({
                            ...editingEmployee,
                            workSchedule: { ...editingEmployee.workSchedule, endTime: e.target.value },
                          })
                        }
                      />
                    </div>
                  </div>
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
