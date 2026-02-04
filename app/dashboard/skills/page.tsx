"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Target,
  TrendingUp,
  BookOpen,
  Award,
  ExternalLink,
  CheckCircle,
  AlertCircle,
  Sparkles,
  ArrowRight,
  Clock,
  Star,
  Upload,
  FileText,
} from "lucide-react"

const currentSkills = [
  { name: "JavaScript", level: 90, category: "Programming" },
  { name: "TypeScript", level: 85, category: "Programming" },
  { name: "React", level: 88, category: "Frontend" },
  { name: "Node.js", level: 80, category: "Backend" },
  { name: "Python", level: 70, category: "Programming" },
  { name: "SQL", level: 75, category: "Database" },
  { name: "AWS", level: 65, category: "Cloud" },
  { name: "Docker", level: 60, category: "DevOps" },
]

const skillGaps = [
  {
    skill: "Kubernetes",
    importance: "High",
    reason: "Required by 78% of your target jobs",
    courses: [
      { name: "Kubernetes for Developers", provider: "Udemy", duration: "8 hours", rating: 4.8 },
      { name: "CKA Certification Prep", provider: "Coursera", duration: "40 hours", rating: 4.9 },
    ],
  },
  {
    skill: "GraphQL",
    importance: "Medium",
    reason: "Mentioned in 45% of your matched jobs",
    courses: [
      { name: "GraphQL Fundamentals", provider: "Frontend Masters", duration: "4 hours", rating: 4.7 },
    ],
  },
  {
    skill: "System Design",
    importance: "High",
    reason: "Critical for senior-level positions",
    courses: [
      { name: "System Design Interview", provider: "Educative", duration: "20 hours", rating: 4.9 },
    ],
  },
  {
    skill: "CI/CD Pipelines",
    importance: "Medium",
    reason: "Required by 52% of your target jobs",
    courses: [
      { name: "GitHub Actions Mastery", provider: "LinkedIn Learning", duration: "6 hours", rating: 4.6 },
    ],
  },
]

const targetRoles = [
  { title: "Senior Software Engineer", matchScore: 82, gapCount: 3 },
  { title: "Tech Lead", matchScore: 68, gapCount: 5 },
  { title: "Full Stack Developer", matchScore: 91, gapCount: 1 },
  { title: "Solutions Architect", matchScore: 55, gapCount: 7 },
]

const resumeScore = {
  overall: 78,
  sections: [
    { name: "Contact Information", score: 100, feedback: "Complete and well-formatted" },
    { name: "Professional Summary", score: 85, feedback: "Good, but could be more specific to target roles" },
    { name: "Work Experience", score: 90, feedback: "Strong quantified achievements" },
    { name: "Skills Section", score: 70, feedback: "Consider adding more technical skills" },
    { name: "Education", score: 80, feedback: "Well presented" },
    { name: "Keywords", score: 65, feedback: "Missing some important industry keywords" },
    { name: "Formatting", score: 75, feedback: "Good readability, consider improving visual hierarchy" },
  ],
  suggestions: [
    "Add metrics and numbers to quantify your achievements",
    "Include more keywords from your target job descriptions",
    "Add a skills section with proficiency levels",
    "Consider adding relevant certifications",
    "Use action verbs at the start of bullet points",
  ],
}

