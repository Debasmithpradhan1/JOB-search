"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Briefcase, User, Building2 } from "lucide-react"

export default function RegisterPage() {
  const [accountType, setAccountType] = useState("seeker")

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
            <Briefcase className="h-6 w-6 text-primary-foreground" />
          </div>
          <CardTitle className="text-2xl">Create an account</CardTitle>
          <CardDescription>Join JobMatch AI to find your dream job</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Tabs value={accountType} onValueChange={setAccountType}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="seeker" className="gap-2">
                <User className="h-4 w-4" />
                Job Seeker
              </TabsTrigger>
              <TabsTrigger value="recruiter" className="gap-2">
                <Building2 className="h-4 w-4" />
                Recruiter
              </TabsTrigger>
            </TabsList>

            <TabsContent value="seeker" className="space-y-4 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" placeholder="Create a password" />
              </div>
              <Link href="/dashboard">
                <Button className="w-full">Create Account</Button>
              </Link>
            </TabsContent>

            <TabsContent value="recruiter" className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="companyName">Company Name</Label>
                <Input id="companyName" placeholder="TechCorp Inc." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="recruiterName">Your Name</Label>
                <Input id="recruiterName" placeholder="Jane Smith" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="recruiterEmail">Work Email</Label>
                <Input id="recruiterEmail" type="email" placeholder="jane@techcorp.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="recruiterPassword">Password</Label>
                <Input id="recruiterPassword" type="password" placeholder="Create a password" />
              </div>
              <Link href="/recruiter">
                <Button className="w-full">Create Recruiter Account</Button>
              </Link>
            </TabsContent>
          </Tabs>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <Separator className="w-full" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline">Google</Button>
            <Button variant="outline">LinkedIn</Button>
          </div>

          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="text-primary hover:underline">
              Sign in
            </Link>
          </p>

          <p className="text-center text-xs text-muted-foreground">
            By creating an account, you agree to our{" "}
            <Link href="/terms" className="underline hover:text-foreground">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="underline hover:text-foreground">
              Privacy Policy
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
