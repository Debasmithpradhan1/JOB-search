import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Briefcase,
  Users,
  Eye,
  TrendingUp,
  ArrowRight,
  MapPin,
  Clock,
  Star,
  CheckCircle,
  XCircle,
} from "lucide-react"
import Link from "next/link"

const stats = [
  {
    title: "Active Jobs",
    value: "12",
    change: "+2 this month",
    icon: Briefcase,
  },
  {
    title: "Total Applications",
    value: "486",
    change: "+45 this week",
    icon: Users,
  },
  {
    title: "Job Views",
    value: "3.2K",
    change: "+18% vs last week",
    icon: Eye,
  },
  {
    title: "Hire Rate",
    value: "24%",
    change: "Above industry avg",
    icon: TrendingUp,
  },
]

const activeJobs = [
  {
    id: 1,
    title: "Senior Software Engineer",
    location: "San Francisco, CA",
    type: "Full-time",
    applications: 45,
    views: 312,
    posted: "5 days ago",
    status: "Active",
  },
  {
    id: 2,
    title: "Product Manager",
    location: "Remote",
    type: "Full-time",
    applications: 67,
    views: 521,
    posted: "1 week ago",
    status: "Active",
  },
  {
    id: 3,
    title: "UX Designer",
    location: "New York, NY",
    type: "Full-time",
    applications: 38,
    views: 245,
    posted: "3 days ago",
    status: "Active",
  },
]

const recentCandidates = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Senior Software Engineer",
    appliedFor: "Senior Software Engineer",
    matchScore: 95,
    status: "New",
    avatar: "SJ",
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Full Stack Developer",
    appliedFor: "Senior Software Engineer",
    matchScore: 88,
    status: "Reviewed",
    avatar: "MC",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Product Manager",
    appliedFor: "Product Manager",
    matchScore: 92,
    status: "Interview",
    avatar: "ER",
  },
  {
    id: 4,
    name: "David Kim",
    role: "UX/UI Designer",
    appliedFor: "UX Designer",
    matchScore: 85,
    status: "New",
    avatar: "DK",
  },
]

export default function RecruiterDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground sm:text-3xl">Recruiter Dashboard</h1>
          <p className="mt-1 text-muted-foreground">
            Manage your job postings and find the best candidates
          </p>
        </div>
        <Link href="/recruiter/post-job">
          <Button className="gap-2">
            <Briefcase className="h-4 w-4" />
            Post New Job
          </Button>
        </Link>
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
        {/* Active Jobs */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Active Job Postings</CardTitle>
                <CardDescription>Your currently open positions</CardDescription>
              </div>
              <Link href="/recruiter/jobs">
                <Button variant="ghost" size="sm" className="gap-1">
                  View All
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activeJobs.map((job) => (
                  <div
                    key={job.id}
                    className="flex flex-col gap-4 rounded-lg border border-border p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <h3 className="font-semibold text-foreground">{job.title}</h3>
                      <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {job.posted}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center gap-4 text-sm">
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <Users className="h-3.5 w-3.5" />
                          {job.applications} applications
                        </span>
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <Eye className="h-3.5 w-3.5" />
                          {job.views} views
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">{job.status}</Badge>
                      <Button variant="outline" size="sm">View</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Candidates */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Recent Candidates</CardTitle>
              <CardDescription>Latest applications</CardDescription>
            </div>
            <Link href="/recruiter/candidates">
              <Button variant="ghost" size="sm">View All</Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentCandidates.map((candidate) => (
              <div key={candidate.id} className="flex items-start gap-3 border-b border-border pb-4 last:border-0 last:pb-0">
                <Avatar className="h-10 w-10">
                  <AvatarFallback>{candidate.avatar}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-foreground">{candidate.name}</p>
                      <p className="text-sm text-muted-foreground">{candidate.role}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                      <span className="text-sm font-medium">{candidate.matchScore}%</span>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">Applied for: {candidate.appliedFor}</p>
                    <Badge
                      variant={
                        candidate.status === "Interview"
                          ? "default"
                          : candidate.status === "Reviewed"
                            ? "secondary"
                            : "outline"
                      }
                      className="text-xs"
                    >
                      {candidate.status}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
