"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Building2,
  MapPin,
  Clock,
  FileText,
  Eye,
  CheckCircle,
  XCircle,
  MessageSquare,
  Calendar,
  ChevronRight,
} from "lucide-react"

type ApplicationStatus = "all" | "pending" | "reviewing" | "interview" | "offered" | "rejected"

interface Application {
  id: number
  jobTitle: string
  company: string
  location: string
  appliedDate: string
  status: ApplicationStatus
  salary: string
  logo: string
  lastUpdate: string
  nextStep?: string
}

const applications: Application[] = [
  {
    id: 1,
    jobTitle: "Senior Software Engineer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    appliedDate: "Jan 28, 2026",
    status: "interview",
    salary: "$150K - $180K",
    logo: "TC",
    lastUpdate: "Interview scheduled for Feb 10",
    nextStep: "Technical Interview",
  },
  {
    id: 2,
    jobTitle: "Product Manager",
    company: "InnovateTech",
    location: "Remote",
    appliedDate: "Jan 25, 2026",
    status: "reviewing",
    salary: "$130K - $160K",
    logo: "IT",
    lastUpdate: "Application under review",
  },
  {
    id: 3,
    jobTitle: "Full Stack Developer",
    company: "StartupXYZ",
    location: "New York, NY",
    appliedDate: "Jan 22, 2026",
    status: "offered",
    salary: "$120K - $140K",
    logo: "SX",
    lastUpdate: "Offer received!",
    nextStep: "Review offer letter",
  },
  {
    id: 4,
    jobTitle: "UX Designer",
    company: "DesignStudio",
    location: "Austin, TX",
    appliedDate: "Jan 20, 2026",
    status: "pending",
    salary: "$90K - $110K",
    logo: "DS",
    lastUpdate: "Application submitted",
  },
  {
    id: 5,
    jobTitle: "Data Analyst",
    company: "DataDriven Inc.",
    location: "Seattle, WA",
    appliedDate: "Jan 18, 2026",
    status: "rejected",
    salary: "$100K - $120K",
    logo: "DD",
    lastUpdate: "Position filled",
  },
  {
    id: 6,
    jobTitle: "DevOps Engineer",
    company: "CloudScale Systems",
    location: "Remote",
    appliedDate: "Jan 15, 2026",
    status: "interview",
    salary: "$140K - $170K",
    logo: "CS",
    lastUpdate: "Passed first round",
    nextStep: "Final Interview",
  },
]

const statusConfig = {
  pending: {
    label: "Pending",
    variant: "outline" as const,
    icon: Clock,
    color: "text-muted-foreground",
  },
  reviewing: {
    label: "Under Review",
    variant: "secondary" as const,
    icon: Eye,
    color: "text-blue-500",
  },
  interview: {
    label: "Interview",
    variant: "default" as const,
    icon: Calendar,
    color: "text-primary",
  },
  offered: {
    label: "Offered",
    variant: "default" as const,
    icon: CheckCircle,
    color: "text-green-500",
  },
  rejected: {
    label: "Not Selected",
    variant: "destructive" as const,
    icon: XCircle,
    color: "text-destructive",
  },
  all: {
    label: "All",
    variant: "outline" as const,
    icon: FileText,
    color: "text-muted-foreground",
  },
}

export default function ApplicationsPage() {
  const [activeTab, setActiveTab] = useState<ApplicationStatus>("all")

  const filteredApplications =
    activeTab === "all"
      ? applications
      : applications.filter((app) => app.status === activeTab)

  const stats = {
    total: applications.length,
    pending: applications.filter((a) => a.status === "pending").length,
    reviewing: applications.filter((a) => a.status === "reviewing").length,
    interview: applications.filter((a) => a.status === "interview").length,
    offered: applications.filter((a) => a.status === "offered").length,
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">My Applications</h1>
        <p className="mt-1 text-muted-foreground">
          Track and manage your job applications
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="text-2xl font-bold text-foreground">{stats.total}</p>
              </div>
              <FileText className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold text-foreground">{stats.pending}</p>
              </div>
              <Clock className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Reviewing</p>
                <p className="text-2xl font-bold text-foreground">{stats.reviewing}</p>
              </div>
              <Eye className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Interviews</p>
                <p className="text-2xl font-bold text-foreground">{stats.interview}</p>
              </div>
              <Calendar className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Offers</p>
                <p className="text-2xl font-bold text-foreground">{stats.offered}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Applications List */}
      <Card>
        <CardHeader>
          <CardTitle>Applications</CardTitle>
          <CardDescription>View and manage all your job applications</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as ApplicationStatus)}>
            <TabsList className="mb-4 flex-wrap">
              <TabsTrigger value="all">All ({applications.length})</TabsTrigger>
              <TabsTrigger value="pending">Pending ({stats.pending})</TabsTrigger>
              <TabsTrigger value="reviewing">Reviewing ({stats.reviewing})</TabsTrigger>
              <TabsTrigger value="interview">Interview ({stats.interview})</TabsTrigger>
              <TabsTrigger value="offered">Offered ({stats.offered})</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="space-y-4">
              {filteredApplications.length === 0 ? (
                <div className="py-12 text-center">
                  <FileText className="mx-auto h-12 w-12 text-muted-foreground" />
                  <p className="mt-4 text-muted-foreground">No applications in this category</p>
                </div>
              ) : (
                filteredApplications.map((application) => {
                  const status = statusConfig[application.status]
                  const StatusIcon = status.icon
                  return (
                    <div
                      key={application.id}
                      className="flex flex-col gap-4 rounded-lg border border-border p-4 transition-colors hover:bg-secondary/50 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                          {application.logo}
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">
                            {application.jobTitle}
                          </h3>
                          <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Building2 className="h-3.5 w-3.5" />
                              {application.company}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5" />
                              {application.location}
                            </span>
                          </div>
                          <div className="mt-2 flex flex-wrap items-center gap-2">
                            <Badge variant={status.variant}>{status.label}</Badge>
                            <span className="text-xs text-muted-foreground">
                              Applied {application.appliedDate}
                            </span>
                          </div>
                          <p className={`mt-2 flex items-center gap-1 text-sm ${status.color}`}>
                            <StatusIcon className="h-4 w-4" />
                            {application.lastUpdate}
                          </p>
                          {application.nextStep && (
                            <p className="mt-1 text-sm text-muted-foreground">
                              Next: {application.nextStep}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {application.status === "offered" && (
                          <Button size="sm">View Offer</Button>
                        )}
                        {application.status === "interview" && (
                          <Button size="sm" variant="outline">
                            <Calendar className="mr-1 h-4 w-4" />
                            Schedule
                          </Button>
                        )}
                        <Button variant="ghost" size="sm">
                          <MessageSquare className="mr-1 h-4 w-4" />
                          Message
                        </Button>
                        <Button variant="ghost" size="icon">
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )
                })
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
