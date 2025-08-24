"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { Clock, Eye, EyeOff, Shield, CheckCircle, User, Building } from "lucide-react"

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [showGoogleModal, setShowGoogleModal] = useState(false)
  const [showOnboarding, setShowOnboarding] = useState(false)
  const [passwordStrength, setPasswordStrength] = useState(0)
  const [newUser, setNewUser] = useState<any>(null)
  const { toast } = useToast()

  const calculatePasswordStrength = (pwd: string) => {
    let strength = 0
    if (pwd.length >= 8) strength += 25
    if (/[A-Z]/.test(pwd)) strength += 25
    if (/[0-9]/.test(pwd)) strength += 25
    if (/[^A-Za-z0-9]/.test(pwd)) strength += 25
    return strength
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const pwd = e.target.value
    setPassword(pwd)
    setPasswordStrength(calculatePasswordStrength(pwd))
  }

  const getPasswordStrengthColor = () => {
    if (passwordStrength < 25) return "bg-red-500"
    if (passwordStrength < 50) return "bg-orange-500"
    if (passwordStrength < 75) return "bg-yellow-500"
    return "bg-green-500"
  }

  const getPasswordStrengthText = () => {
    if (passwordStrength < 25) return "Weak"
    if (passwordStrength < 50) return "Fair"
    if (passwordStrength < 75) return "Good"
    return "Strong"
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate validation
    if (!email || !password) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      setIsLoading(false)
      return
    }

    // Simulate login process
    setTimeout(() => {
      toast({
        title: "Login Successful",
        description: "Welcome back to TimeTracker Pro!",
      })
      setIsLoading(false)
      // Redirect to dashboard
      window.location.href = "/"
    }, 2000)
  }

  const handleGoogleLogin = () => {
    setShowGoogleModal(true)
  }

  const simulateGoogleAuth = async (userProfile: any) => {
    setIsLoading(true)
    setShowGoogleModal(false)

    // Simulate Google authentication
    setTimeout(() => {
      setNewUser(userProfile)
      setShowOnboarding(true)
      setIsLoading(false)
      toast({
        title: "Google Authentication Successful",
        description: `Welcome ${userProfile.name}! Please complete your profile.`,
      })
    }, 1500)
  }

  const completeOnboarding = (employeeId: string, department: string) => {
    toast({
      title: "Profile Setup Complete",
      description: "Your account has been successfully configured!",
    })
    setShowOnboarding(false)
    // Redirect to dashboard
    setTimeout(() => {
      window.location.href = "/"
    }, 1000)
  }

  // Sample Google user profiles
  const googleUsers = [
    {
      id: "1",
      name: "Nguyễn Văn An",
      email: "nguyen.van.an@gmail.com",
      avatar: "/vietnamese-man-professional.png",
      isNewUser: false,
    },
    {
      id: "2",
      name: "Trần Thị Bình",
      email: "tran.thi.binh@gmail.com",
      avatar: "/vietnamese-woman-professional.png",
      isNewUser: true,
    },
    {
      id: "3",
      name: "Lê Minh Cường",
      email: "le.minh.cuong@gmail.com",
      avatar: "/vietnamese-man-business.png",
      isNewUser: false,
    },
  ]

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Logo and Branding */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
              <Clock className="w-7 h-7 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-sans font-bold text-foreground">TimeTracker Pro</h1>
            </div>
          </div>
          <p className="text-muted-foreground font-serif">Professional Employee Timekeeping Management</p>
        </div>

        {/* Login Form */}
        <Card className="bg-card border-border">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-sans text-center text-card-foreground">Sign In</CardTitle>
            <CardDescription className="text-center font-serif">
              Enter your credentials to access your account
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              type="button"
              variant="outline"
              className="w-full border-2 hover:bg-gray-50 font-serif bg-transparent"
              onClick={handleGoogleLogin}
              disabled={isLoading}
            >
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continue with Google
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground font-serif">Or continue with email</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="font-serif text-card-foreground">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-input border-border font-serif"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="font-serif text-card-foreground">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={handlePasswordChange}
                    className="bg-input border-border font-serif pr-10"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    )}
                  </Button>
                </div>

                {password && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground font-serif">Password strength:</span>
                      <span
                        className={`font-serif ${passwordStrength >= 75 ? "text-green-600" : passwordStrength >= 50 ? "text-yellow-600" : "text-red-600"}`}
                      >
                        {getPasswordStrengthText()}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1">
                      <div
                        className={`h-1 rounded-full transition-all duration-300 ${getPasswordStrengthColor()}`}
                        style={{ width: `${passwordStrength}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <input
                    id="remember"
                    type="checkbox"
                    className="rounded border-border"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <Label htmlFor="remember" className="text-sm font-serif text-muted-foreground">
                    Remember me
                  </Label>
                </div>
                <Button variant="link" className="px-0 font-serif text-primary">
                  Forgot password?
                </Button>
              </div>

              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-serif"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Signing in...</span>
                  </div>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>

            <div className="pt-4 border-t border-border">
              <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Shield className="w-3 h-3" />
                  <span className="font-serif">2FA Ready</span>
                </div>
                <div className="flex items-center space-x-1">
                  <CheckCircle className="w-3 h-3" />
                  <span className="font-serif">SSL Secured</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground font-serif">
            <Button variant="link" className="px-0 text-xs">
              Privacy Policy
            </Button>
            <span>•</span>
            <Button variant="link" className="px-0 text-xs">
              Terms of Service
            </Button>
          </div>
          <p className="text-xs text-muted-foreground font-serif">Powered by Cuong</p>
        </div>
      </div>

      <Dialog open={showGoogleModal} onOpenChange={setShowGoogleModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2 font-sans">
              <svg className="w-6 h-6" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span>Sign in with Google</span>
            </DialogTitle>
            <DialogDescription className="font-serif">
              Choose your Google account to continue to TimeTracker Pro
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            {googleUsers.map((user) => (
              <Button
                key={user.id}
                variant="outline"
                className="w-full justify-start p-4 h-auto bg-transparent"
                onClick={() => simulateGoogleAuth(user)}
              >
                <img src={user.avatar || "/placeholder.svg"} alt={user.name} className="w-8 h-8 rounded-full mr-3" />
                <div className="text-left">
                  <div className="font-serif font-medium">{user.name}</div>
                  <div className="text-sm text-muted-foreground font-serif">{user.email}</div>
                </div>
                {user.isNewUser && (
                  <Badge variant="secondary" className="ml-auto font-serif">
                    New
                  </Badge>
                )}
              </Button>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showOnboarding} onOpenChange={setShowOnboarding}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-sans">Welcome to TimeTracker Pro!</DialogTitle>
            <DialogDescription className="font-serif">Complete your profile setup to get started</DialogDescription>
          </DialogHeader>
          {newUser && (
            <div className="space-y-6">
              <div className="flex items-center space-x-4 p-4 bg-muted rounded-lg">
                <img src={newUser.avatar || "/placeholder.svg"} alt={newUser.name} className="w-12 h-12 rounded-full" />
                <div>
                  <h3 className="font-serif font-medium">{newUser.name}</h3>
                  <p className="text-sm text-muted-foreground font-serif">{newUser.email}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="employeeId" className="font-serif">
                    Employee ID
                  </Label>
                  <Input id="employeeId" placeholder="Enter your employee ID" className="font-serif" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="department" className="font-serif">
                    Department
                  </Label>
                  <select className="w-full p-2 border border-border rounded-md bg-background font-serif">
                    <option value="">Select Department</option>
                    <option value="engineering">Engineering</option>
                    <option value="marketing">Marketing</option>
                    <option value="sales">Sales</option>
                    <option value="hr">Human Resources</option>
                    <option value="finance">Finance</option>
                    <option value="operations">Operations</option>
                    <option value="design">Design</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label className="font-serif">Role</Label>
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" className="font-serif bg-transparent">
                      <User className="w-4 h-4 mr-2" />
                      Employee
                    </Button>
                    <Button variant="outline" className="font-serif bg-transparent">
                      <Building className="w-4 h-4 mr-2" />
                      Manager
                    </Button>
                  </div>
                </div>
              </div>

              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  className="flex-1 font-serif bg-transparent"
                  onClick={() => setShowOnboarding(false)}
                >
                  Skip for now
                </Button>
                <Button className="flex-1 font-serif" onClick={() => completeOnboarding("EMP001", "engineering")}>
                  Complete Setup
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