export default function SkillsPage() {
  const [selectedRole, setSelectedRole] = useState("Senior Software Engineer")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">Skill Analysis</h1>
        <p className="mt-1 text-muted-foreground">
          Identify skill gaps and get personalized learning recommendations
        </p>
      </div>

      <Tabs defaultValue="skills" className="space-y-6">
        <TabsList>
          <TabsTrigger value="skills">Skill Gap Analysis</TabsTrigger>
          <TabsTrigger value="resume">Resume Evaluation</TabsTrigger>
        </TabsList>

        {/* Skill Gap Analysis Tab */}
        <TabsContent value="skills" className="space-y-6">
          {/* Target Role Selection */}
          <Card className="border-primary/50 bg-primary/5">
            <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
                  <Target className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Target Role Analysis</p>
                  <p className="text-sm text-muted-foreground">
                    Select a target role to see your skill gaps
                  </p>
                </div>
              </div>
              <Select value={selectedRole} onValueChange={setSelectedRole}>
                <SelectTrigger className="w-full sm:w-64">
                  <SelectValue placeholder="Select target role" />
                </SelectTrigger>
                <SelectContent>
                  {targetRoles.map((role) => (
                    <SelectItem key={role.title} value={role.title}>
                      <div className="flex items-center justify-between gap-4">
                        <span>{role.title}</span>
                        <span className="text-xs text-muted-foreground">
                          {role.matchScore}% match
                        </span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Current Skills */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Your Current Skills
                </CardTitle>
                <CardDescription>Skills from your profile and assessments</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {currentSkills.map((skill) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-foreground">{skill.name}</span>
                        <Badge variant="outline" className="text-xs">
                          {skill.category}
                        </Badge>
                      </div>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Skill Gaps */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-amber-500" />
                  Skill Gaps for {selectedRole}
                </CardTitle>
                <CardDescription>Skills you need to develop</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {skillGaps.map((gap) => (
                  <div
                    key={gap.skill}
                    className="rounded-lg border border-border p-4 transition-colors hover:bg-secondary/50"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-foreground">{gap.skill}</h4>
                          <Badge
                            variant={gap.importance === "High" ? "default" : "secondary"}
                            className="text-xs"
                          >
                            {gap.importance} Priority
                          </Badge>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">{gap.reason}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Learning Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                Recommended Courses
              </CardTitle>
              <CardDescription>
                Personalized learning paths to close your skill gaps
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {skillGaps.flatMap((gap) =>
                  gap.courses.map((course) => (
                    <div
                      key={course.name}
                      className="rounded-lg border border-border p-4 transition-all hover:border-primary/50 hover:shadow-md"
                    >
                      <Badge variant="outline" className="mb-2">
                        {gap.skill}
                      </Badge>
                      <h4 className="font-semibold text-foreground">{course.name}</h4>
                      <p className="mt-1 text-sm text-muted-foreground">{course.provider}</p>
                      <div className="mt-3 flex items-center justify-between text-sm">
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <Clock className="h-3.5 w-3.5" />
                          {course.duration}
                        </span>
                        <span className="flex items-center gap-1 text-amber-500">
                          <Star className="h-3.5 w-3.5 fill-current" />
                          {course.rating}
                        </span>
                      </div>
                      <Button variant="outline" className="mt-3 w-full gap-1 bg-transparent" size="sm">
                        Start Learning
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Resume Evaluation Tab */}
        <TabsContent value="resume" className="space-y-6">
          {/* Upload Section */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border py-12 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Upload className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mt-4 font-semibold text-foreground">Upload Your Resume</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Drag and drop or click to upload (PDF, DOCX)
                </p>
                <Button className="mt-4 gap-2">
                  <Upload className="h-4 w-4" />
                  Upload Resume
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Resume Score Overview */}
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle>Overall Score</CardTitle>
                <CardDescription>Based on ATS compatibility and best practices</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                <div className="relative flex h-40 w-40 items-center justify-center">
                  <svg className="h-full w-full -rotate-90">
                    <circle
                      cx="80"
                      cy="80"
                      r="70"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="12"
                      className="text-secondary"
                    />
                    <circle
                      cx="80"
                      cy="80"
                      r="70"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="12"
                      strokeDasharray={440}
                      strokeDashoffset={440 - (440 * resumeScore.overall) / 100}
                      className="text-primary"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute text-center">
                    <span className="text-4xl font-bold text-foreground">{resumeScore.overall}</span>
                    <span className="text-lg text-muted-foreground">/100</span>
                  </div>
                </div>
                <p className="mt-4 text-center text-sm text-muted-foreground">
                  Your resume is <span className="font-medium text-primary">Good</span> but has room for improvement
                </p>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Section Breakdown</CardTitle>
                <CardDescription>Detailed analysis of each resume section</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {resumeScore.sections.map((section) => (
                  <div key={section.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-foreground">{section.name}</span>
                      <span
                        className={`text-sm font-medium ${
                          section.score >= 80
                            ? "text-green-500"
                            : section.score >= 60
                              ? "text-amber-500"
                              : "text-red-500"
                        }`}
                      >
                        {section.score}%
                      </span>
                    </div>
                    <Progress
                      value={section.score}
                      className={`h-2 ${
                        section.score >= 80
                          ? "[&>div]:bg-green-500"
                          : section.score >= 60
                            ? "[&>div]:bg-amber-500"
                            : "[&>div]:bg-red-500"
                      }`}
                    />
                    <p className="text-sm text-muted-foreground">{section.feedback}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Improvement Suggestions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                AI-Powered Suggestions
              </CardTitle>
              <CardDescription>
                Actionable tips to improve your resume
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {resumeScore.suggestions.map((suggestion, index) => (
                  <li key={index} className="flex items-start gap-3 rounded-lg border border-border p-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
                      {index + 1}
                    </div>
                    <span className="text-sm text-foreground">{suggestion}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button className="gap-2">
                  <Sparkles className="h-4 w-4" />
                  Generate Optimized Resume
                </Button>
                <Button variant="outline" className="gap-2 bg-transparent">
                  <FileText className="h-4 w-4" />
                  Download Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
