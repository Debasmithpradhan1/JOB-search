"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import {
  Search,
  MapPin,
  Building2,
  Clock,
  Star,
  Bookmark,
  Filter,
  X,
  Briefcase,
  DollarSign,
  Sparkles,
} from "lucide-react"

const jobListings = [
  {
    id: 1,
    title: "Senior Software Engineer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    type: "Full-time",
    workMode: "Hybrid",
    salary: "$150K - $180K",
    matchScore: 95,
    posted: "2 days ago",
    logo: "TC",
    skills: ["React", "Node.js", "TypeScript", "AWS"],
    description: "Join our engineering team to build scalable web applications...",
    saved: true,
  },
  {
    id: 2,
    title: "Full Stack Developer",
    company: "StartupXYZ",
    location: "Remote",
    type: "Full-time",
    workMode: "Remote",
    salary: "$120K - $140K",
    matchScore: 92,
    posted: "1 day ago",
    logo: "SX",
    skills: ["JavaScript", "Python", "PostgreSQL", "Docker"],
    description: "We're looking for a passionate developer to join our growing team...",
    saved: false,
  },
  {
    id: 3,
    title: "Frontend Engineer",
    company: "Digital Agency Co.",
    location: "New York, NY",
    type: "Contract",
    workMode: "On-site",
    salary: "$90K - $110K",
    matchScore: 88,
    posted: "3 days ago",
    logo: "DA",
    skills: ["React", "Vue.js", "CSS", "Figma"],
    description: "Create beautiful user interfaces for our enterprise clients...",
    saved: false,
  },
  {
    id: 4,
    title: "Backend Engineer",
    company: "CloudScale Systems",
    location: "Austin, TX",
    type: "Full-time",
    workMode: "Remote",
    salary: "$130K - $160K",
    matchScore: 85,
    posted: "5 days ago",
    logo: "CS",
    skills: ["Go", "Kubernetes", "AWS", "PostgreSQL"],
    description: "Build and maintain our cloud infrastructure and APIs...",
    saved: true,
  },
  {
    id: 5,
    title: "DevOps Engineer",
    company: "InfraTech Solutions",
    location: "Seattle, WA",
    type: "Full-time",
    workMode: "Hybrid",
    salary: "$140K - $170K",
    matchScore: 82,
    posted: "1 week ago",
    logo: "IT",
    skills: ["Docker", "Kubernetes", "Terraform", "CI/CD"],
    description: "Manage and optimize our cloud infrastructure...",
    saved: false,
  },
]

