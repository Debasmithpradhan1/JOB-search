import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Briefcase,
  TrendingUp,
  FileText,
  Eye,
  MapPin,
  Building2,
  Clock,
  ArrowRight,
  Star,
} from "lucide-react"
import Link from "next/link"

const stats = [
  {
    title: "Applications Sent",
    value: "24",
    change: "+3 this week",
    icon: FileText,
  },
  {
    title: "Profile Views",
    value: "156",
    change: "+12% vs last week",
    icon: Eye,
  },
  {
    title: "Saved Jobs",
    value: "18",
    change: "5 expiring soon",
    icon: Briefcase,
  },
  {
    title: "Match Score",
    value: "87%",
    change: "Top 15% of seekers",
    icon: TrendingUp,
  },
]

const recommendedJobs = [
  {
    id: 1,
    title: "Senior Software Engineer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$150K - $180K",
    matchScore: 95,
    posted: "2 days ago",
    logo: "TC",
  },
  {
    id: 2,
    title: "Full Stack Developer",
    company: "StartupXYZ",
    location: "Remote",
    type: "Full-time",
    salary: "$120K - $140K",
    matchScore: 92,
    posted: "1 day ago",
    logo: "SX",
  },
  {
    id: 3,
    title: "Frontend Engineer",
    company: "Digital Agency Co.",
    location: "New York, NY",
    type: "Contract",
    salary: "$90K - $110K",
    matchScore: 88,
    posted: "3 days ago",
    logo: "DA",
  },
]

const recentApplications = [
  {
    id: 1,
    title: "Product Manager",
    company: "InnovateTech",
    status: "Under Review",
    appliedDate: "Jan 28, 2026",
  },
  {
    id: 2,
    title: "UX Designer",
    company: "DesignStudio",
    status: "Interview Scheduled",
    appliedDate: "Jan 25, 2026",
  },
  {
    id: 3,
    title: "Data Analyst",
    company: "DataDriven Inc.",
    status: "Application Viewed",
    appliedDate: "Jan 22, 2026",
  },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">Welcome back, John!</h1>
        <p className="mt-1 text-muted-foreground">
          {"Here's what's happening with your job search today."}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="mt-1 text-3xl font-bold text-foreground">{stat.value}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{stat.change}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recommended Jobs */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recommended Jobs</CardTitle>
                <CardDescription>AI-matched positions based on your profile</CardDescription>
              </div>
              <Link href="/dashboard/jobs">
                <Button variant="ghost" size="sm" className="gap-1">
                  View All
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-4">
              {recommendedJobs.map((job) => (
                <div
                  key={job.id}
                  className="flex flex-col gap-4 rounded-lg border border-border p-4 transition-colors hover:bg-secondary/50 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                      {job.logo}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{job.title}</h3>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Building2 className="h-3.5 w-3.5" />
                          {job.company}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {job.location}
                        </span>
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <Badge variant="secondary">{job.type}</Badge>
                        <Badge variant="outline">{job.salary}</Badge>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {job.posted}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 sm:flex-col sm:items-end">
                    <div className="flex items-center gap-1.5">
                      <Star className="h-4 w-4 fill-primary text-primary" />
                      <span className="text-sm font-medium text-foreground">{job.matchScore}% Match</span>
                    </div>
                    <Button size="sm">Apply Now</Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Recent Applications & Profile Completion */}
        <div className="space-y-6">
          {/* Profile Completion */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Profile Completion</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">75% Complete</span>
                <span className="text-sm font-medium text-primary">3 items left</span>
              </div>
              <Progress value={75} className="h-2" />
              <div className="space-y-2 text-sm">
                <p className="text-muted-foreground">Complete your profile to improve job matches:</p>
                <ul className="space-y-1.5 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Add portfolio projects
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Upload certifications
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Add video introduction
                  </li>
                </ul>
              </div>
              <Link href="/dashboard/profile">
                <Button variant="outline" className="w-full bg-transparent">
                  Complete Profile
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Recent Applications */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Recent Applications</CardTitle>
              <Link href="/dashboard/applications">
                <Button variant="ghost" size="sm">View All</Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentApplications.map((app) => (
                <div key={app.id} className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium text-foreground">{app.title}</p>
                    <p className="text-sm text-muted-foreground">{app.company}</p>
                  </div>
                  <Badge
                    variant={
                      app.status === "Interview Scheduled"
                        ? "default"
                        : app.status === "Application Viewed"
                          ? "secondary"
                          : "outline"
                    }
                    className="text-xs"
                  >
                    {app.status}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
