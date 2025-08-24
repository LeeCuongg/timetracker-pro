import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Clock,
  Users,
  Calendar,
  TrendingUp,
  User,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Download,
  FileText,
  BarChart3,
} from "lucide-react"
import Link from "next/link"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts"

const vietnameseEmployees = [
  { name: "Nguyễn Văn An", department: "Phát triển phần mềm", time: "8:30 AM", status: "Checked In", isLate: false },
  { name: "Trần Thị Bình", department: "Kế toán", time: "9:15 AM", status: "Checked In", isLate: true },
  { name: "Lê Minh Cường", department: "Marketing", time: "8:45 AM", status: "Checked In", isLate: false },
  { name: "Phạm Thị Dung", department: "Nhân sự", time: "8:25 AM", status: "Checked In", isLate: false },
  { name: "Hoàng Văn Em", department: "Phát triển phần mềm", time: "9:20 AM", status: "Checked In", isLate: true },
  { name: "Vũ Thị Phương", department: "Thiết kế", time: "8:40 AM", status: "Checked In", isLate: false },
]

const weeklyAttendanceData = [
  { day: "T2", present: 45, late: 3, absent: 2 },
  { day: "T3", present: 47, late: 2, absent: 1 },
  { day: "T4", present: 46, late: 4, absent: 0 },
  { day: "T5", present: 48, late: 1, absent: 1 },
  { day: "T6", present: 44, late: 5, absent: 1 },
  { day: "T7", present: 42, late: 2, absent: 6 },
  { day: "CN", present: 15, late: 0, absent: 35 },
]

const departmentData = [
  { name: "Phát triển phần mềm", value: 15, color: "#3b82f6" },
  { name: "Marketing", value: 8, color: "#10b981" },
  { name: "Kế toán", value: 6, color: "#f59e0b" },
  { name: "Nhân sự", value: 5, color: "#ef4444" },
  { name: "Thiết kế", value: 7, color: "#8b5cf6" },
  { name: "Bán hàng", value: 9, color: "#06b6d4" },
]

const checkInTimesData = [
  { time: "8:00-8:30", count: 25 },
  { time: "8:30-9:00", count: 18 },
  { time: "9:00-9:30", count: 5 },
  { time: "9:30-10:00", count: 2 },
]

export default function Dashboard() {
  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-sans font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground font-serif mt-1">
              Chào mừng đến với TimeTracker Pro - Giải pháp chấm công toàn diện
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="font-serif bg-transparent">
              <Download className="w-4 h-4 mr-2" />
              Xuất dữ liệu
            </Button>
            <Link href="/checkin">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-serif">
                Chấm công nhanh
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-serif font-medium text-card-foreground">
                Tổng nhân viên hôm nay
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-sans font-bold text-card-foreground">47</div>
              <p className="text-xs text-muted-foreground font-serif">Đang làm việc</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-serif font-medium text-card-foreground">Tỷ lệ đúng giờ</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-sans font-bold text-card-foreground">89.4%</div>
              <p className="text-xs text-muted-foreground font-serif">+2.1% so với tuần trước</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-serif font-medium text-card-foreground">Đi muộn hôm nay</CardTitle>
              <AlertTriangle className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-sans font-bold text-card-foreground">5</div>
              <p className="text-xs text-muted-foreground font-serif">Giảm 2 so với hôm qua</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-serif font-medium text-card-foreground">Giờ làm TB/ngày</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-sans font-bold text-card-foreground">8.2h</div>
              <p className="text-xs text-muted-foreground font-serif">Trong tuần này</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-serif font-medium text-card-foreground">Tăng ca tuần</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-sans font-bold text-card-foreground">24.5h</div>
              <p className="text-xs text-muted-foreground font-serif">6 nhân viên</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="font-sans text-card-foreground">Xu hướng chấm công tuần</CardTitle>
              <CardDescription className="font-serif">Thống kê có mặt, muộn và vắng mặt</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={weeklyAttendanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="present" stroke="#3b82f6" strokeWidth={2} name="Có mặt" />
                  <Line type="monotone" dataKey="late" stroke="#f59e0b" strokeWidth={2} name="Muộn" />
                  <Line type="monotone" dataKey="absent" stroke="#ef4444" strokeWidth={2} name="Vắng" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="font-sans text-card-foreground">Phân bố giờ check-in</CardTitle>
              <CardDescription className="font-serif">Số lượng nhân viên theo khung giờ</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={checkInTimesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#3b82f6" name="Số người" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="font-sans text-card-foreground">Chấm công theo phòng ban</CardTitle>
              <CardDescription className="font-serif">Phân bố nhân viên có mặt</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={departmentData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, value }) => `${value}`}
                  >
                    {departmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                {departmentData.map((dept, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: dept.color }}></div>
                      <span className="font-serif">{dept.name}</span>
                    </div>
                    <span className="font-sans font-medium">{dept.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border lg:col-span-2">
            <CardHeader>
              <CardTitle className="font-sans text-card-foreground">Hoạt động gần đây</CardTitle>
              <CardDescription className="font-serif">Check-in/out và cảnh báo mới nhất</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {vietnameseEmployees.map((employee, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-3 border-b border-border/50 last:border-0"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-serif font-medium text-card-foreground">{employee.name}</p>
                      <p className="text-sm text-muted-foreground font-serif">{employee.department}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {employee.isLate && (
                      <Badge variant="destructive" className="text-xs">
                        Muộn
                      </Badge>
                    )}
                    <div className="text-right">
                      <p className="text-sm font-sans font-medium text-card-foreground">{employee.time}</p>
                      <p className="text-xs text-muted-foreground font-serif">{employee.status}</p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="font-sans text-card-foreground">Thao tác nhanh</CardTitle>
              <CardDescription className="font-serif">Các tác vụ thường dùng</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="justify-start font-serif bg-transparent">
                <Clock className="w-4 h-4 mr-2" />
                Chấm công hàng loạt
              </Button>
              <Button variant="outline" className="justify-start font-serif bg-transparent">
                <FileText className="w-4 h-4 mr-2" />
                Báo cáo tuần
              </Button>
              <Button variant="outline" className="justify-start font-serif bg-transparent">
                <Users className="w-4 h-4 mr-2" />
                Quản lý ca làm
              </Button>
              <Button variant="outline" className="justify-start font-serif bg-transparent">
                <BarChart3 className="w-4 h-4 mr-2" />
                Phân tích chi tiết
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="font-sans text-card-foreground">Cảnh báo & Thông báo</CardTitle>
              <CardDescription className="font-serif">Các vấn đề cần xử lý</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-4 h-4 text-orange-500" />
                  <span className="text-sm font-serif">3 nhân viên chưa check-out</span>
                </div>
                <Button size="sm" variant="outline">
                  Xem
                </Button>
              </div>
              <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-950/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <XCircle className="w-4 h-4 text-red-500" />
                  <span className="text-sm font-serif">2 ca làm bất thường</span>
                </div>
                <Button size="sm" variant="outline">
                  Kiểm tra
                </Button>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-blue-500" />
                  <span className="text-sm font-serif">7 đơn xin nghỉ chờ duyệt</span>
                </div>
                <Button size="sm" variant="outline">
                  Duyệt
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  )
}