export default function JobSearchPage() {
  const [showFilters, setShowFilters] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [savedJobs, setSavedJobs] = useState<number[]>([1, 4])
  const [salaryRange, setSalaryRange] = useState([80])

  const toggleSaveJob = (jobId: number) => {
    setSavedJobs((prev) =>
      prev.includes(jobId)
        ? prev.filter((id) => id !== jobId)
        : [...prev, jobId]
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">Find Jobs</h1>
        <p className="mt-1 text-muted-foreground">
          Discover AI-matched opportunities tailored to your skills
        </p>
      </div>

      {/* Search Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 lg:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Job title, keywords, or company"
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="relative flex-1">
              <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="City, state, or 'Remote'" className="pl-9" />
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="gap-2 bg-transparent"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className="h-4 w-4" />
                Filters
              </Button>
              <Button className="gap-2">
                <Search className="h-4 w-4" />
                Search
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Filters Sidebar */}
        <div
          className={`${
            showFilters ? "block" : "hidden"
          } w-full shrink-0 lg:block lg:w-72`}
        >
          <Card>
            <CardContent className="p-4">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-semibold text-foreground">Filters</h2>
                <Button variant="ghost" size="sm" className="h-auto p-0 text-primary">
                  Clear All
                </Button>
              </div>

              <div className="space-y-6">
                {/* Job Type */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium">Job Type</Label>
                  <div className="space-y-2">
                    {["Full-time", "Part-time", "Contract", "Internship"].map((type) => (
                      <div key={type} className="flex items-center space-x-2">
                        <Checkbox id={type} />
                        <Label htmlFor={type} className="text-sm font-normal">
                          {type}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Work Mode */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium">Work Mode</Label>
                  <div className="space-y-2">
                    {["Remote", "On-site", "Hybrid"].map((mode) => (
                      <div key={mode} className="flex items-center space-x-2">
                        <Checkbox id={mode} />
                        <Label htmlFor={mode} className="text-sm font-normal">
                          {mode}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Experience Level */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium">Experience Level</Label>
                  <div className="space-y-2">
                    {["Entry Level", "Mid Level", "Senior Level", "Lead"].map((level) => (
                      <div key={level} className="flex items-center space-x-2">
                        <Checkbox id={level} />
                        <Label htmlFor={level} className="text-sm font-normal">
                          {level}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Salary Range */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium">Minimum Salary</Label>
                  <Slider
                    value={salaryRange}
                    onValueChange={setSalaryRange}
                    max={200}
                    step={10}
                    className="py-2"
                  />
                  <p className="text-sm text-muted-foreground">${salaryRange[0]}K+</p>
                </div>

                {/* Date Posted */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium">Date Posted</Label>
                  <Select defaultValue="anytime">
                    <SelectTrigger>
                      <SelectValue placeholder="Select time period" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="anytime">Anytime</SelectItem>
                      <SelectItem value="24h">Past 24 hours</SelectItem>
                      <SelectItem value="week">Past week</SelectItem>
                      <SelectItem value="month">Past month</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button className="w-full">Apply Filters</Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Job Listings */}
        <div className="flex-1 space-y-4">
          {/* Results Header */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{jobListings.length}</span> jobs found
            </p>
            <Select defaultValue="match">
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="match">Best Match</SelectItem>
                <SelectItem value="recent">Most Recent</SelectItem>
                <SelectItem value="salary-high">Salary: High to Low</SelectItem>
                <SelectItem value="salary-low">Salary: Low to High</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* AI Recommendation Banner */}
          <Card className="border-primary/50 bg-primary/5">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">AI-Powered Recommendations</p>
                <p className="text-sm text-muted-foreground">
                  Jobs are ranked by how well they match your profile and preferences
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Job Cards */}
          {jobListings.map((job) => (
            <Card
              key={job.id}
              className="transition-all hover:border-primary/50 hover:shadow-md"
            >
              <CardContent className="p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-lg font-bold text-primary">
                      {job.logo}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-foreground">{job.title}</h3>
                        <div className="flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5">
                          <Star className="h-3 w-3 fill-primary text-primary" />
                          <span className="text-xs font-medium text-primary">
                            {job.matchScore}% Match
                          </span>
                        </div>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Building2 className="h-3.5 w-3.5" />
                          {job.company}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <DollarSign className="h-3.5 w-3.5" />
                          {job.salary}
                        </span>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Badge variant="secondary">{job.type}</Badge>
                        <Badge variant="outline">{job.workMode}</Badge>
                        {job.skills.slice(0, 3).map((skill) => (
                          <Badge key={skill} variant="outline" className="bg-secondary/50">
                            {skill}
                          </Badge>
                        ))}
                        {job.skills.length > 3 && (
                          <Badge variant="outline" className="bg-secondary/50">
                            +{job.skills.length - 3} more
                          </Badge>
                        )}
                      </div>
                      <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
                        {job.description}
                      </p>
                      <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        Posted {job.posted}
                      </div>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toggleSaveJob(job.id)}
                      className={savedJobs.includes(job.id) ? "text-primary" : ""}
                    >
                      <Bookmark
                        className={`h-5 w-5 ${
                          savedJobs.includes(job.id) ? "fill-current" : ""
                        }`}
                      />
                    </Button>
                    <Button>Apply Now</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {/* Pagination */}
          <div className="flex items-center justify-center gap-2 pt-4">
            <Button variant="outline" size="sm" disabled>
              Previous
            </Button>
            <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">
              1
            </Button>
            <Button variant="outline" size="sm">
              2
            </Button>
            <Button variant="outline" size="sm">
              3
            </Button>
            <Button variant="outline" size="sm">
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
